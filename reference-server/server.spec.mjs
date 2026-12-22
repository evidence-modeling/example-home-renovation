import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { close, httpSurface, listen, readContract } from './http.mjs';
import { createJourneyServer } from './journey.mjs';
import { createReferenceServer, profiles, property } from './server.mjs';

const workspace = fileURLToPath(new URL('../', import.meta.url));
const cli = fileURLToPath(new URL('../scripts/evidence', import.meta.url));
const plan = readContract('acceptance/evidence-acceptance.json');
assert.equal(plan.kind, 'AcceptancePlan');
const { flows } = plan.data;
const flow = flows.find(({ id }) => id === 'house-renovation');
assert.ok(flow);
const [seed] = httpSurface(property).seeds;
assert.ok(seed);
const authorization = (role, slot = 'primary') => ({
  authorization: `Bearer ${profiles[slot][role].token}`,
});
const failed = (step) =>
  step.skipped || !step.passed || step.driftIssues?.length;

async function runAcceptance(target, ...args) {
  const { stdout } = await promisify(execFile)(
    cli,
    [
      'test',
      '--workspace',
      workspace,
      '--target',
      target,
      '--no-bail',
      '--concurrency',
      '1',
      '--json',
      ...args,
    ],
    {
      cwd: workspace,
      maxBuffer: 16 * 1024 * 1024,
      env: {
        ...process.env,
        EVIDENCE_ACCEPTANCE_AUTH_PROFILES: JSON.stringify(profiles),
      },
    },
  ).catch((error) => {
    if (error.stdout) {
      const report = JSON.parse(error.stdout);
      const failures = report.suites?.flatMap(({ steps }) =>
        steps
          .filter((step) => !step.skipped && failed(step))
          .map(
            ({
              name,
              url,
              status,
              expectedStatus,
              driftIssues,
              assertions,
            }) => ({
              name,
              url,
              status,
              expectedStatus,
              driftIssues,
              assertions: assertions.filter(({ passed }) => !passed),
            }),
          ),
      );
      throw new Error(
        JSON.stringify({ error: report.error, failures }, null, 2),
      );
    }
    throw error;
  });
  const report = JSON.parse(stdout);
  assert.equal(report.passed, true);
  const steps = report.suites.flatMap((suite) => suite.steps);
  assert.ok(steps.length > 0);
  assert.deepEqual(steps.filter(failed), []);
  return steps;
}

async function runJourney(target, id) {
  const flow = flows.find((flow) => flow.id === id);
  assert.ok(flow);
  // A scoped run replaces the required domain writes with seed reads. Route the
  // whole journey through loopback so each downstream request uses real IDs.
  const steps = await runAcceptance(
    target,
    '--filter',
    id,
    '--tier',
    flow.tier,
  );
  assert.deepEqual(
    steps.map(({ flow, occurrenceId }) => [flow, occurrenceId]),
    flow.steps.map(({ occurrenceId }) => [id, occurrenceId]),
  );
  return (occurrenceId) => {
    const step = steps.find((result) => result.occurrenceId === occurrenceId);
    assert.ok(step, occurrenceId);
    return step;
  };
}

function value(step, field) {
  const path = `jsonpath.$[${JSON.stringify(field)}]`;
  const assertion = step.assertions.find(
    (assertion) => assertion.path === path,
  );
  assert.ok(assertion, `${step.name} checks ${field}`);
  return assertion.actual;
}

test('property service passes its scoped acceptance plan', async () => {
  const server = createReferenceServer();
  const target = await listen(server);
  try {
    const steps = await runAcceptance(target, '--scope', property);
    assert.deepEqual(
      new Set(steps.map(({ status }) => status)),
      new Set([200, 201, 204, 304, 401, 403, 404, 405, 409, 412, 422]),
    );
    const singleton = steps.filter(({ url }) =>
      new URL(url).pathname.endsWith('/floor-plan'),
    );
    assert.deepEqual(
      new Set(
        singleton
          .filter(({ status }) => status === 401)
          .map(({ method }) => method),
      ),
      new Set(['POST', 'PATCH', 'PUT', 'DELETE']),
    );
    assert.ok(
      singleton.some(
        ({ status, assertions }) =>
          status === 409 &&
          assertions.some(({ actual }) => actual === 'state.conflict'),
      ),
    );
    const absent = await fetch(`${target}${seed.path}/floor-plan`);
    assert.equal(absent.status, 404);
    assert.equal((await absent.json()).code, 'resource.missing');
    console.log(
      `PASS: home-renovation property (${new Set(steps.map(({ flow }) => flow)).size} flows, ${steps.length} HTTP steps)`,
    );
  } finally {
    await close(server);
  }
});

