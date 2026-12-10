import{c as r,b as t,d as n,u as e,r as d,o as l}from"./app-BkYRI2Nv.js";const c="mdk",s="0.23.0",i="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/README.md",m=`<div id="mdk--marmot-development-kit" class="mm-source-title">MDK — Marmot Development Kit</div>
<p>MDK is the Rust implementation of <a href="https://github.com/marmot-protocol/marmot">Marmot</a>, an end-to-end encrypted group
messaging protocol built on <a href="https://www.rfc-editor.org/rfc/rfc9420">MLS (RFC 9420)</a> with Nostr identity. It powers
White Noise: the protocol engine, encrypted storage, Nostr transport, the app runtime behind the mobile bindings, the
<code>wn</code> command-line app, and the <code>wn-agent</code> connector that brings AI agents into encrypted chats.</p>
<p>The protocol specification lives in <a href="https://github.com/marmot-protocol/marmot">marmot-protocol/marmot</a>. This repository
holds the implementation, its architecture notes, conformance tests, formal models, and release tooling.</p>
<h2 id="contents">Contents</h2>
<ul>
<li><a href="#find-your-way">Find your way</a></li>
<li><a href="#chat-with-an-ai-agent">Chat with an AI agent</a></li>
<li><a href="#the-wn-command-line-app">The <code>wn</code> command-line app</a></li>
<li><a href="#build-an-app-on-mdk">Build an app on MDK</a></li>
<li><a href="#how-mdk-is-built">How MDK is built</a></li>
<li><a href="#how-convergence-works">How convergence works</a></li>
<li><a href="#crate-map">Crate map</a></li>
<li><a href="#development">Development</a></li>
<li><a href="#releases">Releases</a></li>
<li><a href="#license">License</a></li>
</ul>
<h2 id="find-your-way">Find your way</h2>
<table class="mm-responsive-table" role="table">
<thead role="rowgroup">
<tr role="row">
<th scope="col" role="columnheader">I want to…</th>
<th scope="col" role="columnheader">Start here</th>
</tr>
</thead>
<tbody role="rowgroup">
<tr role="row">
<td data-label="I want to…" role="cell">Talk to Hermes, OpenClaw, Claude Code, Codex, OpenCode, Pi, or Goose from White Noise</td>
<td data-label="Start here" role="cell"><a href="__MARMOT_BASE__docs/agents.html">White Noise + Agents quickstart</a></td>
</tr>
<tr role="row">
<td data-label="I want to…" role="cell">Write your own bot or client against <code>wn-agent</code></td>
<td data-label="Start here" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/integrations/custom-client.md">Build your own client</a></td>
</tr>
<tr role="row">
<td data-label="I want to…" role="cell">Use White Noise from a terminal (CLI, daemon)</td>
<td data-label="Start here" role="cell"><a href="__MARMOT_BASE__docs/cli.html"><code>wn</code> guide</a></td>
</tr>
<tr role="row">
<td data-label="I want to…" role="cell">Integrate MDK into an iOS, macOS, or Android app</td>
<td data-label="Start here" role="cell"><a href="__MARMOT_BASE__docs/native-apps.html">MarmotKit integration guide</a></td>
</tr>
<tr role="row">
<td data-label="I want to…" role="cell">Integrate from C or another raw-FFI host</td>
<td data-label="Start here" role="cell"><a href="__MARMOT_BASE__docs/c-interface.html">C ABI guide</a></td>
</tr>
<tr role="row">
<td data-label="I want to…" role="cell">Upgrade an app to a new MDK release</td>
<td data-label="Start here" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/docs/integration/README.md">Version upgrade guides</a></td>
</tr>
<tr role="row">
<td data-label="I want to…" role="cell">Understand the Marmot protocol</td>
<td data-label="Start here" role="cell"><a href="https://github.com/marmot-protocol/marmot">Marmot specification</a></td>
</tr>
<tr role="row">
<td data-label="I want to…" role="cell">Understand MDK's architecture</td>
<td data-label="Start here" role="cell"><a href="__MARMOT_BASE__docs/architecture.html">Architecture index</a></td>
</tr>
<tr role="row">
<td data-label="I want to…" role="cell">Understand how clients agree on group state</td>
<td data-label="Start here" role="cell"><a href="#how-convergence-works">How convergence works</a></td>
</tr>
<tr role="row">
<td data-label="I want to…" role="cell">Contribute code</td>
<td data-label="Start here" role="cell"><a href="#development">Development</a></td>
</tr>
<tr role="row">
<td data-label="I want to…" role="cell">Cut a release</td>
<td data-label="Start here" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/release.md">Release guide</a></td>
</tr>
</tbody>
</table>
<h2 id="chat-with-an-ai-agent">Chat with an AI agent</h2>
<p><code>wn-agent</code> gives an agent runtime its own White Noise identity and bridges encrypted Marmot chats to it over a local
control socket (same-user by default, optional bearer token). You invite the agent from White Noise on your phone like any other contact; only accounts
you allowlist can invite or message it.</p>
<table class="mm-responsive-table" role="table">
<thead role="rowgroup">
<tr role="row">
<th scope="col" role="columnheader">Runtime</th>
<th scope="col" role="columnheader">Connector</th>
<th scope="col" role="columnheader">Docs</th>
</tr>
</thead>
<tbody role="rowgroup">
<tr role="row">
<td data-label="Runtime" role="cell">Hermes</td>
<td data-label="Connector" role="cell">Gateway plugin</td>
<td data-label="Docs" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/integrations/hermes/marmot/README.md">integrations/hermes</a></td>
</tr>
<tr role="row">
<td data-label="Runtime" role="cell">OpenClaw</td>
<td data-label="Connector" role="cell">Channel plugin</td>
<td data-label="Docs" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/integrations/openclaw/marmot/README.md">integrations/openclaw</a></td>
</tr>
<tr role="row">
<td data-label="Runtime" role="cell">Claude Code</td>
<td data-label="Connector" role="cell">Terminal harness</td>
<td data-label="Docs" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/integrations/claude/marmot/README.md">integrations/claude</a></td>
</tr>
<tr role="row">
<td data-label="Runtime" role="cell">Codex</td>
<td data-label="Connector" role="cell">Terminal harness</td>
<td data-label="Docs" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/integrations/codex/marmot/README.md">integrations/codex</a></td>
</tr>
<tr role="row">
<td data-label="Runtime" role="cell">OpenCode</td>
<td data-label="Connector" role="cell">Terminal harness</td>
<td data-label="Docs" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/integrations/opencode/marmot/README.md">integrations/opencode</a></td>
</tr>
<tr role="row">
<td data-label="Runtime" role="cell">Pi</td>
<td data-label="Connector" role="cell">Terminal harness</td>
<td data-label="Docs" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/integrations/pi/marmot/README.md">integrations/pi</a></td>
</tr>
<tr role="row">
<td data-label="Runtime" role="cell">Goose</td>
<td data-label="Connector" role="cell">Terminal harness</td>
<td data-label="Docs" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/integrations/goose/marmot/README.md">integrations/goose</a></td>
</tr>
<tr role="row">
<td data-label="Runtime" role="cell">Your own client</td>
<td data-label="Connector" role="cell"><code>wn-agent</code> only</td>
<td data-label="Docs" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/integrations/custom-client.md">Build your own client</a></td>
</tr>
</tbody>
</table>
<p>The <a href="__MARMOT_BASE__docs/agents.html">quickstart</a> installs a checksum-verified release on macOS or Linux and gets you to a first
encrypted chat. For how connectors share one machine, identities, and allowlists, see
<a href="__MARMOT_BASE__docs/agents.html#how-the-connectors-fit-together">How the connectors fit together</a>. The connector daemon itself is documented in
<a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/agent-connector/README.md"><code>crates/agent-connector</code></a>.</p>
<h2 id="the-wn-command-line-app">The <code>wn</code> command-line app</h2>
<p><code>wn</code> manages accounts, relays, KeyPackages, chats, groups, and messages. <code>wnd</code> is the background daemon that keeps
accounts synced and serves the CLI. Install both from a checkout:</p>
<pre><code class="language-sh">cargo install --path crates/cli --locked --bins
</code></pre>
<p>The <a href="__MARMOT_BASE__docs/cli.html"><code>wn</code> guide</a> covers configuration, a two-account quick start against local relays, the full
command map, the daemon, and JSON output for scripting.
Every build can <a href="__MARMOT_BASE__docs/cli.html#device-linking">link and list account devices</a> through <code>wn devices</code> and a
persistent <code>wnd</code>.
The explicit <code>wn devices link reset --confirm</code> action discards only the local hidden device-group copy before fresh
code pairing; ordinary chat data and credentials survive, while admission and membership limits still apply.
<code>WN_DEVICE_GROUPS=0</code> turns it off.</p>
<h2 id="build-an-app-on-mdk">Build an app on MDK</h2>
<p>Apps embed MDK through the multi-account app runtime (<a href="__MARMOT_BASE__docs/rust-runtime.html"><code>marmot-app</code></a>), exposed as:</p>
<ul>
<li><strong>MarmotKit</strong> — UniFFI bindings for Swift (iOS, macOS) and Kotlin (Android). Start with the
<a href="__MARMOT_BASE__docs/native-apps.html">integration guide</a>, then the <a href="__MARMOT_BASE__docs/native-api.html">method guide</a>
and <a href="__MARMOT_BASE__docs/distribution.html">distribution notes</a>.
Every constructor opens with <a href="__MARMOT_BASE__docs/native-apps.html#device-groups">device groups</a> on.</li>
<li><strong>Marmot C</strong> — a C ABI over the same runtime, with ownership and blocking-call rules in the
<a href="__MARMOT_BASE__docs/c-interface.html">C guide</a> and every symbol in its <a href="__MARMOT_BASE__docs/c-api.html">API guide</a>.</li>
</ul>
<p>For unreleased signatures, download <code>binding-references-*</code> from the relevant
<a href="https://github.com/marmot-protocol/mdk/actions/workflows/ci.yml">CI run</a>. Unpack it into <code>crates/</code>
in a checkout of that run's commit so the source links work. Tagged C release bundles ship both
references under <code>references/</code>. To generate both locally, install cbindgen 0.29.4 and run <code>just binding-docs-gate</code>.</p>
<p>Each release ships a concise <a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/docs/release/">release note</a> and a detailed <a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/docs/integration/README.md">upgrade guide</a>
with required changes, new defaults, and optional features. The latest is <a href="__MARMOT_BASE__docs/upgrading.html">0.22.0 → 0.23.0</a>;
read every intervening guide when skipping releases. Read docs at the tag matching your binaries — <code>master</code> may describe
unreleased APIs.</p>
<h2 id="how-mdk-is-built">How MDK is built</h2>
<p>MDK separates the protocol engine from storage, transport, and application concerns so each can be tested, replaced,
and reasoned about on its own:</p>
<pre><code class="language-text"> apps (MarmotKit / C)    wn CLI · wnd          wn-agent ──► agent runtimes
            └────────────────┬─────┴──────────────┘
                     marmot-app        multi-account runtime, projections
                     marmot-session    account-device runtime over one encrypted session
                     cgka-engine       OpenMLS group state machine + commit convergence
                     storage-sqlite    SQLCipher persistence (one DB per account-device)

 transport-nostr                     the relay plane: shared relay sessions, delivery, directory fetches
 transport-nostr-peeler / -adapter   Nostr events ⇄ engine messages, relay I/O
 marmot-account                      account homes, signing keys, secret storage
</code></pre>
<ul>
<li>The engine is generic over a storage trait and knows nothing about Nostr; transport code lives in the peeler and
adapter.</li>
<li>Nostr plays three roles — identity, app message format, and (pluggable) transport. See
<a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/docs/marmot-architecture/overview/nostr-role.md">Nostr's role</a>.</li>
<li>For the full picture, start with the <a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/docs/marmot-architecture/overview/executive-summary.md">executive summary</a>,
<a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/docs/marmot-architecture/overview/target-architecture.md">target architecture</a>, and
<a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/docs/marmot-architecture/overview/protocol-boundary.md">protocol boundary</a>, all linked from the
<a href="__MARMOT_BASE__docs/architecture.html">architecture index</a>.</li>
</ul>
<h2 id="how-convergence-works">How convergence works</h2>
<p>In Marmot, commits are the consensus log. Clients fetch from several relays, see messages in different orders, and may
come back online holding commits from abandoned branches. Every honest client that receives the same valid messages must
still land on the same epoch and group state. The engine — not relay order or timestamps — picks the canonical branch.</p>
<table class="mm-responsive-table" role="table">
<thead role="rowgroup">
<tr role="row">
<th scope="col" role="columnheader">To understand…</th>
<th scope="col" role="columnheader">Read</th>
</tr>
</thead>
<tbody role="rowgroup">
<tr role="row">
<td data-label="To understand…" role="cell">The convergence model</td>
<td data-label="Read" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/docs/marmot-architecture/distributed-convergence.md">Distributed convergence</a></td>
</tr>
<tr role="row">
<td data-label="To understand…" role="cell">The engine's canonicalization contract</td>
<td data-label="Read" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/docs/marmot-architecture/cgka-engine-canonicalization-contract.md">Canonicalization contract</a></td>
</tr>
<tr role="row">
<td data-label="To understand…" role="cell">Temporal convergence and device-linking models</td>
<td data-label="Read" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/formal/liveness/README.md">Lifecycle models and implementation correspondence</a></td>
</tr>
<tr role="row">
<td data-label="To understand…" role="cell">How it is tested: scenarios, vectors, generated chaos, property tests</td>
<td data-label="Read" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/cgka-conformance-simulator/README.md">Conformance simulator</a></td>
</tr>
<tr role="row">
<td data-label="To understand…" role="cell">Multi-process and container campaigns</td>
<td data-label="Read" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/convergence-campaign-runner/README.md">Campaign runner</a></td>
</tr>
<tr role="row">
<td data-label="To understand…" role="cell">Formal proofs and how they map to Rust tests</td>
<td data-label="Read" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/formal/tamarin/README.md">Convergence model</a>, <a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/formal/pairing/README.md">pairing authentication</a></td>
</tr>
<tr role="row">
<td data-label="To understand…" role="cell">What the engine owns and leaves out</td>
<td data-label="Read" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/cgka-engine/README.md"><code>cgka-engine</code></a></td>
</tr>
</tbody>
</table>
<h2 id="crate-map">Crate map</h2>
<table class="mm-responsive-table" role="table">
<thead role="rowgroup">
<tr role="row">
<th scope="col" role="columnheader">Area</th>
<th scope="col" role="columnheader">Crate</th>
<th scope="col" role="columnheader">What it is</th>
</tr>
</thead>
<tbody role="rowgroup">
<tr role="row">
<td data-label="Area" role="cell">Engine</td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/cgka-engine/README.md"><code>cgka-engine</code></a></td>
<td data-label="What it is" role="cell">OpenMLS-backed group state machine and commit convergence</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell"></td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/traits/README.md"><code>traits</code></a> (<code>cgka-traits</code>)</td>
<td data-label="What it is" role="cell">Shared traits and cross-boundary types</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell">Storage</td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/storage-sqlite/README.md"><code>storage-sqlite</code></a></td>
<td data-label="What it is" role="cell">SQLCipher persistence for engine, session, and simulator</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell"></td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/fs-private/README.md"><code>fs-private</code></a></td>
<td data-label="What it is" role="cell">Owner-only file, directory, and socket creation</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell"></td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/media-store/README.md"><code>media-store</code></a></td>
<td data-label="What it is" role="cell">Encrypted per-file media store: file format and file lifecycle</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell">Transport</td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/transport-nostr-peeler/README.md"><code>transport-nostr-peeler</code></a></td>
<td data-label="What it is" role="cell">Nostr event ⇄ engine message boundary</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell"></td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/transport-nostr-adapter/README.md"><code>transport-nostr-adapter</code></a></td>
<td data-label="What it is" role="cell">Relay I/O behind an injectable client</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell"></td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/transport-nostr/README.md"><code>transport-nostr</code></a></td>
<td data-label="What it is" role="cell">The relay plane: per-account relay sessions, delivery and directory fetches</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell">App</td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/marmot-session/README.md"><code>marmot-session</code></a></td>
<td data-label="What it is" role="cell">Account-device runtime over an encrypted engine session: publish, routing, KeyPackages; <a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/marmot-session/README.md#tests">tests</a></td>
</tr>
<tr role="row">
<td data-label="Area" role="cell"></td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/marmot-account/README.md"><code>marmot-account</code></a></td>
<td data-label="What it is" role="cell">Account homes, signing keys, secret storage</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell"></td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/marmot-pairing/README.md"><code>marmot-pairing</code></a></td>
<td data-label="What it is" role="cell">Device pairing: the code both screens show before a new device links (unreleased)</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell"></td>
<td data-label="Crate" role="cell"><a href="__MARMOT_BASE__docs/rust-runtime.html"><code>marmot-app</code></a></td>
<td data-label="What it is" role="cell">Multi-account app runtime, projections and host background controls used by every front end</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell"></td>
<td data-label="Crate" role="cell"><a href="__MARMOT_BASE__docs/rust-runtime.html#run-the-tests"><code>marmot-app-tests</code></a></td>
<td data-label="What it is" role="cell">marmot-app's integration tests, kept in their own package so the library's unit tests compile alongside the library</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell"></td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/nostr-directory/README.md"><code>nostr-directory</code></a></td>
<td data-label="What it is" role="cell">Directory of other people's public Nostr data: lookups, search, KeyPackage resolution</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell"></td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/marmot-observability/README.md"><code>marmot-observability</code></a></td>
<td data-label="What it is" role="cell">Diagnostics exporters: relay telemetry, product analytics and its consent state, audit delivery</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell"></td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/marmot-markdown/README.md"><code>marmot-markdown</code></a></td>
<td data-label="What it is" role="cell">Odin CommonMark + Nostr parser with a Rust AST bridge</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell"></td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/marmot-markdown-ast/README.md"><code>marmot-markdown-ast</code></a></td>
<td data-label="What it is" role="cell">Owned Markdown types and serde implementations; compiled alongside the native parser</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell"></td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/marmot-forensics/README.md"><code>marmot-forensics</code></a></td>
<td data-label="What it is" role="cell">Append-only JSONL forensic audit schema</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell">Bindings</td>
<td data-label="Crate" role="cell"><a href="__MARMOT_BASE__docs/native-apps.html"><code>marmot-uniffi</code></a></td>
<td data-label="What it is" role="cell">MarmotKit: Swift and Kotlin bindings; <a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/marmot-uniffi/NATIVE-HOST-TESTS.md">native-host test recipe</a></td>
</tr>
<tr role="row">
<td data-label="Area" role="cell"></td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/marmot-uniffi-macros/README.md"><code>marmot-uniffi-macros</code></a></td>
<td data-label="What it is" role="cell">Runs MarmotKit's async exports on its own Tokio runtime</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell"></td>
<td data-label="Crate" role="cell"><a href="__MARMOT_BASE__docs/c-interface.html"><code>marmot-c</code></a></td>
<td data-label="What it is" role="cell">C ABI bindings</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell">Front ends</td>
<td data-label="Crate" role="cell"><a href="__MARMOT_BASE__docs/cli.html"><code>cli</code></a> (<code>wn-cli</code>)</td>
<td data-label="What it is" role="cell"><code>wn</code> and <code>wnd</code></td>
</tr>
<tr role="row">
<td data-label="Area" role="cell">Agents</td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/agent-connector/README.md"><code>agent-connector</code></a></td>
<td data-label="What it is" role="cell">The <code>wn-agent</code> connector daemon and its <code>doctor</code> setup check</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell"></td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/agent-control/README.md"><code>agent-control</code></a></td>
<td data-label="What it is" role="cell">Agent control protocol messages and framing</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell"></td>
<td data-label="Crate" role="cell"><a href="__MARMOT_BASE__docs/agents.html"><code>integrations/</code></a></td>
<td data-label="What it is" role="cell">Per-runtime plugins and terminal harnesses</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell"></td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/integrations/terminal-harness/README.md"><code>terminal-harness</code></a></td>
<td data-label="What it is" role="cell">Shared runtime of the terminal-agent harnesses</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell">Verification</td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/cgka-conformance-simulator/README.md"><code>cgka-conformance-simulator</code></a></td>
<td data-label="What it is" role="cell">Multi-client scenarios, vectors, chaos, property tests</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell"></td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/convergence-campaign-runner/README.md"><code>convergence-campaign-runner</code></a></td>
<td data-label="What it is" role="cell">Distributed container/VM campaigns</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell"></td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/fuzz/README.md"><code>marmot-fuzz</code></a></td>
<td data-label="What it is" role="cell">Bounded parser fuzzing harnesses, synthetic corpora, and triage CLI</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell"></td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/formal/tamarin/README.md"><code>formal/tamarin</code></a></td>
<td data-label="What it is" role="cell">Tamarin models for convergence and lifecycle</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell"></td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/formal/pairing/README.md"><code>formal/pairing</code></a></td>
<td data-label="What it is" role="cell">Symbolic pairing authentication and Welcome binding</td>
</tr>
<tr role="row">
<td data-label="Area" role="cell">Build</td>
<td data-label="Crate" role="cell"><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/workspace-hack/README.md"><code>workspace-hack</code></a></td>
<td data-label="What it is" role="cell">Generated: one feature set per third-party dependency across every build</td>
</tr>
</tbody>
</table>
<h2 id="development">Development</h2>
<p>The toolchain is pinned in <a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/rust-toolchain.toml"><code>rust-toolchain.toml</code></a>; most tasks run through <a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/Justfile"><code>just</code></a>.</p>
<p>Builds that include <code>marmot-markdown</code> also require Odin <code>dev-2026-10</code>. Outside the Nix shell, use the shared installer,
which verifies pinned release checksums before extraction:</p>
<pre><code class="language-sh">bash scripts/install-odin.sh &quot;$HOME/.local/share/mdk-odin&quot;
export ODIN=&quot;$HOME/.local/share/mdk-odin/odin&quot;
</code></pre>
<p>See the <a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/marmot-markdown/README.md#build-requirements">Markdown crate</a> for the compiler pin and native ownership
boundary. CI and the campaign/integration container builds install this toolchain automatically.</p>
<p>&lt;details&gt;
&lt;summary&gt;Nix / NixOS (x86_64 Linux)&lt;/summary&gt;</p>
<p>From this checkout, enter the environment in <a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/flake.nix"><code>flake.nix</code></a>:</p>
<pre><code class="language-bash">nix --extra-experimental-features 'nix-command flakes' develop
</code></pre>
<p>The FHS shell provides Clang, pkg-config, nextest, cargo-audit, cargo-hakari,
cargo-llvm-cov, cbindgen, valgrind, Python with uv, Tamarin, Java for TLC and rustup.
It also includes the pinned Odin compiler for <code>marmot-markdown</code>.
Rustup reads the toolchain and required components from
<a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/rust-toolchain.toml"><code>rust-toolchain.toml</code></a>. Cargo keeps its usual <code>target/</code>
output directory; entering the shell deletes it once it passes 50 GB (set
<code>MDK_TARGET_LIMIT_GB</code> to change the limit) unless a build or test is running from it.
The packages are pinned by <a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/flake.lock"><code>flake.lock</code></a> and <a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/flake.nix"><code>flake.nix</code></a>; no global <code>nix-ld</code>
configuration is required.</p>
<p>For a single command, use the app entrypoint rather than <code>nix develop -c</code>,
whose arguments the FHS shell hook does not forward:</p>
<pre><code class="language-bash">nix --extra-experimental-features 'nix-command flakes' run . -- rustc --version
</code></pre>
<p>The relay recipes need a separate <code>docker compose</code> command, provided by rootless
Podman with Docker compatibility. The FHS shell replaces the host's <code>/usr</code>, so
clients installed in <code>/usr/bin</code> are unavailable inside it. Run relay recipes
outside the shell on those hosts, or install the client through Nix on the host.</p>
<p>&lt;/details&gt;</p>
<pre><code class="language-sh">just fast-ci                         # formatting, static gates, CI's two clippy passes, pin &amp; PQ tests
cargo test -p &lt;crate&gt;                # targeted tests for the crate you changed
just test-pq-ciphersuites-experimental # opt-in PQ multi-suite engine tests (#3974)
just ci                              # full local parity with GitHub CI (slow)
</code></pre>
<p>Team pull requests run a ~1-minute static gate (there is no merge queue):
verified commit signatures, formatting, static/contract gates (the tracing audit
among them), <code>cargo-audit</code>, and commit-trailer checks (enforcing <code>Local-Checks:</code>,
<code>Local-Review:</code>, <code>Release-Impact:</code>, and <code>changelog.d/</code> consistency on every PR,
plus <code>just dependents-nextest</code> on team fast PRs). External/fork
pull requests, read-only org members, and <code>ci:full</code> / manual runs execute the
full <code>ci.yml</code> matrix on GitHub-hosted runners: workspace clippy, WASM build,
Android arm64-v8a cross-check, every workspace test with the <code>ci</code> nextest
profile, the CLI and relay end-to-end suites, simulator lanes, C bindings, iOS
clippy, Windows filesystem contracts, Tamarin, Hermes and installer checks.
<code>Required CI</code> must pass before a change lands. Post-merge <code>Canary</code> verification
runs continuously on <code>master</code> (bare-metal Linux Canary advances the protected
<code>canary</code> branch; hourly <code>.github/workflows/canary.yml</code> runs the 6-shard full
cross-platform matrix and conditional <code>bindings-profile.yml</code> under a serialized
<code>macos-packaging</code> concurrency group whenever <code>master</code> moves). Master pushes run
<code>ci.yml</code> only to refresh Rust dependency caches when <code>Cargo.lock</code>, a
<code>Cargo.toml</code>, the toolchain pin, Cargo config or <code>ci.yml</code> changes.</p>
<p>Workspace test shards keep the runner's unused SDKs when at least 32 GiB is
free; below that budget they reclaim SDK space before downloading the test
archive. Builders still reclaim it unconditionally. Archive consumers verify
the checksum and require the manifest's expanded size plus a 2 GiB disk reserve
before extraction, regardless of whether cleanup ran.</p>
<p>To compare archive layouts before merge, run
<code>gh workflow run ci.yml --ref &lt;branch&gt; -f archive_layout_experiment=true</code> on a
branch at the exact revision under investigation. This also runs the normal
manual CI suite. After merge, you can dispatch <a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/.github/workflows/archive-layout-experiment.yml">Archive layout experiment</a>
directly. The experiment builds once and compares fourteen
full-archive <code>slice:14</code> consumers with two binary-local groups of seven slices,
balanced by selected test counts, not measured duration. Download the one-day
diagnostics: compare archive bytes and creation time, download/extraction time,
and test-duration skew within each layout. Compare paired runs; do not add
medians from unrelated jobs. Main CI defaults stay unchanged until measurements show an
improvement without worse tail latency or lost coverage.</p>
<p>Add <code>ci:full</code> and re-run all jobs to run the full <code>ci.yml</code> matrix on a pull
request; <code>ci:apple</code> adds the iOS clippy and MarmotKit native host checks in
<code>ci.yml</code>. Complete Android and Apple candidate packaging does not run
automatically on pull requests or <code>master</code> pushes; run
<code>gh workflow run bindings-profile.yml --ref &lt;branch&gt;</code> when a change needs
packaged candidate validation before merging, and the
<a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/release.md#daily-release-candidates">daily RC workflow</a> builds and validates the same
packages from the verified <code>canary</code> branch tip.
Existing nightly and weekly campaigns retain their wider coverage.</p>
<p>Common targeted runs:</p>
<pre><code class="language-sh">cargo test -p cgka-engine
cargo test -p cgka-conformance-simulator                            # scenarios, vectors, property tests
cargo test -p cgka-conformance-simulator --features conformance-slow  # wider property-test run
just wasm-check                                                     # compile-check browser WASM libraries
just android-check                                                  # compile-check marmot-uniffi for Android arm64-v8a (needs NDK)
just tamarin                                                        # formal models
just flake-report                                                   # rank tests that failed an attempt in recent CI runs
just flake-stress &lt;package&gt; '&lt;filter&gt;' [count]                      # rerun a filter with no retries to prove a flake fix
just dependents-nextest [base]                                      # test changed crates and every crate depending on them
just test-timing-ratchet                                            # fail when test files gain sleeps or sub-second timeouts
just workspace-hack                                                 # regenerate the workspace-hack after a dependency or feature change
just prune-checkouts [--dry-run]                                    # remove merged ovnfs checkouts; clear merged worktrees' target/
just target-size-guard [--dry-run]                                  # delete target/ once it passes 50 GB (the dev shell runs it)
just pr-trailers-check                                              # validate Local-Checks, Local-Review, and Release-Impact trailers
just bisect-agent-contract                                          # run unit and synthetic-repo tests for the revert-only Bisect Agent
just rc-release-contract                                            # test 3-layer SemVer RC classifier, publisher, and promotion guards
just promote-rc &lt;rc-version&gt; [override-version]                     # promote a verified SemVer RC to a formal Stable cohort
</code></pre>
<p>The CLI's real-relay end-to-end tests need the local relay stack:</p>
<pre><code class="language-sh">just relay-up
just e2e-test
just relay-down
</code></pre>
<p>Notes:</p>
<ul>
<li><strong>Stack size.</strong> <a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/.cargo/config.toml"><code>.cargo/config.toml</code></a> sets <code>RUST_MIN_STACK=4194304</code> for Cargo-launched tests and
debug binaries; unoptimized OpenMLS can overflow the default 2 MiB thread stack. Export the same value if you run a
debug binary directly.</li>
<li><strong>WASM.</strong> <code>just wasm-check</code> is a compile-only gate for <code>cgka-traits</code>, <code>cgka-engine</code>, and <code>transport-nostr-peeler</code> on
<code>wasm32-unknown-unknown</code> (<code>rustup target add wasm32-unknown-unknown</code>; set <code>CC_wasm32_unknown_unknown</code> to a Clang with a
wasm32 backend if needed). It does not claim browser support for storage, the runtime, bindings, or the CLI.</li>
<li><strong>Debug info and incremental builds.</strong> Dev and test builds keep only line tables (file:line backtraces) for workspace
crates, build dependencies at opt-level 1 without debug info, and skip incremental compilation, whose caches were
most of a local <code>target/</code>. Build with <code>CARGO_PROFILE_DEV_DEBUG=full</code> when you need locals in a debugger, and with
<code>CARGO_INCREMENTAL=1</code> for a tight edit-rebuild loop on one crate. The Nix shell also compresses linked line tables.</li>
<li><strong>Bindings libraries.</strong> Test builds skip the bindings' staticlibs (and <code>marmot-c</code>'s cdylib); <code>marmot-uniffi</code> keeps
its cdylib for the Swift smokes. Packaging scripts request <code>cargo rustc --lib --crate-type cdylib,staticlib,lib</code>.</li>
<li><strong>Workspace-hack.</strong> Every crate takes the generated <a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/crates/workspace-hack/README.md"><code>workspace-hack</code></a> as a
dev-dependency, so test builds of any subset of the workspace reuse the same third-party artifacts; library and
release builds of selected packages (<code>-p</code>) are unaffected (a <code>--workspace</code> build without tests compiles the hack
too; pass <code>--exclude workspace-hack</code> there). After changing a dependency or its features, run <code>just workspace-hack</code>
and commit the result; the <code>Rust audit</code> CI job fails otherwise.</li>
<li><strong>Integration tests.</strong> A crate's test files are modules of a few multi-module harnesses (<code>tests/&lt;harness&gt;/main.rs</code>),
so each crate links its test stack a few times instead of once per file. Select a file with
<code>cargo nextest run -p &lt;crate&gt; --test &lt;harness&gt; -E 'test(/^&lt;file&gt;::/)'</code>. A file whose tests need a process to
themselves (a global allocator or tracing subscriber) or a dedicated CI lane stays a standalone <code>tests/&lt;file&gt;.rs</code>.</li>
<li><strong>Commits</strong> must be cryptographically signed.</li>
</ul>
<h2 id="releases">Releases</h2>
<p>MDK versions the whole workspace as one compatibility cohort and publishes separate artifact tracks from the same
commit: the source snapshot (<code>v&lt;version&gt;</code>), the <code>wn-agent</code> connector (<code>wn-agent-v&lt;version&gt;</code>), MarmotKit bindings
(<code>marmotkit-v&lt;version&gt;</code>), and the C bindings (<code>marmotc-v&lt;version&gt;</code>). The <a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/release.md">release guide</a> is the checklist;
per-release notes live in <a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/docs/release/"><code>docs/release/</code></a>.</p>
<p>The root and crate <code>CHANGELOG.md</code> files list changes by release. Changes not yet released sit beside each one in
<code>changelog.d/</code>, one Markdown file per change, so pull requests never edit the same changelog lines. The release PR folds
them into <code>CHANGELOG.md</code> with <code>just changelog-release &lt;version&gt;</code>; <code>just changelog-gate</code> checks them.</p>
<p>SemVer Release Candidates such as <code>marmotkit-v0.20.0-rc.1</code> are built every day from the verified <code>canary</code> branch tip
once <code>simulator-nightly</code>, <code>convergence-hardening</code>, and all three tracks pass, publishing <code>rc/latest.json</code> and
<code>rc/signature_delta.json</code> on <code>rc-meta</code>. Promote a verified RC to a formal Stable cohort with
<code>just promote-rc &lt;rc-version&gt;</code>. See <a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/release.md#daily-release-candidates">daily release candidates</a>.</p>
<h2 id="license">License</h2>
<p><a href="https://github.com/marmot-protocol/mdk/blob/64d29df981a28d20c9280ecf49edb779ec225d73/LICENSE">MIT</a>.</p>
`,u={__name:"index.html",setup(h){return(p,a)=>{const o=d("DocumentationPage");return l(),r("div",null,[a[0]||(a[0]=t("h1",{id:"documentation",tabindex:"-1"},[t("a",{class:"header-anchor",href:"#documentation"},[t("span",null,"Documentation")])],-1)),n(o,{document:{repo:e(c),version:e(s),sourceUrl:e(i),html:e(m)}},null,8,["document"])])}}},g=JSON.parse('{"path":"/docs/","title":"Documentation","lang":"en-US","frontmatter":{"title":"Documentation","description":"Find the right Marmot developer guide for native apps, Rust, C, TypeScript, the command line, or agent integrations.","pageClass":"mm-docs","editLink":false,"sidebarDepth":0,"head":[["link",{"rel":"canonical","href":"https://marmot.build/docs/"}],["link",{"rel":"describedby","href":"https://marmot.build/llms.txt"}],["meta",{"property":"og:type","content":"website"}],["meta",{"property":"og:site_name","content":"Marmot"}],["meta",{"property":"og:title","content":"Documentation | Marmot"}],["meta",{"property":"og:description","content":"Find the right Marmot developer guide for native apps, Rust, C, TypeScript, the command line, or agent integrations."}],["meta",{"property":"og:url","content":"https://marmot.build/docs/"}],["meta",{"property":"og:image","content":"https://marmot.build/images/share.png"}],["meta",{"property":"og:image:width","content":"1200"}],["meta",{"property":"og:image:height","content":"630"}],["meta",{"property":"og:image:alt","content":"Marmot wordmark and illustration"}],["meta",{"name":"twitter:card","content":"summary_large_image"}],["link",{"rel":"alternate","type":"text/markdown","href":"https://marmot.build/docs/index.md"}]]},"git":{"contributors":[{"name":"Dennis Reimann","username":"","email":"mail@dennisreimann.de","commits":2},{"name":"Vladimir Krstic","username":"","email":"hello@vladimir.design","commits":1},{"name":"erskingardner","username":"erskingardner","email":"202880+erskingardner@users.noreply.github.com","commits":1,"url":"https://github.com/erskingardner"}],"changelog":[{"hash":"0330b27fbdf24e99917ca75283be54594a9152e3","time":1794986838000,"email":"202880+erskingardner@users.noreply.github.com","author":"Jeff Gardner","message":"Add Marmot analytics and search discovery metadata"},{"hash":"c888f0667b4e8801123658fa88f21a9a1ee5c7b5","time":1794346037000,"email":"hello@vladimir.design","author":"Vladimir Krstic","message":"Refresh Marmot website and sync ecosystem content"},{"hash":"b5c38087e37fd3cff6ecd0a321992f85905891ba","time":1764872196000,"email":"mail@dennisreimann.de","author":"Dennis Reimann","message":"General layout updates"},{"hash":"48d901cdf283aa131c9dd7c85ca1bb70468c64b8","time":1762353525000,"email":"mail@dennisreimann.de","author":"Dennis Reimann","message":"Initial commit"}]},"filePathRelative":"docs/README.md"}');export{u as comp,g as data};
