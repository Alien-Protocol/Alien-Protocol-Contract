import { execFileSync } from "node:child_process";
import {
  mkdtempSync,
  mkdirSync,
  existsSync,
  readFileSync,
  cpSync,
  writeFileSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const names = [
  "collateral-vault",
  "lending-pool",
  "oracle-adapter",
  "liquidation-engine",
  "deployment-factory",
];
const temporary = mkdtempSync(join(tmpdir(), "alien-bindings-"));
try {
  // Generate all packages before replacing any frontend source files.
  for (const name of names) {
    execFileSync(
      process.execPath,
      [
        join(root, "node_modules/@stellar/stellar-sdk/bin/stellar-js"),
        "generate",
        "--wasm",
        join(root, "target/wasm32v1-none/release", `${name.replaceAll("-", "_")}.wasm`),
        "--output-dir",
        join(temporary, name),
        "--contract-name",
        name,
      ],
      { stdio: "inherit" },
    );
  }
  // Match Caatinga 3.14's normalization of Stellar SDK-generated bindings.
  // SDK 17 emits error constants used as types but omits their interfaces.
  for (const name of names) {
    const typesPath = join(temporary, name, "src/types.ts");
    if (existsSync(typesPath)) {
      const types = readFileSync(typesPath, "utf8");
      writeFileSync(
        typesPath,
        types.replace(/export const (\w+) = \{[\s\S]*?\n\}/g, (block, errorName) =>
          types.includes(`export interface ${errorName} {`)
            ? block
            : `${block}\n\nexport interface ${errorName} {\n  message: string;\n}`,
        ),
      );
    }
    const entry = join(temporary, name, "src/index.ts");
    writeFileSync(
      join(temporary, name, "src/polyfills.ts"),
      'import { Buffer } from "buffer";\nif (typeof globalThis.Buffer === "undefined") globalThis.Buffer = Buffer;\n',
    );
    writeFileSync(entry, 'import "./polyfills.js";\n' + readFileSync(entry, "utf8"));
  }
  for (const name of names) {
    const output = join(root, "src/contracts/generated", name);
    mkdirSync(join(output, "src"), { recursive: true });
    rmSync(join(output, "src"), { recursive: true, force: true });
    cpSync(join(temporary, name, "src"), join(output, "src"), { recursive: true });
    // Local WASM generation cannot attest to an on-chain deployment.
    rmSync(join(output, ".caatinga-bindings.json"), { force: true });
    writeFileSync(join(output, "index.ts"), 'export * from "./src/index.js";\n');
  }
} finally {
  rmSync(temporary, { recursive: true, force: true });
}
