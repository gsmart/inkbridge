import { existsSync, copyFileSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const rootDir = process.cwd();
const frontendDir = join(rootDir, "frontend");
const backendDir = join(rootDir, "backend");
const venvDir = join(backendDir, ".venv");
const isWindows = process.platform === "win32";
const withPaddleOcr = process.argv.includes("--with-paddleocr");

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: options.cwd ?? rootDir,
    stdio: "inherit",
    shell: isWindows,
  });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

function findPython() {
  const candidates = isWindows
    ? [
        ["py", ["-3"]],
        ["python", []],
        ["python3", []],
      ]
    : [
        ["python3", []],
        ["python", []],
      ];

  for (const [command, prefixArgs] of candidates) {
    const result = spawnSync(command, [...prefixArgs, "--version"], {
      stdio: "ignore",
      shell: isWindows,
    });

    if (result.status === 0) {
      return { command, prefixArgs };
    }
  }

  console.error("Python 3 was not found. Install Python 3 and rerun npm run setup.");
  process.exit(1);
}

function backendPythonPath() {
  return isWindows
    ? join(venvDir, "Scripts", "python.exe")
    : join(venvDir, "bin", "python");
}

function ensureBackendEnv() {
  const envPath = join(backendDir, ".env");
  const examplePath = join(backendDir, ".env.example");

  if (!existsSync(envPath) && existsSync(examplePath)) {
    copyFileSync(examplePath, envPath);
    console.log("Created backend/.env from backend/.env.example");
  }
}

const python = findPython();

console.log("Installing frontend dependencies...");
run("npm", ["install"], { cwd: frontendDir });

if (!existsSync(venvDir)) {
  console.log("Creating backend virtual environment...");
  run(python.command, [...python.prefixArgs, "-m", "venv", ".venv"], {
    cwd: backendDir,
  });
}

const backendPython = backendPythonPath();

console.log("Installing backend dependencies...");
run(backendPython, ["-m", "pip", "install", "-r", "requirements.txt"], {
  cwd: backendDir,
});

if (withPaddleOcr) {
  console.log("Installing optional PaddleOCR dependencies...");
  run(backendPython, ["-m", "pip", "install", "-r", "requirements-paddleocr.txt"], {
    cwd: backendDir,
  });
  run(
    backendPython,
    [
      "-m",
      "pip",
      "install",
      "paddlepaddle==3.2.0",
      "-i",
      "https://www.paddlepaddle.org.cn/packages/stable/cpu/",
    ],
    { cwd: backendDir },
  );
}

ensureBackendEnv();

console.log("InkBridge setup complete.");
