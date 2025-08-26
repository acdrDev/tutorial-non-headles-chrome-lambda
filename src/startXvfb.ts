import { spawn } from "child_process";

async function startXvfb() {
  return new Promise((resolve, reject) => {
    const xvfb = spawn('Xvfb', [':99', '-screen', '0', '1280x720x24'], {
      detached: true,
      stdio: 'ignore',
    });

    xvfb.on('error', (err) => {
      reject(err);
    });

    process.env.DISPLAY = ':99';
    resolve(true);
  });
}

export default startXvfb