const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const { spawn } = require('node:child_process');
const net = require('node:net');

function freePort() {
  return new Promise((resolve, reject) => {
    const probe = net.createServer();
    probe.listen(0, '127.0.0.1', () => {
      const { port } = probe.address();
      probe.close((error) => (error ? reject(error) : resolve(port)));
    });
  });
}

function startServer(env) {
  const proc = spawn(process.execPath, ['server.js'], {
    env: { ...process.env, ...env },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  return proc;
}

async function stop(proc) {
  if (!proc || proc.exitCode !== null) return;
  proc.kill();
  await new Promise((resolve) => proc.once('exit', resolve));
}

async function waitForStatus(base, proc) {
  const started = Date.now();
  let last = '';
  while (Date.now() - started < 5000) {
    if (proc.exitCode !== null) throw new Error('server exited: ' + last);
    try {
      const response = await fetch(base + '/');
      if (response.status === 401 || response.status === 200) return;
    } catch (error) {
      last = error.message;
    }
    await new Promise((resolve) => setTimeout(resolve, 40));
  }
  throw new Error('startup timeout');
}

test('authentication protects pages, API and assets', async () => {
  const port = await freePort();
  const user = 'user-' + crypto.randomBytes(6).toString('hex');
  const pass = 'pass-' + crypto.randomBytes(8).toString('hex');
  const proc = startServer({ PORT: String(port), LEARNING_AUTH_USER: user, LEARNING_AUTH_PASSWORD: pass });
  try {
    const base = `http://127.0.0.1:${port}`;
    await waitForStatus(base, proc);
    const ok = 'Basic ' + Buffer.from(`${user}:${pass}`).toString('base64');
    const bad = 'Basic ' + Buffer.from(`${user}:incorrect`).toString('base64');
    for (const endpoint of ['/', '/api/docs', '/web/app.js', '/api/article?file=docs/principles.md']) {
      const anonymous = await fetch(base + endpoint);
      assert.equal(anonymous.status, 401);
      assert.equal(await anonymous.text(), '请登录后访问');
      assert.equal((await fetch(base + endpoint, { headers: { Authorization: bad } })).status, 401);
      assert.equal((await fetch(base + endpoint, { headers: { Authorization: ok } })).status, 200);
    }
  } finally {
    await stop(proc);
  }
});

test('server refuses to start without credentials', async () => {
  const env = { ...process.env };
  delete env.LEARNING_AUTH_USER;
  delete env.LEARNING_AUTH_PASSWORD;
  const proc = spawn(process.execPath, ['server.js'], { env, stdio: ['ignore', 'pipe', 'pipe'] });
  const stderr = [];
  proc.stderr.on('data', (chunk) => stderr.push(chunk));
  const code = await new Promise((resolve) => proc.once('exit', resolve));
  assert.equal(code, 1);
  assert.match(Buffer.concat(stderr).toString(), /LEARNING_AUTH_USER/);
});

test('server source does not embed an account or password', () => {
  const bundled = ['server.js', 'lib/catalog.js', 'lib/render.js', 'web/app.js', 'web/index.html']
    .map((file) => fs.readFileSync(file, 'utf8'))
    .join('\n');
  assert.doesNotMatch(bundled, /LEARNING_AUTH_(USER|PASSWORD)\s*=\s*['"][^'"]+['"]/);
  assert.doesNotMatch(bundled, /password\s*[:=]\s*['"][^'"]+['"]/i);
  assert.match(fs.readFileSync('server.js', 'utf8'), /process\.env\.LEARNING_AUTH_USER/);
  assert.match(fs.readFileSync('server.js', 'utf8'), /process\.env\.LEARNING_AUTH_PASSWORD/);
});
