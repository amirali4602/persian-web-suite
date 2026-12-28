import { spawn } from "node:child_process";

const applications = ["restaurant", "cafe", "bookstore", "fashion", "events"];
const processes = [];
const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";
let shuttingDown = false;

function stopAll(exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const child of processes) {
    if (!child.killed) child.kill("SIGTERM");
  }
  setTimeout(() => process.exit(exitCode), 300);
}

for (const app of applications) {
  for (const part of ["backend", "frontend"]) {
    const script = part === "backend" ? "start" : "dev";
    const childEnv = { ...process.env };
    if (["fashion", "events"].includes(app) && childEnv.DATABASE_URL) {
      childEnv.DATABASE_URL = childEnv.DATABASE_URL.replace(/schema=[^&]+/, "schema=" + app);
    }
    const child = spawn(npmCommand, ["run", script], {
      cwd: new URL(`../apps/${app}/${part}/`, import.meta.url),
      stdio: ["ignore", "pipe", "pipe"],
      shell: process.platform === "win32",
      env: childEnv
    });
    processes.push(child);
    const label = `[${app}:${part}]`;
    child.stdout.on("data", (chunk) => process.stdout.write(label + " " + chunk));
    child.stderr.on("data", (chunk) => process.stderr.write(label + " " + chunk));
    child.on("error", (error) => {
      process.stderr.write(label + " " + error.message + "\n");
      stopAll(1);
    });
    child.on("exit", (code) => {
      if (!shuttingDown && code !== 0) {
        process.stderr.write(label + ` exited with code ${code ?? "unknown"}\n`);
        stopAll(code || 1);
      }
    });
  }
}

console.log("Started all five frontends and APIs. Press Ctrl+C to stop all ten processes.");
process.on("SIGINT", () => stopAll(0));
process.on("SIGTERM", () => stopAll(0));
