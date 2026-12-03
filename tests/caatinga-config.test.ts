import assert from "node:assert/strict";
import { test } from "node:test";
import { CaatingaConfigSchema, resolveDeployOrder } from "@caatinga/core";
import input from "../caatinga.config";
const config = CaatingaConfigSchema.parse(input);

test("Caatinga deploys dependencies before consumers without a cyclic deployment graph", () => {
  const order = resolveDeployOrder({ contracts: config.contracts, includeDependencies: true });
  assert.equal(order.length, 5);
  for (const [name, entry] of Object.entries(config.contracts)) {
    for (const dependency of entry.dependsOn)
      assert.ok(order.indexOf(dependency) < order.indexOf(name));
  }
});

test("wiring resolves every protocol address from Caatinga artifacts", () => {
  const expected = {
    "collateral-vault": {
      lending_pool: "lending-pool",
      oracle: "oracle-adapter",
      liquidation_engine: "liquidation-engine",
    },
    "lending-pool": { vault: "collateral-vault", oracle: "oracle-adapter" },
    "liquidation-engine": {
      vault: "collateral-vault",
      pool: "lending-pool",
      oracle: "oracle-adapter",
    },
  };
  assert.equal(config.postDeploy?.length, 4);
  for (const [name, references] of Object.entries(expected)) {
    const hook = config.postDeploy?.find((hook) => hook.contract === name);
    assert.ok(hook);
    assert.equal(hook.method, "initialize");
    assert.equal(hook.args.admin, "${source.address}");
    for (const [arg, dependency] of Object.entries(references)) {
      assert.equal(hook.args[arg], "\\${contracts." + dependency + ".contractId}");
    }
  }
});

test("smoke checks verify identities and wiring, not just reachability", () => {
  assert.equal(config.smoke?.reads?.length, 15);
  for (const read of config.smoke?.reads || []) assert.equal(typeof read.expect, "string");
  assert.equal(config.smoke?.reads?.filter((read) => read.method === "get_admin").length, 4);
});
