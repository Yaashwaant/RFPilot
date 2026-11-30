import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const venvUvicorn = path.join(rootDir, "apps/api/.venv/bin/uvicorn");
const uvicornBin = existsSync(venvUvicorn) ? venvUvicorn : "uvicorn";

const services = [
  {
    name: "api",
    color: "\x1b[36m", // cyan
    cmd: uvicornBin,
    args: ["app.main:app", "--app-dir", "apps/api", "--reload", "--port", "8000"],
  },
  {
    name: "web",
    color: "\x1b[32m", // green
    cmd: "npm",
    args: ["--prefix", "apps/web", "run", "dev"],
  },
  {
    name: "website",
    color: "\x1b[35m", // magenta
    cmd: "npm",
    args: ["--prefix", "apps/website", "run", "dev"],
  },
];

const reset = "\x1b[0m";
const children = [];
let shuttingDown = false;

function prefixOutput(stream, label, color, target) {
  let buffer = "";
  stream.on("data", (chunk) => {
    buffer += chunk.toString();
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      target.write(`${color}[${label}]${reset} ${line}\n`);
    }
  });
  stream.on("end", () => {
    if (buffer.length > 0) {
      target.write(`${color}[${label}]${reset} ${buffer}\n`);
    }
  });
}

function shutdown(exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const child of children) {
    if (!child.killed) {
      child.kill("SIGTERM");
    }
  }
  setTimeout(() => process.exit(exitCode), 300);
}

console.log(
  "\nStarting rfpBUDDY stack:\n" +
  "  • Website (Landing + Auth): http://localhost:3001\n" +
  "  • Product App (Workspace):  http://localhost:3000\n" +
  "  • FastAPI Backend:          http://localhost:8000\n"
);

for (const svc of services) {
  const childEnv = { ...process.env };
  if (svc.name === "api" && childEnv.DEBUG && !["true", "false", "1", "0"].includes(childEnv.DEBUG.toLowerCase())) {
    delete childEnv.DEBUG;
  }

  const child = spawn(svc.cmd, svc.args, {
    cwd: rootDir,
    stdio: ["ignore", "pipe", "pipe"],
    env: childEnv,
  });

  children.push(child);
  prefixOutput(child.stdout, svc.name, svc.color, process.stdout);
  prefixOutput(child.stderr, svc.name, svc.color, process.stderr);

  child.on("exit", (code) => {
    if (!shuttingDown && code !== 0 && code !== null) {
      console.error(`${svc.color}[${svc.name}]${reset} exited with code ${code}`);
      shutdown(code);
    }
  });
}

process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));
