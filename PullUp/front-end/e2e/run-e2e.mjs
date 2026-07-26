import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pullUpRoot = path.resolve(__dirname, '../..');
const composeFile = path.join(pullUpRoot, 'compose.e2e.yml');
const projectName = 'pullup-e2e';

function run(command, args, options = {}) {
  return new Promise((resolve) => {
    const child = spawn(command, args, {
      stdio: 'inherit',
      shell: true,
      ...options,
    });
    child.on('exit', (code, signal) => {
      resolve({ code: code ?? (signal ? 1 : 0), signal });
    });
  });
}

async function waitForUrl(url, { timeoutMs = 120_000, intervalMs = 2_000 } = {}) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok || res.status === 404) return;
    } catch {
      // not up yet
    }
    await new Promise((r) => setTimeout(r, intervalMs));
  }
  throw new Error(`Timed out waiting for ${url} after ${timeoutMs}ms`);
}

async function main() {
  console.log('Starting ephemeral e2e stack (pullup-e2e)...');
  const up = await run('docker', [
    'compose',
    '-f',
    composeFile,
    '-p',
    projectName,
    'up',
    '--build',
    '--wait',
    '-d',
  ]);

  if (up.code !== 0) {
    console.error(
      '\nFailed to start the ephemeral e2e stack.\n' +
        'Ports 5173/4000 may be busy — stop the dev stack first:\n' +
        '  cd PullUp && docker compose down\n',
    );
    process.exit(up.code);
  }

  let playwrightCode = 1;
  try {
    console.log('Waiting for frontend at http://localhost:5173 ...');
    await waitForUrl('http://localhost:5173');
    console.log('Running Playwright...');
    const pw = await run('npx', ['playwright', 'test'], {
      cwd: path.resolve(__dirname, '..'),
    });
    playwrightCode = pw.code;
  } catch (err) {
    console.error(err);
    playwrightCode = 1;
  } finally {
    console.log('Tearing down ephemeral e2e stack...');
    await run('docker', [
      'compose',
      '-f',
      composeFile,
      '-p',
      projectName,
      'down',
    ]);
  }

  process.exit(playwrightCode);
}

main();
