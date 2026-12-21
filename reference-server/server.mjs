import { createHash, randomUUID } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { json } from 'node:stream/consumers';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  ownershipRejectionContract,
  workspaceConfigSchema,
} from '../../../libs/evidence-schema/dist/index.js';
import {
  halType,
  httpSurface,
  sendJson,
  sendProblem,
  serviceLink,
} from '../../../tools/examples/hal-http.mjs';

const workspace = new URL('../', import.meta.url);
const read = (path) =>
  JSON.parse(readFileSync(new URL(`.evidence/${path}`, workspace), 'utf8'));
const { acceptance } = workspaceConfigSchema.parse(read('config.json'));
const ownershipRejection = ownershipRejectionContract(
  acceptance.ownership.rejectionStatus,
);
const entities = readdirSync(new URL('.evidence/model/entities/', workspace));
const roles = entities
  .filter((file) => file.startsWith('role-party--'))
  .map((file) => read(`model/entities/${file}`));
export const roleIds = Object.fromEntries(
  roles.map(({ id, key }) => [key, id]),
);
export const property = roles.find(
  ({ key }) => key === 'role.property-admin',
).contextRef;
const surface = httpSurface(fileURLToPath(workspace), [property]);
const actors = new Map();
// Each local subject can act in several contexts, but each token grants one role.
export const profiles = Object.fromEntries(
  ['primary', 'foreign'].map((owner) => [
    owner,
    Object.fromEntries(
      roles.map(({ id }) => {
        const token = `fixture-${owner}-${id}`;
        actors.set(`Bearer ${token}`, { id, owner });
        return [id, { token }];
      }),
    ),
  ]),
);

const tag = (key, version) =>
  `"${createHash('sha256').update(`${key}/${version}`).digest('hex')}"`;
const makeHouse = (values, owner) => ({
  values,
  owner,
  revision: 1,
  rooms: new Map(),
});
const string = (value) => typeof value === 'string';
const fields = {
  house: { address: string, area_sqm: Number.isSafeInteger },
  'floor-plan': { layout: string, notes: string },
  rooms: { name: string, area_sqm: Number.isSafeInteger },
};

function represent(path, values, actor, house) {
  const links = surface.decorate({
    self: { href: path },
    curies: [
      {
        name: 'ev',
        href: 'https://evidence.local/rels/{rel}',
        templated: true,
      },
    ],
  });
  if (/^\/houses\/[^/]+$/.test(path)) {
    for (const child of ['floor-plan', 'rooms', 'design-briefs'])
      links[`ev:child-${child}`] = { href: `${path}/${child}` };
  }
  surface.domainActions(
    links,
    actor,
    house?.owner,
    (href) => href.endsWith('/floor-plan') && !!house?.floorPlan,
  );
  return { ...values, _links: links };
}

const seeds = new Map(
  surface.seeds.map(({ path, instanceId, values }) => {
    if (
      path !== `/houses/${encodeURIComponent(instanceId)}` ||
      values.id !== instanceId
    )
      throw new Error(`Invalid house seed: ${path}`);
    return [instanceId, values];
  }),
);

