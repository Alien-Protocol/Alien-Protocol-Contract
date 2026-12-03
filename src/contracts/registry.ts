// Stable integration boundary. Caatinga owns only the generated directories.
import * as vault from "./generated/collateral-vault/src";
import * as pool from "./generated/lending-pool/src";
import * as oracle from "./generated/oracle-adapter/src";
import * as liquidation from "./generated/liquidation-engine/src";
import * as factory from "./generated/deployment-factory/src";

export const protocolBindings = {
  "collateral-vault": vault,
  "lending-pool": pool,
  "oracle-adapter": oracle,
  "liquidation-engine": liquidation,
  "deployment-factory": factory,
} as const;
export type ProtocolContract = keyof typeof protocolBindings;
