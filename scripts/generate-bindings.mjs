import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const names = ["collateral-vault", "lending-pool", "oracle-adapter", "liquidation-engine", "deployment-factory"];
const temporary = mkdtempSync(join(tmpdir(), "alien-bindings-"));
try {
  // Generate all packages before replacing any frontend source files.
  for (const name of names) {
    execFileSync("stellar", ["contract", "bindings", "typescript", "--wasm",
      join(root, "target/wasm32v1-none/release", `${name.replaceAll("-", "_")}.wasm`),
      "--output-dir", join(temporary, name)], { stdio: "inherit" });
  }
  for (const name of names) {
    const output = join(root, "src/contracts/generated", name);
    mkdirSync(join(output, "src"), { recursive: true });
    writeFileSync(join(output, "src/index.ts"), readFileSync(join(temporary, name, "src/index.ts")));
    writeFileSync(join(output, "index.ts"), 'export * from "./src/index.js";\n');
  }
} finally {
  rmSync(temporary, { recursive: true, force: true });
}
