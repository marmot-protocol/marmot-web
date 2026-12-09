# Documentation

> MDK 0.23.0 · [Read on Marmot](https://marmot.build/docs/) · [Version-pinned source](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/README.md)

## MDK — Marmot Development Kit

MDK is the Rust implementation of [Marmot](https://github.com/marmot-protocol/marmot), an end-to-end encrypted group messaging protocol built on [MLS (RFC 9420)](https://www.rfc-editor.org/rfc/rfc9420) with Nostr identity. It powers White Noise: the protocol engine, encrypted storage, Nostr transport, the app runtime behind the mobile bindings, the `wn` command-line app, and the `wn-agent` connector that brings AI agents into encrypted chats.

The protocol specification lives in [marmot-protocol/marmot](https://github.com/marmot-protocol/marmot). This repository holds the implementation, its architecture notes, conformance tests, formal models, and release tooling.

## Contents

*   [Find your way](https://marmot.build/docs/#find-your-way)
*   [Chat with an AI agent](https://marmot.build/docs/#chat-with-an-ai-agent)
*   [The `wn` command-line app](https://marmot.build/docs/#the-wn-command-line-app)
*   [Build an app on MDK](https://marmot.build/docs/#build-an-app-on-mdk)
*   [How MDK is built](https://marmot.build/docs/#how-mdk-is-built)
*   [How convergence works](https://marmot.build/docs/#how-convergence-works)
*   [Crate map](https://marmot.build/docs/#crate-map)
*   [Development](https://marmot.build/docs/#development)
*   [Releases](https://marmot.build/docs/#releases)
*   [License](https://marmot.build/docs/#license)

## Find your way

| I want to… | Start here |
| --- | --- |
| Talk to Hermes, OpenClaw, Claude Code, Codex, OpenCode, Pi, or Goose from White Noise | [White Noise + Agents quickstart](https://marmot.build/docs/agents.html) |
| Write your own bot or client against `wn-agent` | [Build your own client](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/integrations/custom-client.md) |
| Use White Noise from a terminal (CLI, daemon) | [`wn` guide](https://marmot.build/docs/cli.html) |
| Integrate MDK into an iOS, macOS, or Android app | [MarmotKit integration guide](https://marmot.build/docs/native-apps.html) |
| Integrate from C or another raw-FFI host | [C ABI guide](https://marmot.build/docs/c-interface.html) |
| Upgrade an app to a new MDK release | [Version upgrade guides](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/docs/integration/README.md) |
| Understand the Marmot protocol | [Marmot specification](https://github.com/marmot-protocol/marmot) |
| Understand MDK's architecture | [Architecture index](https://marmot.build/docs/architecture.html) |
| Understand how clients agree on group state | [How convergence works](https://marmot.build/docs/#how-convergence-works) |
| Contribute code | [Development](https://marmot.build/docs/#development) |
| Cut a release | [Release guide](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/release.md) |

## Chat with an AI agent

`wn-agent` gives an agent runtime its own White Noise identity and bridges encrypted Marmot chats to it over a local control socket (same-user by default, optional bearer token). You invite the agent from White Noise on your phone like any other contact; only accounts you allowlist can invite or message it.

| Runtime | Connector | Docs |
| --- | --- | --- |
| Hermes | Gateway plugin | [integrations/hermes](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/integrations/hermes/marmot/README.md) |
| OpenClaw | Channel plugin | [integrations/openclaw](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/integrations/openclaw/marmot/README.md) |
| Claude Code | Terminal harness | [integrations/claude](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/integrations/claude/marmot/README.md) |
| Codex | Terminal harness | [integrations/codex](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/integrations/codex/marmot/README.md) |
| OpenCode | Terminal harness | [integrations/opencode](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/integrations/opencode/marmot/README.md) |
| Pi | Terminal harness | [integrations/pi](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/integrations/pi/marmot/README.md) |
| Goose | Terminal harness | [integrations/goose](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/integrations/goose/marmot/README.md) |
| Your own client | `wn-agent` only | [Build your own client](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/integrations/custom-client.md) |

The [quickstart](https://marmot.build/docs/agents.html) installs a checksum-verified release on macOS or Linux and gets you to a first encrypted chat. For how connectors share one machine, identities, and allowlists, see [How the connectors fit together](https://marmot.build/docs/agents.html#how-the-connectors-fit-together). The connector daemon itself is documented in [`crates/agent-connector`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/agent-connector/README.md).

## The `wn` command-line app

`wn` manages accounts, relays, KeyPackages, chats, groups, and messages. `wnd` is the background daemon that keeps accounts synced and serves the CLI. Install both from a checkout:

```sh
cargo install --path crates/cli --locked --bins
```

The [`wn` guide](https://marmot.build/docs/cli.html) covers configuration, a two-account quick start against local relays, the full command map, the daemon, and JSON output for scripting. Every build can [link and list account devices](https://marmot.build/docs/cli.html#device-linking) through `wn devices` and a persistent `wnd`. The explicit `wn devices link reset --confirm` action discards only the local hidden device-group copy before fresh code pairing; ordinary chat data and credentials survive, while admission and membership limits still apply. `WN_DEVICE_GROUPS=0` turns it off.

## Build an app on MDK

Apps embed MDK through the multi-account app runtime ([`marmot-app`](https://marmot.build/docs/rust-runtime.html)), exposed as:

*   **MarmotKit** — UniFFI bindings for Swift (iOS, macOS) and Kotlin (Android). Start with the [integration guide](https://marmot.build/docs/native-apps.html), then the [method guide](https://marmot.build/docs/native-api.html) and [distribution notes](https://marmot.build/docs/distribution.html). Every constructor opens with [device groups](https://marmot.build/docs/native-apps.html#device-groups) on.
*   **Marmot C** — a C ABI over the same runtime, with ownership and blocking-call rules in the [C guide](https://marmot.build/docs/c-interface.html) and every symbol in its [API guide](https://marmot.build/docs/c-api.html).

For unreleased signatures, download `binding-references-*` from the relevant [CI run](https://github.com/marmot-protocol/mdk/actions/workflows/ci.yml). Unpack it into `crates/` in a checkout of that run's commit so the source links work. Tagged C release bundles ship both references under `references/`. To generate both locally, install cbindgen 0.29.4 and run `just binding-docs-gate`.

Each release ships a concise [release note](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/docs/release/) and a detailed [upgrade guide](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/docs/integration/README.md) with required changes, new defaults, and optional features. The latest is [0.22.0 → 0.23.0](https://marmot.build/docs/upgrading.html); read every intervening guide when skipping releases. Read docs at the tag matching your binaries — `master` may describe unreleased APIs.

## How MDK is built

MDK separates the protocol engine from storage, transport, and application concerns so each can be tested, replaced, and reasoned about on its own:

```text
 apps (MarmotKit / C)    wn CLI · wnd          wn-agent ──► agent runtimes
            └────────────────┬─────┴──────────────┘
                     marmot-app        multi-account runtime, projections
                     marmot-session    account-device runtime over one encrypted session
                     cgka-engine       OpenMLS group state machine + commit convergence
                     storage-sqlite    SQLCipher persistence (one DB per account-device)

 transport-nostr                     the relay plane: shared relay sessions, delivery, directory fetches
 transport-nostr-peeler / -adapter   Nostr events ⇄ engine messages, relay I/O
 marmot-account                      account homes, signing keys, secret storage
```

*   The engine is generic over a storage trait and knows nothing about Nostr; transport code lives in the peeler and adapter.
*   Nostr plays three roles — identity, app message format, and (pluggable) transport. See [Nostr's role](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/docs/marmot-architecture/overview/nostr-role.md).
*   For the full picture, start with the [executive summary](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/docs/marmot-architecture/overview/executive-summary.md), [target architecture](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/docs/marmot-architecture/overview/target-architecture.md), and [protocol boundary](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/docs/marmot-architecture/overview/protocol-boundary.md), all linked from the [architecture index](https://marmot.build/docs/architecture.html).

## How convergence works

In Marmot, commits are the consensus log. Clients fetch from several relays, see messages in different orders, and may come back online holding commits from abandoned branches. Every honest client that receives the same valid messages must still land on the same epoch and group state. The engine — not relay order or timestamps — picks the canonical branch.

| To understand… | Read |
| --- | --- |
| The convergence model | [Distributed convergence](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/docs/marmot-architecture/distributed-convergence.md) |
| The engine's canonicalization contract | [Canonicalization contract](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/docs/marmot-architecture/cgka-engine-canonicalization-contract.md) |
| Temporal convergence and device-linking models | [Lifecycle models and implementation correspondence](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/formal/liveness/README.md) |
| How it is tested: scenarios, vectors, generated chaos, property tests | [Conformance simulator](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/cgka-conformance-simulator/README.md) |
| Multi-process and container campaigns | [Campaign runner](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/convergence-campaign-runner/README.md) |
| Formal proofs and how they map to Rust tests | [Convergence model](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/formal/tamarin/README.md), [pairing authentication](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/formal/pairing/README.md) |
| What the engine owns and leaves out | [`cgka-engine`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/cgka-engine/README.md) |

## Crate map

| Area | Crate | What it is |
| --- | --- | --- |
| Engine | [`cgka-engine`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/cgka-engine/README.md) | OpenMLS-backed group state machine and commit convergence |
|  | [`traits`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/traits/README.md) (`cgka-traits`) | Shared traits and cross-boundary types |
| Storage | [`storage-sqlite`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/storage-sqlite/README.md) | SQLCipher persistence for engine, session, and simulator |
|  | [`fs-private`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/fs-private/README.md) | Owner-only file, directory, and socket creation |
|  | [`media-store`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/media-store/README.md) | Encrypted per-file media store: file format and file lifecycle |
| Transport | [`transport-nostr-peeler`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/transport-nostr-peeler/README.md) | Nostr event ⇄ engine message boundary |
|  | [`transport-nostr-adapter`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/transport-nostr-adapter/README.md) | Relay I/O behind an injectable client |
|  | [`transport-nostr`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/transport-nostr/README.md) | The relay plane: per-account relay sessions, delivery and directory fetches |
| App | [`marmot-session`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/marmot-session/README.md) | Account-device runtime over an encrypted engine session: publish, routing, KeyPackages; [tests](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/marmot-session/README.md#tests) |
|  | [`marmot-account`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/marmot-account/README.md) | Account homes, signing keys, secret storage |
|  | [`marmot-pairing`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/marmot-pairing/README.md) | Device pairing: the code both screens show before a new device links (unreleased) |
|  | [`marmot-app`](https://marmot.build/docs/rust-runtime.html) | Multi-account app runtime, projections and host background controls used by every front end |
|  | [`marmot-app-tests`](https://marmot.build/docs/rust-runtime.html#run-the-tests) | marmot-app's integration tests, kept in their own package so the library's unit tests compile alongside the library |
|  | [`nostr-directory`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/nostr-directory/README.md) | Directory of other people's public Nostr data: lookups, search, KeyPackage resolution |
|  | [`marmot-observability`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/marmot-observability/README.md) | Diagnostics exporters: relay telemetry, product analytics and its consent state, audit delivery |
|  | [`marmot-markdown`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/marmot-markdown/README.md) | Odin CommonMark + Nostr parser with a Rust AST bridge |
|  | [`marmot-markdown-ast`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/marmot-markdown-ast/README.md) | Owned Markdown types and serde implementations; compiled alongside the native parser |
|  | [`marmot-forensics`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/marmot-forensics/README.md) | Append-only JSONL forensic audit schema |
| Bindings | [`marmot-uniffi`](https://marmot.build/docs/native-apps.html) | MarmotKit: Swift and Kotlin bindings; [native-host test recipe](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/marmot-uniffi/NATIVE-HOST-TESTS.md) |
|  | [`marmot-uniffi-macros`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/marmot-uniffi-macros/README.md) | Runs MarmotKit's async exports on its own Tokio runtime |
|  | [`marmot-c`](https://marmot.build/docs/c-interface.html) | C ABI bindings |
| Front ends | [`cli`](https://marmot.build/docs/cli.html) (`wn-cli`) | `wn` and `wnd` |
| Agents | [`agent-connector`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/agent-connector/README.md) | The `wn-agent` connector daemon and its `doctor` setup check |
|  | [`agent-control`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/agent-control/README.md) | Agent control protocol messages and framing |
|  | [`integrations/`](https://marmot.build/docs/agents.html) | Per-runtime plugins and terminal harnesses |
|  | [`terminal-harness`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/integrations/terminal-harness/README.md) | Shared runtime of the terminal-agent harnesses |
| Verification | [`cgka-conformance-simulator`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/cgka-conformance-simulator/README.md) | Multi-client scenarios, vectors, chaos, property tests |
|  | [`convergence-campaign-runner`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/convergence-campaign-runner/README.md) | Distributed container/VM campaigns |
|  | [`marmot-fuzz`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/fuzz/README.md) | Bounded parser fuzzing harnesses, synthetic corpora, and triage CLI |
|  | [`formal/tamarin`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/formal/tamarin/README.md) | Tamarin models for convergence and lifecycle |
|  | [`formal/pairing`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/formal/pairing/README.md) | Symbolic pairing authentication and Welcome binding |
| Build | [`workspace-hack`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/workspace-hack/README.md) | Generated: one feature set per third-party dependency across every build |

## Development

The toolchain is pinned in [`rust-toolchain.toml`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/rust-toolchain.toml); most tasks run through [`just`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/Justfile).

Builds that include `marmot-markdown` also require Odin `dev-2026-10`. Outside the Nix shell, use the shared installer, which verifies pinned release checksums before extraction:

```sh
bash scripts/install-odin.sh "$HOME/.local/share/mdk-odin"
export ODIN="$HOME/.local/share/mdk-odin/odin"
```

See the [Markdown crate](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/marmot-markdown/README.md#build-requirements) for the compiler pin and native ownership boundary. CI and the campaign/integration container builds install this toolchain automatically.

&lt;details> &lt;summary>Nix / NixOS (x86\_64 Linux)&lt;/summary>

From this checkout, enter the environment in [`flake.nix`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/flake.nix):

```bash
nix --extra-experimental-features 'nix-command flakes' develop
```

The FHS shell provides Clang, pkg-config, nextest, cargo-audit, cargo-hakari, cargo-llvm-cov, cbindgen, valgrind, Python with uv, Tamarin, Java for TLC and rustup. It also includes the pinned Odin compiler for `marmot-markdown`. Rustup reads the toolchain and required components from [`rust-toolchain.toml`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/rust-toolchain.toml). Cargo keeps its usual `target/` output directory; entering the shell deletes it once it passes 50 GB (set `MDK_TARGET_LIMIT_GB` to change the limit) unless a build or test is running from it. The packages are pinned by [`flake.lock`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/flake.lock) and [`flake.nix`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/flake.nix); no global `nix-ld` configuration is required.

For a single command, use the app entrypoint rather than `nix develop -c`, whose arguments the FHS shell hook does not forward:

```bash
nix --extra-experimental-features 'nix-command flakes' run . -- rustc --version
```

The relay recipes need a separate `docker compose` command, provided by rootless Podman with Docker compatibility. The FHS shell replaces the host's `/usr`, so clients installed in `/usr/bin` are unavailable inside it. Run relay recipes outside the shell on those hosts, or install the client through Nix on the host.

&lt;/details>

```sh
just fast-ci                         # formatting, static gates, CI's two clippy passes, pin & PQ tests
cargo test -p <crate>                # targeted tests for the crate you changed
just test-pq-ciphersuites-experimental # opt-in PQ multi-suite engine tests (#3974)
just ci                              # full local parity with GitHub CI (slow)
```

Team pull requests run a ~1-minute static gate (there is no merge queue): verified commit signatures, formatting, static/contract gates (the tracing audit among them), `cargo-audit`, and commit-trailer checks (enforcing `Local-Checks:`, `Local-Review:`, `Release-Impact:`, and `changelog.d/` consistency on every PR, plus `just dependents-nextest` on team fast PRs). External/fork pull requests, read-only org members, and `ci:full` / manual runs execute the full `ci.yml` matrix on GitHub-hosted runners: workspace clippy, WASM build, Android arm64-v8a cross-check, every workspace test with the `ci` nextest profile, the CLI and relay end-to-end suites, simulator lanes, C bindings, iOS clippy, Windows filesystem contracts, Tamarin, Hermes and installer checks. `Required CI` must pass before a change lands. Post-merge `Canary` verification runs continuously on `master` (bare-metal Linux Canary advances the protected `canary` branch; hourly `.github/workflows/canary.yml` runs the 6-shard full cross-platform matrix and conditional `bindings-profile.yml` under a serialized `macos-packaging` concurrency group whenever `master` moves). Master pushes run `ci.yml` only to refresh Rust dependency caches when `Cargo.lock`, a `Cargo.toml`, the toolchain pin, Cargo config or `ci.yml` changes.

Workspace test shards keep the runner's unused SDKs when at least 32 GiB is free; below that budget they reclaim SDK space before downloading the test archive. Builders still reclaim it unconditionally. Archive consumers verify the checksum and require the manifest's expanded size plus a 2 GiB disk reserve before extraction, regardless of whether cleanup ran.

To compare archive layouts before merge, run `gh workflow run ci.yml --ref <branch> -f archive_layout_experiment=true` on a branch at the exact revision under investigation. This also runs the normal manual CI suite. After merge, you can dispatch [Archive layout experiment](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/.github/workflows/archive-layout-experiment.yml) directly. The experiment builds once and compares fourteen full-archive `slice:14` consumers with two binary-local groups of seven slices, balanced by selected test counts, not measured duration. Download the one-day diagnostics: compare archive bytes and creation time, download/extraction time, and test-duration skew within each layout. Compare paired runs; do not add medians from unrelated jobs. Main CI defaults stay unchanged until measurements show an improvement without worse tail latency or lost coverage.

Add `ci:full` and re-run all jobs to run the full `ci.yml` matrix on a pull request; `ci:apple` adds the iOS clippy and MarmotKit native host checks in `ci.yml`. Complete Android and Apple candidate packaging does not run automatically on pull requests or `master` pushes; run `gh workflow run bindings-profile.yml --ref <branch>` when a change needs packaged candidate validation before merging, and the [daily RC workflow](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/release.md#daily-release-candidates) builds and validates the same packages from the verified `canary` branch tip. Existing nightly and weekly campaigns retain their wider coverage.

Common targeted runs:

```sh
cargo test -p cgka-engine
cargo test -p cgka-conformance-simulator                            # scenarios, vectors, property tests
cargo test -p cgka-conformance-simulator --features conformance-slow  # wider property-test run
just wasm-check                                                     # compile-check browser WASM libraries
just android-check                                                  # compile-check marmot-uniffi for Android arm64-v8a (needs NDK)
just tamarin                                                        # formal models
just flake-report                                                   # rank tests that failed an attempt in recent CI runs
just flake-stress <package> '<filter>' [count]                      # rerun a filter with no retries to prove a flake fix
just dependents-nextest [base]                                      # test changed crates and every crate depending on them
just test-timing-ratchet                                            # fail when test files gain sleeps or sub-second timeouts
just workspace-hack                                                 # regenerate the workspace-hack after a dependency or feature change
just prune-checkouts [--dry-run]                                    # remove merged ovnfs checkouts; clear merged worktrees' target/
just target-size-guard [--dry-run]                                  # delete target/ once it passes 50 GB (the dev shell runs it)
just pr-trailers-check                                              # validate Local-Checks, Local-Review, and Release-Impact trailers
just bisect-agent-contract                                          # run unit and synthetic-repo tests for the revert-only Bisect Agent
just rc-release-contract                                            # test 3-layer SemVer RC classifier, publisher, and promotion guards
just promote-rc <rc-version> [override-version]                     # promote a verified SemVer RC to a formal Stable cohort
```

The CLI's real-relay end-to-end tests need the local relay stack:

```sh
just relay-up
just e2e-test
just relay-down
```

Notes:

*   **Stack size.** [`.cargo/config.toml`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/.cargo/config.toml) sets `RUST_MIN_STACK=4194304` for Cargo-launched tests and debug binaries; unoptimized OpenMLS can overflow the default 2 MiB thread stack. Export the same value if you run a debug binary directly.
*   **WASM.** `just wasm-check` is a compile-only gate for `cgka-traits`, `cgka-engine`, and `transport-nostr-peeler` on `wasm32-unknown-unknown` (`rustup target add wasm32-unknown-unknown`; set `CC_wasm32_unknown_unknown` to a Clang with a wasm32 backend if needed). It does not claim browser support for storage, the runtime, bindings, or the CLI.
*   **Debug info and incremental builds.** Dev and test builds keep only line tables (file:line backtraces) for workspace crates, build dependencies at opt-level 1 without debug info, and skip incremental compilation, whose caches were most of a local `target/`. Build with `CARGO_PROFILE_DEV_DEBUG=full` when you need locals in a debugger, and with `CARGO_INCREMENTAL=1` for a tight edit-rebuild loop on one crate. The Nix shell also compresses linked line tables.
*   **Bindings libraries.** Test builds skip the bindings' staticlibs (and `marmot-c`'s cdylib); `marmot-uniffi` keeps its cdylib for the Swift smokes. Packaging scripts request `cargo rustc --lib --crate-type cdylib,staticlib,lib`.
*   **Workspace-hack.** Every crate takes the generated [`workspace-hack`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/workspace-hack/README.md) as a dev-dependency, so test builds of any subset of the workspace reuse the same third-party artifacts; library and release builds of selected packages (`-p`) are unaffected (a `--workspace` build without tests compiles the hack too; pass `--exclude workspace-hack` there). After changing a dependency or its features, run `just workspace-hack` and commit the result; the `Rust audit` CI job fails otherwise.
*   **Integration tests.** A crate's test files are modules of a few multi-module harnesses (`tests/<harness>/main.rs`), so each crate links its test stack a few times instead of once per file. Select a file with `cargo nextest run -p <crate> --test <harness> -E 'test(/^<file>::/)'`. A file whose tests need a process to themselves (a global allocator or tracing subscriber) or a dedicated CI lane stays a standalone `tests/<file>.rs`.
*   **Commits** must be cryptographically signed.

## Releases

MDK versions the whole workspace as one compatibility cohort and publishes separate artifact tracks from the same commit: the source snapshot (`v<version>`), the `wn-agent` connector (`wn-agent-v<version>`), MarmotKit bindings (`marmotkit-v<version>`), and the C bindings (`marmotc-v<version>`). The [release guide](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/release.md) is the checklist; per-release notes live in [`docs/release/`](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/docs/release/).

The root and crate `CHANGELOG.md` files list changes by release. Changes not yet released sit beside each one in `changelog.d/`, one Markdown file per change, so pull requests never edit the same changelog lines. The release PR folds them into `CHANGELOG.md` with `just changelog-release <version>`; `just changelog-gate` checks them.

SemVer Release Candidates such as `marmotkit-v0.20.0-rc.1` are built every day from the verified `canary` branch tip once `simulator-nightly`, `convergence-hardening`, and all three tracks pass, publishing `rc/latest.json` and `rc/signature_delta.json` on `rc-meta`. Promote a verified RC to a formal Stable cohort with `just promote-rc <rc-version>`. See [daily release candidates](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/release.md#daily-release-candidates).

## License

[MIT](https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/LICENSE).
