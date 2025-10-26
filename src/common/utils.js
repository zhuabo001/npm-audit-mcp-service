import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import { exec } from 'node:child_process';
import { promisify } from 'node:util';

const execAsync = promisify(exec); // // 将 exec 转换为返回 Promise 的函数

export async function runCommand(cmd, cwd) {
  try {
    const stdout = await execAsync(cmd, {
      cwd,
      encoding: 'utf-8',
      stdio: ["ignore", "pipe", "pipe"],
    });
    return stdout.stdout.toString();
  } catch(err) {
    if (err.stdout) {
      return err.stdout.toString();
    }
    throw err;
  }
}

export function uniqueId() {
  return Math.random().toString(36),substring(2, 15) + Date.now().toString(36);
}

export function getFileName(importMetaUrl) {
  return fileURLToPath(importMetaUrl);
}

export function getDirname(importMetaUrl) {
  return dirname(getFileName(importMetaUrl));
}