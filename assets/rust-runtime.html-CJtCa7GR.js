import{c as a,b as t,d as i,u as e,r,o as s}from"./app-D_AYFAek.js";const c="mdk",d="0.24.0",l="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-app/README.md",h=`<div id="marmot-app" class="mm-source-title">marmot-app</div>
<p><code>marmot-app</code> is the multi-account app runtime for Marmot clients. It wires the app-owned <code>AccountHome</code> to encrypted
session storage, the Nostr MLS peeler, the Nostr transport adapter, and relay-backed transport state, and exposes the
result as <code>MarmotApp</code> / <code>MarmotAppRuntime</code>. It sits below presentation layers (<code>wn</code>, the UniFFI and C bindings) and above
the generic account, session, and engine crates. Read this if you are building a host app or binding on top of MDK.</p>
<p>Device groups are on by default; a host turns them off with <code>MarmotAppConfig::with_device_groups(false)</code>. An account that holds or is joining a device group opens only with them on: otherwise its session fails with
<code>AppError::ExperimentalDeviceGroupsRequired</code> before anything of it is read, sent or subscribed (mdk#3012).
See <a href="__MARMOT_BASE__docs/cli.html#device-linking">device linking</a>.</p>
<h2 id="contents">Contents</h2>
<ul>
<li><a href="#runtime-overview">Runtime overview</a></li>
<li><a href="#remote-signer-accounts">Remote signer accounts</a></li>
<li><a href="#socks5-routing">SOCKS5 routing</a></li>
<li><a href="#local-storage">Local storage</a></li>
<li><a href="#account-bootstrap-and-keypackages">Account bootstrap and KeyPackages</a></li>
<li><a href="#user-directory-and-search">User directory and search</a></li>
<li><a href="#groups-and-invitations">Groups and invitations</a></li>
<li><a href="#conversations">Conversations</a></li>
<li><a href="#agent-events">Agent events</a></li>
<li><a href="#encrypted-media-endpoints">Encrypted media endpoints</a></li>
<li><a href="#custom-emoji-sets">Custom emoji sets</a></li>
<li><a href="#application-owned-group-state">Application-owned group state</a></li>
<li><a href="#explicit-full-history-repair">Explicit full-history repair</a></li>
<li><a href="#history-may-be-incomplete-notices">History may be incomplete notices</a></li>
<li><a href="#user-blocking">User blocking</a></li>
<li><a href="#group-reports-and-admin-deletion">Group reports and admin deletion</a></li>
<li><a href="#moderation-reports-to-the-operator">Moderation reports to the operator</a></li>
<li><a href="#audit-v5-welcome-evidence">Audit v5 Welcome evidence</a></li>
<li><a href="#run-the-tests">Run the tests</a></li>
</ul>
<h2 id="runtime-overview">Runtime overview</h2>
<p>The opt-in native startup recorder distinguishes task dispatch, account/key lookup, store-opening waits, SQLCipher phases, schema inspection and each migration transaction. <code>set_startup_diagnostics_enabled</code> and <code>startup_diagnostics_snapshot</code> change only bounded process-local diagnostic memory. Snapshots use their own short lock and remain readable while an account open is blocked; they do not open storage or query the keystore. Successful cached attachment reads and account-store lookups omit history events so ordinary reads preserve first-open evidence. An attachment read shares one active scope across queueing, account opening and result delivery; cache/admission waits remain visible, and misses, failures or unwinds retain evidence. Dropping its host future leaves running native work observable until the worker exits. Normal construction leaves capture disabled. Host exports must be explicitly requested and serialized within a separate size bound.</p>
<p><code>MarmotAppRuntime</code> owns restored signing accounts, a shared relay plane, live per-account workers, and runtime event
hubs. The relay plane also owns shared directory discovery fetches for relay lists,
profiles, follow lists, and KeyPackages, including endpoint safety and in-flight coalescing. The daemon path is
runtime-owned subscriptions plus typed events; explicit catch-up remains available for repair and tests.</p>
<p>Account workers start authenticated rejoin for durably and natively <code>Unrecoverable</code> copies without
restarting healthy peers or requiring a host Repair command. The existing Repair action can rearm an eligible
parked episode; restarting alone does not reset its budget. Usable forks retain explicit replacement consent.
See the <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/docs/marmot-architecture/invitation-recovery.md#automatic-rejoin-of-an-unrecoverable-copy">automatic rejoin contract</a>
for device authorization, durable retries and the limits of history recovery.</p>
<p>The runtime exposes account status, group listing/showing, message listing, and snapshot-plus-live subscription APIs,
so CLI and native surfaces never open the databases directly.</p>
<p><strong>Startup.</strong> <code>MarmotAppRuntime::start()</code> returns at local readiness: persisted account sessions are hydrated and
worker-routed local reads are available. Relay activation, group-subscription registration, shared-directory
synchronization, and initial catch-up continue asynchronously. Hosts should render local chat projections at that
point, show network progress separately, and let later relay events refresh or reorder rows. Mutating worker commands
received during initial catch-up are deferred and replayed in order once the live client is ready. While an owned
comparison's network request runs outside the worker, an empty deferred queue permits both direct sends and durable
local submissions to use the live client. Durable submissions retain the same completion, retry and projection path
as steady-state sends; they do not bypass an earlier deferred command. Automatic push-registration gossip after startup
or a receive/recovery pass arms the durable retry timer rather than awaiting the gossip batch before servicing sends.
Inline activation, KeyPackage maintenance, explicit push commands and a running scheduled push retry can still delay
sends.</p>
<p>Engine-queued sends receive an ordinary worker wakeup when their group's required publication acknowledgements and
MLS confirmation are complete, even if a secondary relay still has a later replication retry scheduled. The runtime
keeps the original relay event and retry deadline. Unmet required acknowledgements and pending MLS confirmation keep
their publication barrier.</p>
<p>A queued direct send (plain text, draft, or app event) or a new same-account durable admission lets the managed worker
yield a scheduled secondary retry that is already waiting on a relay. Direct commands retain FIFO order. This applies
only after required acknowledgements and MLS confirmation are complete. Unfinished attempts remain conservatively
recorded as possibly exposed and retry their exact saved bytes after backoff. The
worker finishes its current local effects before servicing the new send; required publication and confirmation work
is not cancelled. After a yielded pass or a catch-up slice, one durable submission receives service ahead of overdue secondary retry
passes once the worker commands queued before it have run: commands that arrive later wait behind it, so a steady
stream of reads cannot hold it back. Earlier blocked commands keep their ordering and do not delay it, and a
temporarily unavailable submission keeps its existing retry deadline. Further submissions after that turn take the
ordinary drain, which still waits for an empty command queue.</p>
<p>For new durable admissions in the current runtime, <code>send_queue</code> and <code>outbound_message_queue_wait</code> measure the interval
from the committed admission to its first worker execution. Execution and publication remain separate measurements.
Repeated tokens and completion retries do not restart that observation. The private correlation map is bounded to
1,024 observations per runtime; capacity omissions and shutdown cancellation count as cancelled observations, without
a successful queue-duration sample. A retained admission can remain observed across sign-out within the same runtime.
Permanent account removal cancels its remaining observations. Admission and selection use per-account gates;
observing a send does not add a cross-account database lock.
Rows restored in a new runtime have no original monotonic admission instant and produce no fabricated queue-duration
sample. These measurements do not include host rendering or every subsequent engine/retry wait.</p>
<p><strong>Per-account worker isolation.</strong> A failed account open does not discard a sibling that reached local readiness.</p>
<ul>
<li>A failed account gets an in-memory retry delay starting at one second and doubling to a 60-second cap. The next
reconcile or worker request after expiry admits one attempt; there is no background retry timer.</li>
<li><code>restart_account</code> explicitly retries an eligible account. Successful sign-in, signer registration, and committed
setup/onboarding transitions reset that account's delay; successful startup clears its failure record; account
removal, deactivation, and runtime shutdown discard it.</li>
<li>Reconcile and start still report an error if any eligible account failed or is cooling down, while healthy workers
stay usable through account-scoped commands.</li>
<li>Signed-out, missing-signer, and onboarding-gated accounts remain ineligible even after a reset.</li>
</ul>
<p><strong>Relay settings.</strong> <code>account_relay_liveness</code> reads configured relay URLs with the account's socket status,
last attempt time, and available connection-error category. <code>subscribe_relay_liveness</code> supplies an initial snapshot
and event-driven replacement lists; <code>RuntimeRelayLivenessSubscription::close</code> stops only the observer.
<code>reconnect_relay</code> requires a running managed account and checks configured membership and dial safety. Its worker
serializes reconnect with configuration reconciliation. The response wait is capped at sixteen minutes to allow
queued long-running commands; after dispatch, the dial wait is capped at five seconds.
Existing roles and ownership remain unchanged. Managed workers
retire newly dialed manual connections when their configured membership ends, independently of UI observers.
Configuration-cache errors are reported and retried on worker maintenance ticks without blocking receive startup.
Reconciliation is rearmed on transport activation, including in-place startup retries.
These session-local rows do not establish message delivery.
See the <a href="__MARMOT_BASE__docs/native-apps.html#relay-liveness">binding contract</a> for state and privacy semantics.</p>
<p><strong>Shutdown.</strong> Hosts whose process can be suspended must call <code>MarmotAppRuntime::shutdown_and_close</code>, which closes every
database and releases file locks; <code>shutdown</code> alone does not. See
<a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/docs/marmot-architecture/overview/local-artifact-safety.md">local artifact safety</a>. A projection update
reaches live subscriptions only after the write behind it has committed, so an update a host received that way is
still stored after <code>shutdown_and_close</code>.</p>
<p>For where the code lives (<code>src/runtime/</code>, <code>src/client/</code>, <code>src/media/</code>, and so on; the user directory is the <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/nostr-directory"><code>nostr-directory</code></a> crate
and the diagnostics exporters are the <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-observability"><code>marmot-observability</code></a> crate) see
<a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-app/AGENTS.md"><code>AGENTS.md</code></a>.</p>
<h2 id="remote-signer-accounts">Remote signer accounts</h2>
<p>The runtime owns NIP-46 sessions for <code>bunker://</code> and client-initiated
<code>nostrconnect://</code> pairing. Each account has an independent transport and
communication key. Permission approval precedes connection, and stored sessions
restore before account workers without host signer callbacks. Sign-out and wipe
erase the communication key; terminal storage close preserves it for restart.
Native login/register adoption is runtime-owned once admitted: dropping its future
stops waiting, not adoption. First await successful session <code>connect</code>; <code>nip46_login</code>
accepts only an already-verified <code>Ready</code> session and never silently connects.
Pairing is separately caller-owned and cancellable, with no account mutation while unbound.
Reconnect never resumes an adoption retired by an earlier disconnect.
Rollback still cleans its binding without cancelling a newer generation.
Account deletion excludes session resume until credential erasure and removal finish;
a queued resume reports the removed account, leaving a fresh pairing free to log in.
Explicit session cancellation, disconnect, or logout interrupts adoption; shutdown
interrupts and settles owned adoption before returning. Failed completed-account
rebind restores prior local signer state and activation, but does not retract
already-published KeyPackages. Host callback/NIP-55 login behavior is unchanged.
See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/docs/external-signer-accounts.md#nip-46-sessions">external signer accounts</a>
for pairing, permission versions, recovery, cancellation, and credential storage.</p>
<h2 id="socks5-routing">SOCKS5 routing</h2>
<p>Set the process environment before the first network-policy use (including runtime or NIP-46 client construction):</p>
<table class="mm-responsive-table" role="table">
<thead role="rowgroup">
<tr role="row">
<th scope="col" role="columnheader">Variable</th>
<th scope="col" role="columnheader">Value</th>
</tr>
</thead>
<tbody role="rowgroup">
<tr role="row">
<td data-label="Variable" role="cell"><code>WN_SOCKS5_PROXY</code></td>
<td data-label="Value" role="cell">Numeric IP address and nonzero port, such as <code>127.0.0.1:9050</code> or <code>[::1]:9050</code>.</td>
</tr>
<tr role="row">
<td data-label="Variable" role="cell"><code>WN_SOCKS5_USERNAME</code></td>
<td data-label="Value" role="cell">Optional SOCKS5 username.</td>
</tr>
<tr role="row">
<td data-label="Variable" role="cell"><code>WN_SOCKS5_PASSWORD</code></td>
<td data-label="Value" role="cell">Optional SOCKS5 password.</td>
</tr>
</tbody>
</table>
<p>Unset or empty values select direct routing when all three variables are empty. With a proxy endpoint, leave both
credential variables empty for anonymous SOCKS5, or supply both for RFC 1929 username/password authentication. Each
credential must contain 1 to 255 UTF-8 bytes without NUL. Partial credentials, credentials without an endpoint,
hostnames, URL-form endpoints, and zero ports are rejected. The first use snapshots the policy for the entire process,
including invalid configuration. Later environment changes, including clearing these variables, do not change routing
or unblock an invalid policy. Restart the process to apply a different configuration.</p>
<p>The policy covers relay publishing, account receive/history pools, directory relay clients (including completion-aware
reads), shared NIP-46 signer sessions, and the shared HTTP clients for media, Open Ranking, and collectors (including audit
uploads). Completion-aware reads retain pre-admission wire-event counts under the proxy transport. Relay hostnames are
resolved by the proxy. HTTP clients still resolve and validate destinations locally, then send the pinned IP through
SOCKS5 while retaining the original HTTP Host header and TLS identity. The proxy is an explicitly trusted egress.</p>
<p><code>ALL_PROXY</code> cannot replace this policy and <code>NO_PROXY</code> cannot bypass it. Invalid configuration, connection failure,
and authentication rejection do not fall back to direct connections.</p>
<h2 id="local-storage">Local storage</h2>
<p>The runtime owns these local SQLite stores:</p>
<ul>
<li><strong>Per-account session database</strong> (<code>accounts/&lt;label&gt;/session.sqlite</code>, SQLCipher): authoritative protocol and recovery
state plus app projections: joined groups, app-component profile/image/admin/Nostr-routing projections, pending invite
confirmation state, seen relay events, and sent/received message projections. It has a numbered migration history.
The older <code>accounts/&lt;label&gt;/app.sqlite3</code> legacy projection database is imported once (tracked by the
<code>legacy-account-projection-v1</code> marker) and then superseded.</li>
<li><strong>Per-account directory cache</strong> (<code>accounts/&lt;label&gt;/app-cache.sqlite3</code>, SQLCipher): the Nostr user directory —
local-account links, profile metadata, follow-list caches, bounded search-graph edges, discovered user relay lists,
and KeyPackages. A root-level <code>app-cache.sqlite3</code> is a legacy location that is migrated and then removed.</li>
<li><strong>Installation-wide <code>shared.sqlite3</code></strong> (owner-only, unencrypted): a provenance-stripped public-directory mirror,
relay-telemetry and audit-log preferences, and the telemetry installation id.</li>
</ul>
<p>For <code>N</code> active signing accounts whose stores have been opened, this is up to <code>2N + 1</code> current SQLite files.</p>
<p>The two directory tiers are reconcilable caches, but normal upgrades should preserve them, and <code>shared.sqlite3</code> also
holds durable installation settings that are not disposable. The per-account cache has its own numbered
<code>app_cache_schema_migrations</code> ledger and refuses versions newer than the binary supports. Each migration commits its
schema/data changes and ledger row atomically; version 1 validates and adopts existing unversioned tables and converts
legacy JSON records without discarding directory or search data. Invalid shapes or migration names fail closed. The
shared store still initializes tables without a numbered ledger; neither tier uses the session database's migration
version.</p>
<h2 id="account-bootstrap-and-keypackages">Account bootstrap and KeyPackages</h2>
<p><strong>New accounts.</strong> Bootstrap publishes the required NIP-65 kind <code>10002</code> and inbox kind <code>10050</code> relay-list events, a
kind <code>0</code> profile, and an initial last-resort Marmot kind <code>30443</code> KeyPackage from a default relay set. Account setup
requires acknowledgements from its operational relays. Generated setup also reads both relay lists back and stays
<code>Publishing</code>, retrying without an attempt limit, until a relay its current NIP-65 list advertises serves both: an
acknowledgement alone is not availability. Each relay on the route or in the NIP-65 list that has not been seen serving
a list keeps owing it, across restarts: setup and then account maintenance resend the signed event to a relay whose read
finished without it, read back once on each start and then at most hourly, and stop once every relay serves it. A newer
list the account signs becomes the one owed. A setup already past its bootstrap publication when the app upgraded has
no recorded lists, and finishes on its acknowledgements as before (mdk#4202).</p>
<p>Interactive sign-in keeps a notice before initial KeyPackage publication: signing
in alone does not restore existing chats or messages. The historical <code>SingleDevice</code>
step and acknowledgment APIs retain their names and consent rules, but current
findings no longer declare all multi-device use unsupported. Hosts may opt in via
<code>OnboardingOptions::pass_device_notice_when_none_found</code> to pass <code>SingleDevice</code>
automatically after complete empty discovery (while keeping <code>single_device_notice</code>
populated) and <code>OnboardingOptions::create_missing_inbox_list</code> to publish the
recommended kind <code>10050</code> inbox list automatically after complete discovery confirms
none exists (reported in <code>OnboardingSnapshot::created_inbox_list</code>). See the shared
<a href="__MARMOT_BASE__docs/native-apps.html#single-device-notice">notice copy and advisory discovery limits</a>.
Hosts adopt that presentation through localization; MDK owns the pause, discovery
and publication gate.</p>
<ul>
<li>KeyPackages are published to (and fetched from) the account's NIP-65 relays; there is no dedicated KeyPackage relay
list.</li>
<li>Generated account setup can supply public indexers for copies of the relay lists and kind <code>0</code> metadata. Indexers are
publication-only: they are not declared in NIP-65, used for KeyPackages, or recorded as bootstrap relays. Indexer
copies are best-effort per endpoint, start after operational bootstrap confirmation and before initial KeyPackage
publication, never delay account readiness, and are cancelled on runtime shutdown or account removal.</li>
<li>Import flows can check whether those lists already exist before writing local account state. The same status API can
fetch relay-list events from supplied bootstrap relays and store discovered user relay/KeyPackage data for
deterministic CLI development.</li>
<li>A KeyPackage publish or rotation never replaces lists the identity already published. When the cached lists are
incomplete (an identity imported offline, or a kind <code>10002</code> with read relays only), it first reads the published
lists from the app's relays and the outboxes they advertise, and adopts what it finds. It publishes the app's relays
only for a list that read proved absent. A read that could not finish fails with <code>DirectoryLookupIncomplete</code>, and a
published list with no usable relay fails with <code>MissingRelayLists</code>; neither publishes anything. An open generated
setup still owns its lists.</li>
</ul>
<p><strong>Publication.</strong> KeyPackage publication keeps a stable replaceable <code>d</code> tag per account and tracks the decoded
KeyPackage ref separately. Normal publish reuses only a cached current-profile last-resort package; explicit rotate, a
legacy cache entry, or a lifetime-policy rejection creates a new current-profile package under the same slot. The
session runtime refreshes the slot at least weekly, after a consumed Welcome and when supported capabilities change;
see <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-session/README.md#this-devices-keypackage-slot">marmot-session</a>.</p>
<p><strong>Inventory.</strong> <code>account_key_package_records</code> / <code>account_key_packages</code> expose one current relay event per addressable
slot in the validated fetch window. <code>account_key_package_relay_events</code> returns that window's current and superseded
public events, so a client can delete a superseded event id without targeting the current winner or inventing a second
Published row.</p>
<p>Local-first hosts should call <code>local_account_key_packages</code> immediately, then independently await
<code>refresh_account_key_packages</code> and replace the displayed snapshot.</p>
<ul>
<li>The local read is storage-only: it does not wait for network startup, start a worker, or query relays. It is
synchronous SQLCipher I/O on the caller's thread, so keep it off a UI or main thread. All local rows have
<code>relay == false</code>.</li>
<li><code>local_state</code> is the durable lifecycle (<code>Current</code>, <code>PendingReplacement</code>, <code>RetainedPrivateMaterial</code>, <code>OtherOwned</code>);
<code>record.relay</code> is a validated relay observation. Do not infer lifecycle from empty event IDs or <code>published_at</code>. A
retained row stays <code>RetainedPrivateMaterial</code> even when that exact event is observed (<code>record.relay</code> becomes true).</li>
<li>A failed or cancelled refresh must keep the local result. Empty bootstrap relays remain network-enabled. After a
mutation, re-read local inventory rather than applying an older refresh.</li>
</ul>
<p><strong>Legacy cutover.</strong> Account open performs the strict profile cutover before transport processing: the encrypted session
transactionally retires every locally stored legacy KeyPackage private bundle, then the app best-effort deletes cached
and relay-discoverable legacy kind <code>30443</code> events. A private owner-only retry marker is written before relay cleanup, so
a crash or relay failure cannot restore legacy join capability or lose the obligation to publish a current replacement.
Legacy Welcomes are terminally rejected. Already-joined legacy groups remain usable by their existing members,
including their Media V1 state, but membership additions and re-additions are refused.</p>
<h2 id="user-directory-and-search">User directory and search</h2>
<p>The user directory is keyed by Nostr pubkey. Account setup and the daemon can refresh a local account's contact-list
event, pre-cache direct follows, and cache profile metadata for those likely contacts. Runtime startup builds chunked
directory subscriptions for local accounts and known users so profile, follow-list, relay-list, and KeyPackage updates
keep warming the cache.</p>
<p><strong>Direct-follow availability.</strong> <code>follow_availability_page(account_ref, after, limit)</code> reads a keyset-paged projection
of the selected account's direct cached follows without networking. <code>ready</code> records a selected current compatible
KeyPackage and its <code>fresh_until</code> deadline (the earlier of MLS expiry and publication freshness), not proof that a
particular client is installed. <code>unknown</code> covers missing, stale,
incomplete, malformed, replaced, and expired results. A completed clean, deleted, or obsolete miss is <code>not_found</code> for 15
minutes, with check and expiry timestamps plus network provenance.</p>
<p><code>refresh_follow_availability</code> processes at most 100 follows with four concurrent target lookups, a 10-second target
deadline, and a five-minute target-processing budget. Results persist per target and remain readable while the refresh runs.
Poll <code>follow_availability_status</code> for aggregate progress and call <code>cancel_follow_availability</code> with
the observed operation id to stop it without cancelling a newer operation. Completed refreshes have a 60-second
cadence. Pages contain at most 100 rows and always join the current follow list, so account switches and unfollows do
not expose another account's projection.</p>
<p><strong>Profile sanitization.</strong> Incoming kind <code>0</code> strings are sanitized in <code>nostr-directory</code>'s <code>src/records.rs</code> before they
are cached:</p>
<ul>
<li><code>about</code> keeps normalized line breaks: adjacent CRLF and a lone CR become LF, U+2028 and U+2029 become LF, and interior
blank lines stay. Every other known string (<code>name</code>, <code>display_name</code> / <code>displayName</code>, <code>picture</code>, <code>banner</code>, <code>nip05</code>,
<code>lud16</code>) stays single-line.</li>
<li>Both modes remove tab and every other control, including NUL, ESC, BEL, DEL, and C1 (U+0085 is removed, not treated as
a newline). Ends are trimmed after filtering, the value is capped at 4,096 Unicode scalars, and any trailing whitespace
exposed by that cap is trimmed.</li>
<li>A previously cached bio that already lost its line breaks stays until a newer event is accepted; an equal
<code>created_at</code> does not replace the cached row. Publishing a local profile caches the submitted value directly without
reparsing it.</li>
</ul>
<p><strong>Cache-only search.</strong> <code>search_cached_users(searcher, query, limit)</code> searches public profiles learned through <strong>any
connected account</strong>, including un-promoted profiles from previous searches, without relay access or group membership
reads. A profile learned during a search under one account is intentionally searchable under another. Private
labels/nicknames do not participate. <code>is_followed_by_searcher</code> is relative only to the selected account; another
account's follows never confer that label. The older <code>search_user_directory</code> remains the explicit offline graph-radius
query.</p>
<p><strong>Streaming search.</strong> <code>search_users</code> emits a <code>CachedResultsFound</code> batch, then streams Vertex (Open Ranking) profile
discovery independently of the bounded follow-graph traversal. The runtime resolves group co-members on the graph path,
after the subscription is returned.</p>
<ul>
<li>Consumers insert <code>new_results</code> and replace <code>updated_results</code> by <code>account_id_hex</code>, then re-sort. <code>total_result_count</code>
counts unique people. Deduplicate by account ID across searches and pages as well as within a stream.</li>
<li>Radius 255 means no established graph distance yet; one may arrive later. Radius 1 also includes group co-members, so
only the explicit follow flag means &quot;You follow&quot;. Requested radius windows filter known distances; other
cached/provider identities remain discoverable and can recur on later pages.</li>
<li>Cache materialization is capped at 10,000 distinct identities per account cache (in account-ID order), matching the
shared directory's cap; the cache-only API and the stream's initial cache batch return at most 10,000 results. At that
scale local results can be partial; network enrichment remains available.</li>
</ul>
<p>Hosts should run the cache-only call off the UI thread on each query change, debounce network searches separately, and
discard results when the query or selected account changes. Dropping the streaming subscription cancels both network
sources, including blocked membership reads. A failed cache read or unavailable group membership is an optional-source
failure: search continues without that input rather than emitting a terminal error. Vertex's signed profiles are cached
only in the un-promoted search tier; discovering a stranger never creates a live per-author subscription. Traversal
keeps its radius, candidate, batch, and timeout bounds. Aggregate <code>search_stage</code> timings separate cache reads,
membership, provider response, profile hydration, and network completion, without logging queries or identities.</p>
<h2 id="groups-and-invitations">Groups and invitations</h2>
<h3 id="start-a-direct-conversation">Start a direct conversation</h3>
<pre><code class="language-rust">pub async fn start_direct_conversation(
    &amp;self,
    account_ref: &amp;str,
    peer_account_id: &amp;str,
) -&gt; Result&lt;GroupId, AppError&gt;

pub async fn start_direct_conversation_with_options(
    &amp;self,
    account_ref: &amp;str,
    peer_account_id: &amp;str,
    options: DirectConversationOptions,
) -&gt; Result&lt;GroupId, AppError&gt;
</code></pre>
<p><code>MarmotAppRuntime::start_direct_conversation</code> accepts a hex or npub peer identity. The account worker serializes the
existing deterministic direct-conversation lookup with creation. If no reusable conversation exists, it creates an unnamed
group with the creator and peer as admins in the same founding state and Welcome. Reusing a group preserves its roles
without an admin-policy update. Generic creation remains separate and does not infer direct-chat intent from a name or roster.</p>
<p>The returned opaque MLS group id confirms canonical local state, not Welcome delivery. Retained Welcome delivery continues
independently. Cancellation after command admission detaches the caller while the worker completes creation and retains
delivery work. Retry after cancellation, response loss, or projection failure recovers and reuses the canonical engine group,
even when the chat-list projection is missing. If a matching canonical group is eligible for reuse but cannot hydrate, retry
returns an error rather than creating another group. Removed and disbanded copies do not block a fresh start. Concurrent
starts on the same account return one local group. Simultaneous starts by different accounts can create two groups, each
with both accounts as founding admins.</p>
<p><code>start_direct_conversation_with_options</code> takes founding options for a new group. A nonzero
<code>DirectConversationOptions::disappearing_message_secs</code> is written into the founding MLS state and Welcome, as
<code>AppCreateGroupOptions</code> does for generic creation, so the recipient joins with that duration and no retention commit
follows. Options apply only when the call creates the group: reuse, retry, and same-account concurrent starts return the
existing group with its founding duration and roles, whatever duration they propose. A nonzero duration requires the
peer's KeyPackages to support message retention. When a lookup finds only KeyPackages incompatible with the chat's
founding requirements, the start returns <code>AppError::IncompatibleKeyPackage</code> if relay-list discovery, the KeyPackage
reads and one more read all completed. KeyPackage reads return only the deletion requests tagged with the KeyPackage
kind, so on every relay they covered the lookup also asks for a deletion request naming the newest refused KeyPackage or
its <code>d</code> slot. If it finds one, that KeyPackage is dropped and the peer's remaining KeyPackages decide the result. If any
of the three did not complete, the start returns <code>AppError::DirectoryLookupIncomplete</code>. Either refusal creates no chat.
The lookup is bounded: complete discovery requires reading relay lists on the configured directory relays and on every
eligible outbox the newest list names. KeyPackage reads cover those outboxes, a tied list's outboxes when one read admits
them, and at most eight more configured directory relays. A relay that a list names twice, or with and without a
trailing root slash, is one relay: it is read once and counts once toward a read's limit. A compatible KeyPackage
published only elsewhere is not seen.</p>
<p>If the newest list names an eligible outbox not queried for relay lists, finding no usable KeyPackage returns
<code>AppError::DirectoryLookupIncomplete</code>, even after a deletion removes the last known slot. Finding no usable KeyPackage
also returns this error while the journal keeps a publication of the peer in a <code>d</code> slot that the lookup did not account
for: the reads returned neither that publication nor a newer one in the same slot (not counting one dated past the
clock-skew allowance), the journal knows no newer one there either, and no deletion request covers it. The journal keeps
a publication for 30 days and five minutes from its creation and holds a bounded number of publications and deletion
requests. A publication it has dropped no longer blocks a verdict, and a deletion request it has dropped no longer
accounts for one. A relay list published in the same second as the peer's and naming other relays never supports an
incompatibility. If a tied list names an eligible outbox that no KeyPackage read covered, the start reports an
incomplete lookup rather than a missing KeyPackage. This can happen when the two lists together name more outboxes
than one read admits.
<code>start_direct_conversation</code> is the same call with default options, which leave disappearing messages disabled.</p>
<p>There is no immutable cross-client DM provenance, so MDK cannot prove legacy groups eligible for automatic admin repair.
Legacy and generic groups retain their authoritative roles, including unnamed two-member groups. Clients using generic
creator-only creation remain interoperable: recipients accept the founding admin set through the Welcome, but cannot
self-promote if they are not admins. Those clients must adopt the explicit start operation to create symmetric direct chats.</p>
<p><strong>Experimental shared invitation decisions.</strong> With device groups enabled, updated clients share Accept/Decline for
one authenticated admission generation and its automatic sibling Adds (mdk#2628 D96). A separate external Add batch
or admission fork can prompt again; older unidentified invites stay local-only. A sibling Add forwards how the adding
device holds the chat: its original inviter, and for an unidentified copy whether it is confirmed, so the new device
shows it confirmed or as an invitation from that inviter (mdk#3546). Higher version wins, with decline
winning an equal version. Acceptance preserves membership, block/rejoin checks and explicit archive intent. Decline
records durable work for this matching local leaf's ordinary Leave; a later accept never cancels an already-requested
Leave or joins a device. <code>published = 0</code> with <code>CompletionUnknown</code> reports pending work, not completed departure by
all devices. An explicit user Leave, including declining an invitation, also records Decline for the current identified
admission before departure publication when this device trusts a device group. Archive, local deletion, sign-out and removal never create that
choice. Unknown admissions, absent device-group trust and a held maximum decision version keep ordinary leaf Leave
independent; a maximum skips a new choice rather than preventing departure.</p>
<p>A known decline for the current admission also holds new automatic sibling Adds, even before ordinary Leave can be
requested. Private KeyPackage requests follow the ordinary stock rules. A decline does not reach a copy this device
already deleted locally. A later winning accept can resume an existing opted-in
flow; it creates no Add or join obligation. Other generations and new founding admissions stay independent, and
already admitted or signed traffic follows its ordinary settlement rules.</p>
<p>This uses kind475 plus versioned sibling Welcomes, with no new host command or capability negotiation. Custom
experimental senders and receivers must update together before using invitation sync; V1 Welcomes and their retries
are not retrofitted. Released builds still cannot enable device groups. Hosts continue to render MDK's invitation
and membership projections and must not infer broader account-wide departure across unrelated generations.</p>
<p><code>AppCreateGroupOptions::initial_admins</code> names invited account references to grant admin in the founding group state.
The creator remains an admin. Omitting this option preserves creator-only admin authority.</p>
<p><strong>Creating and inviting.</strong> Group creation and invites take pubkeys at the action boundary. The app canonicalizes and
deduplicates the requested roster and fetches current KeyPackages in bounded multi-author relay batches before building
the MLS add.</p>
<p>Create and invite return <code>GroupMemberResult&lt;T&gt;</code>: an optional operation result and ordered <code>member_outcomes</code>, one per
canonical account. Each selected account reports its device count; selection does not imply Welcome delivery or joining.
Unavailable accounts carry typed package, inbox-route, or incomplete-lookup outcomes and are omitted from the one MLS
operation. If a nonempty roster has no eligible account, <code>operation</code> is <code>None</code> and no group or commit is created.
An explicitly empty create still creates a creator-only group.</p>
<p>Invalid input, self-inclusion, invalid admin intent, and authorization failures remain whole-operation errors.
Empty invitations and invitations that add no device remain errors, even when another requested account is unavailable.
Storage failures propagate instead of being classified as unavailable recipients. Initial admins must belong to the
requested roster, but only selected accounts receive their requested role.
<code>AppCreateGroupOptions::member_resolution</code> defaults to <code>Partial</code>; <code>Atomic</code> rejects the entire roster on its first
recipient failure. <code>invite_members_with_initial_admins</code> takes the same policy explicitly. <code>start_direct_conversation</code>
uses atomic resolution, preserving its existing failure behavior.
Simulator app/process membership actions also use atomic resolution before mutating their tracked groups.</p>
<ul>
<li>Cached packages are useful for discovery, but cannot authorize an invitation or substitute for a failed relay lookup.
This also applies to another account on the same installation: its local package record is not an invitation
shortcut, and its published package must be reachable on relays. Relay freshness is not proof that the recipient still
owns private material; it avoids authorizing from a stale local copy.</li>
<li>Hosts may prewarm the same bounded composition lookup without reserving packages or durably admitting strangers; the
final action still discovers routes, reads unexpired prewarmed outboxes only as hints, and fetches packages again
before the mutation validates them; only a later prewarm skips discovery. Each prewarm call
requests a fresh readiness signal, so debounce roster changes. The process-local prewarm cache keeps only bounded
relay metadata; only completed discovery and advertised-outbox metadata hops renew its freshness deadline, and a
usable package returned after an incomplete metadata hop does not make previously cached routes fresh.</li>
<li>Directory diagnostics (such as <code>wn keys check</code> / <code>keys fetch</code>) may still describe cached public packages. Their availability
result is advisory and does not guarantee a fresh relay lookup or acceptance by the create/invite admission policy.</li>
</ul>
<p>When advertised outboxes have no usable invitation package, lookup makes one supplementary pass over up to eight
safe configured discovery endpoints that were not already searched. Explicit bootstrap endpoints supply this set for
direct directory lookups. Successful advertised lookups skip the supplementary pass. Recovery keeps observed
replacement barriers and requires complete package coverage and completed deletion queries for each usable candidate
across the searched routes, and for the newest refused candidate before it reports an incompatibility. Separate exact-event and timestamp-scoped coordinate filters ask for one signed deletion;
unrelated deleted posts cannot fill their limits. Any verified matching deletion rejects the candidate, even when
another route is incomplete. Accepting a candidate requires complete empty queries on every required route; unknown
coverage and the twelve-candidate budget remain retryable. Signed deletions cannot revive an older slot version.
For direct diagnostics, the existing future-record cache fallback also requires this proof for its cached public
metadata. Incomplete recovery refuses that fallback; a revoked or superseded cache entry is never returned.
Cached entries without a usable public event identifier are ineligible for this fallback.
Member resolution and direct lookup each have a 50-second overall deadline. Relay visibility still cannot prove that
the recipient retains the private package, or that every relay disclosed all replacements and deletions.</p>
<p><strong>Routing.</strong> New Nostr-routed groups generate <code>marmot.transport.nostr.routing.v1</code> at creation, store the component bytes
in signed MLS app data, and project the decoded <code>nostr_group_id</code> plus relay list into group subscriptions and publish
targets.</p>
<p><strong>Leaving.</strong> An admin account's Leave, including declining a pending invitation that made it an admin, is refused with
<code>AdminCannotSelfRemove</code> before anything is written or sent; the host demotes it first (<code>self_demote_admin</code>) and then
leaves, and a last admin first makes another member an admin. <code>requires_self_demote_before_leave</code> says so. With
device groups on (the default; <code>MarmotApp::admin_leave_steps_down</code>), User Leave instead records the leave and lets the
engine step this account down when another active administrator account remains, then request its own leaf's SelfRemove;
the call returns before the step-down is published. The last active administrator account is refused on all its devices
before a choice or departure is published (mdk#3014 keeps that automatic step-down off elsewhere). Queued work is
pending, not completed departure; native Leave owns its retry. Sign-out never records a shared Decline; in a chat its
account administers with another account it steps the account down and then leaves (mdk#2818, below). The coarse
chat-list Leave action only opens this authoritative flow. A recorded Decline remains if a later eligibility check
refuses departure. Without a trusted device group there is no new shared departure obligation. Already admitted native
work follows its ordinary retry rules.</p>
<p><strong>Welcomes.</strong> Incoming welcomes are joined automatically at the MLS/session layer, then projected as pending local
chats. Clients render accept/decline UI from the group record: accept clears <code>pending_confirmation</code>; decline publishes a
leave, clears the pending flag, and archives the local projection so normal chat lists hide it.</p>
<p>For outbound Welcomes, canonical group creation or a confirmed Add can succeed while delivery fails. Subscribe to
<code>WelcomeDeliveryPending</code> and read <code>pending_welcome_deliveries</code> for the retained repair handles. Their optional
<code>size_class</code> explains an all-target size refusal on the observed attempt, without relay details or an assumed relay
limit. A legacy Welcome can have earlier exposure hidden by a crash or expired bookkeeping: neither a present class
nor Unknown proves delivery or non-delivery. This also applies to a Welcome <code>EventTooLarge</code> error; keep native retry
work and confirmed state. A specific diagnosis may become Unknown after a coarse legacy retry, while the same delivery
debt and membership remain. Notices remain once per process/Welcome; use the query or an explicit retry's error for
later causes. Diagnosis storage is best effort and never owns retries, adds another member, or rolls back the Add.</p>
<p><strong>Members are accounts.</strong> An account with several devices holds one MLS leaf per device in a group. Every member
projection groups leaves by account: member records, rosters, member-id pages and conversation snapshots list each
account once with its <code>device_count</code>, and <code>member_count</code>, admin counts and direct-chat detection count accounts. A chat
between two accounts stays direct, and takes its title and avatar from the other account, whatever devices either
person uses. Membership rows follow the engine's account-level changes: a second device joining, or one of several
leaving, makes no row; an account's first device joining or last device leaving does.</p>
<p><strong>Committed group activity.</strong> Commands and maintenance retain native cleanup and commit activity before subscription
work can suspend. Manual and scheduled convergence retain subscriber deltas through route refresh, checkpoints,
notifications and invitation recovery. Quiet observations return repaired deltas once without republishing the accepted
MLS commit. Cancellation preserves the owning client's pending work; these queues are session-local, not a crash-durable
event journal.</p>
<h2 id="conversations">Conversations</h2>
<p><strong>Consuming received messages in local insertion order.</strong> Rust consumers can subscribe to runtime events before
their initial read, then call <code>messages_after_insert_order(account, query, after)</code> with a group, a positive page
limit and a saved <code>AppMessageRecord::insert_order</code> (zero for a first read). The query returns matching source rows in
ascending local insertion order, including late arrivals with older sender timestamps. Process each page in order and
save the position of the last successfully handled row, including rows deliberately skipped (for example, sent or
invalidated rows). Repeat until empty. Keep the mark with the account-device database, group and kind filter that
produced it. Coordinate checkpointing with consumer side effects if processing must survive a crash without duplicates.</p>
<p>Use <code>MessageReceived</code> to wake the reader for that group. After receiver lag or restart, drain every tracked group.
Ordinary inbound projection commits a retained source before broadcasting. Recovery can announce an existing row
again. Imported history can add rows without a <code>MessageReceived</code>, and an edit targeting erased content can have no
stored row. Reconcile periodically if silent inserts matter.
Each page excludes blocked authors, blocked pending invites, retired stream starts and rows past their stored expiry.
Unblocking, updates and invalidations can change earlier results without moving their positions. Reread earlier rows
when reconciling those changes. The existing <code>messages_with_query</code> limit selects the newest window by sender timestamp.</p>
<ul>
<li><strong>Timeline search.</strong> <code>timeline_messages_with_query</code> and <code>subscribe_timeline_messages</code> accept <code>TimelineMessageQuery</code>.
The query combines literal Unicode-lowercased substring search, sender, inclusive <code>since</code>, exclusive <code>until</code>, and
<code>TimelineAttachmentType</code> filters before the page limit. Time bounds use <code>timeline_at</code>. Attachment types are <code>Any</code>
(the default), <code>Image</code>, <code>Video</code>, <code>Audio</code>, <code>File</code>, and <code>Attachment</code> (any attachment).
Group queries retain canonical chat order unless <code>search_wall_clock</code> is true. With that flag, searches order by
<code>(timeline_at, message_id_hex, group_id_hex)</code>; account-wide search cursors also require <code>cursor_group_id</code>.
Default account-wide queries and windows retain timestamp/message-id ordering and cursors.
Subscription windows retain filters and ordering through paging and live refreshes, use each
edge row's group for cursors, and preserve a scrolled-back window's inclusive upper bound. Filtered and explicit
wall-clock windows refresh from storage instead of applying unfiltered projection deltas.</li>
<li><strong>Drafts.</strong> Rust app/runtime draft commands expose selected metadata, conditional save/clear, keyed attachment bytes,
and revision-bound sends. Post-commit invalidations let conversation owners reload the selected composer; durable
outbox acceptance clears only the submitted revision. See the
<a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/docs/marmot-architecture/further-context/conversation-drafts.md">draft lifecycle contract</a>.</li>
<li><strong>Presentation.</strong> The shared conversation presentation builds a compact header, shared capability hints, and a
complete dictionary for its bounded visible identity references from local caches. Native management policy delegates
to the same Rust selector. See the
<a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/docs/marmot-architecture/further-context/conversation-presentation.md">conversation presentation contract</a>.</li>
<li><strong>Live window.</strong> <code>MarmotAppRuntime::open_conversation_window</code> combines that presentation with bounded history,
retained read state, and the selected draft in one initial/live handle. It opens at first unread or latest, follows
new arrivals in latest mode, preserves explicit/history anchors, and serializes paging with refreshes. Capture
failures keep timed retries; account teardown and subscription drop close the handle. It never marks read or loads
attachment bytes. UniFFI and C expose the same handle. See the
<a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/docs/marmot-architecture/further-context/conversation-live-window-plan.md">live conversation contract</a>.</li>
</ul>
<p><code>MarmotAppRuntime::submit_media_attachments</code> admits previously uploaded references
with an optional <code>reply_to_message_id</code> before its client-token argument. A target
adds <code>e</code> and <code>q</code> reply tags to the same kind-9 message as every attachment and the
optional caption. <code>None</code> sends ordinary media. The method validates the target
as exactly 32 bytes of hexadecimal and persists it in lowercase without reading,
consuming, or changing the composer draft.</p>
<p><code>upload_media_with_client_token</code> and <code>upload_media_files_with_client_token</code>
capture the reply from their request's <code>message_tags</code> when <code>send</code> is true, as
White Noise Linux does before its upload worker starts. Either <code>e</code> or <code>q</code> may
name the target; multiple references must agree, ignoring hexadecimal case.
Reply references with missing, malformed, or conflicting targets fail before
any PUT. Both wrappers retain the lowercase target through upload and durable
admission without consulting the composer. With <code>send</code> false, their existing
upload-only behavior is unchanged.</p>
<h2 id="agent-events">Agent events</h2>
<p>Agent programs (marmot-agents) send agent items as kind 1201 and people's answers and controls as kind 1202, in the
shape of marmot-agents <code>docs/design/agent-kinds.md</code> (D-076). The content is a plain rendering; everything else is in
tags. MDK renames one tag of that design: a turn names the chat message that started it with
<code>[&quot;started_by&quot;, &lt;event id&gt;]</code>, not <code>e</code>, so an edit of the item still has exactly one <code>e</code> tag.</p>
<ul>
<li><strong>Sending.</strong> <code>submit_custom_event</code> (crash-safe, by client token) and <code>send_custom_event</code> take kinds 1201 and 1202.
An item must carry <code>v</code>, <code>state</code>, <code>title</code>, <code>harness</code>, <code>item_id</code>, <code>seq</code> and <code>fields</code> (JSON with a <code>type</code>), and an <code>e</code>
only as the parent of an item in a thread (below); a request must carry one <code>p</code> and <code>details</code> (JSON with an
<code>action</code>). Every other tag passes through unchanged. Each
encoded event, an item's edits included, is at most <code>AGENT_EVENT_MAX_BYTES</code> (64 KiB); a larger one is refused.</li>
<li><strong>Later versions.</strong> <code>submit_tagged_edit_for_local_send(original_token, content, tags, token)</code> with the original
item's token sends a kind-1009 edit naming the item's first event and carrying the whole item again with a higher
<code>v</code>. Resubmitting a token after a restart returns the same event and sends nothing new.</li>
<li><strong>Only to the members it was for.</strong> <code>submit_custom_event_to_members</code> and
<code>submit_tagged_edit_for_local_send_to_members</code> take the member accounts (hex pubkeys, the sender's included) the
event may reach. The engine checks the group's member accounts when it encrypts the event, so an event still queued
when another account joins is not sent: <code>local_send_status</code> reports <code>RefusedNewMembers</code> and its row is retracted.
A listed account's devices, including ones it links later, receive it.</li>
<li><strong>Projection.</strong> One row per item at its first event, holding the version with the highest <code>v</code>: its content and
tags replace the row's, an older version that arrives late changes nothing, and an edit that arrives before its
item is applied when the item arrives. The row is not marked edited. Within one second a turn's rows are
ordered by the first event's <code>seq</code>. <code>TimelineMessageRecord::agent_item</code> is the parsed latest version, with its
<code>settles</code>; it is <code>None</code> for an item MDK cannot read, such as the old shape. A kind 1202 has no row.</li>
<li><strong>Late joiners.</strong> A member added after an item began never gets its first event, only its later edits, and each
edit carries the whole item. Until the first event arrives (it may come in a sibling's history), the first edit
this device received stands in for it (not the one with the earliest <code>created_at</code>, which its sender chooses): the row has the first event's id, sits at that edit's place, shows the highest version, and has
<code>agent_item_first_event_missing</code> set, so the app can say the item started earlier. An item in a thread stays in
it when its edits repeat <code>E</code>/<code>K</code>/<code>P</code>; without them it shows in the main timeline. Only the sender of that
edit can change or delete the row, and its retention and import source are that edit's. Once retention removes
an item, an edit of it that arrives later does not show it again.</li>
<li><strong>Subagent threads.</strong> A subagent is a thread hanging from its <code>task</code> item (marmot-agents D-121). Every item in it
carries NIP-22's tags: <code>E</code>/<code>K</code>/<code>P</code> name the top-level subagent's <code>task</code> item and <code>e</code>/<code>k</code>/<code>p</code> the immediate parent,
and the subagent's words are kind 1111 comments with the same tags. MDK places such an item in its thread
(<code>TimelineMessageRecord::thread</code>) and quotes its parent in <code>reply_to_message_id_hex</code> unless it names <code>started_by</code>.
An edit names its target with <code>e</code>, so it carries no parent <code>e</code>; it may repeat <code>E</code>/<code>K</code>/<code>P</code>, and the item stays
where its first event placed it. A person answers in the thread with <code>send_thread_message</code>, which names the item's
root and the item as its parent. The rules are in
<a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/docs/marmot-architecture/overview/thread-messages.md#agent-items-in-threads">Replies and Thread Messages</a>.</li>
<li><strong>Alerts.</strong> An item notifies only while its latest version is an approval or a question that is <code>waiting</code>, or a
turn that ended <code>failed</code>; its notification is keyed by the item's first event. Kind 1202 never notifies, and nor
does a chat message tagged <code>[&quot;phase&quot;, &quot;commentary&quot;]</code> or the agent's own words in a thread under one of its items;
those words never count as unread either.</li>
<li><strong>Receiving requests.</strong> A kind 1202 arrives as <code>MessageReceived</code> like any other message and is read with
<code>message_by_id</code> or <code>messages_after_insert_order</code>; <code>AgentRequest::from_tags</code> reads its agent, item and action.</li>
</ul>
<h2 id="encrypted-media-endpoints">Encrypted media endpoints</h2>
<p>Encrypted media and encrypted group images are uploaded as opaque <code>application/octet-stream</code> blobs. A compatible Blossom
server must accept arbitrary binary data rather than only recognizable image, audio, or video payloads. New groups sign
the deployment's <code>MarmotDeployment::new_group_media_endpoints</code> into their encrypted-media component, and uploads try
those endpoints in order. Encrypted group images use the deployment's <code>group_image_endpoint</code>.
<code>MarmotDeployment::white_noise()</code> sets White Noise's ordered ciphertext-compatible list and primary endpoint. The
neutral default sets neither: new groups then carry no encrypted-media component and stay text-only, and setting or
fetching a group image is refused. Nothing falls back to White Noise's servers.</p>
<p>These endpoints are also the only hosts an invitation's ratchet tree is fetched from automatically. When a Welcome carries its tree by
reference, the recipient would otherwise fetch the tree before the user accepts the invite, so MDK fetches it automatically only from
the recipient's own deployment servers: an invite whose usable tree locators lie only on other hosts is persisted without contacting
those hosts (and with the KeyPackage untouched) and surfaced via <code>pending_external_tree_invites</code>, where the host app can prompt for
explicit consent before calling <code>accept_external_tree_invite</code> or <code>decline_external_tree_invite</code>. Re-add and rejoin Welcomes follow the
same automatic rule, since the group a Welcome names is only its sender's claim until the tree arrives; a <code>ReInit</code> successor of a group
the user accepted may auto-fetch only from the deployment's servers plus that predecessor group's already-authenticated
<code>encrypted-media.v2</code> <code>default_blob_endpoints</code> (unknown third-party locators are held for explicit consent), while explicit
<code>confirm_group_rejoin</code> stays unrestricted. Removing a server from this list moves invites into groups that still upload there onto the explicit consent path.</p>
<p>The endpoint list is embedded in the signed <code>marmot.group.encrypted-media.v1</code> component. Changing application defaults
does not rewrite existing group state. An active group admin can migrate an existing group with
<code>replace_encrypted_media_blob_endpoints</code> through the app runtime or UniFFI API.</p>
<p>Encrypted group images differ: no endpoint is stored in group state, so upload and fetch both resolve against the
deployment's <code>group_image_endpoint</code>. Clients configured with different values therefore look for group images in
different places; re-setting the group image republishes it to the current endpoint.</p>
<h3 id="attachment-derivative-eviction">Attachment derivative eviction</h3>
<p><code>MarmotAppRuntime::attachment_removals(account_ref, cursor, limit)</code> reads
historical body removals without starting acquisition, a worker, or network
activity. Each record identifies the group, message, original source message,
and attachment index, with a <code>CleanedBySetting</code>, <code>Removed</code>,
<code>CompletedUnretained</code>, or <code>Unavailable</code> state. Expiry records follow native
cleanup; attachment reads still enforce the deadline immediately.</p>
<p>Keep one cursor per account-device store. Pages contain at most <code>limit</code>
records (<code>1..=256</code>), and the journal retains the latest 4,096 records.</p>
<ol>
<li>Read with your saved cursor, or <code>None</code> on first use.</li>
<li>If <code>reset_required</code>, keep the returned cursor while reconciling every
derivative against fresh native attachment state. Save that cursor after
reconciliation, then read from it to catch concurrent removals.</li>
<li>Otherwise, evict each listed derivative before saving <code>next_cursor</code>.
Repeat while <code>has_more</code>.</li>
</ol>
<p>Evictions must be idempotent. A record describes a past loss, so a body may
have been downloaded again by the time you apply it. Never use the journal
to authorize a derivative read; retain the fresh native-state check.
An interrupted eviction can replay its page. A cursor from another store,
a store reset, or trimmed history requires full reconciliation.</p>
<h2 id="custom-emoji-sets">Custom emoji sets</h2>
<p><code>MarmotApp</code> reads NIP-51 emoji sets (kind 30030) so a host can offer opt-in custom emoji. Every network step is a
separate call the host makes after a user action:</p>
<table class="mm-responsive-table" role="table">
<thead role="rowgroup">
<tr role="row">
<th scope="col" role="columnheader">Call</th>
<th scope="col" role="columnheader">Network</th>
<th scope="col" role="columnheader">What it reaches</th>
</tr>
</thead>
<tbody role="rowgroup">
<tr role="row">
<td data-label="Call" role="cell"><code>sync_emoji_sets</code>, <code>fetch_emoji_set</code>, <code>user_emoji_list</code></td>
<td data-label="Network" role="cell">Relays, text only</td>
<td data-label="What it reaches" role="cell">Sets: the account relays and the runtime's configured relays (the sticker pack read relays), plus up to 8 relay hints from a pasted <code>naddr</code>. The account's own kind-10030 list: the account relays only</td>
</tr>
<tr role="row">
<td data-label="Call" role="cell"><code>fetch_emoji_set_asset</code>, <code>fetch_emoji_set_cover</code></td>
<td data-label="Network" role="cell">One image host</td>
<td data-label="What it reaches" role="cell">The host the set's author chose for that emoji or the cover; nothing is stored</td>
</tr>
<tr role="row">
<td data-label="Call" role="cell"><code>install_emoji_set</code></td>
<td data-label="Network" role="cell">Every image host in the set</td>
<td data-label="What it reaches" role="cell">Downloads each emoji once and stores the bytes</td>
</tr>
<tr role="row">
<td data-label="Call" role="cell"><code>emoji_sets</code>, <code>emoji_set</code>, <code>installed_custom_emoji</code>, <code>read_installed_custom_emoji</code>, <code>uninstall_emoji_set</code></td>
<td data-label="Network" role="cell">None</td>
<td data-label="What it reaches" role="cell">Local storage only, read on the blocking pool</td>
</tr>
</tbody>
</table>
<p>Sync never fetches an image. Image fetches reveal the user's IP address to the image host, so hosts disclose them
before calling. Each image fetch takes the <code>event_id_hex</code> of the set version the user was shown and fails with
<code>EmojiSetChanged</code>, before any request, when a sync or fetch has stored another version since: a newer version can
name other hosts, and the user must see those before revealing their address to them. Install does not fetch the set
text either; with nothing stored it fails with <code>EmojiSetNotFound</code>. They use the hardened Blossom fetch: HTTPS on public hosts only, with loopback, private, link-local,
unspecified and IPv4-mapped addresses refused before connecting and again after every redirect.</p>
<p>Installing pins one set version (its event id) and stores each emoji's bytes and SHA-256 in the account database. A
later change to the set's URLs or images reaches nothing until the user reinstalls; reads check the stored hash.
Install is all-or-nothing. An <code>EmojiSetInstallControl</code> passed with it reports progress (entries finished of entries to
try, bytes received) and cancels: no new download starts, those in flight are dropped and nothing is stored, so a
cancelled reinstall keeps the previous snapshot. Runtime shutdown and storage close cancel running installs the same
way. The final write is atomic and not interruptible.
<code>user_emoji_list</code> reads the account's kind-10030 list for suggestions; MDK never publishes or edits it. Installed
emoji carry no URL: to use one in a chat, upload its bytes as an encrypted attachment, so the set's image URL and
address never reach a group.</p>
<p>Limits:</p>
<table class="mm-responsive-table" role="table">
<thead role="rowgroup">
<tr role="row">
<th scope="col" role="columnheader">Limit</th>
<th scope="col" role="columnheader">Value</th>
</tr>
</thead>
<tbody role="rowgroup">
<tr role="row">
<td data-label="Limit" role="cell">Sets per discovery sync</td>
<td data-label="Value" role="cell">60 newest, at most 16 versions of one address per fetch</td>
</tr>
<tr role="row">
<td data-label="Limit" role="cell">Emoji per set</td>
<td data-label="Value" role="cell">500 (later entries skipped as over the cap)</td>
</tr>
<tr role="row">
<td data-label="Limit" role="cell">Shortcode</td>
<td data-label="Value" role="cell">1–64 bytes of ASCII letters, digits, <code>-</code> and <code>_</code> (the chat custom-emoji rule)</td>
</tr>
<tr role="row">
<td data-label="Limit" role="cell">Image</td>
<td data-label="Value" role="cell">4 MiB, 4096 px per side, 200 frames; PNG/APNG, GIF, WebP or JPEG, decided by the bytes. A response typed as a non-image (such as <code>text/html</code>) is refused; any <code>image/*</code> type, right or wrong, is not checked against them</td>
</tr>
<tr role="row">
<td data-label="Limit" role="cell">Installed sets</td>
<td data-label="Value" role="cell">50</td>
</tr>
<tr role="row">
<td data-label="Limit" role="cell">Stored bytes</td>
<td data-label="Value" role="cell">32 MiB per set, 128 MiB in all</td>
</tr>
</tbody>
</table>
<p>Invalid, duplicate, failed and over-cap entries are dropped and reported in <code>skipped</code>; a set fails only when no entry
is usable. Reinstalling the installed version keeps each verified image whose refresh fails or does not fit: that
entry stays installed, counts in <code>installed_count</code> and is not in <code>skipped</code>. Shortcode collisions between installed sets are flagged on each <code>installed_custom_emoji</code> row and left to
the host.</p>
<h2 id="application-owned-group-state">Application-owned group state</h2>
<p><code>MarmotAppRuntime::group_app_component</code> reads opaque application-owned component bytes from local MLS state;
<code>update_app_component</code> replaces one optional component through an admin-authorized MLS commit. The same methods are
exported by UniFFI and C. Updates to required components are rejected; use the existing typed APIs for protocol
settings.</p>
<p>Applications allocate their own component ids at or above <code>APP_OWNED_APP_COMPONENT_ID_START</code> (<code>0xf000</code>) and version
their own payloads. Ids below that boundary are refused. The boundary exists because the protocol registry allocates
upward from <code>0x8001</code> and is still growing: an application that picked the next unassigned private-use id would have that
id assigned out from under it by a later registry entry, which both breaks its own writes and starts applying protocol
format validation to bytes already committed in live groups. Nothing coordinates ids between applications, so treat the
range as first-come and version the payload.</p>
<p>Payloads are capped at <code>APP_COMPONENT_DATA_MAX_LEN</code> (4096 bytes). Before staging an application update, MDK limits the
resulting application-owned state to 32 entries and 8192 encoded bytes, including each entry's id and TLS length prefix.
Replacements count once; empty values still occupy a slot. These are local authoring limits; unknown optional state
received from peers stays opaque. Component state is re-encoded into the GroupContext of every later commit and into the
GroupInfo of every Welcome, so an oversized value inflates every commit and can push a Welcome past a relay's event-size
limit — after the commit is already staged. This is a settings channel, not a blob store; put bulk data behind a
reference.</p>
<p>An absent component returns <code>None</code>; a present empty payload returns <code>Some(Vec::new())</code>. Empty payloads do not remove a
component. The state survives message expiry and reaches newly invited members in their Welcome, without sharing earlier
application-message history. Unsupported clients preserve optional component bytes without interpreting them.</p>
<p>Refresh on runtime group events (including <code>EpochChanged</code> and convergence) and after local updates. Reads are serialized
through the account worker and may wait behind an in-flight mutation. Updates use existing publication and convergence
semantics; hosts must handle publication uncertainty and <code>GroupChangeSuperseded</code> rather than assuming a successful local
change wins every later concurrent commit. This API does not add automatic retries of an application's desired value.</p>
<h2 id="explicit-full-history-repair">Explicit full-history repair</h2>
<p><code>MarmotAppRuntime::repair_full_history</code> requests one owner-authorized explicit-history obligation and runs the account's
one recovery job for it in place: a NIP-77 comparison of every route over the retained-inventory window, then bounded
admission of what it fetched through ordinary ingest. It installs and replays no subscription. It never reports
complete: full history has no lower bound, and no comparison searches below the inventory floor. When every required
relay certified its route's window and every difference was durably admitted, the repair returns <code>BelowRetentionWindow</code>,
naming the unsearched older history, and closes its request: it leaves no explicit-history debt, raises no &quot;history may
be incomplete&quot; notice and records no coverage. Otherwise it returns <code>CoverageUnproven</code> and its debt stays open for the
owner's ordinary retries. Each pass fetches at most 16 missing events per relay, so a large gap can take further repairs
or automatic passes. Known-event recovery can instead complete from a validated retained copy. Maintenance uses its
separately fenced boundary.</p>
<p>The Rust <code>AppError::FullHistoryRepairIncomplete</code> preserves a bounded <code>FullHistoryRepairIncompleteReason</code> and an
independent <code>delivery_loss_pending</code> flag. Worker/binding calls retain their existing error channel; their safe error
code reports outstanding delivery loss when present, with cancellation taking precedence. No incomplete attempt is
converted to a success. Rust callers can inspect <code>AppError::full_history_repair_incomplete()</code> for the typed reason and
independent loss flag, including through <code>AccountCatchUp</code>. It never parses display strings. The API shape for repair
calls is unchanged.</p>
<p>The explicit attempt may wait up to 60 seconds for a process credit, then gets its own 60-second cooperative budget for
setup, comparison and admission. The comparison gets the first 50 seconds: a route still comparing then times out, and
the routes that finished are admitted and checkpointed in the remaining 10, stopping at a turn boundary if the whole
budget runs out. Cancellation discards a comparison in flight and also stops admission at a turn boundary. A started
ingest/checkpoint finishes first, so this is not a hard bound on an individual storage operation. A certified window
still wins over the clock: the attempt reports <code>Cancelled</code> if cancelled, <code>Deadline</code> if admission ran out or the cutoff
left the window uncertified, and otherwise <code>BelowRetentionWindow</code> or <code>CoverageUnproven</code>. Partial progress remains
durable, outstanding loss survives reopen, and only qualified completion plus the exact live acknowledgment can reclaim
captured loss evidence. The only other way to release its cursor fence is the user dismissing that loss's &quot;history may
be incomplete&quot; notice (below), which is never coverage.</p>
<p>The account remains serialized during repair. The worker can serve committed member/roster snapshots while the
comparison runs off the worker; mutations, subsequent repair requests, and reads behind queued mutations retain FIFO
order. Send fairness remains #1947 work. All automatic history triggers use the same owner, job and durable pacing;
bounded investigation can leave unresolved debt parked for new evidence or explicit repair.</p>
<h2 id="linked-devices">Linked devices</h2>
<p>While device groups are enabled, creating a chat includes linked siblings from the start when this device holds compatible
private KeyPackages for them. This applies even with &quot;Add to all my chats&quot; off, which covers older chats. Missing private
KeyPackages never delay creation or fall back to public slots; the missing device needs a later Add or invite. Sibling
Welcomes travel privately through the device group, independently of the other accounts' Welcome deliveries.</p>
<p><code>MarmotAppRuntime::linked_devices(account_ref)</code> lists this account's own devices as <code>LinkedDevice</code>s, from the roster of
the device group this device trusts (mdk#2628): this device first (<code>is_this_device</code>), then by <code>linked_at</code>. Each carries
its KeyPackage slot (<code>slot_id_hex</code>, the handle device actions take), label, client and platform, who linked it, its
<code>LinkedDeviceStatus</code> and its settings. It is empty until this device trusts a device group, or while the host keeps device groups off. The device group's own events never reach hosts; <code>MarmotAppEvent::LinkedDevicesChanged</code>
says to re-read. It also fires once each time the account's worker opens or reconnects, so it may fire with no visible
change.</p>
<p><code>MarmotAppRuntime::device_security_status(account_ref)</code> returns a <code>DeviceSecurityStatus</code> for a device-group security
screen: the trusted device group's ciphersuite, required app components and the account post-quantum key each roster
device's leaf carries (<code>DeviceGroupSecurity</code>), this device's own account key, and one <code>KeyPackageSlotStatus</code> per
configured ciphersuite, primary first, saying whether it is published and which account key it carries. Keys are
SHA-256 hashes, as <code>PeerPqKeyAlert</code> shows them; the read returns no secret and changes nothing. Re-read it on
<code>LinkedDevicesChanged</code>.</p>
<p>Each device writes its own <code>client</code> and <code>platform</code>: <code>MarmotAppConfig::key_package_client_name</code> and
<code>MarmotAppConfig::device_platform</code> (a short name such as <code>iOS</code>), trimmed, and empty when blank or over 64 bytes. It
writes them with its next KeyPackage announcement in the device group.</p>
<p><code>MarmotAppRuntime::rename_linked_device(account_ref, slot_id_hex, label)</code> renames any of the account's devices, this one
included: one roster commit in the device group, through the same roster write path as slot announcements, that changes
only that entry's label and rename id. The label is at most 64 bytes of UTF-8; empty clears it. While the device group
has an earlier change of this device's in flight, the rename is refused as <code>DeviceGroupRefused(&quot;device_group_busy&quot;)</code>
with nothing sent, since a commit then could build on a roster that is about to change; retry later. A rename whose
commit loses a fork is made again on a later maintenance pass, unless another user edit of that device won; that one
stands. Show the label the next list returns after <code>LinkedDevicesChanged</code>, not the one the user typed.</p>
<p><code>MarmotAppRuntime::update_linked_device_settings(account_ref, slot_id_hex, add_to_all_chats, bring_history, keep_while_inactive)</code>
changes any linked device's supplied settings, this device included. Each setting is optional: omitted values come
from the current roster on the account worker, so changing one toggle does not restore another from a stale screen.
A patch that still matches after earlier-edit recovery sends no new edit. Enabling <strong>Add to all my chats</strong> permits
eligible direct post-link Adds while that flow is still adding, and gap filling under its conditions; turning it off
does not leave joined chats. The approving device's direct post-link pass sends no gap-fill claim (kind 458), so
other devices leave a newly linked device to it, in the chats it is in, while it is active: for up to a week after
the link, until two hours pass without a heartbeat from the approver. The approver does not add the device to a chat
another device holds a live claim for. This prevents competing Adds in the usual case only: a claim that arrives late
at the hand-off, or a device running a version before this rule, which gap-fills at once, can still race the
approver; selected-parent presence checks and ordinary branch selection still apply.
<strong>Bring chat history</strong> applies to future sibling Adds and transfers still owed; enabling
it does not backfill chats already joined or recreate a transfer discarded while it was off. <strong>Keep while inactive</strong>
stops automatic removal of an <code>Inactive</code> device; it does not stop the mark, explicit removal or sign-out. The devices
mark and remove inactive siblings themselves; see the <a href="__MARMOT_BASE__docs/native-apps.html#linked-devices">shared linked-devices contract</a>.</p>
<p>On the editing device, new automatic Adds and history transfers wait for a differing local setting intention to
settle. Existing history debt keeps its original expiry; once ready, a history setting that is off discards that debt.
This does not recall deliveries already handed off or change what another device sends before it learns the edit.</p>
<p>A rename and a settings change share one recovery record. Before accepting another edit of that device, the runtime
tries the existing recovery of an earlier lost edit and re-reads the roster. Retry <code>device_group_busy</code> only while it
remains unsettled. A successful no-op never leaves an opposite lost intention to apply later. A competing user edit
of that device wins as a whole, even if it changed a different toggle. Refresh the displayed label and flags on
<code>LinkedDevicesChanged</code>. These commands are refused only while the host keeps device groups off. Custom clients writing post-link settings must adopt
this user-edit marker rule before using the feature; earlier draft writers must update first.</p>
<p>When another of the account's devices removes this one, the account stops on this device once it reads the removal, and
nothing more is sent from it. <code>MarmotAppEvent::DeviceUnlinked</code> fires once, after the account is signed out; from then on
<code>ManagedAccount::unlinked</code> and <code>signed_out</code> stay set, and signing in, logging in, importing its key or starting
onboarding for it fails with <code>AccountHomeError::AccountUnlinked</code>. Stop showing its local history; reads still return it,
as for any signed-out account. <code>sign_out_and_wipe</code> wipes the account without leaving its chats or deleting its slot,
which the other devices did; signing in again is then a new link.</p>
<p><code>sign_out_and_wipe</code> signs out through the account's other devices when this device has a linked device that is not
signing out too. It records in the device group that it is leaving, which can take about 30 seconds to settle, then
leaves only the chats no other device can take it out of, deletes its slot and wipes; the other devices then remove it
from the device group and from the rest. <code>WipeOutcome::groups_left_to_siblings</code> counts the chats it left to them. When
it can't ask them in time, it tries to leave every chat itself, reporting any it can't in <code>group_leave_failures</code>, and
sets <code>siblings_not_reached</code>: tell the user its other devices couldn't be asked, and that they may still list it until
the user removes it from one of them. The other devices show it as <code>LinkedDeviceStatus::Leaving</code> until they remove it. A
device removed while it signs out finishes signing out and is not unlinked. Signing out targets this device only; it
does not submit an account-wide Leave decision. An active admin's SelfRemove is refused, so in a chat its account
administers with another account, where none of the account's other devices has a leaf, it steps the account down first
and then leaves, as an admin's Leave does (mdk#2818). One wait of about 30 seconds covers all such chats, and each
counts in <code>groups_left</code> only once this device sees the commit that removes it. Otherwise <code>group_leave_failures</code> reports
it: its step-down was not accepted in time, the account is off the admin list but the removal was not seen in time (it
stays a member), or the account became the chat's last admin. A blocked leave ends that chat's wait; the sign-out does
not wait for a branch change that could unblock it. A chat this device was already leaving gets nothing new and joins
the same wait. This device keeps its leaf, and the sign-out reports the chat, where the account is the chat's last
admin, where another of the account's devices stays in it (a step-down takes the admin rights from every device), and
once its device group removed it during the sign-out. An eligible sibling can still remove this device while the account
remains an admin.</p>
<p>Sibling assistance requires a trusted device group with another Active or Inactive device and this device's own
roster entry already carrying its tag signature key. It applies only to chats that support same-account device
removal and have the required tagged leaves. <code>groups_left_to_siblings</code> records a handoff, not confirmation that removal
completed. Outside admin chats, <code>groups_left</code> counts successful local leave calls, not confirmed membership removal. The call still attempts
local account deletion when remote departure fails: show the chats in <code>group_leave_failures</code> and check
<code>local_cleanup.completed</code> separately. Completed local cleanup does not prove this device left every chat.
A queued member Leave appears in <code>group_leave_failures</code>.</p>
<p>An account that cannot run a worker here (signed out, lacking its registered external signer, or excluded by
onboarding's worker gate) signs out on its own immediately. Unfinished onboarding that runs setup traffic but still
refuses ordinary commands also signs out on its own immediately. Temporary worker-start failures and unreadable
onboarding state retry within the same deadline. Runtime shutdown ends the sibling wait promptly and reports <code>siblings_not_reached</code>; any remaining cleanup failure is reported separately.</p>
<h3 id="chat-history-from-another-device">Chat history from another device</h3>
<p>A device linked with &quot;Bring chat history&quot; receives each chat's history from the device that added it (mdk#2628 4.2).
Each sibling-imported <code>TimelineMessageRecord</code> names its source in <code>imported_from</code> (<code>HistoryImportSource</code>: the device's
slot and its roster name now). Draw &quot;Imported from &lt;device&gt;&quot; for that source, and say &quot;another device&quot; for an empty
name: a device with no name, one no longer linked, or before this device first read the roster. Names are resolved
when rows are read, so a rename shows after <code>LinkedDevicesChanged</code>. The additive <code>history_import_provenance</code> field
identifies either <code>Device(slot)</code> or <code>Backup(source)</code> in core timeline pages, incremental projections and conversation
windows. Live rows have no provenance. The legacy <code>imported_from</code> field remains sibling-only: its absence alone does
not distinguish live history from a backup. A backup is &quot;restored from backup&quot;, never an unnamed device; its public
archive identity proves neither its writer nor historical authorship. The UniFFI and C timeline/conversation DTOs
carry the same typed provenance; their legacy sibling field stays unchanged.</p>
<p>Imported history carries the chat's app events (messages, reactions, edits, polls, attachment keys and the like)
but deliberately leaves out two kinds of timeline rows, so a chat's imported stretch shows neither:</p>
<ul>
<li><strong>Group system rows</strong> (kind 1210: renames, photo changes, admin changes, members added, removed or leaving,
disappearing-timer changes). Each device derives these from the commits its own MLS state processed, and the
timeline marks them as authenticated group state. A new device never processed the commits before it joined, so
it cannot vouch for them, and MDK does not present a sibling's account of them as authenticated.</li>
<li><strong>Deleted and admin-removed messages.</strong> The deletion erased the message's content, so no placeholder can be
checked against the message's id. An author's kind 5 or an admin's kind 4891 is imported with the history, so it
still hides the message if the original arrives later. A legacy kind 5 that removed another author's message is not
honored on the new device.</li>
</ul>
<p>A backup leaves out the same two kinds of rows. Changes made after the device joined show as usual. To explain the
gap, a host can say that group changes and deleted messages from before this device was linked are not shown.</p>
<p><code>MarmotAppRuntime::chat_history_imports(account_ref)</code> lists each held chat whose history is <code>Receiving</code> (a delivery
waits to be imported; <code>retrying</code> once an attempt to get its bundle failed) or <code>Imported</code> (the latest import's source and time).
It shows facts only: a chat with nothing to bring sends nothing, so no chat waits for one, and a delivery that expired
after a week leaves nothing. A delivery for a chat this device does not hold yet appears once it joins.
<code>MarmotAppEvent::ChatHistoryImportsChanged</code> fires whenever that answer changes, as rows are pruned or a source device
is renamed too, and once each time the account's worker opens or reconnects. Everything here is empty and silent unless
<code>device_groups</code> is on.</p>
<h3 id="recovery-words">Recovery words</h3>
<p>An account's backups are sealed to a Recovery Key v2 derived from 24 BIP-39 English words (<code>MLKEM768-X25519</code> / <code>HKDF-SHA384</code> / <code>ChaCha20Poly1305</code>, stored as tagged <code>0x02 || ...</code> <code>recovery_public_key</code>), separate from the nsec (mdk#2628, mdk#3975, marmot#545). Existing unreplaced 32-byte v1 roster keys continue writing <code>&quot;v&quot;: 1</code> backups until replaced with new 24-word v2 words.
<code>MarmotAppRuntime::begin_recovery_words(account_ref)</code> makes new words as <code>RecoveryWords</code>: show the 24 <code>words</code> once,
then ask for the words at <code>confirm_positions</code> (1-based) and pass them, in order, to <code>confirm_recovery_words</code>. MDK holds
the words in memory only and forgets them once their change went out or after <code>cancel_recovery_words</code>; a restart
starts over with new words. Confirming keeps only the key's public half: in the device group's roster, or on this
device while it has no device group, until the device group it founds carries it. A device that joins a device group
instead leaves the group's backups as they are and forgets the key it kept. The first device to turn backups on writes
them, and new words from any device keep that writer. A mismatch (<code>recovery_words_mismatch</code>), a busy device group
(<code>device_group_busy</code>) or any other error keeps the words for another try; trying again commits nothing if the roster
already holds their key. <code>turn_off_backups</code> turns backups off for every device of the account by clearing the writer
and the key; backups already written stay until deleted, and turning backups on again takes new words. Both are
refused as <code>device_group_busy</code> while the device group can't take the change, including while a change of this
device's is still in flight. <code>backup_settings</code> says whether backups are on and whether this device writes them, as the
device group's roster holds them now. Two devices changing backups at once can drop one change: MDK commits it again
only while what it changed still stands, and otherwise it stays lost. Read <code>backup_settings</code> each time backup settings
are shown, rather than showing what the user chose, so the user sees a lost change and can make it again. The selected
writer writes bounded backup passes during maintenance; only an accepted pointer publication counts as a backup.
Report <code>set_runtime_backup_background_conditions(wifi, charging)</code> once per runtime, before workers exist and
when either fact changes. Background writer work requires both facts. Same-runtime worker restarts retain the report;
a new runtime starts closed. Already admitted passes finish and settle after false, while later work waits.
The account-shaped <code>set_backup_background_conditions</code> remains a compatibility wrapper: it validates an active,
signable, fully onboarded account before updating the same runtime-wide facts, without starting a worker.
External-signing accounts may report before the host registers its signer; signed worker work still requires that signer.</p>
<p>An OS background task can await <code>run_due_backup_pass(account_ref)</code>. It joins a pass already running, or tries existing
due/writer/backoff/media-credit admission once. The admission wait includes other queued work and startup catch-up.
<code>NotStarted</code> means none was admitted; <code>FinishedAttempt</code> means the
pass and serialized settlement attempt ended, including credit release. It does not prove successful pointer publication,
force a backup, wait for future due work or establish global idle state. Cancelling that caller detaches its wait;
worker stop/replacement returns <code>TransportClosed</code>. Once queued, this caller's wait has no additional timeout; the host
bounds its OS execution opportunity. Manual restore and
supported lower-level <code>AppClient</code> APIs remain independent.</p>
<p>Backup setup and manual restore require <code>device_groups</code> (on by default); unsupported setup/restore returns <code>DeviceGroupRefused(&quot;roster_unsupported&quot;)</code>.
The runtime-wide fact report remains local, and the due-pass wait returns <code>NotStarted</code> when device groups are disabled.</p>
<h3 id="manual-backup-history-restore">Manual backup history restore</h3>
<p>The Rust runtime accepts words (either 24-word v2 or legacy 12-word v1) for one on-demand operation with
<code>begin_backup_restore(account_ref, BackupRestoreWords::new(words))</code>. Move the owned input into MDK and clear any
copies the caller retains; the Rust input guard has redacted Debug output and zeroizes its owned phrase. This is
best-effort erasure of owned buffers, not a guarantee about upstream parser/hash scratch or compiler/register copies. Restore
uses those words independently of the account's current recovery key and never changes that key or enables backups.
It considers every listed archive, one bounded unexpired blob at a time through the existing media lane. A valid
pointer from an incomplete relay view can recover history with a Partial result; a missing pointer in that view is
Unavailable. Only fully completed discovery covering at least one requested relay can prune cached private catalog metadata.</p>
<p>Restore imports only into ordinary chats whose selected MLS tree currently contains this device's own leaf. It checks
before content fetch and again when the worker applies the result; another device's membership is insufficient.
A known current chat is loaded on demand without loading unrelated chats; an unreadable held candidate is skipped
and leaves a Partial result. An
unknown chat gets only private availability metadata in the encrypted account database, without a transcript, MLS
group, routing, membership or KeyPackage. After a real later join, the restore watch wakes and
<code>backup_history_availability(account_ref, group_id)</code> can say that history may be available and identify the variable-length
<code>recovery_public_key: Vec&lt;u8&gt;</code> (1,223-byte <code>tagged_pk</code> for v2, 32-byte raw X25519 for legacy v1)
of the words needed. No automatic join, re-add, history-absence proof or full account disaster recovery is performed.
Archived read positions, pins, mutes, archive choices and invitation decisions are not applied.</p>
<p><code>begin_backup_restore</code> returns a status with an opaque operation handle; a second active job is refused as
<code>backup_restore_busy</code>. Read <code>backup_restore_status</code> or use <code>watch_backup_restore</code> for aggregate progress. Complete
means the eligible work from that pointer settled, not that all past history was found; Partial keeps successful
imports when a blob fails or membership disappears. Existing live rows win, imported rows create no unread counts,
and the shared history validator handles retained content and attachment keys. Core row provenance identifies the
actual backup source; <code>history_import_provenance</code> also queries an exact held event when needed.</p>
<p><code>cancel_backup_restore(account_ref, operation)</code> names the job so an old action cannot cancel a newer one. Cancellation
and worker shutdown drop the operation's words, entropy and archive keys and stop active work; valid committed history
stays. Already-running bounded crypto work may finish off the worker; it owns no database lease, cannot apply a
cancelled result, and drops its keys with that work. Closing a watch only stops observing. No secret-backed job or
cursor is persisted or resumed: a later explicit
attempt supplies words again. Core Rust operation handles and methods are available here; complete UniFFI/C controls,
provenance DTOs and operation-token codecs remain separate work. Restore uses the same device-group gate
as the writer.</p>
<h3 id="overdue-keypackage-refresh">Overdue KeyPackage refresh</h3>
<p>While this device trusts a device group, each KeyPackage it publishes is first announced in its own roster entry there,
so a device group that can't take that Commit holds the refresh back.
<code>MarmotAppRuntime::key_package_refresh_overdue(account_ref)</code> is true once a refresh is owed, the KeyPackage it would
publish is still unannounced, and the slot's newest publication by this device is a week old, or there is none. Inviters stop treating the device as fresh at 30
days, so tell the user. A routine refresh announces and publishes in one maintenance pass and never shows; one that is
announced but failing at the relays doesn't count. The client recomputes the answer after each maintenance pass, and
<code>MarmotAppEvent::KeyPackageRefreshOverdueChanged</code> says to re-read. Like <code>LinkedDevicesChanged</code>, it also fires once each
time the account's worker opens or reconnects. It is false, and the event silent, unless the host
turns device groups on.</p>
<h2 id="unrecognized-sign-ins">Unrecognized sign-ins</h2>
<p><code>MarmotAppRuntime::unrecognized_sign_ins(account_ref)</code> lists sign-ins of this account that this device does not
recognize as <code>UnrecognizedSignIn</code>s (mdk#2628), the earliest to appear first. Each is a fresh, valid KeyPackage of the
account in a slot that neither this device nor the roster of its device group knows. One that is
<code>before_this_device</code> was found by this device's first check: ask whether the user still has it. Any other is new: ask
whether it was them. The account checks its slots at open, every six hours, and soon after one of its KeyPackages
arrives live; <code>check_sign_ins</code> checks now. <code>answer_sign_in</code> takes a <code>SignInResponse</code>: <code>NotNow</code> keeps one listed
without a prompt, <code>Reject</code> records it as rejected in the device group's roster, and <code>Dismiss</code> ends a prompt another
device answered first. Linking one is device pairing's. <code>MarmotAppEvent::UnrecognizedSignInsChanged</code> says to re-read,
and also fires once each time the account's worker opens or reconnects. All of it is empty and silent without explicit
device-group capability and runtime intent.</p>
<p><code>start_fresh</code> is the answer when the user no longer has the devices the first check found: every sign-in from before
this device is answered Not now, now and when one is listed later, and nothing is rejected, so one of them can still
link this device. It is refused before the first check and once this device trusts a device group. <code>started_fresh</code>
says whether it did so and still has no device group, so the app can say that only chats it is invited to from now on
are here.</p>
<p><code>UnrecognizedSignIn::previously_linked_here</code> is optional local context for a retained link missing from the
currently trusted, settled roster; false means no affirmative context, and the flag neither authenticates the current
publication nor proves permanent loss.</p>
<p><code>UnrecognizedSignIn::other_pq_key</code> (mdk#4241) means the sign-in's KeyPackage carries another post-quantum key than the
account's, or none: contacts who pinned the account's key will see a security warning, hold its invites and leave it
out of theirs. Offer &quot;Another device is using your account. Link it, or your contacts will see a security warning.&quot;
Linking it from this device hands it the account's key and ends the sign-in; there is no separate answer. It is set
only while this device holds the account's key in a post-quantum device group, so it stays off with a classical device
group, without one, and on a linked device that has not taken the account's key yet.</p>
<h2 id="compromise-warning">Compromise warning</h2>
<p><code>MarmotAppRuntime::compromise_warning(account_ref)</code> lists the account's open compromise warning on this device as
<code>CompromiseWarningItem</code>s (mdk#2628), the earliest gathered first; it is empty when no warning is open. Each item means
someone holding the account's signing key published where the account's devices did not: a sign-in answered This
wasn't me (<code>RejectedSignIn</code>), on this device or another, or a KeyPackage this device found in its own slot that it did
not make (<code>ForeignOwnSlotKeyPackage</code>), which warns on this device only and which it has replaced. The warning gathers
this device's rejections and those in its device group's roster; rejections
already in the first roster this device trusts count as seen, and a rejected sign-in leaves once its slot is linked as
a device. <code>dismiss_compromise_warning</code> marks everything it gathers as seen, on this device only; a rejection that
branch selection drops and restores stays seen. <code>CompromiseWarningReason</code> gains reasons in later releases; show one the
host does not know as a generic one. <code>MarmotAppEvent::CompromiseWarningChanged</code> says to re-read, and also fires once
each time the account's worker opens. All of it is empty and silent unless the host turns device
groups on.</p>
<h2 id="peer-key-alerts">Peer key alerts</h2>
<p>Each device pins every peer account to the post-quantum (<code>ML-DSA-44</code>, <code>0x8011</code>) keys it verifies for it on first
contact, from the KeyPackages it selects to invite the account or the leaves of a group it joins (mdk#4157): every key
that one observation shows, since an account whose devices have not yet converged on one key shows a key per device
(marmot#562). A peer seen later with another key, or with none while pinned, may be someone holding that peer's signing
key, a contact who lost their key and made a new one, or another of the contact's devices that does not hold its
account's key yet: nothing a contact sees tells these apart.
<code>MarmotAppRuntime::peer_pq_key_alerts(account_ref)</code> lists those sightings as <code>PeerPqKeyAlert</code>s, the earliest first:</p>
<ul>
<li><code>KeyPackage</code>: a KeyPackage chosen to invite the account. It is not used; an account left with none reports
<code>MemberResolutionStatus::InvalidKeyPackage</code>, and an atomic invite fails with <code>AppError::PeerPqKeyUnconfirmed</code>.</li>
<li><code>Welcome</code>: a leaf of a group this device was invited to. <code>accept_group_invite</code> fails with
<code>AppError::PeerPqKeyUnconfirmed</code>, and the invite stays pending.</li>
<li><code>Commit</code>: a leaf another member added or replaced in a group this device is in. The change applies; the alert stays
until the leaf goes or the user answers. A leaf that never carried <code>0x8011</code> does not raise one.</li>
</ul>
<p><code>confirm_peer_pq_key</code> accepts the key seen and adds it to the account's pinned keys (<code>None</code> forgets them all), dropping
the account's alerts for it; <code>dismiss_peer_pq_key_alert</code> hides them and keeps the pins. A pinned key that a leaf moves
off to another pinned key, as a device taking its account's key does, is unpinned once no leaf carries it. A group that
ended here (left, removed, disbanded or replaced by a ReInit) drops its alerts, and a later selection of an account's
KeyPackages with no conflict drops that account's KeyPackage alerts. <code>pinned_pq_key_hash_hex</code> is the key most recently
pinned. Key hashes are SHA-256 in lowercase hex. <code>MarmotAppEvent::PeerPqKeyAlertsChanged</code> says to re-read. This
account's own devices are not pinned.</p>
<h2 id="linking-a-new-device">Linking a new device</h2>
<p>After pairing reaches <code>Linked</code>, read <code>chat_progress</code> on each <code>DeviceLinkChanged</code>. Each entry identifies the new device by
<code>slot_id_hex</code>. On the approver, <code>remaining</code> counts eligible chats that still need an Add. On the new device,
<code>on_new_device</code> is true and <code>remaining</code> counts expected chats that have yet to join locally. Show the joining banner while
that count is positive. Zero means complete for the reported <code>total</code>. The total can change as the approver's chats change.
<code>closed</code> counts the approver's chats that take no device of this account, which <code>total</code> leaves out, so the new device can
say how many stayed behind; the approver lists them, each with its reason, through <code>chats_closed_to_linked_devices</code>.
An absent entry means progress is unavailable, including before a complete report arrives, with older peers, after opt-out,
or when the direct-add window expires. History import and chats known only to other siblings have their own lifecycles.</p>
<p>Device linking (mdk#2628) runs through the account runtime. It requires the per-client <code>device_groups</code> switch
(on by default); every call is refused otherwise. Each call returns a <code>DeviceLinkSnapshot</code>: the new device's own
link (<code>new_device</code>) and the prompts for sign-ins this device can link (<code>prompts</code>).</p>
<ul>
<li>On the new device, <code>start_device_link</code> asks a device already signed in to link this one. Its state goes from
<code>WaitingForAnswer</code> to <code>Comparing</code>, with seven emoji and their English descriptions for screen readers, then
<code>WaitingForOtherDevice</code> after <code>confirm_device_link_match</code>, <code>Joining</code>, and <code>Linked</code>. <code>cancel_device_link</code> requests cancellation; see the <a href="__MARMOT_BASE__docs/native-api.html#marmotcancel_device_link">cancellation contract</a> for limits.</li>
<li>On a device already signed in, a prompt shows the same code once that device checked the new device's KeyPackage.
<code>link_device</code> takes the prompt id, the new device's label and its two settings, both on by default.
<code>decline_device_link</code> is Not now. The prompt stays <code>Linking</code> until the new device's first change in the device
group arrives, which the new device makes as soon as it joins; with none within an hour, this device removes it
again and both sides show <code>LinkFailed</code>. A prompt also says when the sign-in can't be linked, when the account has
20 devices, when several sign-ins compete, and who added the device on another device.</li>
<li>For explicit local repair, <code>reset_device_group_for_repair</code> follows the <a href="__MARMOT_BASE__docs/native-apps.html#explicit-local-device-group-reset-before-fresh-pairing">shared reset contract</a>
before fresh pairing: it preserves ordinary data but discards this copy's device-group continuity, may refuse while
busy, and does not guarantee fresh admission. Offer it when the snapshot's <code>device_group_stalled</code> is set: this device
can no longer catch up with its device group.</li>
<li><code>device_link_snapshot</code> returns current linking and move progress. <code>MarmotAppEvent::DeviceLinkChanged</code> says to re-read. It
also fires once each time the account's worker opens or reconnects. Unconfirmed comparisons end because their
secrets are memory-only; admitted move bookkeeping resumes from storage.</li>
<li>For incoming-link notices, <code>device_link_activity</code> returns the worker's last published requests without starting a worker,
advancing pairing or waiting for signer approval. Refresh on <code>MarmotAppEvent::DeviceLinkActivityChanged</code>, which can
fire before <code>DeviceLinkChanged</code>. <code>None</code> means the view is unavailable (including during reconnect); <code>Some</code> with an empty
list means no observed incoming requests. Each <code>DeviceLinkAttempt</code> has a local attempt ID, receipt time and display state.
<code>Linking</code> and <code>Linked</code> come only from links this device approved. An attempt for a device another device added to the
roster (<code>AddedElsewhere</code>) is omitted unless this device has attempt-level evidence about it (it already ended, was
superseded as <code>CancelledElsewhere</code>, or arrived for a slot already listed in the roster such as a move request); a
<code>Pending</code> entry can therefore disappear once another device adds the new device.</li>
</ul>
<p>Starting that same linking flow while this device already trusts a device group moves only this device. The snapshot's
<code>moves</code> distinguishes WaitingForWelcome, Joining and Made: the old trust remains until the destination's first selected
own change is present. A pre-Made failure forgets only the destination. The move preserves ordinary chat membership,
local small-state values and their versions; old admitted group-pinned traffic can settle before old local storage is
forgotten. There is no cross-device-group delivery guarantee or immediate quiet deadline. An unrecoverable destination
before Made retains old trust and ordinary repair; it can stay pending indefinitely and need manual local recovery.
Corrupt or unreadable local move facts can fail progress/status reads and need manual recovery or reset/relink; no
automatic unlinked state or notification is promised, and old trust is never reconstructed.</p>
<p>Move views carry local recognition hints for old siblings and destination rejection collisions.
<code>dismiss_device_group_move_sibling</code> dismisses only one hint. <code>LinkedDeviceStatus::Moved</code> distinguishes old-roster
cleanup from removing a device from its chats. Recognition hints apply only on the mover: old siblings may ask “Was this
you?” after cleanup, and the user can dismiss that prompt. See the <a href="__MARMOT_BASE__docs/native-apps.html#moving-this-device-to-another-device-group">host move guidance</a>.</p>
<h2 id="history-may-be-incomplete-notices">History may be incomplete notices</h2>
<p>Recovery parks an obligation after its fixed budget of fruitless attempts instead of retrying forever.
Native replay whose original range has no serving source parks immediately, without spending that budget or
inventing delivery loss. It uses the existing incremental-history notice; a new source generation can rearm
the preserved range. Removing or disbanding a group retires its obsolete native scopes, not unrelated history debt.
<code>MarmotAppRuntime::history_notices(account_ref)</code> lists each parked occurrence as a <code>HistoryNotice</code>: an opaque
<code>notice_id</code>, a <code>HistoryNoticeCause</code> (delivery loss, notification loss, a group's epoch gap, incremental or explicit
history), the group for a group-scoped occurrence, and when it parked. Show it as &quot;history may be incomplete&quot;. A group's
own occurrences also set <code>GroupRecoveryStatus::history_may_be_incomplete</code> and list their ids in <code>history_notice_ids</code>;
account-wide ones (loss, incremental and explicit history) appear only in the list.
<code>MarmotAppEvent::HistoryNoticesChanged</code> announces any change, and a group whose own notices changed also gets
<code>GroupStateUpdated</code>.</p>
<p><code>MarmotAppRuntime::account_recovery_status(account_ref)</code> reads the account's recovery as one <code>AccountRecoveryStatus</code>:
the groups whose history is still being fetched, whether the inbox's is, and every notice as <code>history_notices</code> lists
them. Re-read it on <code>MarmotAppEvent::RecoveryStatusChanged</code>; the recovery runner supplies the catching-up fields.
Current epoch-gap exhaustion emits <code>EpochGap</code>. Other cause labels preserve compatibility; keep exhaustive matches.
<code>HistoryNoticeCause::UnprovenHistory</code> is no longer emitted: what the coverage ledger parks (a relay that refused or
could not prove a route's history, or history the retention window passed before anything proved it) is no evidence
that messages are missing, so it raises no notice. The recovery runner probes a broken relay quietly, an hour after it
breaks and then on an interval doubling to a day.</p>
<p>A rejoin emits one <code>HistoryNoticeCause::BeforeRejoin</code> per new copy of the group. A replacement Welcome (the copy's
install epoch moved and its join epoch was reset) makes the recovery runner retire what the group's routes owed or
parked below the new copy's standing floor, never as coverage. A restart raises no second notice, and dismissing it
retires nothing further. Retired spans stay in the relay re-check; loss inside them reopens them and explicit repair
re-arms them.</p>
<p><code>dismiss_history_notice(account_ref, notice_id)</code> runs on the account worker. After the user accepts that the history may
be incomplete, it durably retires exactly the shown occurrence (a parked obligation or a rejoin), never as coverage or a
recovery success. Loss import, not dismissal, releases the delivery-loss fence; unchanged loss evidence is not imported
again. It returns false for a stale id, including any <code>UnprovenHistory</code> notice id an older build showed, which changes
nothing. A malformed id is <code>AppError::Hex</code>. A higher missing epoch starts a new epoch-gap occurrence.</p>
<p>A relay the recovery runner gave up on raises no notice and needs no dismissal: its unit probes again on its own an hour
after it parks, doubling to a day, under the same park (mdk#3308). New loss over a parked span earns a probe at once.
Explicit full-history repair re-arms every unit.</p>
<h2 id="user-blocking">User blocking</h2>
<p><code>MarmotAppRuntime</code> exposes <code>block_user</code>, <code>unblock_user</code>, <code>get_blocked_users</code>, <code>is_user_blocked</code>, and
<code>subscribe_blocked_users</code>. The same API is available in UniFFI (Swift/Kotlin) and the C ABI. All calls resolve an
existing account reference; user keys use the existing public-key parser. Blocking yourself and repeating an already
completed operation succeed without changing state.</p>
<p>Reads use the account's SQLCipher database. Lists contain <code>public_key</code>, <code>is_private</code>, and local <code>created_at_ms</code>, sorted
newest first with public key as the tie-breaker. The subscription supplies an initial snapshot and subsequent complete
snapshots with a durable revision. Intermediate revisions may coalesce; subscribers replace their local list with each
snapshot.</p>
<p>Changes fetch the latest readable <a href="https://github.com/nostr-protocol/nips/blob/master/51.md">NIP-51 kind 10000 list</a>
from the account's NIP-65 relays (or configured discovery relays). New entries are private NIP-44 tags; legacy NIP-04
content remains readable. Other public and private tags retain their placement. Startup, reconnect, and owned-account
subscriptions synchronize published lists. Whole-list replacement can still cause independent cross-device edits to
compete.</p>
<p><code>BlockListUnavailable</code> means synchronization or definite publication failed; changes learned during the preceding fetch
are retained. <code>BlockPublicationUncertain</code> means delivery or local completion is unresolved. The exact signed event
remains in the account database. While it is unresolved, other edits return the same uncertainty error. Retrying the
original operation reuses it after fetching again; a newer remote replacement supersedes the old intent. Startup
reconciles retained intents against relays. A definite rejection on a later retry cannot disprove delivery of the
original attempt: the intent still fences other edits until that original operation succeeds or a current relay
replacement resolves it. Restoring relay write access may be necessary; retrying alone does not guarantee recovery.
Success requires relay acceptance and committed local state. An unreadable authenticated replacement prevents edits
until a readable replacement catches up, including after restart. Private plaintext never enters the shared directory.</p>
<p>Blocking retains history and existing DMs, disables their user-authored sends, and rejects new DMs with <code>UserBlocked</code>.
It hides blocked authors from app message reads, search, timelines, media lists, reactions, quotes, previews, and
attention counts. Chat-list activity ordering deliberately still advances on blocked traffic; when the latest message's
author is blocked, its preview is blank and no older visible message is substituted. Manual-unread reminders remain
independent. Shared groups continue to process MLS state and permit communication with other members. Pending
invitations from blocked inviters remain stored but hidden; new Welcomes are checked against their authenticated sender
before admission and durably dismissed. Unblocking refreshes retained content and invitations without replaying
suppressed notifications. Raw storage and the runtime diagnostic event stream remain separate from these presentation
APIs. Notification suppression records are removed when their source event or group is physically deleted. Dismissed
Welcome IDs remain for the account's lifetime: they have no admitted group or event to attach retention to, and
forgetting them would allow an old relay delivery to create an invitation after unblocking.</p>
<p>Native screens and imports of old White Noise local databases are outside this feature. Existing published lists migrate
through relay synchronization.</p>
<h2 id="group-reports-and-admin-deletion">Group reports and admin deletion</h2>
<p><code>report_message</code> sends a kind-1984 NIP-56 report with a category and optional explanation. It references a message event
directly, without a revision tag or per-reporter deduplication. Admins use <code>dismiss_reports</code> to label specific report
events with kind 1985 and an optional explanation. Each label is independent.</p>
<p>The existing <code>delete_message</code> API sends kind 4891 for admin deletion of another account's whole chat, reported or not.
An admin deleting their own message sends kind 5 like any author, so it shows as deleted by its author. Kind 5 remains
author-only retraction. Admin authorization comes from authenticated source
state; later demotion does not revoke an established verdict. Group size and name do not affect authorization.</p>
<p><code>content_reports</code> lists individual reports, optionally filtered to a message. <code>report_dismissals</code> lists admin labels.
<code>reported_message</code> returns a reported target's current deletion-masked projection, bypassing personal blocking. Timeline
records expose <code>has_reports</code> through existing subscriptions. There is no shared queue, counter, or aggregate review
status. Hosts choose review UI and notifications. Report explanations follow their own retention and survive target
deletion while retained.</p>
<p>See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/docs/marmot-architecture/overview/content-moderation.md">the implementation contract</a> for source-state
authorization, durable recovery, retention, and client compatibility.</p>
<h2 id="moderation-reports-to-the-operator">Moderation reports to the operator</h2>
<p><code>MarmotAppRuntime::submit_moderation_report</code> privately reports an account to the deployment's moderation team. It
sends a kind-1984 NIP-56 rumor, sealed by the account key and gift-wrapped per NIP-59 to the configured reports key.
The rumor carries the reported key, its report type, a <code>chat.whitenoise.report</code> label (<code>report</code>) and
the optional explanation, with a NIP-59-randomized <code>created_at</code> timestamp. It never carries conversation identifiers or
whether the reporter also blocked the account. This channel is additive: <code>report_message</code> and
the rest of group moderation are unchanged.</p>
<p>The destination is <code>MarmotAppConfig::moderation_report_config</code> or <code>MarmotApp::set_moderation_report_config</code>. An
invalid key or any unsafe relay rejects it whole. Wraps go only to the configured relays, through a publisher that
never authenticates as the account. The signed wrap is staged in the account database first. <code>AcceptedPending</code> and
<code>CompletionUnknown</code> outcomes are retried in the background after <code>catch_up_accounts</code>, or on demand with
<code>retry_pending_moderation_reports</code>. Repeats within 10 minutes return the existing outcome. Each account may send 20
reports per hour. Sign-out and wipe delete the account's queued reports.</p>
<p>See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/docs/marmot-architecture/moderation-reports.md">moderation reports</a> for the wire format and reader steps.</p>
<h2 id="audit-v5-welcome-evidence">Audit v5 Welcome evidence</h2>
<p>Opt-in audit recording writes v5 files (see <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-forensics/README.md"><code>marmot-forensics</code></a>); historical v4 files
stay local until retention expires them. With audit logging enabled, the app records v5 Welcome evidence from
real founding, publication, receipt, peel, join and checkpoint boundaries. The
<a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-app/tests/audit-v5-welcome-probe.md">Welcome probe notes</a> describe those boundaries and the unit tests that exercise them:</p>
<pre><code class="language-sh">cargo test -p marmot-app --lib audit_v5_probe -- --nocapture --test-threads=1
</code></pre>
<p>Local forensic files expire automatically 30 days after their last write, including files that have not been
uploaded. Daily rotation keeps roughly 30 days of history with up to one extra day. Cleanup runs on exclusive app
open and hourly across every account and failed-wipe remnant, even with recording or uploads disabled. Legacy files
age out without rewriting their contents. The separate key-reveal security log is excluded.</p>
<h2 id="run-the-tests">Run the tests</h2>
<p>Unit tests run with <code>-p marmot-app</code>; the integration tests in <code>tests/</code> are the separate <code>marmot-app-tests</code> package.</p>
<pre><code class="language-sh">cargo test -p marmot-app -p marmot-app-tests
# Accelerated recovery/retry scenarios (also enabled by workspace CI):
cargo test -p marmot-app -p marmot-app-tests --features test-policy-overrides
# Opt-in OTLP exporter wire encoding and push:
cargo test -p marmot-app -p marmot-app-tests --features otlp-export
</code></pre>
<p>See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-app/AGENTS.md"><code>AGENTS.md</code></a> for the module map, invariants, and privacy-safe telemetry rules.</p>
`,g={__name:"rust-runtime.html",setup(p){return(u,n)=>{const o=r("DocumentationPage");return s(),a("div",null,[n[0]||(n[0]=t("h1",{id:"rust-application-runtime",tabindex:"-1"},[t("a",{class:"header-anchor",href:"#rust-application-runtime"},[t("span",null,"Rust application runtime")])],-1)),i(o,{document:{repo:e(c),version:e(d),sourceUrl:e(l),html:e(h)}},null,8,["document"])])}}},v=JSON.parse('{"path":"/docs/rust-runtime.html","title":"Rust application runtime","lang":"en-US","frontmatter":{"title":"Rust application runtime","description":"Use the Rust application runtime to manage Marmot accounts, messaging, storage, and networking in a Rust application.","pageClass":"mm-docs","editLink":false,"sidebarDepth":0,"head":[["link",{"rel":"canonical","href":"https://marmot.build/docs/rust-runtime.html"}],["link",{"rel":"describedby","href":"https://marmot.build/llms.txt"}],["meta",{"property":"og:type","content":"website"}],["meta",{"property":"og:site_name","content":"Marmot"}],["meta",{"property":"og:title","content":"Rust application runtime | Marmot"}],["meta",{"property":"og:description","content":"Use the Rust application runtime to manage Marmot accounts, messaging, storage, and networking in a Rust application."}],["meta",{"property":"og:url","content":"https://marmot.build/docs/rust-runtime.html"}],["meta",{"property":"og:image","content":"https://marmot.build/images/share.png"}],["meta",{"property":"og:image:width","content":"1200"}],["meta",{"property":"og:image:height","content":"630"}],["meta",{"property":"og:image:alt","content":"Marmot wordmark and illustration"}],["meta",{"name":"twitter:card","content":"summary_large_image"}],["link",{"rel":"alternate","type":"text/markdown","href":"https://marmot.build/docs/rust-runtime.md"}]]},"git":{"contributors":[{"name":"Vladimir Krstic","username":"","email":"hello@vladimir.design","commits":1},{"name":"erskingardner","username":"erskingardner","email":"202880+erskingardner@users.noreply.github.com","commits":1,"url":"https://github.com/erskingardner"}],"changelog":[{"hash":"0330b27fbdf24e99917ca75283be54594a9152e3","time":1794986838000,"email":"202880+erskingardner@users.noreply.github.com","author":"Jeff Gardner","message":"Add Marmot analytics and search discovery metadata"},{"hash":"c888f0667b4e8801123658fa88f21a9a1ee5c7b5","time":1794346037000,"email":"hello@vladimir.design","author":"Vladimir Krstic","message":"Refresh Marmot website and sync ecosystem content"}]},"filePathRelative":"docs/rust-runtime.md"}');export{g as comp,v as data};
