import { randomUUID } from 'node:crypto';
import { createServer } from 'node:http';
import {
  afford,
  expires,
  factLinks,
  halType,
  httpSurface,
  journeyClock,
  locationFor,
  operationFor,
  readInput,
  reject,
  sendJson,
  sendProblem,
} from './http.mjs';
import { actors, createPropertyHandler, property } from './server.mjs';

export function createJourneyServer() {
  const houses = new Map();
  const serveProperty = createPropertyHandler(houses);
  const surface = httpSurface();
  const records = new Map();
  const positions = new Map();
  const link = (href) => ({ href });
  const find = (path) => {
    const record = records.get(positions.get(path) ?? path);
    if (!record) reject(404, 'resource.missing');
    return record;
  };
  const withinWindow = ({ values }, clock) => {
    if (Date.parse(clock) > Date.parse(values.expired_at))
      reject(409, 'state.conflict');
  };

  function render(record, role, reading) {
    const { kind, path, entrance, values, parent, completed } = record;
    const links = factLinks(path);
    if (kind === 'brief') {
      links['ev:subject'] = link(`/houses/${values.house_id}`);
      if (!positions.has(`${path}/design-plan`))
        afford(links, role, 'POST', `${path}/design-plan`);
    } else if (kind === 'plan') {
      links['ev:rfp'] = link(parent.path);
      if (!positions.has(`${entrance}/renovation-contracts`))
        afford(links, role, 'POST', `${entrance}/renovation-contracts`);
    } else if (kind === 'contract') {
      links['ev:proposal'] = link(parent.path);
      links['ev:subject'] = link(`/houses/${values.house_id}`);
      if (!positions.has(`${path}/construction-delivery`))
        afford(links, role, 'POST', `${path}/construction-delivery`);
    } else if (kind === 'delivery') {
      links['ev:contract'] = link(parent.path);
      if (completed) {
        links['ev:confirmations'] = [
          { href: completed, name: 'confirmation.construction-acceptance' },
        ];
        links['ev:result'] = link(completed);
      } else {
        afford(links, role, 'POST', `${entrance}/confirmation`);
      }
      if (reading)
        return {
          ...values,
          requestState: completed ? 'completed' : 'open',
          _links: links,
        };
    } else {
      links['ev:contract'] = link(parent.parent.path);
      links['ev:request'] = link(parent.path);
    }
    return { ...values, _links: links };
  }

  function create(res, operation, entrance, actor, kind, values, parent) {
    if (kind !== 'brief' && positions.has(entrance))
      reject(409, 'state.conflict');
    const id = randomUUID();
    const path = locationFor(operation, entrance, id);
    const record = { kind, path, entrance, values: { id, ...values }, parent };
    records.set(path, record);
    if (kind !== 'brief') positions.set(entrance, path);
    if (kind === 'acceptance') parent.completed = path;
    return sendJson(res, 201, render(record, actor.id, false), {
      'content-type': halType,
      location: path,
    });
  }

  return createServer(async (req, res) => {
    const path = req.url.split('?')[0];
    const method = req.method === 'HEAD' ? 'GET' : req.method;
    const operation = operationFor(method, path);
    const route =
      path === '/' ||
      path === '/openapi.json' ||
      path === '/__reset' ||
      operation?.contextRef === property ||
      (!operation && operationFor('GET', path)?.contextRef === property);
    if (route) {
      if (path === '/__reset' && method === 'POST') {
        records.clear();
        positions.clear();
      }
      return serveProperty(req, res);
    }
    try {
      if (!surface.prepare(req, res)) return;
      const actor = actors.get(req.headers.authorization);
      if (!actor) reject(401, 'auth.unauthenticated');
      if (!operation.roles.includes(actor.id)) reject(403, 'role.forbidden');
      if (method === 'GET') {
        const record = records.get(path);
        if (!record) reject(404, 'resource.missing');
        return sendJson(res, 200, render(record, actor.id, true), {
          'content-type': halType,
          'cache-control': 'private, no-cache',
          vary: 'Accept, Authorization',
        });
      }
      const clock = journeyClock(req);
      switch (operation.path) {
        case '/houses/{houseId}/design-briefs': {
          const terms = await readInput(req, 'requirements');
          const house_id = path.split('/')[2];
          if (!houses.has(house_id)) reject(404, 'resource.missing');
          return create(res, operation, path, actor, 'brief', {
            ...terms,
            house_id,
            started_at: clock,
            expired_at: expires(clock, 72),
          });
        }
        case '/design-briefs/{briefId}/design-plan': {
          const terms = await readInput(req, 'design');
          const brief = find(path.slice(0, -'/design-plan'.length));
          withinWindow(brief, clock);
          return create(
            res,
            operation,
            path,
            actor,
            'plan',
            {
              ...terms,
              started_at: clock,
              expired_at: expires(clock, 48),
            },
            brief,
          );
        }
        case '/design-briefs/{briefId}/design-plan/renovation-contracts': {
          const terms = await readInput(req, 'scope');
          const plan = find(path.slice(0, -'/renovation-contracts'.length));
          withinWindow(plan, clock);
          return create(
            res,
            operation,
            path,
            actor,
            'contract',
            {
              ...terms,
              house_id: plan.parent.values.house_id,
              signed_at: clock,
            },
            plan,
          );
        }
        case '/renovation-contracts/{contractId}/construction-delivery': {
          const terms = await readInput(req, 'checklist');
          const contract = find(
            path.slice(0, -'/construction-delivery'.length),
          );
          return create(
            res,
            operation,
            path,
            actor,
            'delivery',
            {
              ...terms,
              started_at: clock,
              expired_at: expires(clock, 48),
            },
            contract,
          );
        }
        case '/renovation-contracts/{contractId}/construction-delivery/confirmation': {
          const terms = await readInput(req, 'inspection_ref');
          const delivery = find(path.slice(0, -'/confirmation'.length));
          withinWindow(delivery, clock);
          return create(
            res,
            operation,
            path,
            actor,
            'acceptance',
            { ...terms, confirmed_at: clock },
            delivery,
          );
        }
        default:
          return sendProblem(res, 404, 'route.missing');
      }
    } catch (error) {
      if (!error.status) console.error(error);
      return sendProblem(
        res,
        error.status ?? 500,
        error.code ?? 'internal.error',
        { field: error.field },
      );
    }
  });
}
