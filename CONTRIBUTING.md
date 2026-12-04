# Contributing to Alien Protocol

Thanks for your interest. This project is open-source and community-driven.

## Ground rules

- **Open an issue first** for new features or protocol changes. Discuss the approach before writing code.
- **Keep PRs small.** One change per PR, with a clear description of the contract behavior changed and the tests performed.
- **Never commit secrets** — keys, `.env` values, or deploy identities.
- **Match the existing style.** Rust follows workspace `rustfmt` and Clippy; the frontend follows the repo's Prettier config.

## Setup

```bash
git clone https://github.com/Alien-Protocol/Alien_Protocol.git
cd Alien_Protocol
npm ci
rustup target add wasm32v1-none
npm run doctor
```

Requires Node 22+, Rust (pinned via `rust-toolchain.toml`), and the Stellar CLI.

## Before you open a PR

All checks must pass locally:

```bash
npm run contracts:fmt
npm run contracts:lint
npm run contracts:build
npm test
npm run contracts:test:wasm
```

If your change touches the frontend, also run:

```bash
npm run build
npm run typecheck
```

## Guidelines by area

- **Contracts** — include native tests for every behavioral change. Cross-contract changes need integration coverage (see `contracts/*/src/tests/`).
- **Oracle** — price and freshness logic is fail-closed. Cover stale, future, and malformed inputs.
- **Frontend** — do not hand-edit `src/contracts/generated/`; regenerate with `npm run contracts:generate`.
- **Docs** — keep `README.md`, `docs/arch.md`, and `docs/contract.md` consistent with actual behavior.

## Commit messages

Use a short imperative subject line, e.g. `fix(vault): reject withdrawal when health factor falls below threshold`. Reference the issue number in the body.

## Security issues

Do not open a public issue for vulnerabilities. Follow [SECURITY.md](SECURITY.md) for private reporting.

## License

By contributing, you agree your work is licensed under [Apache 2.0](LICENSE).
