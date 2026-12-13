import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { readAcceptanceSuite } from '../../../libs/evidence-acceptance/dist/index.js';
import { runPlaywrightSuite } from '../../../libs/evidence-acceptance/dist/runner/playwright/runSuite.js';
import { loadStubContracts } from '../../../libs/evidence-acceptance/dist/runner/stubs/loadStubContracts.js';
import {
  createReferenceServer,
  profiles,
  property,
  roleIds,
} from './server.mjs';

const root = fileURLToPath(new URL('../../..', import.meta.url));
const workspacePath = 'examples/home-renovation';
const workspace = fileURLToPath(new URL('../', import.meta.url));
const suite = await readAcceptanceSuite(`${workspace}.evidence/acceptance`);
const flow = suite.flows.find(({ id }) => id === 'house-renovation');
const server = createReferenceServer();
server.listen(0, '127.0.0.1');
await once(server, 'listening');
try {
  const target = `http://127.0.0.1:${server.address().port}`;
  const { stdout } = await promisify(execFile)(
    process.execPath,
    [
      'apps/cli/dist/cli.js',
      'test',
      '--workspace',
      workspacePath,
      '--scope',
      property,
      '--target',
      target,
      '--no-bail',
      '--json',
    ],
    {
      cwd: root,
      maxBuffer: 16 * 1024 * 1024,
      env: {
        ...process.env,
        EVIDENCE_ACCEPTANCE_AUTH_PROFILES: JSON.stringify(profiles),
      },
    },
  ).catch((error) => {
    if (error.stdout) console.error(error.stdout);
    throw error;
  });
  const report = JSON.parse(stdout);
  assert.equal(report.passed, true);
  const steps = report.suites.flatMap((suite) => suite.steps);
  const failed = (step) =>
    step.skipped || !step.passed || step.driftIssues?.length;
  assert.deepEqual(steps.filter(failed), []);
  assert.deepEqual(
    new Set(steps.map(({ status }) => status)),
    new Set([200, 201, 204, 304, 401, 403, 404, 405, 409, 412, 422]),
  );
  const singletonSteps = steps.filter(({ url }) =>
    new URL(url).pathname.endsWith('/floor-plan'),
  );
  assert.deepEqual(
    new Set(
      singletonSteps
        .filter(({ status }) => status === 401)
        .map(({ method }) => method),
    ),
    new Set(['POST', 'PATCH', 'PUT', 'DELETE']),
  );
  assert.ok(
    singletonSteps.some(
      ({ status, assertions }) =>
        status === 409 &&
        assertions.some(({ actual }) => actual === 'state.conflict'),
    ),
  );
  const [fixture] = flow.domainSeeds;
  const absent = await fetch(`${target}${fixture.path}/floor-plan`);
  assert.equal(absent.status, 404);
  assert.equal((await absent.json()).code, 'resource.missing');
  console.log(
    `PASS: home-renovation property (${new Set(steps.map(({ flow }) => flow)).size} flows, ${steps.length} HTTP steps)`,
  );

  const external = [
    ...new Set(flow.steps.map(({ contextRef }) => contextRef)),
  ].filter((id) => id !== property);
  const stubContract = await loadStubContracts(
    workspace,
    external,
    suite.modelId,
  );
  const journeys = [flow, { ...flow, id: `${flow.id}-repeat` }];
  const journey = await runPlaywrightSuite(
    { ...suite, flows: journeys },
    {
      targetUrl: target,
      scope: property,
      stubMap: new Map(),
      authProfiles: profiles,
      stubContract,
      strictDrift: true,
      timeoutMs: suite.execution.acceptance.timeoutMs,
      concurrency: 1,
    },
  );
  assert.deepEqual(journey.filter(failed), []);
  const houseIds = new Set();
  for (const { id: journeyId } of journeys) {
    const step = (name) =>
      journey.find(
        (result) => result.flow === journeyId && result.name === name,
      );
    const value = (name, field) =>
      step(name).assertions.find(
        ({ path }) => path === `jsonpath.$[${JSON.stringify(field)}]`,
      ).actual;
    const houseId = value('house-lifecycle#register-house', 'id');
    assert.notEqual(houseId, fixture.values.id);
    assert.equal(value('design-bidding#read-house', 'id'), houseId);
    assert.equal(value('design-bidding#open-brief', 'house_id'), houseId);
    assert.equal(value('renovation-delivery#sign', 'house_id'), houseId);
    const housePath = `/houses/${houseId}`;
    const brief = step('design-bidding#open-brief');
    assert.equal(brief.method, 'POST');
    assert.equal(new URL(brief.url).pathname, `${housePath}/design-briefs`);

    const house = await fetch(`${target}${housePath}`);
    assert.equal(house.status, 200);
    assert.equal(
      (await house.json())._links['ev:child-design-briefs'].href,
      `${housePath}/design-briefs`,
    );
    const etag = house.headers.get('etag');
    assert.match(etag, /^"[^"\s]+"$/);
    for (const [method, body] of [
      ['POST', { drawing_code: 'second', layout: '三室一厅' }],
      ['PATCH', { layout: '三室一厅' }],
      ['PUT', { layout: '三室一厅' }],
      ['DELETE', undefined],
    ]) {
      const response = await fetch(`${target}${housePath}/floor-plan`, {
        method,
        headers: {
          authorization: `Bearer ${profiles.primary[roleIds['role.bidding-owner']].token}`,
          'if-match': etag,
          ...(body && { 'content-type': 'application/json' }),
        },
        ...(body && { body: JSON.stringify(body) }),
      });
      assert.equal(response.status, 403);
      assert.equal((await response.json()).code, 'role.forbidden');
    }
    const cached = await fetch(`${target}${housePath}`, {
      headers: { 'if-none-match': etag },
    });
    assert.equal(cached.status, 304);
    assert.equal(await cached.text(), '');
    houseIds.add(houseId);
  }
  assert.equal(houseIds.size, journeys.length);
  console.log(
    `PASS: property → design bidding → renovation (${journey.length} HTTP steps)`,
  );
} finally {
  await new Promise((resolve) => server.close(resolve));
}