test('design bidding and renovation use fresh property IDs', async () => {
  const journey = createJourneyServer();
  const journeyTarget = await listen(journey);
  try {
    const biddingOwner = flow.steps.find(
      ({ occurrenceId }) => occurrenceId === 'design-bidding#open-brief',
    ).actingRoleRef;
    const houseWriter = flow.steps.find(
      ({ occurrenceId }) => occurrenceId === 'house-lifecycle#create-plan',
    ).actingRoleRef;
    const houseIds = new Set();
    const contractIds = new Set();
    for (let round = 0; round < 2; round++) {
      const step = await runJourney(journeyTarget, flow.id);
      const houseId = value(step('house-lifecycle#register-house'), 'id');
      assert.notEqual(houseId, seed.instanceId);
      assert.equal(value(step('design-bidding#read-house'), 'id'), houseId);
      assert.equal(
        value(step('design-bidding#open-brief'), 'house_id'),
        houseId,
      );
      const contract = step('renovation-delivery#sign');
      assert.equal(value(contract, 'house_id'), houseId);
      const contractId = value(contract, 'id');
      const housePath = `/houses/${houseId}`;
      const brief = step('design-bidding#open-brief');
      assert.equal(brief.method, 'POST');
      assert.equal(new URL(brief.url).pathname, `${housePath}/design-briefs`);
      assert.equal(
        new URL(step('renovation-delivery#accept-work').url).pathname,
        `/renovation-contracts/${contractId}/construction-delivery/confirmation`,
      );

      const house = await fetch(journeyTarget + housePath);
      assert.equal(house.status, 200);
      assert.equal(
        (await house.json())._links['ev:child-design-briefs'].href,
        `${housePath}/design-briefs`,
      );
      const etag = house.headers.get('etag');
      assert.match(etag, /^"[^"\s]+"$/);
      for (const method of ['POST', 'PATCH', 'PUT', 'DELETE']) {
        const response = await fetch(
          `${journeyTarget}${housePath}/floor-plan`,
          {
            method,
            headers: { ...authorization(biddingOwner), 'if-match': etag },
          },
        );
        assert.equal(response.status, 403);
        assert.equal((await response.json()).code, 'role.forbidden');
      }
      const foreign = await fetch(`${journeyTarget}${housePath}/floor-plan`, {
        method: 'PATCH',
        headers: {
          ...authorization(houseWriter, 'foreign'),
          'if-match': etag,
          'content-type': 'application/json',
        },
        body: JSON.stringify({ layout: '三室一厅' }),
      });
      const rejectionStatus =
        readContract('config.json').acceptance?.ownership?.rejectionStatus ??
        404;
      assert.equal(foreign.status, rejectionStatus);
      assert.equal(
        (await foreign.json()).code,
        rejectionStatus === 403 ? 'role.forbidden' : 'resource.missing',
      );
      const cached = await fetch(journeyTarget + housePath, {
        headers: { 'if-none-match': etag },
      });
      assert.equal(cached.status, 304);
      assert.equal(await cached.text(), '');
      houseIds.add(houseId);
      contractIds.add(contractId);
    }
    assert.equal(houseIds.size, 2);
    assert.equal(contractIds.size, 2);
    assert.equal(
      (await fetch(`${journeyTarget}/__reset`, { method: 'POST' })).status,
      200,
    );
    const restored = await fetch(journeyTarget + seed.path);
    assert.equal(restored.status, 200);
    const { _links, ...seedValues } = await restored.json();
    assert.deepEqual(seedValues, seed.values);
    assert.equal(_links.self.href, seed.path);
    for (const id of houseIds)
      assert.equal((await fetch(`${journeyTarget}/houses/${id}`)).status, 404);
    console.log('PASS: property → design bidding → renovation (2 rounds)');
  } finally {
    await close(journey);
  }
});