export function createReferenceServer() {
  const houses = new Map();
  const reset = () => {
    houses.clear();
    for (const [id, values] of seeds)
      houses.set(id, makeHouse(values, 'primary'));
  };
  reset();
  return createServer(async (req, res) => {
    const fail = (status, code, failedRuleRef) =>
      sendProblem(res, status, code, { failedRuleRef });
    try {
      const path = req.url.split('?')[0];
      if (path === '/__reset' && req.method === 'POST') {
        reset();
        return sendJson(res, 200, { ok: true });
      }
      if (!surface.prepare(req, res)) return;
      const actor = actors.get(req.headers.authorization);
      if (path === '/') return surface.root(res, actor?.id);
      const housePath = path.match(
        /^\/houses(?:\/([^/]+)(?:\/(floor-plan|rooms)(?:\/([^/]+))?)?)?$/,
      );
      if (!housePath) return fail(404, 'route.missing');
      const [, houseId, child, roomId] = housePath;
      const method = req.method === 'HEAD' ? 'GET' : req.method;
      const operation = surface.routeFor(method, path);
      if (operation.roles.length) {
        if (!actor) return fail(401, 'auth.unauthenticated');
        if (!operation.roles.includes(actor.id))
          return fail(403, 'role.forbidden');
      }
      const reading = method === 'GET';
      const create = req.method === 'POST';
      const remove = req.method === 'DELETE';
      const rootPath = `/houses/${houseId}`;
      const currentTag = (house) => tag(rootPath, house.revision);
      const record = (house) =>
        child === 'floor-plan'
          ? house.floorPlan
          : child === 'rooms'
            ? house.rooms.get(roomId)
            : house.values;
      if (reading) {
        const house = houses.get(houseId);
        if (houseId && !house) return fail(404, 'resource.missing');
        const collection = surface.collectionOf(path);
        let body;
        if (collection) {
          const items = house
            ? [...house.rooms].map(([id, values]) =>
                represent(`${path}/${id}`, values),
              )
            : [...houses].map(([id, { values }]) =>
                represent(`/houses/${id}`, values),
              );
          body = surface.page(req, items);
        } else {
          const values = record(house);
          if (!values) return fail(404, 'resource.missing');
          body = represent(path, values, actor, house);
        }
        const etag = collection
          ? tag(req.url, JSON.stringify(body))
          : currentTag(house);
        const headers = {
          etag,
          'cache-control': 'private, no-cache',
          vary: 'Accept, Authorization',
        };
        if (
          req.headers['if-match'] &&
          !['*', etag].includes(req.headers['if-match'])
        )
          return fail(412, 'request.preconditionFailed');
        if (['*', etag].includes(req.headers['if-none-match']))
          return res.writeHead(304, { ...headers, link: serviceLink }).end();
        return sendJson(res, 200, body, {
          ...headers,
          'content-type': halType,
        });
      }
      if (!actor) return fail(401, 'auth.unauthenticated');
      let input = {};
      if (!remove) {
        try {
          input = await json(req);
        } catch {
          return fail(400, 'request.malformed');
        }
      }
      // Resolve the record and compare its revision after consuming the body.
      // The successful write and revision advance happen without an intervening await.
      const house = houses.get(houseId);
      if (houseId && !house) return fail(404, 'resource.missing');
      if (house && house.owner !== actor.owner)
        return fail(ownershipRejection.status, ownershipRejection.code);
      const prior = house && record(house);
      if (!create && !prior) return fail(404, 'resource.missing');
      if (house && req.headers['if-match'] !== currentTag(house))
        return fail(412, 'request.preconditionFailed');
      if (create && child === 'floor-plan' && prior)
        return fail(409, 'state.conflict');
      if (remove) {
        if (child === 'floor-plan') delete house.floorPlan;
        else house.rooms.delete(roomId);
        house.revision++;
        return res
          .writeHead(204, {
            etag: currentTag(house),
            'cache-control': 'no-store',
          })
          .end();
      }
      if (!input || typeof input !== 'object' || Array.isArray(input))
        return fail(422, 'input.invalid');
      const writable =
        create && child === 'floor-plan'
          ? { ...fields[child], drawing_code: string }
          : fields[child ?? 'house'];
      const extra = Object.keys(input).find(
        (name) => !Object.hasOwn(writable, name),
      );
      if (extra)
        return sendProblem(res, 422, 'input.forbiddenField', { field: extra });
      const retained =
        req.method === 'PUT'
          ? {
              id: prior.id,
              ...(child === 'floor-plan' && {
                drawing_code: prior.drawing_code,
              }),
            }
          : prior;
      const candidate = {
        ...retained,
        ...input,
        id: create ? randomUUID() : prior.id,
      };
      const invalid = Object.entries(writable).some(
        ([name, valid]) =>
          (name !== 'notes' || Object.hasOwn(candidate, name)) &&
          !valid(candidate[name]),
      );
      if (invalid) return fail(422, 'input.invalid');
      if (child === 'floor-plan' && !candidate.layout.length)
        return fail(409, 'guard.rejected', 'rule.floor-plan-layout-present');
      if (child === 'rooms' && candidate.area_sqm > house.values.area_sqm)
        return fail(409, 'invariant.violated', 'rule.room-fits-house');
      const self = create
        ? surface.locationFor(operation, path, candidate.id)
        : path;
      if (!house) houses.set(candidate.id, makeHouse(candidate, actor.owner));
      else {
        if (child === 'floor-plan') house.floorPlan = candidate;
        else house.rooms.set(candidate.id, candidate);
        house.revision++;
      }
      return sendJson(
        res,
        create ? 201 : 200,
        represent(self, candidate, actor, houses.get(houseId ?? candidate.id)),
        {
          etag: house ? currentTag(house) : tag(self, 1),
          'cache-control': 'no-store',
          'content-type': halType,
          ...(create && { location: self }),
        },
      );
    } catch (error) {
      if (error.status === 400) return fail(400, error.code);
      console.error(error);
      return fail(500, 'internal.error');
    }
  });
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const port = Number(process.env.PORT ?? 8080);
  createReferenceServer().listen(port, '127.0.0.1', () =>
    console.log(`Property API listening on http://127.0.0.1:${port}`),
  );
}
