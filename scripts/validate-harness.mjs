import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = join(fileURLToPath(new URL(".", import.meta.url)), "..");

const requiredFiles = [
  "AGENTS.md",
  "README.md",
  "docs/INDEX.md",
  "docs/PRODUCT.md",
  "docs/ARCHITECTURE.md",
  "docs/DESIGN.md",
  "docs/TESTING.md",
  "docs/QUALITY.md",
  "docs/SECURITY_AND_PRIVACY.md",
  "docs/HARNESS.md",
  "docs/DECISIONS.md",
  "docs/TECH_DEBT.md",
  "docs/specs/INDEX.md",
  "docs/specs/0001-project-harness.md",
  "docs/specs/template.md",
  "docs/plans/INDEX.md",
  "docs/plans/template.md",
  "docs/adrs/template.md",
  "package.json",
  "Makefile",
  "src/main.tsx",
  "src/app/App.tsx",
  "tests/e2e/tablet-smoke.spec.ts",
];

const requiredScripts = [
  "dev",
  "preview",
  "build",
  "typecheck",
  "lint",
  "format",
  "format:check",
  "test",
  "test:e2e",
  "validate:harness",
  "validate",
];

const bannedPlaceholders = ["todo: fill this in", "lorem ipsum", "changeme"];
const failures = [];

function readProjectFile(relativePath) {
  return readFileSync(join(rootDir, relativePath), "utf8");
}

for (const filePath of requiredFiles) {
  if (!existsSync(join(rootDir, filePath))) {
    failures.push(`Missing required file: ${filePath}`);
  }
}

if (existsSync(join(rootDir, "AGENTS.md"))) {
  const agentsLineCount = readProjectFile("AGENTS.md").trimEnd().split("\n").length;
  if (agentsLineCount > 100) {
    failures.push(`AGENTS.md should stay under 100 lines; found ${agentsLineCount}`);
  }
}

if (existsSync(join(rootDir, "package.json"))) {
  const packageJson = JSON.parse(readProjectFile("package.json"));
  for (const scriptName of requiredScripts) {
    if (!packageJson.scripts?.[scriptName]) {
      failures.push(`Missing package script: ${scriptName}`);
    }
  }

  if (!packageJson.devDependencies?.oxlint) {
    failures.push("Oxlint must be present as a dev dependency.");
  }

  if (!packageJson.devDependencies?.oxfmt) {
    failures.push("Oxfmt must be present as a dev dependency.");
  }

  if (packageJson.devDependencies?.eslint) {
    failures.push("ESLint is not part of this harness; use Oxlint.");
  }

  if (packageJson.devDependencies?.prettier) {
    failures.push("Prettier is not part of this harness; use Oxfmt.");
  }
}

for (const filePath of requiredFiles.filter((path) => path.endsWith(".md"))) {
  if (!existsSync(join(rootDir, filePath))) {
    continue;
  }

  const lowerContent = readProjectFile(filePath).toLowerCase();
  for (const placeholder of bannedPlaceholders) {
    if (lowerContent.includes(placeholder)) {
      failures.push(`Placeholder text "${placeholder}" found in ${filePath}`);
    }
  }
}

if (failures.length > 0) {
  console.error("Harness validation failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log("Harness validation passed.");
