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
    // Use the stable start command for APIs; Node --watch can race its own
    // restart and briefly leave the API port occupied during parallel smoke tests.
    const script = part === "backend" ? "start" : "dev";
    const childEnv = { ...process.env };
    // The browser workflow supplies the bookstore URL for its existing checkout test.
    // Give Pooshak its own isolated schema instead of accidentally pointing its API
    // at the bookstore schema when all ten processes start together.
    if (app === "fashion" && childEnv.DATABASE_URL) {
      childEnv.DATABASE_URL = childEnv.DATABASE_URL.replace(/schema=[^&]+/, "schema=fashion");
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
