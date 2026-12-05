import assert from "node:assert/strict";
import { test } from "node:test";
import { Networks, StrKey } from "@stellar/stellar-sdk";
import { resolveDeployment } from "../src/contracts/deployment";
import { protocol } from "../src/lib/stellar/server/protocol";

const id = StrKey.encodeContract(Buffer.alloc(32, 7));

test("contract IDs resolve from the selected Caatinga artifacts", () => {
  const overrideId = StrKey.encodeContract(Buffer.alloc(32, 9));
  const artifacts = {
    networks: {
      testnet: { contracts: { "lending-pool": { contractId: id } } },
      mainnet: {
        contracts: { "lending-pool": { contractId: StrKey.encodeContract(Buffer.alloc(32, 8)) } },
      },
    },
  };
  const resolved = resolveDeployment({}, artifacts);
  assert.equal(resolved.contracts["lending-pool"], id);
  assert.equal(
    resolveDeployment({ LENDING_POOL_ID: overrideId }, artifacts).contracts["lending-pool"],
    overrideId,
  );
  assert.equal(
    resolveDeployment({ LENDING_POOL_ID: "  " }, artifacts).contracts["lending-pool"],
    id,
  );
  assert.deepEqual(resolveDeployment({}, { networks: {} }).contracts, {});
  assert.equal(resolved.networkPassphrase, Networks.TESTNET);
  assert.equal(
    resolveDeployment({ NEXT_PUBLIC_CAATINGA_NETWORK: "mainnet" }, artifacts).contracts[
      "lending-pool"
    ],
    artifacts.networks.mainnet.contracts["lending-pool"].contractId,
  );
  assert.equal(
    resolveDeployment({ NEXT_PUBLIC_CAATINGA_NETWORK: "mainnet" }).networkPassphrase,
    Networks.PUBLIC,
  );
  assert.throws(
    () =>
      resolveDeployment({
        NEXT_PUBLIC_CAATINGA_NETWORK: "mainnet",
        STELLAR_NETWORK_PASSPHRASE: Networks.TESTNET,
      }),
    /do not match/,
  );
});

test("generated write arguments remain compatible with the WebApp transaction adapter", () => {
  const deployment = protocol({});
  const signatures = {
    "collateral-vault": {
      deposit: ["user", "asset", "amount"],
      withdraw: ["user", "asset", "amount"],
    },
    "lending-pool": {
      supply: ["user", "amount"],
      withdraw_liquidity: ["user", "amount"],
      borrow: ["user", "asset", "amount"],
      repay: ["user", "asset", "amount"],
    },
  };
  for (const [name, methods] of Object.entries(signatures)) {
    for (const [method, args] of Object.entries(methods)) {
      const entry = deployment.contracts
        .find((c) => c.name === name)
        ?.methods.find((m) => m.method === method);
      assert.ok(entry, `Missing ${name}.${method}: update the integration adapter`);
      assert.equal(entry.action, "prepare");
      assert.deepEqual(
        Object.keys(entry.args),
        args,
        `Changed ${name}.${method}: update the integration adapter`,
      );
      assert.equal(entry.args.amount, "i128");
      assert.equal(entry.args.user, "address");
    }
  }
});

test("all snapshot reads exist in generated clients after regeneration", () => {
  const required = {
    "collateral-vault": [
      "get_all_positions",
      "is_supported_asset",
      "get_asset_config",
      "get_collateral_value",
      "get_health_factor",
      "is_withdrawal_safe",
      "is_operation_paused",
    ],
    "lending-pool": [
      "get_borrow_asset",
      "get_user_supply",
      "get_debt",
      "get_total_supply",
      "get_total_borrowed",
      "get_available_liquidity",
      "get_utilization_bps",
      "get_interest_rate_bps",
      "calculate_limit",
      "is_operation_paused",
    ],
    "oracle-adapter": [
      "get_price",
      "get_display_price",
      "get_price_sources",
      "is_price_fresh",
      "get_staleness_threshold",
    ],
  };
  const deployment = protocol({});
  for (const [name, methods] of Object.entries(required)) {
    const client = deployment.contracts.find((c) => c.name === name);
    for (const method of methods)
      assert.ok(
        client?.methods.some((m) => m.method === method && m.action === "read"),
        `Missing ${name}.${method}`,
      );
  }
});
