import{c as t,b as o,d as c,u as e,r as d,o as a}from"./app-D6j3ZgBB.js";const r="mdk",s="0.22.0",l="https://github.com/marmot-protocol/mdk/blob/6ef5a3480b93e1f7ba7ab2f12b997b6ce535b91b/docs/integration/0.22.0.md",p=`<div id="mdk-0210--0220-integration-guide" class="mm-source-title">MDK 0.21.0 → 0.22.0 Integration Guide</div>
<h2 id="scope-and-provenance">Scope and provenance</h2>
<ul>
<li><strong>Baseline:</strong> <code>v0.21.0</code> (<code>abf100f10bcea1a1766210cfd85b2af559478682</code>)</li>
<li><strong>Target:</strong> <code>0.22.0</code> (<code>7feb6f697d18a75f5326026958ccba310ebb2f8d</code>)</li>
<li><strong>Classified SemVer impact:</strong> <code>minor</code></li>
<li><strong>Release notes:</strong> <a href="https://github.com/marmot-protocol/mdk/blob/6ef5a3480b93e1f7ba7ab2f12b997b6ce535b91b/docs/release/0.22.0.md">0.22.0 release notes</a></li>
<li><strong>Previous guide:</strong> <a href="https://github.com/marmot-protocol/mdk/blob/6ef5a3480b93e1f7ba7ab2f12b997b6ce535b91b/docs/integration/0.21.0.md">0.21.0 integration guide</a></li>
</ul>
<h2 id="impact-triggers">Impact triggers</h2>
<ul>
<li>UniFFI breaking ABI changes (1): changed UniFFI type <code>PublicEventPreviewFfi</code></li>
<li>C ABI breaking changes (1): changed C type <code>MarmotPublicEventPreview</code></li>
<li>SQLite storage migrations (7): migrations.rs, migrations.rs, 0115_recovery_replay_admission.rs, 0238_local_submission_media_receipt.rs, 0239_multi_suite_lifecycle_and_history_keys.rs</li>
<li>Pending changelog.d fragment contains <code>### Breaking changes</code></li>
<li>Commit trailer <code>Release-Impact: minor</code> (7): 6ce147325 (Isolate OpenMLS crypto provider boundary and add PQ KATs (#4027)), 6b33643be (cgka-engine: support joins from supplied ratchet trees (#4051)), 012d1020e (feat(identity,storage): per-scheme Identity, migration 0239, and 48B KeyPackageRef audit (#4059))</li>
</ul>
<h2 id="storage-migrations-required-upgrade-coordination">Storage migrations (required upgrade coordination)</h2>
<p>This release advances the SQLite account schema. Downgrade across these migrations is unsupported; update all processes opening the account database together:</p>
<ul>
<li><code>crates/nostr-directory/src/cache/migrations.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0115_recovery_replay_admission.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0238_local_submission_media_receipt.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0239_multi_suite_lifecycle_and_history_keys.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0240_durable_invite_plans.rs</code></li>
<li><code>crates/storage-sqlite/src/shared/migrations.rs</code></li>
</ul>
<h2 id="summary-of-changes">Summary of changes</h2>
<h3 id="breaking-changes">Breaking changes</h3>
<ul>
<li>Keyed <code>cgka-traits</code>'s <code>MaintenanceStorage::{key_package_lifecycle, put_key_package_lifecycle}</code> and <code>AccountDeviceHistoryKeyStorage::account_device_history_key</code> by <code>ciphersuite: u16</code>, with SQLite schema migration <code>0239</code> rebuilding <code>cgka_key_package_lifecycle</code> (primary key <code>ciphersuite</code>) and <code>cgka_account_device_history_keys</code> (primary key <code>(marmot_identity, ciphersuite)</code>); Rust storage callers and trait implementations must pass the ciphersuite wire ID (#3974).</li>
<li>Shared storage schema migration <code>0007_key_package_evidence_indexes</code> bumps <code>shared_schema_migrations</code> from version 6 to version 7 to index key-package replacement, barrier, and eviction-watermark tables. Shared <code>shared.sqlite3</code> files upgraded to version 7 cannot be opened by older MDK readers (<code>StorageError::UnsupportedSchemaVersion</code>).</li>
<li>Changed <code>transport_nostr::DirectoryRelayPlaneEvent::Record</code> to wrap <code>VerifiedDirectoryRelayEventRecord</code> instead of <code>DirectoryRelayEventRecord</code>, preventing callers from constructing or deserializing unverified live directory notification records (#4037).</li>
<li>Upgraded <code>storage-sqlite</code>'s public <code>rusqlite</code> dependency from <code>0.40</code> to <code>0.41</code> (<code>CloseableConnection::new</code>, <code>open_hardened_sqlcipher</code>, and <code>ConnectionGuard</code>); Rust callers must update to <code>rusqlite 0.41</code> and <code>&amp;mut Connection</code> hook/trace registrations.</li>
<li>Added <code>EngineError::WelcomeRatchetTreeUnavailable</code> to non-<code>#[non_exhaustive]</code> <code>cgka_traits::error::EngineError</code> (<code>privacy_safe_kind() == &quot;welcome_ratchet_tree_unavailable&quot;</code>, <code>is_transient() == false</code>) so callers can keep unavailable tree-less Welcome deliveries and rejoin offers pending until their deadline without marking delivery or content deduplication state.</li>
<li><code>MarmotPublicEventPreview</code> gains a trailing <code>share_reference</code> field, which changes its size. Rebuild against the matching header and library.</li>
<li>Rust callers constructing <code>PublicEventPreview::Present</code> or <code>PublicEventPreviewFfi</code> must supply <code>share_reference</code>. Include it or use <code>..</code> in existing match patterns. Regenerate UniFFI bindings alongside the native library to pick up the updated record layout.</li>
<li>Added migration <code>0239_multi_suite_lifecycle_and_history_keys</code> re-keying <code>cgka_key_package_lifecycle</code> by <code>ciphersuite</code> and <code>cgka_account_device_history_keys</code> by <code>(marmot_identity, ciphersuite)</code>, and updated <code>MaintenanceStorage</code> and <code>AccountDeviceHistoryKeyStorage</code> implementations to take <code>ciphersuite: u16</code> (#3974).</li>
<li>Shared storage schema migration <code>0007_key_package_evidence_indexes</code> advances <code>shared_schema_migrations</code> from version 6 to version 7 to add secondary indexes for key-package replacement, barrier, and eviction-watermark pruning; older readers reject upgraded <code>shared.sqlite3</code> files with <code>StorageError::UnsupportedSchemaVersion</code>.</li>
<li>Upgraded <code>storage-sqlite</code>'s public <code>rusqlite</code> dependency from <code>0.40</code> to <code>0.41</code> (<code>CloseableConnection::new</code>, <code>open_hardened_sqlcipher</code>, and <code>ConnectionGuard</code>). Downstream Rust callers must upgrade to <code>rusqlite 0.41</code> and pass <code>&amp;mut rusqlite::Connection</code> when registering SQLite hooks or <code>trace_v2</code>.</li>
<li>Added <code>ciphersuite: u16</code> to <code>MaintenanceStorage::key_package_lifecycle</code>, <code>MaintenanceStorage::put_key_package_lifecycle</code>, and <code>AccountDeviceHistoryKeyStorage::account_device_history_key</code> (#3974).</li>
<li>Added <code>EngineError::WelcomeRatchetTreeUnavailable</code> to non-<code>#[non_exhaustive]</code> <code>cgka_traits::error::EngineError</code> as a distinct non-terminal variant (<code>privacy_safe_kind() == &quot;welcome_ratchet_tree_unavailable&quot;</code>, <code>is_transient() == false</code>) for Welcomes whose external ratchet tree could not be fetched yet.</li>
</ul>
<h3 id="added">Added</h3>
<ul>
<li>Added the non-default <code>pq-ciphersuites-experimental</code> Cargo feature and multi-suite <code>EngineBuilder::supported_ciphersuites</code> configuration to <code>cgka-engine</code>, alongside explicit-suite group, KeyPackage, history-key, and signature accessors while keeping default builds and unfeatured production configurations strictly on <code>0x0001</code> (and keeping off-spec classical suites rejected) (#3974).</li>
<li>Durable size-driven batched invite plans (<code>app_invite_plans</code>, <code>app_invite_plan_members</code>, migration <code>0240</code>): <code>MarmotAppRuntime::invite_members_with_plan</code>, <code>MarmotAppRuntime::invite_plans</code>, and <code>MarmotAppRuntime::invite_plan</code> persist large, mixed-limit, or queued invites in SQLite before staging batch 1, split into sequential inline <code>Add</code> Commits (keeping <code>initial_admins</code> with the batch that adds them), record typed per-invitee size, KeyPackage, authority, and bounded-retry <code>StageFailed</code> refusals without blocking valid invitees, expose <code>AppInvitePlanHoldReason</code> (<code>held_reason</code>) on uncertain publishes or catch-up gates, and resume across worker maintenance, reconnects, and restarts, while legacy <code>invite_members*</code> calls keep single-Commit atomic semantics and fail with <code>GroupCommitPending</code> when an active durable plan exists (<code>AppInviteMembersOutcome</code>, <code>AppInvitePlanHoldReason</code>).</li>
<li>Additive UniFFI and C ABI durable invite plan surfaces (<code>Marmot::invite_members_with_plan</code>, <code>Marmot::invite_plans</code>, <code>Marmot::invite_plan</code>; <code>marmot_invite_members_with_plan</code>, <code>marmot_invite_plans</code>, <code>marmot_invite_plan</code>) preserving existing <code>invite_members*</code> and <code>marmot_invite_members*</code> signatures and atomic behavior.</li>
<li>Added <code>*_with_ratchet_tree</code> Welcome join, ingest, rejoin-consent, trusted-removal retry, and sibling-join methods on <code>cgka_engine::Engine</code> and <code>PreparedRejoin</code> to join tree-less MLS Welcomes using a caller-supplied TLS <code>RatchetTreeIn</code>, enforcing single tree source (<code>inline</code> xor supplied) and full OpenMLS verification while leaving outbound inline Welcomes unchanged.</li>
<li>Added the non-default <code>pq-ciphersuites-experimental</code> Cargo feature and multi-suite <code>EngineBuilder::supported_ciphersuites</code> API alongside explicit-suite group, KeyPackage, lifecycle, and history-key helpers while retaining <code>[DEFAULT_CIPHERSUITE]</code> (<code>[0x0001]</code>) by default and continuing to reject off-spec non-<code>0x0001</code> classical suites (#3974).</li>
<li>Added <code>Engine::join_welcome_with_ratchet_tree</code>, <code>Engine::ingest_unsealed_with_ratchet_tree</code>, <code>Engine::ingest_unsealed_with_ratchet_tree_and_audit_context</code>, <code>Engine::confirm_group_rejoin_with_ratchet_tree</code>, <code>Engine::join_sibling_welcome_with_ratchet_tree</code>, and <code>PreparedRejoin::apply_with_ratchet_tree</code> to join tree-less Welcomes from a caller-supplied TLS <code>RatchetTreeIn</code>, enforcing strict single tree source (<code>inline</code> xor supplied), OpenMLS GroupInfo/tree integrity checks, delivery-only refusal isolation, and non-terminal handling of <code>EngineError::WelcomeRatchetTreeUnavailable</code>.</li>
<li>Added <code>marmot_invite_members_with_plan</code>, <code>marmot_invite_plans</code>, <code>marmot_invite_plan</code>, <code>marmot_invite_members_with_plan_free</code>, <code>marmot_app_invite_plan_free</code>, <code>marmot_app_invite_plan_list_free</code>, and <code>MarmotInviteMembersWithPlanResult</code> / <code>MarmotAppInvitePlan*</code> C ABI types for durable SQLite-backed multi-batch invitations, while keeping <code>marmot_invite_members*</code> atomically single-Commit.</li>
<li><code>MarmotPublicEventPreview.share_reference</code> carries a shareable <code>nostr:</code> URI with public relay hints when one is known, including for NIP-53 live streams.</li>
<li>Added <code>Marmot::invite_members_with_plan</code>, <code>Marmot::invite_plans</code>, and <code>Marmot::invite_plan</code> alongside additive <code>InviteMembersWithPlanResultFfi</code>, <code>AppInvitePlanFfi</code>, <code>AppInvitePlanHoldReasonFfi</code>, and related plan inspection types for durable SQLite-backed multi-batch invitations, while keeping <code>Marmot::invite_members*</code> atomically single-Commit (<code>GroupCommitPending</code> when a durable plan is active).</li>
<li>Cached public event previews expose a shareable Nostr URI with relay hints when available, including for NIP-53 live streams.</li>
<li>Exported <code>MAX_GROUP_RECOVERY_SIGNATURE_BYTES</code> (8 KiB) for bounded non-Ed25519 group recovery grant signatures (#3974).</li>
</ul>
<h3 id="changed">Changed</h3>
<ul>
<li>Plumbed per-group ciphersuites across <code>cgka-engine</code> group hydration, commits, self-updates, Welcome admission (including supplied ratchet trees), KeyPackage lifecycle tracking, recovery signing/validation (alongside bounded non-Ed25519 grant signatures up to <code>MAX_GROUP_RECOVERY_SIGNATURE_BYTES</code> in <code>cgka-traits</code>), and <code>device-tag-v1</code> signing so one account can concurrently operate classical and post-quantum MLS groups (#3974). Reopening an engine without a stored group's suite configured quarantines that group as <code>OpenMlsLoadFailed</code> until re-enabled.</li>
<li>Extended <code>AccountDeviceSignerBinding</code> with backward-compatible per-<code>SignatureScheme</code> signing key and per-<code>Ciphersuite</code> kind-450 proof maps alongside <code>cgka-engine</code>'s lazy multi-suite <code>Identity</code> API, allowed per-<code>(marmot_identity, ciphersuite)</code> history keys to coexist independently across ciphersuites instead of refusing cross-suite rows, and audited 48-byte <code>SHA-384</code> <code>KeyPackageRef</code> (<code>i</code> tag) handling across engine, storage, session, peeler, adapter, directory, and app layers while keeping existing single-ciphersuite callers on <code>0x0001</code> (#3974).</li>
<li>Isolated <code>cgka-engine</code>'s OpenMLS crypto backend behind a single internal <code>provider</code> boundary (<code>EngineCrypto</code> / <code>new_crypto()</code>), retaining <code>openmls_rust_crypto::RustCrypto</code> in production while adding dev-only cross-provider PQ KAT coverage (<code>openmls_libcrux_crypto</code> vs <code>openmls_rust_crypto</code> on <code>0x0052</code>, <code>0x0051</code>, <code>0x0907</code>) and preserving strict <code>0x0001</code> production gating.</li>
<li>Updated OpenMLS to <code>5cd48cd6de</code> (<code>openmls#2286</code>, enforcing <code>draft-ietf-mls-extensions §4.7-4</code>), rejecting <code>AppDataUpdateProposal::remove</code> when the target component has no entry in <code>GroupContext</code>'s <code>AppDataDictionary</code>.</li>
<li>Every outbound Welcome delivery (founding creates, group invites, member recovery, device links, and sibling Welcomes) now carries only its target recipient's <code>EncryptedGroupSecrets</code> entry rather than the full multi-invitee list, shrinking multi-recipient Welcome payloads and keeping co-device deliveries distinct while staying wire-compatible with existing receivers.</li>
<li>Updated <code>Engine</code> group hydration, Welcome admission, commit staging, self-updates, recovery signing/validation (bounded up to <code>MAX_GROUP_RECOVERY_SIGNATURE_BYTES</code>), and <code>device-tag-v1</code> production to derive suites from each group's MLS ciphersuite and sign via <code>ProviderSigner</code> across schemes; reopening without a stored group's suite configured quarantines it as <code>OpenMlsLoadFailed</code> until re-enabled (#3974).</li>
<li>Refactored <code>Identity</code> to hold per-<code>SignatureScheme</code> <code>SignatureKeyPair</code> signers and per-<code>Ciphersuite</code> durable <code>0x8009</code> proofs with strict lazy generation (<code>load_or_generate_for_ciphersuites</code>, <code>ensure_ciphersuite</code>, and per-scheme/per-suite accessors) while retaining single-ciphersuite compatibility methods for <code>0x0001</code> callers, updated history-key storage lookups to be keyed per <code>(marmot_identity, ciphersuite)</code>, and added 48-byte <code>SHA-384</code> <code>KeyPackageRef</code> regression coverage (#3974).</li>
<li>Isolated <code>cgka-engine</code>'s OpenMLS crypto backend behind <code>provider::EngineCrypto</code> / <code>new_crypto()</code> (retaining <code>openmls_rust_crypto::RustCrypto</code> in production), moved <code>openmls_libcrux_crypto</code> and <code>draft-ietf-mls-pq-ciphersuites</code> strictly to <code>[dev-dependencies]</code> for cross-provider PQ KATs, and verified strict <code>0x0001</code> production gating.</li>
<li>Updated OpenMLS to <code>5cd48cd6de</code> (<code>openmls#2286</code>), which rejects <code>AppDataUpdateProposal::remove</code> when the target component is absent from <code>GroupContext</code>'s <code>AppDataDictionary</code>.</li>
<li>Split every multi-invitee MLS <code>Welcome</code> into single-recipient <code>MLSMessage(Welcome)</code> payloads keyed by <code>KeyPackageRef</code> (<code>welcome_split::SplitWelcome</code>) across founding creates, invites, member recovery, device links, and sibling Welcomes, removing per-invitee <code>EncryptedGroupSecrets</code> growth while preserving unmodified receiver compatibility.</li>
<li>Updated <code>rusqlite</code> to <code>0.41.1</code> (<code>libsqlite3-sys</code> <code>0.39.1</code>), adapting <code>rusqlite::Connection</code> hook and <code>trace_v2</code> call sites to the updated <code>&amp;mut self</code> signatures, clearing registered hooks before connection close/drop, and enabling <code>SQLITE_DBCONFIG_ENABLE_QPSG</code> so cached statements keep their query plans on SQLite <code>3.54.1</code>.</li>
<li>Relaxed <code>GroupRecoveryMessage::validate</code> to accept device signature lengths from <code>1</code> through <code>MAX_GROUP_RECOVERY_SIGNATURE_BYTES</code> bytes so post-quantum recovery grants round-trip through the codec while engines retain exact 64-byte validation for Ed25519 groups (#3974).</li>
<li>Extended <code>AccountDeviceSignerBinding</code> with <code>#[serde(default)]</code> legacy fields (<code>mls_signature_public_key</code> for <code>0x0807</code>, <code>account_identity_proof</code> for <code>0x0001</code>), additive <code>signature_public_keys</code> and <code>account_identity_proofs</code> <code>BTreeMap&lt;u16, Vec&lt;u8&gt;&gt;</code> maps, and canonical accessors (<code>ED25519_SIGNATURE_SCHEME_ID</code>, <code>DEFAULT_CIPHERSUITE_ID</code>) (#3974).</li>
</ul>
<h3 id="fixed">Fixed</h3>
<ul>
<li>
<p>Bound ordinary account catch-up sync drains to a resumable work quantum (elapsed time and delivery/skip count, checked on every loop path including already-received skips) and yield early at the next drain turn when a host command, due durable local submission, or shutdown arrives. Yielded slices flush dirty projections and routes without settling the transport cursor or replying early to catch-up callers, and managed-worker drain catch-ups skip inline outbound-fanout resumption so retries stay on the existing per-group convergence and detached tail schedulers.</p>
</li>
<li>
<p>A notification wake on a <code>CursorPersistence::Frozen</code> runtime (the iOS notification service extension) now reports messages the runtime received while no wake was collecting, such as a message that arrived over an open relay connection before its push. Such a runtime keeps one wake listener for its lifetime, reports each message once (including after a cancelled wake), and on overflow rebuilds from messages stored since the runtime started; overlapping wakes take turns within their own time budget. A message notification, whether from a wake (including its overflow recovery) or the live notification subscription, is now withheld when its message was deleted, invalidated or reached its disappearing-message expiry before the notification was built, so removed text never reaches a preview. Other runtimes keep listening per wake, so a foreground app's wake never re-reports messages it already showed (mdk#3939, mdk#4028).</p>
</li>
<li>
<p>Sending a message or group update in a healthy group no longer blocks behind unrelated groups' failed subscription repacks, pending route reissues, or stalled unsubscribes. Pre-send subscription sync now checks account activation and ensures only the target group's own routes are subscribed, leaving background refresh armed to retry unrelated dirty groups (mdk#4012).</p>
</li>
<li>
<p>Cached <code>AccountHome::accounts()</code> with cross-handle epoch and filesystem-metadata validation, latched one-time directory cache cleanup and legacy migration checks per <code>MarmotApp</code>, avoided repeated cleanup scans inside <code>directory_caches()</code>, and removed a redundant <code>cached_relay_list_status()</code> pre-read during live KeyPackage ingestion (#4037).</p>
</li>
<li>
<p>Prevent directory relay sync from entering an unbounded lag/rebuild loop by draining and batching up to 64 ready events per worker turn inline via <code>blocking_directory_task</code>, running sync passes off the select loop, gating automatic rebuilds on newly added watched users rather than updates to existing users, sizing the directory broadcast buffer to 4,096 events, and replacing lag-triggered <code>force_rebuild</code> subscription churn with backed-off (2s to 60s, retrying on failure, 30s quiet reset window) per-endpoint batch catch-up via <code>fetch_directory_events_with_completion</code>.</p>
</li>
<li>
<p>Changed directory sync planning to read only normalized account IDs instead of loading and deserializing full profiles, follow lists, and relay-list JSON payloads, enabled prepared-statement caching with SQLite QPSG on per-account directory caches, and batched full directory cache scans into three snapshot queries (#4037).</p>
</li>
<li>
<p>Eliminate full-table scans, <code>ROW_NUMBER()</code> window sorts, and temporary B-tree / <code>TEMP TABLE</code> allocations in <code>SqliteSharedStorage</code> key-package evidence pruning, skip pruning on no-op replacement replays, eliminate duplicate replacement writes during live KeyPackage ingestion, and batch live evidence writes across drained sync batches into one transaction (<code>#4037</code>).</p>
</li>
<li>
<p>Filtered live directory notifications against active subscriptions before cryptographic verification, cached verified <code>(event_id, pubkey, sig)</code> Schnorr results in the directory forwarder while preserving unconditional <code>verify_id()</code> checks on every event copy, and skipped redundant <code>to_verified_nostr_event()</code> re-verification during verified live batch ingestion (#4037).</p>
</li>
<li>
<p>Included Unix file mode and symlink-aware (<code>symlink_metadata</code>) checks in <code>AccountHome::accounts()</code> cache validation so loosened permissions are re-tightened and symlinked account records are rejected even within the same filesystem timestamp tick (#4064).</p>
</li>
<li>
<p>Prevent high-rate wakes, commands, or deliveries on higher-priority arms of the account worker's biased <code>select!</code> from starving due scheduled jobs (<code>SessionMaintenance</code>, <code>Recovery</code>, <code>ContentBackfill</code>, device-group sync, and MultiDevice sibling adds), by guaranteeing due scheduled jobs a turn after a bounded burst of non-scheduled turns and yielding to the executor after each scheduled turn.</p>
</li>
<li>
<p>Suppress <code>DeviceGroupWakes</code> broadcasts for untracked non-local KeyPackage publications and duplicate sign-in nudges until the local account's sign-in check consumes the pending nudge.</p>
</li>
<li>
<p>Prevent contested fork convergence from freezing and applying a rival branch (such as an un-witnessed member removal) before unattempted <code>PeelDeferred</code> messages in the current peel context are swept and admitted into the collecting convergence pass (#4049).</p>
</li>
<li>
<p>Terminalize deterministic OpenMLS wire, framing, signature, and decryption rejections across <code>Application</code>, <code>Proposal</code>, and <code>Commit</code> messages per-group (<code>Failed</code> / <code>Ignored</code>) instead of returning <code>EngineError::Backend</code> from direct ingest, preventing a single malformed group event from tearing down the account worker, dropping commands in healthy groups during reconnect backoff, or poison-looping on reopen (#4011).</p>
</li>
<li>
<p>Foreground sends finish a deferred-message retry that has already started, even if it runs past the time budget. Later messages remain eligible for the next sweep (mdk#3500).</p>
</li>
<li>
<p>Prevent contested fork convergence from freezing and applying a rival branch (such as an un-witnessed member removal) before unattempted <code>PeelDeferred</code> messages in the current peel context are swept and admitted into the collecting convergence pass (#4049).</p>
</li>
<li>
<p>Latched one-time future-dated directory cache cleanup and legacy directory cache migration checks per <code>MarmotApp</code> and avoided redundant cleanup checks across multi-account <code>directory_caches()</code> loops (#4037).</p>
</li>
<li>
<p>Preserve application tags in token-based media sends.</p>
</li>
<li>
<p>Replay an admitted token-based media send with its original upload references and acceptance without uploading again.</p>
</li>
<li>
<p>Exported <code>configure_statement_cache</code> and added <code>SqliteSharedStorage::public_directory_user_ids</code> for ID-only directory sync planning without deserializing follow edges or JSON metadata columns (#4037).</p>
</li>
<li>
<p>Add secondary and partial indexes (<code>v7.sql</code>) for key-package evidence pruning, scope per-account cap eviction to affected accounts via covering indexes, replace <code>key_package_prune_watermarks</code> temp-table sorting with an indexed read plus in-memory fallback selection, skip pruning on no-op replacement writes, and gate orphan revision cleanup on actual deletions (<code>#4037</code>).</p>
</li>
</ul>
<h3 id="security">Security</h3>
<ul>
<li>Updated workspace OpenMLS dependencies to <code>5cd48cd6de554068a024dac3f90316deae1cb0a1</code> (<code>libcrux-ecdsa</code> <code>0.0.10</code>, resolving <code>RUSTSEC-2026-0625</code>) and upgraded <code>rusqlite</code> to <code>0.41.1</code> with bundled <code>sqlcipher-src</code> <code>420.0.0</code> (SQLCipher <code>4.20.0</code> / SQLite <code>3.54.1</code>, resolving <code>RUSTSEC-2026-0502</code>).</li>
<li>Offer TLS 1.3 post-quantum hybrid key exchange (<code>X25519MLKEM768</code>, <code>0x11EC</code>, RFC 10024) first across all outbound relay WebSocket and HTTPS clients using <code>rustls</code>, <code>ring</code>, and pure-Rust <code>libcrux-ml-kem</code>, with 1-RTT fallback to classical <code>X25519</code> for peers without post-quantum support (#3971).</li>
<li>Bumped bundled <code>sqlcipher-src</code> to <code>420.0.0</code> (SQLCipher <code>4.20.0</code> on SQLite <code>3.54.1</code>), resolving <code>RUSTSEC-2026-0502</code> (SQLite CVE-2026-119375) and retiring the earlier <code>libsqlite3-sys</code> <code>0.38.1</code> git patch.</li>
</ul>
<h2 id="binding-surface-delta">Binding surface delta</h2>
<ul>
<li><strong>Baseline:</strong> <code>v0.21.0</code> (<code>abf100f10bcea1a1766210cfd85b2af559478682</code>)</li>
<li><strong>Target:</strong> <code>7feb6f697d18a75f5326026958ccba310ebb2f8d</code> (classified <code>minor</code>, target <code>0.22.0</code>)</li>
</ul>
<h2 id="uniffi-marmot-uniffi">UniFFI (<code>marmot-uniffi</code>)</h2>
<h3 id="removed-or-changed-exported-types-breaking">Removed or changed exported types (breaking)</h3>
<ul>
<li>Changed <code>PublicEventPreviewFfi</code></li>
</ul>
<h3 id="added-functions">Added functions</h3>
<ul>
<li><code>Marmot::invite_members_with_plan</code>: <code>pub async fn invite_members_with_plan( &amp;self, account_ref: String, group_id_hex: String, member_refs: Vec&lt;String&gt;, initial_admin_refs: Vec&lt;String&gt;, ) -&gt; Result&lt;InviteMembersWithPlanResultFfi, MarmotKitError&gt;</code></li>
<li><code>Marmot::invite_plan</code>: <code>pub async fn invite_plan( &amp;self, account_ref: String, plan_id: String, ) -&gt; Result&lt;Option&lt;AppInvitePlanFfi&gt;, MarmotKitError&gt;</code></li>
<li><code>Marmot::invite_plans</code>: <code>pub async fn invite_plans( &amp;self, account_ref: String, group_id_hex: Option&lt;String&gt;, ) -&gt; Result&lt;Vec&lt;AppInvitePlanFfi&gt;, MarmotKitError&gt;</code></li>
</ul>
<h3 id="added-exported-types">Added exported types</h3>
<ul>
<li><code>AppInvitePlanBatchFfi</code></li>
<li><code>AppInvitePlanFfi</code></li>
<li><code>AppInvitePlanHoldReasonFfi</code></li>
<li><code>AppInvitePlanInFlightFfi</code></li>
<li><code>AppInvitePlanInFlightStateFfi</code></li>
<li><code>AppInvitePlanMemberFailureFfi</code></li>
<li><code>AppInvitePlanMemberFfi</code></li>
<li><code>AppInvitePlanMemberStatusFfi</code></li>
<li><code>AppInvitePlanSourceFfi</code></li>
<li><code>AppInvitePlanStatusFfi</code></li>
<li><code>AppInviteTreeModeFfi</code></li>
<li><code>InviteMembersWithPlanResultFfi</code></li>
</ul>
<h2 id="c-abi-marmot-c">C ABI (<code>marmot-c</code>)</h2>
<h3 id="removed-or-changed-exported-types-breaking-1">Removed or changed exported types (breaking)</h3>
<ul>
<li>Changed <code>MarmotPublicEventPreview</code></li>
</ul>
<h3 id="added-functions-1">Added functions</h3>
<ul>
<li><code>marmot_app_invite_plan_free</code>: <code>void marmot_app_invite_plan_free(struct MarmotAppInvitePlan *ptr);</code></li>
<li><code>marmot_app_invite_plan_list_free</code>: <code>void marmot_app_invite_plan_list_free(struct MarmotAppInvitePlanList *list);</code></li>
<li><code>marmot_invite_members_with_plan</code>: <code>MarmotStatus marmot_invite_members_with_plan(const struct MarmotClient *client, const char *account_ref, const char *group_id_hex, const char *const *member_refs, uintptr_t member_refs_len, const char *const *initial_admin_refs, uintptr_t initial_admin_refs_len, struct MarmotInviteMembersWithPlanResult **out);</code></li>
<li><code>marmot_invite_members_with_plan_free</code>: <code>void marmot_invite_members_with_plan_free(struct MarmotInviteMembersWithPlanResult *ptr);</code></li>
<li><code>marmot_invite_plan</code>: <code>MarmotStatus marmot_invite_plan(const struct MarmotClient *client, const char *account_ref, const char *plan_id, struct MarmotAppInvitePlan **out);</code></li>
<li><code>marmot_invite_plans</code>: <code>MarmotStatus marmot_invite_plans(const struct MarmotClient *client, const char *account_ref, const char *group_id_hex, struct MarmotAppInvitePlanList **out);</code></li>
</ul>
<h3 id="added-exported-types-1">Added exported types</h3>
<ul>
<li><code>MarmotAppInvitePlan</code></li>
<li><code>MarmotAppInvitePlanBatch</code></li>
<li><code>MarmotAppInvitePlanHoldReason</code></li>
<li><code>MarmotAppInvitePlanInFlight</code></li>
<li><code>MarmotAppInvitePlanInFlightState</code></li>
<li><code>MarmotAppInvitePlanList</code></li>
<li><code>MarmotAppInvitePlanMember</code></li>
<li><code>MarmotAppInvitePlanMemberFailure</code></li>
<li><code>MarmotAppInvitePlanMemberFailureKind</code></li>
<li><code>MarmotAppInvitePlanMemberStatus</code></li>
<li><code>MarmotAppInvitePlanMemberStatusKind</code></li>
<li><code>MarmotAppInvitePlanSource</code></li>
<li><code>MarmotAppInvitePlanStatus</code></li>
<li><code>MarmotAppInviteTreeMode</code></li>
<li><code>MarmotInviteMembersWithPlanResult</code></li>
<li><code>MarmotOversizedArtifact</code></li>
</ul>
<h2 id="sqlite-storage-migrations">SQLite Storage Migrations</h2>
<p>Downgrade across these migrations is unsupported. Upgrade all processes sharing an account database together and keep a pre-upgrade backup/export.</p>
<ul>
<li><code>crates/nostr-directory/src/cache/migrations.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0115_recovery_replay_admission.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0238_local_submission_media_receipt.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0239_multi_suite_lifecycle_and_history_keys.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0240_durable_invite_plans.rs</code></li>
<li><code>crates/storage-sqlite/src/shared/migrations.rs</code></li>
</ul>
`,h={__name:"upgrading.html",setup(u){return(g,i)=>{const n=d("DocumentationPage");return a(),t("div",null,[i[0]||(i[0]=o("h1",{id:"upgrade-guide",tabindex:"-1"},[o("a",{class:"header-anchor",href:"#upgrade-guide"},[o("span",null,"Upgrade guide")])],-1)),c(n,{document:{repo:e(r),version:e(s),sourceUrl:e(l),html:e(p)}},null,8,["document"])])}}},_=JSON.parse('{"path":"/docs/upgrading.html","title":"Upgrade guide","lang":"en-US","frontmatter":{"title":"Upgrade guide","description":"Review version-specific breaking changes and migration steps before upgrading an application to the latest stable MDK release.","pageClass":"mm-docs","editLink":false,"sidebarDepth":0,"head":[["link",{"rel":"canonical","href":"https://marmot.build/docs/upgrading.html"}],["link",{"rel":"describedby","href":"https://marmot.build/llms.txt"}],["meta",{"property":"og:type","content":"website"}],["meta",{"property":"og:site_name","content":"Marmot"}],["meta",{"property":"og:title","content":"Upgrade guide | Marmot"}],["meta",{"property":"og:description","content":"Review version-specific breaking changes and migration steps before upgrading an application to the latest stable MDK release."}],["meta",{"property":"og:url","content":"https://marmot.build/docs/upgrading.html"}],["meta",{"property":"og:image","content":"https://marmot.build/images/share.png"}],["meta",{"property":"og:image:width","content":"1200"}],["meta",{"property":"og:image:height","content":"630"}],["meta",{"property":"og:image:alt","content":"Marmot wordmark and illustration"}],["meta",{"name":"twitter:card","content":"summary_large_image"}],["link",{"rel":"alternate","type":"text/markdown","href":"https://marmot.build/docs/upgrading.md"}]]},"git":{"contributors":[{"name":"Vladimir Krstic","username":"","email":"hello@vladimir.design","commits":1},{"name":"erskingardner","username":"erskingardner","email":"202880+erskingardner@users.noreply.github.com","commits":1,"url":"https://github.com/erskingardner"}],"changelog":[{"hash":"0330b27fbdf24e99917ca75283be54594a9152e3","time":1794986838000,"email":"202880+erskingardner@users.noreply.github.com","author":"Jeff Gardner","message":"Add Marmot analytics and search discovery metadata"},{"hash":"c888f0667b4e8801123658fa88f21a9a1ee5c7b5","time":1794346037000,"email":"hello@vladimir.design","author":"Vladimir Krstic","message":"Refresh Marmot website and sync ecosystem content"}]},"filePathRelative":"docs/upgrading.md"}');export{h as comp,_ as data};
