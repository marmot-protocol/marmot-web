import{c as a,b as o,d as i,u as e,r as d,o as c}from"./app-CS41ESqh.js";const r="mdk",s="0.20.0",l="https://github.com/marmot-protocol/mdk/blob/7b5f842689ba62a9554a6bde7652249f94a94666/docs/integration/0.20.0.md",h=`<div id="mdk-0190--0200-integration-guide" class="mm-source-title">MDK 0.19.0 → 0.20.0 Integration Guide</div>
<h2 id="scope-and-provenance">Scope and provenance</h2>
<ul>
<li><strong>Baseline:</strong> <code>v0.19.0</code> (<code>3fce95465cdea1edc8456dbd1c6691d1c8dc1f2e</code>)</li>
<li><strong>Target:</strong> <code>0.20.0</code> (<code>8a7121ba542b69e21b13630951881053c3a4aae7</code>)</li>
<li><strong>Classified SemVer impact:</strong> <code>minor</code></li>
<li><strong>Release notes:</strong> <a href="https://github.com/marmot-protocol/mdk/blob/7b5f842689ba62a9554a6bde7652249f94a94666/docs/release/0.20.0.md">0.20.0 release notes</a></li>
<li><strong>Previous guide:</strong> <a href="https://github.com/marmot-protocol/mdk/blob/7b5f842689ba62a9554a6bde7652249f94a94666/docs/integration/0.19.0.md">0.19.0 integration guide</a></li>
</ul>
<h2 id="impact-triggers">Impact triggers</h2>
<ul>
<li>UniFFI breaking ABI changes (16): changed UniFFI signature <code>Marmot::account_devices_activation</code>, changed UniFFI signature <code>Marmot::chats_closed_to_linked_devices</code>, changed UniFFI type <code>AppGroupMlsStateFfi</code>, changed UniFFI type <code>GroupManagementStateFfi</code>, changed UniFFI type <code>LinkChatProgressFfi</code></li>
<li>C ABI breaking changes (16): changed C signature <code>marmot_account_devices_activation</code>, changed C signature <code>marmot_chats_closed_to_linked_devices</code>, changed C type <code>MarmotAppGroupMlsState</code>, changed C type <code>MarmotClientOptions</code>, changed C type <code>MarmotEvent</code></li>
<li>SQLite storage migrations (20): migrations.rs, migrations.rs, 0136_recovery_conversion.rs, 0219_agent_item_order.rs, 0220_chat_activity_creation_fallback.rs</li>
<li>Pending changelog.d fragment contains <code>### Breaking changes</code></li>
<li>Commit trailer <code>Release-Impact: minor</code> (15): 2376a640d (Start empty account databases from a migration baseline (#3609)), 3cb8e4a86 (Add unified opt-in onboarding flags across Rust, UniFFI, and C (#3775)), a3228a2c5 (Retire dead reconcile_subscription stack and bound dry-run NEG deadline (#3789))</li>
</ul>
<h2 id="storage-migrations-required-upgrade-coordination">Storage migrations (required upgrade coordination)</h2>
<p>This release advances the SQLite account schema. Downgrade across these migrations is unsupported; update all processes opening the account database together:</p>
<ul>
<li><code>crates/nostr-directory/src/cache/migrations.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0136_recovery_conversion.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0219_agent_item_order.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0220_chat_activity_creation_fallback.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0221_agent_item_expired_targets.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0222_small_state_broadcast_devices.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0223_local_deletion_invitation.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0224_epoch_gap_evidence_floor.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0225_welcome_delivery_ledger.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0226_local_submission_refused.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0227_welcome_expiry_mark.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0228_canonicalize_group_id_hex.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0229_unsealed_welcome.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0230_recovery_hot_path_indexes.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0231_link_chat_closed_count.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0232_epoch_gap_gen3.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0233_drop_gen2_recovery_tables.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/baseline.sql</code></li>
<li><code>crates/storage-sqlite/src/shared/migrations.rs</code></li>
</ul>
<h2 id="summary-of-changes">Summary of changes</h2>
<h3 id="breaking-changes">Breaking changes</h3>
<ul>
<li>
<p><code>chats_closed_to_linked_devices</code> (MarmotKit and C <code>marmot_chats_closed_to_linked_devices</code>) now lists the chats that
can't take any device of this account instead of counting them. Each entry carries the chat's <code>group_id_hex</code>, a
<code>reason</code> (<code>AccountDevicesOff</code>, <code>ChatRelays</code> or <code>DeviceLimitReached</code>) and the chat's group reason from
<code>account_devices_activation</code> as <code>activation</code>, so Settings → Devices can group them into chats this account can turn
on, chats waiting on an admin or on member updates, and chats at the device limit. Hosts that showed the count read
the list's length; C hosts free it with <code>marmot_chat_closed_to_linked_devices_list_free</code>.</p>
</li>
<li>
<p>The kind 477 post-link chat inventory carries a required <code>closed</code> count. Devices on earlier builds with device
groups turned on drop pages from upgraded approvers, and upgraded devices drop theirs, so link progress shows as
unavailable until both devices update.</p>
</li>
<li>
<p><code>account_devices_activation</code> (MarmotKit and C <code>marmot_account_devices_activation</code>) returns a readiness record instead
of the bare reason: <code>activation</code> (the group's reason, the same for every member), <code>own_account</code> (set when this
account's own devices hold activation back: <code>NeedsUpdate</code>, <code>NeedsReplacement</code> or <code>DeviceLimitExceeded</code>) and
<code>blocking_accounts</code> (each account that holds it back with one reason, filled only for an active admin, so the admin
knows whom to ask). Read <code>activation</code> where the bare reason was read; C hosts free the record with
<code>marmot_account_devices_readiness_free</code>.</p>
</li>
<li>
<p><code>disbanding_blockers</code> (in <code>AppGroupMlsState</code>, MarmotKit <code>AppGroupMlsStateFfi</code> and <code>GroupManagementStateFfi</code>, and
their C mirrors) now lists accounts only for an active admin; it is empty for other members. New
<code>has_disbanding_blockers</code> and <code>own_account_blocks_disbanding</code> tell every member whether disbanding waits on member
updates and whether this account's own devices are among them. Hosts that tested <code>disbanding_blockers</code> for
emptiness read <code>has_disbanding_blockers</code>.</p>
</li>
<li>
<p>Account SQLite schema migration <code>0233_drop_gen2_recovery_tables</code> drops the retired Gen-2
recovery tables (<code>account_recovery_scopes</code>, <code>account_recovery_obligations</code>,
<code>account_recovery_state</code>, <code>account_recovery_comparison</code>, <code>account_recovery_conversion_counts</code>,
<code>account_recovery_conversion</code>) and removes the Gen-2-to-Gen-3 conversion code path; older
binaries refuse schema 233 and downgrade is not supported. Before dropping the tables,
unconverted pre-0.15 databases preserve live delivery-loss evidence and pending explicit
history repairs into Gen-3 state, while legacy Gen-2 parked/dismissed/known-event/maintenance
obligations (including parked known-event notices) are retired.</p>
</li>
<li>
<p>Account SQLite schema migration <code>0232_epoch_gap_gen3</code> replaces the legacy epoch-gap rows in
<code>account_recovery_obligations</code> and <code>account_recovery_epoch_gap_retries</code> with the native Gen-3
<code>account_recovery_epoch_gaps</code> table and drops the dead Gen-1 <code>app_epoch_stall_evidence</code> and
<code>app_group_recovery_failures</code> tables. Older binaries refuse schema 232; downgrade is not supported.</p>
</li>
<li>
<p>Added explicit local queue-backpressure variants (<code>SliceReply::Busy</code>, <code>SecondReply::Busy</code>, <code>IdsReply::Busy</code>, <code>SweepEnd::LocalBusy</code>, <code>CompareEnd::LocalBusy</code>, <code>DirectoryInspectionError::LocalBusy</code>, and internal <code>FiniteEnd::Busy</code>) so local finite-request admission timeouts are never misclassified as relay <code>Unreachable</code>/<code>TimedOut</code> faults or silent record absence.</p>
</li>
<li>
<p><code>marmot_forensics::v5::Event</code> adds <code>GroupAddedLeaves</code> (with <code>AddedLeafMember</code>) for the new <code>group_added_leaves</code> row.
The enum is not <code>#[non_exhaustive]</code>, so exhaustive matches add an arm.</p>
</li>
<li>
<p>Rust callers can inject an <code>EntropySource</code> for engine draws and kind-445 sealing and signing (mdk#3497).
<code>NostrMlsPeeler::new</code> takes an entropy source and a wall clock. Use <code>Default</code> for system sources.
Pass a clock to <code>NostrTransportEvent::new_unsigned</code>, or use <code>new_unsigned_at</code> with an explicit timestamp.</p>
</li>
<li>
<p><code>nostr_directory::SlotPublication</code> adds a <code>complete_endpoints: Vec&lt;TransportEndpoint&gt;</code> field recording the relays that returned the winning publication and completed their read; downstream Rust callers that construct or exhaustively destructure <code>SlotPublication</code> must include or ignore <code>complete_endpoints</code>.</p>
</li>
<li>
<p>Added <code>follows_created_at: u64</code> to <code>nostr_directory::UserDirectoryRecord</code> and <code>storage_sqlite::PublicDirectoryUserRecord</code>, and <code>created_at: u64</code> to <code>nostr_directory::FetchedFollowList</code>, backed by schema migrations <code>0004_follows_created_at</code> (directory cache) and <code>0006_directory_follows_created_at</code> (shared storage).</p>
</li>
<li>
<p><code>fs_private::create_dir_all_private</code> now routes Unix path creation through <code>prepare_directory_path</code>, refusing
user-owned symlinked ancestors and world-writable aliases such as <code>/tmp</code> on macOS (allowing only trusted root-owned
platform aliases and preserving the current directory <code>.</code> without altering its mode) (mdk#3799).</p>
</li>
<li>
<p><code>marmot_account::AccountHome</code> now rejects Windows-reserved device names (<code>CON</code>, <code>CONIN$</code>, <code>CONOUT$</code>, <code>PRN</code>, <code>AUX</code>,
<code>NUL</code>, <code>COM1</code>–<code>COM9</code>, <code>LPT1</code>–<code>LPT9</code>, and superscript variants), leading/trailing spaces, trailing dots, and
Windows-forbidden filename characters on newly created or imported account labels across all platforms (existing Unix
account records remain readable, updatable, and removable), <code>AccountHome::account_dir</code> now panics on unsafe
path-traversal labels (use <code>try_account_dir</code> for untrusted input), and local-file secret reads (<code>secret.json</code>) now
refuse group/world/executable/special permission bits with <code>PermissionDenied</code> (fix with <code>chmod 600</code>) (mdk#3799).</p>
</li>
<li>
<p>Account SQLite schema advances to migration <code>0230_recovery_hot_path_indexes</code> (adding three partial hot-path indexes on <code>account_recovery_units</code>); databases upgraded to schema 230 cannot be opened by older binaries.</p>
</li>
<li>
<p><code>MarmotAppEventError::Json</code> now carries a closed <code>MarmotAppEventJsonError</code> category instead of raw parser text,
<code>SecretBytes</code> is now a redacted-<code>Debug</code> zeroizing newtype returned by <code>open_history</code> and <code>open_with_recovery_key</code>,
<code>DeviceRosterV1::leaf_tag_key</code> is wrapped in <code>Zeroizing&lt;[u8; 32]&gt;</code>, and <code>GroupBlossomImageV1</code>,
<code>AppGroupImageComponent</code>, and <code>RecoveryWords</code> implement <code>Drop</code> and <code>ZeroizeOnDrop</code> (mdk#3796).</p>
</li>
<li>
<p>Removed the retired pre-#2660 <code>NostrSdkRelayClient::reconcile_subscription</code>, <code>NostrTransportAdapter::record_reconciliation</code>, and <code>NostrReconciliation*</code> types from <code>transport-nostr-adapter</code> (along with the doc-hidden <code>reconcile_inbox_history</code> / <code>reconcile_group_history</code> wrappers on <code>transport-nostr</code>). Account history recovery uses <code>sweep::run_sweep</code> and <code>compare::run_comparison</code> over <code>SdkSweepRelay</code>.</p>
</li>
<li>
<p><code>storage-sqlite</code> now enforces <code>SqliteStorageOptions::cipher_compatibility</code> and
<code>SqlCipherHardening::cipher_compatibility</code> (<code>1..=4</code>) after <code>PRAGMA key</code> with no silent format fallback, and rejects
unsupported values outside <code>1..=4</code> before keying. Default <code>cipher_compatibility = 4</code> databases are unaffected; callers
that previously created a database with a non-default value (such as <code>3</code>) produced a SQLCipher v4 file on disk and
must reopen it with <code>cipher_compatibility = 4</code> (or migrate/rekey it offline).</p>
</li>
<li>
<p><code>OutboundWelcomeStatus::PastDeadline</code> is a Welcome past its delivery deadline that is not marked expired yet;
<code>Settled(WelcomeSettlement::Expired)</code> now means a Welcome marked expired, at any clock (mdk#3589).</p>
</li>
<li>
<p><code>Engine::own_account_leaves_tagged_by</code> returns each leaf's signature key with the slot its tag read as.</p>
</li>
<li>
<p><code>Engine::queue_app_message_with_audit_context</code> takes the intent's <code>only_to_members</code>.</p>
</li>
<li>
<p>The engine no longer seals or unseals the account inbox (mdk#3498). Sends and creates return unsealed
<code>OutboundWelcome</code>s; bind the sealed messages with <code>Engine::bind_sealed_welcomes</code>, together with the commit's first
fanout write when it has one. <code>ingest</code> stops at <code>IngestOutcome::InboxSealed</code> for a Welcome addressed to this
client; pass the unseal result to <code>ingest_unsealed</code>. To keep wire provenance across unsealing, use
<code>Engine::begin_ingest_with_audit_context</code> and pass its continuation to <code>ingest_unsealed_with_audit_context</code>.
<code>confirm_group_rejoin</code> takes the unsealed offer. Read it with <code>stored_welcome</code>, which takes the confirmation's
<code>local_state_token</code> and refuses a stale one before anything is unsealed.
<code>Engine::rejoin_retry</code> yields one eligible stored offer at a time. Unseal each offer and apply its result before
asking for the next one.
<code>Engine::transport_peeler</code> is removed.</p>
</li>
<li>
<p>Implement <code>EntropySource::fill_bytes</code> to supply engine randomness. The system default is <code>OsEntropy</code>.
Direct callers of <code>Identity::load_or_generate</code> pass the MLS crypto provider used to generate new signers (mdk#3497).</p>
</li>
<li>
<p><code>open_history</code>, <code>open_with_recovery_key</code>, and the corresponding <code>Engine</code> methods now return redacted-<code>Debug</code>
zeroizing <code>SecretBytes</code> instead of <code>Vec&lt;u8&gt;</code> (mdk#3796).</p>
</li>
<li>
<p><code>LocalSendStatus</code> gains <code>RefusedNewMembers</code>, and <code>Queued</code> and <code>EngineOwned</code> carry the send's <code>message_id_hex</code>, so a
host that lost the acceptance learns the event by asking rather than by handing the send again.</p>
</li>
<li>
<p>Kinds 1201 and 1202 take the shape of marmot-agents D-076, and the old shape is gone (D-051): an agent item
(kind 1201) and an answer or a control (kind 1202) are sent with <code>submit_custom_event</code> or <code>send_custom_event</code>, which
check their shape and refuse one over <code>AGENT_EVENT_MAX_BYTES</code> (64 KiB). MDK names a turn's starting message with a
<code>started_by</code> tag, not <code>e</code>. <code>send_agent_activity</code>, <code>send_agent_operation_event</code>, <code>AgentOperationEventRequest</code> and the
<code>AppMessageIntent::AgentActivity</code> and <code>AgentOperation</code> variants are removed, and kinds 1201 and 1202 are no longer
reserved app event kinds.</p>
</li>
<li>
<p><code>NotificationTrafficClass::AgentActivity</code> is removed. An agent item notifies on the standard class only while its
latest version is a waiting approval or question, or a failed turn; other items, every kind 1202 and a chat message
tagged <code>[&quot;phase&quot;, &quot;commentary&quot;]</code> do not notify. Each alerting version is delivered once, live or after the subscription
catches up, under the key of the item's first event, so the host replaces the earlier notification; a reaction to an unreadable item previews nothing.</p>
</li>
<li>
<p>A message's <code>NotificationUpdate::notification_key</code> names its chat (<code>message:&lt;account&gt;:&lt;group&gt;:&lt;message id&gt;</code>). Event
ids carry no chat, so one chat's alert no longer replaces another's for the same id.</p>
</li>
<li>
<p>Whether a send wakes the group's members is read from the sent event, so a send resumed after a restart wakes them
exactly as the first attempt would: a chat message tagged <code>[&quot;phase&quot;, &quot;commentary&quot;]</code>, also as a reply, wakes nobody,
and an agent item or a new version of one wakes members only while it needs a person or its turn failed.</p>
</li>
<li>
<p><code>TimelineUpdateTrigger::AgentActivity</code> becomes <code>AgentItem</code>, and <code>AgentOperation</code> is removed: a kind 1202 has no
timeline row.</p>
</li>
<li>
<p><code>TimelineMessageRecord::canonical_order_key</code> gains the agent item <code>seq</code> before the message id.</p>
</li>
<li>
<p><code>AppError</code> gains <code>IncompatibleKeyPackage(Box&lt;EngineError&gt;)</code>. When a complete lookup finds only KeyPackages incompatible
with a new direct chat's founding requirements, the start returns this variant in place of <code>AppError::Session</code>.
Handle it in exhaustive matches. <code>as_engine_error</code> still exposes the cause (#3604).</p>
</li>
<li>
<p><code>RecoveryWords</code> and <code>AppGroupImageComponent</code> now implement <code>Drop</code> and <code>ZeroizeOnDrop</code> to erase secret buffers on
drop; callers taking ownership of fields should borrow or use <code>std::mem::take</code> (mdk#3796).</p>
</li>
<li>
<p><code>MarmotLocalSendStatus::state</code> gains <code>4</code>: refused because the group gained a member account the send leaves out.
The struct gains a nullable <code>message_id_hex</code> after <code>summary</code>, the send's event while MDK holds it (states 0 and 1).
Rebuild clients with the matching header and library.</p>
</li>
<li>
<p><code>MarmotTimelineMessageRecord</code> gains a nullable <code>agent_item: MarmotAgentItem *</code> after <code>group_system</code>, and
<code>agent_item_first_event_missing: bool</code> after it: true for an agent item whose first event this device does not
hold, such as one that began before the member joined.
<code>MarmotTimelineUpdateTrigger</code>'s <code>AgentActivity</code> becomes <code>AgentItem</code> and <code>AgentOperation</code> is removed, which
renumbers the later variants; <code>MarmotNotificationTrafficClass</code> loses <code>AgentActivity</code>. Rebuild clients with the
matching header and library.</p>
</li>
<li>
<p>Add the public avatar acquisition option to <code>MarmotClientOptions</code>, changing its layout. Recompile C consumers with the matching header and library.</p>
</li>
<li>
<p>Add pinned retention fields to <code>MarmotTimelineReplyPreview</code>. Rebuild consumers with the matching header and library.</p>
</li>
<li>
<p><code>LocalSendStatusFfi</code> gains <code>RefusedNewMembers</code>, for a send limited to member accounts that the group gained a member
it leaves out. <code>Queued</code> and <code>EngineOwned</code> carry the send's <code>message_id_hex</code>.</p>
</li>
<li>
<p>Swift: cancelling a <code>Task</code> that awaits a throwing async call, a command or a receive, now cancels its native future
and throws <code>CancellationError</code> (mdk#3670). Before, the call ran to completion and returned its result. A call that
completed first still returns its result, and calls whose work must finish, such as <code>shutdownAndClose()</code>,
<code>removeAccount()</code>, <code>signOut()</code>, <code>signOutAndWipe()</code> and the <code>login*</code> calls, still wait. The four projection <code>nextCancellable()</code> adapters now report a native error that
completed before the cancel instead of <code>CancellationError</code>.</p>
</li>
<li>
<p><code>TimelineUpdateTriggerFfi::AgentActivity</code> becomes <code>AgentItem</code> and <code>AgentOperation</code> is removed;
<code>NotificationTrafficClassFfi::AgentActivity</code> is removed. An agent item notifies as <code>Standard</code> only while it is a
waiting approval or question, or a failed turn.</p>
</li>
<li>
<p><code>MarmotKitError</code> gains <code>IncompatibleKeyPackage</code>. Update exhaustive Swift <code>switch</code> and Kotlin <code>when</code> expressions to
handle it, and regenerate bindings with the matching native library. For this error, ask the recipient to update
their client and publish a compatible KeyPackage (#3604).</p>
</li>
<li>
<p>Schema migration <code>0233_drop_gen2_recovery_tables</code> drops the retired Gen-2 recovery tables
(<code>account_recovery_scopes</code>, <code>account_recovery_obligations</code>, <code>account_recovery_state</code>,
<code>account_recovery_comparison</code>, <code>account_recovery_conversion_counts</code>,
<code>account_recovery_conversion</code>) and performs a one-shot cleanup of pre-PR-#3877 leaked
group-route and orphaned-group recovery rows. Before dropping the tables, unconverted
pre-0.15 databases preserve live delivery-loss evidence and pending explicit history repairs
into Gen-3 state, while legacy Gen-2 parked/dismissed/known-event/maintenance obligations
(including parked known-event notices) are retired. Older binaries refuse schema 233;
downgrade is not supported.</p>
</li>
<li>
<p>Removed the Gen-2 recovery-obligation storage and conversion APIs (<code>convert_recovery_obligations</code>,
<code>recovery_conversion_pending</code>, <code>RecoveryConversionInput</code>, <code>RecoveryConversionReport</code>,
<code>RecoveryConversionRoute</code>, <code>RecoveryConvertedObligations</code>, and legacy Gen-2 obligation/scope
CRUD methods), replacing conversion with direct <code>import_recovery_loss_to_ledger</code>
(<code>RecoveryLossImportInput</code>, <code>RecoveryLossImportRoute</code>).</p>
</li>
<li>
<p>Schema migration 0227 gates the stored-message payload tag 16, which carries an owed outbound Welcome's expiry mark
(mdk#3589). The migration changes no table; older binaries refuse schema 227, because they cannot decode that tag
and would read a Welcome marked expired as withdrawn. Downgrade is not supported.</p>
</li>
<li>
<p><code>SqliteAppStorage::recovery_coverage_newest_released</code> takes the routes to read and returns each one's newest
released second, from one look at the ledger. Callers that passed a <code>since</code> keep only a second at or after it.</p>
</li>
<li>
<p>Account migration 0226 rebuilds <code>local_message_submissions</code> to admit state 4, a token send refused because the group
gained a member account its member list leaves out, and indexes refused sends. It fences older binaries, which
would send a retained member-limited send without its list. Older binaries refuse schema 226; downgrade is
unsupported. <code>SqliteAppStorage::refuse_local_submission</code>, <code>invalidate_refused_local_sends_for_group</code> and
<code>groups_with_refused_live_local_sends</code> are new, and retiring a queued application message refused for a new member
settles its local send in the same transaction.</p>
</li>
<li>
<p>Migration 0219 adds <code>message_timeline.timeline_order_seq</code>, rebuilds the canonical order index with it before the
message id, and drops kind-1202 timeline rows. <code>TimelineMessageRecord</code> gains <code>agent_item</code> and
<code>timeline_order_seq</code>, and <code>TimelineUpdateTrigger::AgentActivity</code>/<code>AgentOperation</code> become <code>AgentItem</code>.</p>
</li>
<li>
<p>Account migration 0225 adds <code>cgka_welcome_delivery_ledger</code>, one record per outbound Welcome's delivery
(mdk#1706). Older binaries refuse schema 225; downgrade is unsupported.</p>
</li>
<li>
<p>Migration 0221 adds <code>agent_item_expired_targets</code>: the retention sweep records each agent item whose row it removed,
so an edit of it that arrives later does not show it again. A sweep from before the migration is not recorded, so
on a nightly build's database a late edit of an item removed then can still show it.</p>
</li>
<li>
<p>Account migration 0223 adds the invitation standing (<code>pending_confirmation</code>, <code>welcomer_account_id_hex</code>,
<code>via_welcome_message_id_hex</code>) to <code>local_group_deletion_frontiers</code>. Older binaries refuse schema 223; downgrade is
unsupported.</p>
</li>
<li>
<p>Schema migration <code>0232_epoch_gap_gen3</code> introduces <code>account_recovery_epoch_gaps</code>, migrates
<code>account_recovery_obligations</code> rows with <code>cause = 1</code> joined with <code>account_recovery_epoch_gap_retries</code>,
deletes <code>cause = 1</code> rows from <code>account_recovery_obligations</code>, and drops
<code>account_recovery_epoch_gap_retries</code>, <code>app_epoch_stall_evidence</code>, and
<code>app_group_recovery_failures</code>. Older binaries refuse schema 232; downgrade is not supported.</p>
</li>
<li>
<p>Removed the dead Gen-1 recovery-health storage APIs (<code>StoredEpochStallEvidence</code>,
<code>record_epoch_stall_evidence</code>, <code>epoch_stall_evidence</code>, <code>clear_recovery_failure</code>,
<code>automatic_recovery_failed</code>).</p>
</li>
<li>
<p><code>StorageOpenProgress</code> is now <code>#[non_exhaustive]</code> and adds <code>StorageOpenProgress::MigrationBatchFinished</code>, which
reports the number of ledger entries committed by the fresh-account baseline. Exhaustive matches outside
<code>storage-sqlite</code> need a wildcard arm (and may handle <code>MigrationBatchFinished</code>).</p>
</li>
<li>
<p>Schema migration 0229 gates the stored-message payload tag 17, which carries a Welcome the engine staged before the
session sealed it (mdk#3498). The migration changes no table; older binaries refuse schema 229, because they cannot
decode that tag. Downgrade is not supported.</p>
</li>
<li>
<p><code>MoveRejectedSlot</code> drops <code>tag_signature_key</code>: a move's carried <code>removed</code> records go into the destination with no
key (marmot#520). Facts captured before keep reading; the stored key is ignored.</p>
</li>
<li>
<p>Account SQLite schema advances to migration <code>0230_recovery_hot_path_indexes</code> (adding partial indexes <code>account_recovery_units_pending_probes</code>, <code>account_recovery_units_broken</code>, and <code>account_recovery_units_saturated</code> on <code>account_recovery_units</code>); databases upgraded to schema 230 cannot be opened by older binaries.</p>
</li>
<li>
<p><code>SqliteStorageOptions::cipher_compatibility</code> and <code>SqlCipherHardening::cipher_compatibility</code> (<code>1..=4</code>) are now
enforced after <code>PRAGMA key</code> with no silent format fallback, and unsupported values outside <code>1..=4</code> are rejected before
keying. Default <code>cipher_compatibility = 4</code> databases are unaffected; callers that previously created a database with a
non-default value (such as <code>3</code>) produced a SQLCipher v4 file on disk and must reopen it with
<code>cipher_compatibility = 4</code> (or migrate/rekey it offline).</p>
</li>
<li>
<p><code>SqliteAppStorage::record_recovery_relay_reconnected</code> no longer clears durable relay <code>unreachable_streak</code>, <code>cooldown_step</code>, or active cooldowns on bare reconnect notifications, and now returns the ongoing outage spell's start timestamp (<code>cooldown_since_seconds</code>) instead of an ended spell. Callers that previously relied on bare reconnects clearing cooldowns must migrate to granting at most one bounded reconnect probe per returned outage spell and letting a real relay answer (<code>settle_recovery_unit</code> / <code>relay_answered_tx</code>) clear durable cooldown state and schedule long-cooldown re-checks.</p>
</li>
<li>
<p><code>StoredMessagePayload::OutboundWelcome</code> gains <code>expiry: Option&lt;message::WelcomeExpiry&gt;</code>, the durable expiry mark
of an owed outbound Welcome (mdk#3589), stored as payload variant 16; a Welcome without one keeps its bytes, and a
staged Welcome never carries one. <code>welcome_expiry</code> and <code>with_welcome_expiry</code> read and set it.</p>
</li>
<li>
<p><code>OpenMlsContentFilter::NoOpenMlsMessage</code> lets a listing read only rows whose payload carries no OpenMLS message,
such as retained outbound Welcomes.</p>
</li>
<li>
<p><code>RosterTagKeyStorage</code> gains <code>renew_roster_tag_keys</code>, which moves the sighting time of a slot's unexpired keys in one
step and keeps their order (mdk#3679).</p>
</li>
<li>
<p><code>SendIntent::AppMessage</code> gains <code>only_to_members</code>: the member accounts the payload may reach. The engine checks the
group's member accounts when it encrypts, so a send queued while an Add merged is refused
(<code>EngineError::AppMessageNewMembers</code>, new) rather than sent to the new member. <code>None</code> keeps today's behavior.</p>
</li>
<li>
<p><code>OutboundIntentStorage::retire_refused_queued_outbound_intent</code> (defaulting to a delete) retires a queued intent the
settled state refused, given the refusal's kind, so a host's storage can settle its own state in the same
transaction.</p>
</li>
<li>
<p><code>MARMOT_APP_EVENT_KIND_AGENT_ACTIVITY</code> and <code>MARMOT_APP_EVENT_KIND_AGENT_OPERATION</code> become
<code>MARMOT_APP_EVENT_KIND_AGENT_ITEM</code> and <code>MARMOT_APP_EVENT_KIND_AGENT_REQUEST</code>, and the old shape's tag constants
(<code>AGENT_ACTIVITY_STATUS_TAG</code>, <code>AGENT_OPERATION_*_TAG</code>) are removed.</p>
</li>
<li>
<p>The account inbox leaves <code>TransportPeeler</code> for the new async <code>InboxSealer</code> (mdk#3498): <code>peel_welcome</code>,
<code>wrap_welcome</code>, <code>wrap_welcome_with_metadata</code> and <code>wrap_group_recovery</code> are gone, and the remaining group-message
methods are synchronous. <code>SendResult</code>'s and <code>AutoPublish</code>'s <code>welcomes</code> are unsealed <code>OutboundWelcome</code>s; a caller
seals each and returns it as a <code>SealedWelcome</code>. <code>CgkaEngine::ingest</code> answers <code>IngestOutcome::InboxSealed</code> for a
Welcome addressed to this client, finished by the new <code>ingest_unsealed</code>; <code>join_welcome</code> takes the unsealed
content. <code>StoredMessagePayload::UnsealedWelcome</code> (tag 17) holds a Welcome until it is bound or, for a founding
Welcome, its delivery deadline passes.
<code>WelcomeSizeCheck::oversized_welcome</code> takes <code>OutboundWelcome</code>s, and <code>TransportAdapter::size_class_over_event_len</code>
judges an event by its length.</p>
</li>
<li>
<p>Implement <code>EntropySource::fill_bytes</code> to supply entropy (mdk#3497). The default <code>next_u64</code> reads eight
little-endian bytes from that source.</p>
</li>
<li>
<p><code>RosterTagKeyStorage</code> gains <code>hold_roster_tag_keys_as_removed</code>, which marks a slot's unexpired keys as held as
removed, unless one already is, without moving their sighting times or order: the engine calls it for a <code>removed</code>
record that keeps no key (marmot#520). <code>SendIntent::RecordRemovedSlot</code> now carries a record with no <code>tag_signature_key</code>.</p>
</li>
<li>
<p><code>MarmotAppEventError::Json</code> now carries a closed <code>MarmotAppEventJsonError</code> category instead of a raw <code>String</code>,
<code>SecretBytes</code> is now a zeroizing newtype with redacted <code>Debug</code> output, <code>DeviceRosterV1::leaf_tag_key</code> is
<code>Zeroizing&lt;[u8; 32]&gt;</code> with redacted <code>Debug</code> output, and <code>GroupBlossomImageV1</code> implements <code>Drop</code> and
<code>ZeroizeOnDrop</code> to erase key material on drop (mdk#3796).</p>
</li>
</ul>
<h3 id="added">Added</h3>
<ul>
<li>Link progress (<code>LinkChatProgress</code>, MarmotKit <code>LinkChatProgressFfi</code>, C <code>MarmotLinkChatProgress</code>) carries <code>closed</code>:
how many of the approver's chats take no device of this account and are left out of <code>total</code>, on both the approver
and the new device, so the new device can show &quot;2 chats synced · 14 not ready yet&quot;. A closed chat that already
holds the new device is not counted.</li>
<li>Hosts can tell a user that their published inbox list keeps invitations sent through it from reaching them:
<code>account_relay_health</code> lists each relay of the account's inbox and NIP-65 lists with its roles and whether the relay
policy allows it, and raises a <code>Critical</code> warning for a published inbox list that is empty or allows no relay
(including the fallback to the default relays, which raised nothing before), a <code>Warning</code> for refused entries beside
allowed ones and a <code>Notice</code> for a single allowed inbox relay, in MarmotKit and C. <code>RelayHealthChanged</code> reports changes
that come from the relay lists only, never a relay connecting or disconnecting; connection changes come from the
existing <code>subscribe_relay_liveness</code>. It reads only held data and never dials; an inbox list MDK does not hold yet
raises no warning.</li>
<li>Bounded TLA+ safety and liveness model for Gen-3 inbound history recovery
(<code>formal/liveness/InboundRecovery.tla</code> and <code>formal/liveness/verify_inbound_recovery.py</code>, wired
into <code>just tla-liveness</code>), verifying coverage certification, bounded epoch-gap visits, unit
failure caps, crash/restart resumption, and progressive uncover/parking liveness with 8
sensitivity mutants and 4 reachability witnesses.</li>
<li>C and MarmotKit can durably submit tagged text, inline replies, NIP-22 thread messages with attachments, and pack
stickers. Retrying the same accepted request with its original client token after restart returns the original ID.</li>
<li>Hosts can read whether each invite reached the invited account's inbox relays: <code>invite_deliveries</code> returns one
durable answer per group and invited account (<code>Waiting</code>, <code>Sending</code> with the latest problem, <code>RelayAccepted</code>,
<code>Undeliverable</code> or <code>Cancelled</code>, with device and relay counts), and <code>InviteDeliveryChanged</code> reports each change, in
MarmotKit and C (mdk#1706). <code>RelayAccepted</code> means a relay stored the Welcome, not that the recipient received it.
Only invites sent after the upgrade are listed; an older Welcome stays in <code>pending_welcome_deliveries</code>.</li>
<li>Added <code>FiniteRequests::shutdown</code> in <code>transport-nostr-adapter</code> to reject new finite requests, retire active slots (suppressing unsent REQs and sending <code>CLOSE</code> for already-sent active requests on live clients), end active/waiting requests as <code>Disconnected</code>, and join tracked <code>send_msg(req)</code> and <code>CLOSE</code> cleanup tasks (also invoked by <code>NostrSdkRelayClient::shutdown</code>).</li>
<li>A v5 audit row, <code>group_added_leaves</code>, follows each <code>group_baseline</code>: the group's accounts that hold a leaf no commit
or Update has replaced since its Add, each with the earliest lifetime end of the KeyPackages those leaves were built
from, in Unix seconds, and an empty list when there are none. A joiner that judges those lifetimes refuses every
Welcome into the group once one has passed, so the row names the dormant member holding invites back. The White
Noise audit receiver must accept the new kind before a build that writes it ships.</li>
<li>Hosts can tell a user that an inbox relay refused to serve their invitations: <code>check_account_relays</code> asks each of the
account's inbox relays once for its gift wraps, on a connection of its own, and marks a relay <code>Healthy</code> when it
answers, <code>Failing</code> when it gives an explicit policy refusal to the account's own key (authentication refused as
restricted, blocked or payment-required; payment required; restricted or blocked), and <code>Suspected</code> when the check
could not verify it. A <code>Warning</code> names a failing inbox relay beside a usable one, and the existing <code>Critical</code> also
fires once every inbox entry is refused or failing. The account worker runs the check, once at each start for an
account whose own key signs and on request; results belong to the running account and are never stored. A check no
relay answered changes nothing. A request while a check runs is refused at once with the new <code>RelayCheckRunning</code>
error (MarmotKit) or <code>MARMOT_STATUS_RELAY_CHECK_RUNNING</code> (C). In MarmotKit and C.</li>
<li>Added <code>fs_private::open_existing_regular_nofollow</code> to open existing regular files without following symlinks or
blocking on FIFOs, <code>media_store::format::checked_file_bytes</code> for overflow-checked encrypted file-length calculation,
and <code>marmot_account::AccountHome::try_account_dir</code> for fallible account-directory resolution (mdk#3799, mdk#2554).</li>
<li>Added read-only, range-bounded <code>SqliteAppStorage::transport_reconciliation_inventory_since</code> and <code>SqliteAppStorage::transport_reconciliation_inventory_in_range</code> queries for NIP-77 comparison and re-check planning.</li>
<li>Withdraw your vote from an open single-choice or multiple-choice poll. A withdrawal removes your selection from the tally and voter list, and you can vote again before the poll closes. Older clients do not display withdrawals.</li>
<li>Added <code>NostrSdkRelayClient::from_builder_with_account_signer</code> in <code>transport-nostr-adapter</code> so authenticated publish and receive SDK clients share one factory path.</li>
<li><code>Engine::expire_sent_welcome</code> marks an outbound Welcome past its delivery deadline expired in one row write: the row
becomes <code>Failed</code> with a <code>WelcomeExpiry</code> mark, so it reads <code>Settled(Expired)</code> whatever the clock, is never published
or marked delivered, and is not re-owed when its commit confirms (mdk#3589). <code>record_sent_welcome_expiry</code> notes that
its expiry was recorded, and <code>unrecorded_welcome_expiries</code> lists those a stop left unrecorded, reading only rows
that carry no OpenMLS message and naming each group it could not read (<code>unrecorded_welcome_expiries_in</code> reads one
again).</li>
<li><code>Engine::own_account_self_signed_tags</code> reads, for this account's other leaves, a device tag that verifies under
that leaf's own signature key, with the slot it names (mdk#3679).</li>
<li>An application message sent with <code>only_to_members</code> is encrypted only into an epoch whose member accounts it all
lists, checked at encryption for direct sends and queued ones alike; otherwise it fails with
<code>AppMessageNewMembers</code>, or, queued, is retired through <code>retire_refused_queued_outbound_intent</code> and announced as
<code>QueuedIntentRefused</code>.</li>
<li><code>Engine::deferred_stall_evidence_since</code> returns deferred stall evidence for rows whose arrival epoch falls in
<code>min_epoch..=group.epoch</code>, for active epoch-gap handoffs across partial advances.</li>
<li><code>Engine::stored_outbound_welcome_status</code>, an outbound Welcome's status read from its stored rows without the
live-group gate, for the sender's invite delivery view (mdk#1706).</li>
<li><code>Engine::unsealed_owed_welcomes</code> lists founding Welcomes a create left unsealed, for maintenance to seal (mdk#3498).</li>
<li><code>Engine::member_add_leaf_not_afters</code> lists each account in a group's current tree that still holds a leaf its Add
built from a KeyPackage, with the earliest such KeyPackage's <code>Lifetime.not_after</code>: devices that have not committed or
sent an Update since they were added. Advisory.</li>
<li><code>Engine::has_retryable_rejoin_offers</code> reports whether any stored rejoin offer is actionable by automatic maintenance (<code>rejoin_retry</code>) without explicit user confirmation, excluding manual offers on healthy live groups.</li>
<li>Add NIP-46 remote-signing support to <code>wn</code> and <code>wnd</code>:
<ul>
<li><code>wn login --bunker-stdin</code> / <code>wn accounts nip46 login --bunker-stdin</code> read <code>bunker://</code> URIs from stdin (rejecting NIP-46 URIs on argv), review and confirm permissions (interactively or via <code>--approve-permissions</code>), connect, and log in via <code>MarmotAppRuntime::nip46_login</code> with optional <code>--default-relays</code> and <code>--bootstrap-relays</code> (publishing missing relay lists to the default relays).</li>
<li><code>wn login --nostrconnect</code> / <code>wn accounts nip46 login --nostrconnect</code> support client-initiated <code>nostrconnect://</code> pairing (printing the pairing offer URI before awaiting <code>connect</code> and login, both locally and streamed through <code>wnd</code>).</li>
<li><code>wn accounts nip46 register</code>, <code>status</code>, and <code>remove</code> manage existing NIP-46 external-signing sessions.</li>
<li><code>wn accounts list</code>, <code>wn accounts status</code>, and <code>wn whoami</code> report <code>external_signing</code> and <code>signing_mode</code> (<code>local</code>, <code>external</code>, or <code>public</code>).</li>
<li><code>wnd</code> startup restores persisted NIP-46 accounts independently via <code>MarmotAppRuntime::start()</code> without blocking local accounts, and one-shot <code>wn</code> commands resume sessions on demand via <code>nip46_resume</code>.</li>
<li>All signing-capable <code>wn</code> and <code>wnd</code> operations (<code>messages</code>, <code>groups</code>, <code>chats</code>, <code>keys</code>, <code>profile</code>, <code>relays</code>, <code>sync</code>, <code>follows</code>, <code>media</code>, <code>devices</code>, and streaming subscriptions) now accept <code>external_signing</code> accounts while keeping <code>export-nsec</code> disabled.</li>
</ul>
</li>
<li><code>MarmotAppRuntime::account_relay_health</code> and <code>MarmotAppEvent::RelayHealthChanged</code>: the account's relay rows (roles,
<code>RelayHealthState</code>, policy fault, liveness) and its inbox warnings, from held relay lists and the dial policy only.
Only the <code>Unchecked</code> and <code>NotAllowed</code> states are produced yet.</li>
<li><code>submit_custom_event_to_members</code> and <code>submit_tagged_edit_for_local_send_to_members</code> send only to the listed member
accounts: if the group has another member account when MDK encrypts the send, including one that joined while the
send was queued, it is not sent, its local row is retracted, and <code>local_send_status</code> reports <code>RefusedNewMembers</code>.</li>
<li><code>submit_thread_message</code> and <code>submit_tagged_sticker</code> accept a client token and return before relay publication.</li>
<li><code>MarmotAppRuntime::invite_deliveries</code> and <code>MarmotAppEvent::InviteDeliveryChanged</code> (mdk#1706): one <code>InviteDelivery</code>
per group and invited account, rolled up from the session's per-Welcome delivery records. <code>RelayAccepted</code> means a
relay stored the Welcome, not that the recipient received it or joined.</li>
<li>A later version of an agent item is a kind-1009 edit carrying the whole item with a higher <code>v</code>, sent crash-safely
with <code>submit_tagged_edit_for_local_send</code> on the item's token. The row keeps the highest version, ignores an older
one that arrives late, applies an edit that arrived before its item, and is not marked edited.</li>
<li><code>TimelineMessageRecord::agent_item</code> holds the parsed latest version of an agent item, and <code>timeline_order_seq</code> the
first event's <code>seq</code>, which orders a turn's rows within one second. <code>AgentItem</code>, <code>AgentItemState</code>, <code>AgentRequest</code>
and the agent kind constants are re-exported.</li>
<li>Agent items join threads for subagents (marmot-agents D-121): a kind 1201 may carry NIP-22's <code>E</code>/<code>K</code>/<code>P</code> (root)
and <code>e</code>/<code>k</code>/<code>p</code> (parent), and <code>submit_custom_event</code> and <code>send_custom_event</code> take its <code>e</code> only beside an <code>E</code>. An edit
of an item still carries no <code>e</code> but its target's. A thread message answering an item in a thread names that item's
root and the item as its parent.</li>
<li>An agent item whose first event this device never gets, such as one sent before the member joined, is shown from
its edits in its place in the timeline and its thread (marmot-agents D-124), with
<code>TimelineMessageRecord::agent_item_first_event_missing</code> set, and an alerting edit of it alerts.</li>
<li>The agent's own words in a thread under one of its items, a kind 1111 with an <code>E</code> whose <code>K</code> is 1201 and whose <code>P</code>
is its author, neither notify nor wake members (D-122), and never count as unread or raise the @-badge. Items in a
thread keep their own alert rule.</li>
<li><code>MarmotAppRuntime::check_account_relays</code>, the account worker's inbox check behind the <code>Healthy</code>, <code>Suspected</code> and
<code>Failing</code> relay states. <code>RelayHealthRow</code> gains <code>checked_at_unix</code> and <code>checking</code>, <code>RelayHealthFault</code> gains the
check's faults, and <code>RelayWarningKind</code> gains <code>InboxRelayFailing</code>.</li>
<li><code>AppError::RelayCheckRunning</code>: a check requested while one of the account runs.</li>
<li>Add <code>OnboardingOptions::create_missing_inbox_list</code> and <code>OnboardingOptions::pass_device_notice_when_none_found</code> (both default <code>false</code>) plus <code>OnboardingSnapshot::created_inbox_list</code> (<code>OnboardingCreatedInboxList</code>) for existing-key onboarding (#3720, #3729).</li>
<li>Onboarding reports <code>OnboardingIssue::RateLimited</code> when a relay answers a lookup or publication with a <code>rate-limited:</code> refusal (#3721, #3723).</li>
<li>Let hosts disable background acquisition of public avatar URLs.</li>
<li><code>WelcomeDeliveryProblem::InboxLookupFailed</code>: no usable inbox relay is known for the recipient and the latest lookup
of their inbox relay list failed. <code>invite_deliveries</code> reports it as <code>last_problem</code>, and as <code>Undeliverable</code>'s cause
when it was the last attempt's problem.</li>
<li><code>marmot_account_relay_health</code> and <code>marmot_account_relay_health_free</code>, the <code>MarmotAccountRelayHealth</code> record with
its rows, warnings and enums, and the <code>MARMOT_EVENT_RELAY_HEALTH_CHANGED</code> event variant, appended after the existing
variants. <code>MarmotEvent</code> gains a variant: rebuild against the matching header and library.</li>
<li><code>MarmotAgentItem</code> and <code>MarmotAgentItemState</code>: the latest version of a kind-1201 agent item on its timeline row.</li>
<li><code>marmot_invite_deliveries</code> and <code>marmot_invite_delivery_list_free</code>, the <code>MarmotInviteDelivery</code> records with a
flattened <code>MarmotInviteDeliveryState</code>, and the <code>MARMOT_EVENT_INVITE_DELIVERY_CHANGED</code> event variant (mdk#1706).
<code>MarmotEvent</code> gains a variant: rebuild against the matching header and library.</li>
<li><code>marmot_send_custom_event_with_client_token</code>: durable token admission of a custom application event, such as an
answer or a control for an agent (kind 1202).</li>
<li><code>marmot_submit_tagged_text</code>, <code>marmot_submit_tagged_reply</code>, <code>marmot_submit_thread_message</code>, and
<code>marmot_submit_tagged_sticker</code> return durable local acceptance before relay publication.</li>
<li><code>MARMOT_STATUS_INCOMPATIBLE_KEY_PACKAGE</code> identifies incompatible recipient chat keys that previously returned the generic runtime status.</li>
<li><code>marmot_check_account_relays</code>. <code>MarmotRelayHealthRow</code> gains <code>has_checked_at_unix</code>, <code>checked_at_unix</code> and <code>checking</code>
at its end; <code>MarmotRelayHealthFault</code> and <code>MarmotRelayWarningKind</code> gain values appended after the existing ones.
Rebuild against the matching header and library.</li>
<li><code>MARMOT_STATUS_RELAY_CHECK_RUNNING</code> (135), appended to <code>MarmotStatus</code>, for a check requested while one of the account
runs.</li>
<li>Add <code>marmot_begin_onboarding_with_options</code> with bitmask flags <code>MARMOT_ONBOARDING_CREATE_MISSING_INBOX_LIST</code> (<code>1</code>) and <code>MARMOT_ONBOARDING_PASS_DEVICE_NOTICE_WHEN_NONE_FOUND</code> (<code>2</code>), plus <code>MarmotOnboardingCreatedInboxList</code> (<code>created_inbox_list</code>) on <code>MarmotOnboardingSnapshot</code> (released by <code>marmot_onboarding_snapshot_free</code>) (#3720, #3729).</li>
<li><code>MarmotOnboardingIssue</code> appends <code>MARMOT_ONBOARDING_ISSUE_RATE_LIMITED</code> (<code>22</code>) for relay <code>rate-limited:</code> refusals during onboarding lookups and publication (#3721, #3723).</li>
<li><code>MARMOT_INVITE_DELIVERY_PROBLEM_INBOX_LOOKUP_FAILED</code> (mdk#2261), appended after the existing values: no usable inbox
relay is known for the recipient and MDK's latest lookup of their inbox relay list failed. Requires the matching
header and library.</li>
<li><code>Marmot::account_relay_health(account_ref)</code> and the <code>RelayHealthChanged</code> event, with <code>AccountRelayHealthFfi</code>,
<code>RelayHealthRowFfi</code>, <code>AccountRelayWarningFfi</code>, <code>RelayListPresenceFfi</code>, <code>RelayRoleFfi</code>, <code>RelayHealthStateFfi</code>,
<code>RelayHealthFaultFfi</code>, <code>RelayWarningKindFfi</code>, <code>RelayWarningSeverityFfi</code> and <code>RelayRepairActionFfi</code>. Only the
<code>Unchecked</code> and <code>NotAllowed</code> states are produced yet; later versions add kinds, faults, actions and roles.</li>
<li>Swift <code>nextCancellable()</code> / <code>nextUpdateCancellable()</code> adapters for the receives generated without <code>throws</code>:
backup restore, chat list, chats, events, group state, messages, notifications, onboarding, timeline messages and
user search subscriptions (mdk#3670).</li>
<li><code>TimelineMessageRecordFfi::agent_item_first_event_missing</code>: true for an agent item whose first event this device
does not hold, such as one that began before the member joined; the row is built from its edits.</li>
<li><code>TimelineMessageRecordFfi::agent_item</code> (<code>AgentItemFfi</code>, <code>AgentItemStateFfi</code>): the latest version of a kind-1201
agent item, with its type, fields JSON, <code>settles</code> and whether it alerts. A kind-1201 row without one is an
unreadable item, such as the old shape.</li>
<li><code>Marmot::invite_deliveries(account_ref, group_id_hex)</code> and the <code>InviteDeliveryChanged</code> event (mdk#1706), with
<code>InviteDeliveryFfi</code>, <code>InviteDeviceDeliveryFfi</code>, <code>InviteRelayCountsFfi</code>, <code>InviteDeliveryStateFfi</code>,
<code>InviteDeliveryProblemFfi</code> and <code>InviteCancelReasonFfi</code>. <code>Undeliverable</code>, <code>TooLarge</code> and <code>KeyPackageRetired</code> are
not produced for ordinary invites yet. Only invites sent after the upgrade are listed; an older Welcome stays in
<code>pending_welcome_deliveries</code> and <code>WelcomeDeliveryPending</code>, which are unchanged.</li>
<li><code>send_custom_event_with_client_token</code>: durable token admission of an app-defined event, such as an answer or a
control for an agent (kind 1202), so a retry after a restart does not send it twice.</li>
<li><code>submit_tagged_text</code>, <code>submit_tagged_reply</code>, <code>submit_thread_message</code>, and <code>submit_tagged_sticker</code> return durable
local acceptance before relay publication.</li>
<li><code>Marmot::check_account_relays(account_ref)</code>. <code>RelayHealthRowFfi</code> gains <code>checked_at_unix</code> and <code>checking</code>;
<code>RelayHealthFaultFfi</code> gains <code>AuthenticationRequired</code>, <code>PaymentRequired</code>, <code>Restricted</code>, <code>Unreachable</code>, <code>TimedOut</code> and
<code>Unexplained</code>; <code>RelayWarningKindFfi</code> gains <code>InboxRelayFailing</code>. <code>Healthy</code>, <code>Suspected</code> and <code>Failing</code> are now
produced. Rebuild against the matching library.</li>
<li><code>MarmotKitError::RelayCheckRunning</code>: a check requested while one of the account runs.</li>
<li>Add <code>OnboardingOptionsFfi.create_missing_inbox_list</code> and <code>OnboardingOptionsFfi.pass_device_notice_when_none_found</code> (both default <code>false</code>) plus <code>OnboardingSnapshotFfi.created_inbox_list</code> (<code>OnboardingCreatedInboxListFfi</code>) for existing-key onboarding (#3720, #3729).</li>
<li><code>OnboardingIssueFfi</code> appends <code>RateLimited</code> for relay <code>rate-limited:</code> refusals during onboarding lookups and publication (#3721, #3723).</li>
<li>Let hosts disable background acquisition of public avatar URLs.</li>
<li>Expose pinned message retention in reply previews.</li>
<li><code>InviteDeliveryProblemFfi::InboxLookupFailed</code> (mdk#2261): no usable inbox relay is known for the recipient and MDK's
latest lookup of their inbox relay list failed; MDK looks it up again at its next retry. A host that matches the enum
exhaustively must handle it.</li>
<li><code>SqliteAppStorage::recovery_recheck_owed_seconds</code>, which reads covered and retired re-check seconds for a batch of
<code>(route, relay, since, until)</code> units under one connection lock instead of per-unit queries.</li>
<li><code>SqliteAppStorage::with_transaction</code> so multi-step app storage writes commit or roll back
atomically on the shared account connection.</li>
<li><code>recovery_unit_debts</code> reads many units' debts, each with its unit state, and <code>staged_recovery_first_seconds</code>
reads the oldest staged second in many ranges, each under one connection lock.</li>
<li><code>renew_roster_tag_keys</code> updates <code>last_seen_at</code> for a slot's unexpired roster tag keys in one statement and leaves
<code>seen_seq</code> alone (mdk#3679).</li>
<li>Kind-1009 edits apply to kind-1201 agent items: the highest <code>v</code> replaces the row's content and tags, an older
version is ignored, and the row is not marked edited. Agent items have no edit history.</li>
<li>A kind-1201 agent item with an <code>E</code> tag is placed in that thread, under the parent its <code>e</code> names or else the root,
and <code>reply_to_message_id_hex</code> is that parent unless the item names a <code>started_by</code>. An edit keeps the thread tags
of the item's first event, whatever thread tags it carries.</li>
<li>An agent item whose first event this device does not hold, such as one sent before the member joined, gets a row
from its edits: the earliest readable edit stands in for the first event, at its place, and the highest version
shows. <code>TimelineMessageRecord::agent_item_first_event_missing</code> says so. The first event, if it arrives, takes the
row back to its own place. If the id turns out to name an event that is no item, such as another edit, the row
goes, and the replies quoting it lose the quote in the same change, as <code>ReplyPreviewChanged</code>. A nightly build from
before this change stored such edits without a row: the item shows once another event of it arrives or the chat's
timeline is rebuilt.</li>
<li>A history import reports the rows it removed, such as an item whose only edit it deleted, as <code>Remove</code> changes, so
an open timeline drops them.</li>
<li>An agent's own words in a thread under one of its agent items (a kind 1111 with <code>E</code>, <code>K</code> 1201 and <code>P</code> its sender)
never count as unread, in the projection, its rebuild and the retention sweep.</li>
<li><code>delete_local_group_data</code> keeps the deleted row's invitation standing on the group's deletion frontier, and
<code>SqliteAppStorage::local_group_deletion_invitation</code> returns it as <code>LocalGroupDeletionInvitation</code> (mdk#3555). A
frontier written before schema 223, or by a delete that found no row, returns <code>None</code>.</li>
<li>Account migration 0224 adds <code>evidence_floor_epoch</code> to <code>account_recovery_obligations</code> and
<code>SqliteAppStorage::active_epoch_gap_evidence_floor</code> so active epoch-gap handoffs keep their original arrival-epoch
floor across multi-step partial advances and restarts while parked gaps retire cleanly (and explicit unparks reset
the floor to <code>stalled_epoch</code>). Older binaries refuse schema 224; downgrade is unsupported.</li>
<li>Native Gen-3 epoch-gap storage types and scoped visit APIs (<code>RecoveryEpochGap</code>,
<code>RecoveryEpochGapScope</code>, <code>recovery_epoch_gaps</code>, <code>recovery_epoch_gap</code>,
<code>begin_recovery_epoch_gap_retry_scoped</code>) that uncover only the caller-specified required relays
from a bounded floor without touching best-effort relays.</li>
<li><code>hold_roster_tag_keys_as_removed</code> sets <code>held_as_removed</code> on a slot's unexpired roster tag keys unless one already
has it, and leaves <code>last_seen_at</code> and <code>seen_seq</code> alone (marmot#520).</li>
<li>Added read-only, range-bounded <code>SqliteAppStorage::transport_reconciliation_inventory_since</code> and <code>SqliteAppStorage::transport_reconciliation_inventory_in_range</code>.</li>
<li>Expose pinned message retention in reply previews.</li>
<li><code>agent_events</code>: the tags of kinds 1201 and 1202 (marmot-agents D-076), <code>AGENT_EVENT_MAX_BYTES</code>, and the parsers
<code>AgentItem::from_tags</code> and <code>AgentRequest::from_tags</code> with the alert rule <code>AgentItem::alerts</code>.
An item's <code>v</code> and <code>seq</code> are at most <code>i64::MAX</code>.</li>
<li><code>maintenance::WelcomeDeliveryRecord</code> and its <code>WelcomeDeliveryState</code>, <code>WelcomeDeliveryProblem</code>,
<code>WelcomeCancelReason</code> and <code>WelcomeRelayCounts</code> (mdk#1706): the sender's durable record of one outbound Welcome's
delivery.</li>
<li>An agent item in a subagent's thread carries NIP-22's tags (marmot-agents D-121): <code>validate_agent_item_tags</code> takes
one <code>e</code> beside an <code>E</code>, and <code>validate_agent_item_edit_tags</code> checks the item an edit carries, which has no <code>e</code>.
<code>agent_item_thread_parent</code>, <code>agent_item_reply_target</code> and <code>is_agent_own_thread_comment</code> (D-122) read them.</li>
<li><code>OsEntropy</code> and <code>SystemWallClock</code> are available from <code>cgka_traits</code> for production random bytes and timestamps.</li>
<li><code>WelcomeDeliveryProblem::InboxLookupFailed</code> (mdk#2261): no usable inbox relay was known for the recipient and the
latest lookup of their inbox relay list failed.</li>
</ul>
<h3 id="changed">Changed</h3>
<ul>
<li><code>account_devices_activation</code> gives every member, admin or not, the group-wide reason account-devices can't be
turned on yet, so hosts can show a readiness screen to everyone while a group waits. <code>NotAdmin</code> now means every
device is ready and the group waits only on an admin. No answer says which of an account's devices hold activation
back, or how many. A non-admin's <code>enable_account_devices</code> in a group that something else holds back now fails with
<code>AccountDevicesActivationRefused</code> and that reason instead of <code>NotGroupAdmin</code>.</li>
<li>Linking a device now records the new device's signature key in its device-group roster entry in the Commit that adds
it, instead of leaving the new device to write it later (marmot#521, mdk#3679). A key in an entry no longer means the
link is made: a link counts as made once the new device's own first Commit in the device group lands. Until then the
new device tags nothing outside the device group, and its first Commit there is a roster update writing its history
key, or a self-update when the entry needs no change. A device refuses a device-group Welcome whose roster binds its
entry to another key or another slot; a keyless entry from an approver that has not updated still joins. Removal,
inactivity, sign-out, sibling chat gaps and the private KeyPackage hand-off read &quot;made&quot; the same way, and same-account
sibling Adds are refused with the new <code>SiblingAddRefusal::LinkPending</code> until the sibling's link is made. Receivers
do not enforce the new roster rules yet.</li>
<li>App performance counters and timings, including maintenance spans, now require the <code>app-performance-telemetry</code> build feature. Without it, Rust, UniFFI, and C snapshots keep their shape but return zero counters, empty histograms, and no runtime series. OTLP builds without the feature still export relay metrics; product analytics is unchanged.</li>
<li>An admin's device now turns on account-devices (<code>marmot.group.account-devices.v1</code>) by itself in each group that can
take it, once every member device advertises it, after a random delay of up to 15 minutes, while device groups are on
(<code>MarmotAppConfig::with_device_groups</code>, on by default). Admins no longer have to tap &quot;turn on&quot; for each group;
<code>enable_account_devices</code> (MarmotKit and C <code>marmot_enable_account_devices</code>) still turns it on at once. It follows the
spec change in marmot#528.</li>
<li>Every device-group Commit is now held to the roster's key-binding rules (marmot#521, mdk#3679), whoever sends it:
each added device gets a new entry, in that Commit, with its leaf's signature key; an entry's key never changes;
a device's entry is removed only together with its leaf; a <code>removed</code> record keeps only the key its entry had; and no
leaf changes its signature key. A Commit or proposal that breaks one is refused. Only new Commits are checked, so
existing device groups keep working. One known interim gap: a late Commit that makes a device replay its last few
device-group Commits re-checks them, so a link made before upgrading, by an Add that set no key, can lose to a rival
branch while it is still among the last five Commits; that device then relinks. A device-group Welcome must record the joining device's key in its entry, and
a device never writes its own key after its Add.</li>
<li>Removing a linked device finds its device-group leaf by the key its entry carries and removes it with the entry.
Removing the device that founded the device group now takes its leaf too, though OpenMLS built that leaf from a
KeyPackage: the engine counts a founder's link as made.
The fallback that also searched for a leaf tagged with a self-signed device tag is gone, from both removal and the
cleanup of chat leaves (<code>Engine::own_account_self_signed_tags</code> is removed).</li>
<li>Updated <code>DirectoryRelayPlane</code> in <code>transport-nostr</code> to track coalesced directory fetches with waiter-counted cancellation and bounded <code>MarmotRelayPlane::shutdown()</code> cleanup, and removed the unused idle <code>Client</code> from <code>NostrSdkDirectoryRelayFetcher::standalone()</code>.</li>
<li>Consolidated <code>RecoveryRunner</code> backoff tables, live-tail/repair bounds, transactional settle/rearm
writes, and <code>marmot-session</code> recipient-challenge hold evaluation onto shared helpers.</li>
<li>Maintenance queues an MLS self-update as soon as it detects stale chat capabilities, instead of scheduling it up to
five days out. The quiet period, contention jitter, and commit safety checks still apply.</li>
<li>Epoch-gap return visits now uncover a progressive lookback window on required relays only
(<code>24h</code> on visit 1, <code>72h</code> on visit 2, <code>7d</code> on visit 3, full route coverage goal on visit 4+,
clamped by retention, route coverage goal, and rejoined-copy floor), sparing older proved
coverage on recent stalls and best-effort relays while still reaching older missing commits
before parking.</li>
<li><code>GroupCatchingUp</code> now lifts automatically after 24 hours or once automatic epoch-gap recovery has
given up (parked after exhausting visits or dismissed via <code>dismiss_history_notice</code>), while keeping
<code>acknowledge_group_catching_up</code> during the active bounded catch-up window.</li>
<li><code>GroupRecoveryStatus::automatic_recovery_failed</code> remains ABI-compatible and is now driven solely
by non-terminal parked automatic rejoin (<code>GroupRejoinStatus::Parked</code>); parked epoch gaps remain
surfaced via <code>HistoryNotice</code> and <code>history_may_be_incomplete</code>.</li>
<li><code>RelayHealthChanged</code> also fires when an inbox check changes a relay's state, never when one confirms it.</li>
<li>The engine no longer awaits the account signer, which may be a remote NIP-46 signer (mdk#3498). Welcomes and
recovery control are sealed and unsealed by an <code>InboxSealer</code> that <code>marmot-session</code> owns: pass one to
<code>SessionConfig::new</code> or <code>SessionConfig::with_storage</code> (for Nostr, <code>NostrInboxSealer::new(signer, clock)</code>), and
build <code>NostrMlsPeeler</code> without a signer. A new chat whose Welcomes cannot be sealed is still created; maintenance
delivers already sealed Welcomes before trying the signer for unsealed ones. It marks an unsealed Welcome expired
at its deadline without asking the signer. Prepared invites and recovery Adds bind their sealed Welcome rows
with the first commit fanout. If an invite is dropped during sealing or preflight, maintenance attempts to roll
it back and retries a failed rollback.</li>
<li>Wake-collection runtimes and clients configured with <code>CursorPersistence::Frozen</code> (iOS Notification Service Extension and notification actions) now skip eager per-group MLS hydration on account open and reconnect, keeping lightweight routing indices active and hydrating only the specific group(s) targeted by an incoming push event, notification reply, or group query while suppressing unsolicited outbound fanout wakes, Welcome retries, and push-token gossip retries.</li>
<li>Eliminated per-quantum SQLite write locks on read-only recovery budget, probe, and reconciliation-inventory lookups, added partial hot-path indexes on <code>account_recovery_units</code> (migration 0230), and removed the duplicate adapter live-count observation inside each recovery runner debt turn.</li>
<li>Moved <code>RecoveryRunner</code> NIP-11 relay-capability HTTP fetches ahead of <code>RecoveryCreditPool</code> permit acquisition so slow or stalled NIP-11 fetches no longer hold scarce process-wide recovery credits across accounts or relay lanes.</li>
<li>Added bounded multi-<code>#h</code> quiet-sweep batching (up to 16 overlapping group routes per relay) over <code>SweepRelay::fetch_group_batch_slice</code> so quiet group routes on the same relay certify in one <code>REQ</code> + <code>EOSE</code> round-trip when below the relay's cap, while strictly demuxing returned events by <code>#h</code> tag, preserving <code>OpenAttempts</code> and transactional settlement/refund semantics, and falling back cleanly to per-route sweeps on any capped, <code>more</code>-hinted, closed, or uncovered reply.</li>
<li>Added bounded per-relay concurrency lanes (up to 3 distinct relays concurrently, strictly at most 1 in-flight quantum per relay URL) in <code>RecoveryRunner</code>'s background loop so a slow or stalled relay cannot block healthy relays in the same account, while keeping foreground explicit passes/repairs deterministic and draining/refunding in-flight lanes cleanly on shutdown.</li>
<li>Refreshed <code>RecoveryRunner</code>'s per-spell reconnect-probe allowance on genuine <code>ConnectivityRestored</code> signals while keeping duplicate reconnect flaps within the same outage spell capped at one probe.</li>
<li>Skip a duplicate outbox relay-list read when discovery already got a complete reply from that relay, even if another relay stalled. KeyPackage reads still follow route selection.</li>
<li>Replaced dated nightly pre-releases (<code>*-nightly.YYYYMMDD</code>, <code>nightly-meta/latest.json</code>) with daily canary-gated SemVer Release Candidates (<code>&lt;track&gt;-vX.Y.Z-rc.N</code>, <code>rc-meta:rc/latest.json</code> schema 2, <code>rc/signature_delta.json</code>) and one-click Stable promotion (<code>promote-release.yml</code> / <code>just promote-rc</code>).</li>
<li>Migrated strict directory reads (<code>fetch_directory_events_with_completion</code>) in <code>transport-nostr</code> onto chunked <code>FiniteRequests</code> using per-REQ raw-vs-admitted EVENT accounting (<code>raw_items == received_items</code>) and retired the duplicate <code>DirectoryWireTransport</code> wrapper.</li>
<li><code>SendIntent::UnlinkDevice</code> may keep the removed leaf's signature key in the slot's <code>removed</code> record once that leaf
has committed since its Add, and refuses any <code>removed</code> record while the removed leaf is still its link's KeyPackage
leaf (mdk#3679). Receivers are unchanged.</li>
<li>An invite's and a founding create's Welcome record <code>deliver_until</code>: 7 days after
staging, or the KeyPackage's <code>not_after</code> if sooner, and <code>outbound_welcome_status</code> reports them
<code>Settled(Expired)</code> from then on (mdk#3589). A device link's deadline is unchanged. <code>sent_welcome_deliver_until</code> and
the status hold a Welcome stored without a deadline to its transport timestamp plus the window.</li>
<li>Budget-expired deferred-peel evictions delete the deferred row from <code>cgka_messages</code> directly instead of calling
<code>release_message_for_replay</code>, so storage hosts are no longer notified via the release journal for budget-expired
rows, avoiding false epoch-gap arms, <code>seen_events</code> retirement, and relay bounce-backs.</li>
<li><code>SendIntent::RecordRemovedSlot</code> stages the lone <code>removed</code> record with no tag signature key and refuses one that
keeps a key: its Commit removes no leaf and the roster has no entry, so nothing proves one (marmot#520).
<code>SendIntent::ImportDeviceGroupRejections</code> refuses a carried record that keeps a key. A roster state that records a
slot as <code>removed</code> with no key holds the keys this device keeps for the slot as removed, unless one already is, so
the app still knows the record was held. Receivers are unchanged.</li>
<li><code>wn messages send-event</code> accepts kinds 1201 (agent item) and 1202 (answer or control) in the marmot-agents shape,
and refuses them in any other.</li>
<li>Timeline JSON gains <code>agent_item_first_event_missing</code>, true for an agent item shown from its edits because its
first event is not on this device.</li>
<li>WN Agent refuses <code>send_agent_activity</code> and <code>send_agent_operation_event</code> with <code>retired_agent_event</code> and publishes
nothing: MDK no longer builds the old shape of kinds 1201 and 1202.</li>
<li><code>wn messages timeline list</code> carries a kind-1201 row's parsed <code>agent_item</code> in <code>--json</code>, and shows an item MDK cannot
read, such as the old shape, as <code>[unreadable agent item]</code> instead of its payload.</li>
<li><code>wn messages delete</code> by an admin of their own chat message sends an author kind 5 (empty content), not kind 4891,
so it syncs as deleted by its author.</li>
<li>Usage diagnostics count a Welcome naming another KeyPackage of this account (<code>NotAddressedToThisDevice</code>) as
<code>mdk_welcome_summary</code> <code>process</code> <code>absent</code>, no longer <code>duplicate</code>: a device that sees only its siblings' Welcomes cannot
join, and counting them as copies hid it. No outcome value is added, so saved consent stays accepted.</li>
<li>Relay telemetry adds <code>app_runtime_member_key_package_read_*</code> and <code>app_runtime_member_key_package_relay_read_*</code>:
for each member a create, invite or invite recovery selects, whether its KeyPackage read heard every relay it asked,
and how many of those relays answered. <code>MemberKeyPackageResolutionStats::key_package_reads</code> carries the same counts.
Selection is unchanged.</li>
<li>Group creation, invites and direct-chat starts always discover the members' current relay routes after
<code>prewarm_group_member_key_packages</code>; prewarmed outboxes only add hints to the KeyPackage read, so a prewarm no longer
makes them skip discovery. An <code>IncompatibleKeyPackage</code> verdict needs that discovery to complete, and a completed read
that finds no deletion request for the refused KeyPackage or its slot.</li>
<li>A member lookup that finds no usable KeyPackage reports <code>DirectoryLookupIncomplete</code>, not a missing or incompatible
KeyPackage, while this device's KeyPackage journal keeps a publication of that member that the lookup did not account
for. The README's direct-chat section states what accounts for one and how long the journal keeps it.</li>
<li>A member lookup that finds no KeyPackage reports <code>DirectoryLookupIncomplete</code>, not a missing KeyPackage, while a relay
list tied with the member's named a usable outbox that no KeyPackage read covered.</li>
<li>A member lookup treats a relay that the member's relay lists name twice, or with and without a trailing root slash, as
one relay: it reads the relay once and counts it once toward a read's limit.</li>
<li>Epoch-gap return visits now uncover a progressive lookback window on required relays only
(<code>24h</code> -&gt; <code>72h</code> -&gt; <code>7d</code> -&gt; full route goal, clamped by retention, route goal, and rejoined-copy
floor) instead of wiping 30 days of proved coverage across all relays on visit 1, while still
reaching older missing commits before parking.</li>
<li><code>AppError::GroupCatchingUp</code> now lifts after 24 hours or once automatic epoch-gap recovery has
given up (parked or dismissed via <code>dismiss_history_notice</code>).</li>
<li><code>GroupRecoveryStatus::automatic_recovery_failed</code> is driven solely by non-terminal parked automatic
rejoin (<code>GroupRejoinStatus::Parked</code>); dead Gen-1 fruitless-completion evidence persistence has been
removed from <code>EpochStallDetector</code> and <code>AppClient</code>.</li>
<li><code>RelayWarningKind::NoAllowedInboxRelay</code> also fires when every inbox entry is refused or <code>Failing</code>, and names every
entry. <code>RelayHealthChanged</code> also follows check results.</li>
<li>The lone <code>removed</code> record a deciding device commits after a failed link's undo, and each <code>removed</code> record a device
group move carries into its destination, keep no tag signature key (marmot#520). Neither Commit proves a key, so
receivers that check <code>removed</code> records would refuse one that kept it. Devices that applied the slot's entry still
clean up by the key they kept, and the lone record is still made once. Receivers are unchanged.</li>
<li>A member's <code>MARMOT_MEMBER_RESOLUTION_STATUS_INCOMPATIBLE_KEY_PACKAGE</code> now requires completed relay-list discovery,
complete KeyPackage reads and a completed read that finds no deletion request for the refused KeyPackage or its
slot. If any is incomplete, the status is <code>MARMOT_MEMBER_RESOLUTION_STATUS_INCOMPLETE</code>.</li>
<li>A member with no usable KeyPackage is <code>MARMOT_MEMBER_RESOLUTION_STATUS_INCOMPLETE</code>, not missing or incompatible, while
this device's KeyPackage journal keeps a publication of theirs that the lookup did not account for. The shared API
guidance for <code>marmot_start_direct_chat_with_options</code> states what accounts for one and how long the journal keeps
it.</li>
<li>A member with no KeyPackage is <code>MARMOT_MEMBER_RESOLUTION_STATUS_INCOMPLETE</code>, not missing, while a relay list tied with
theirs named a usable outbox that no KeyPackage read covered.</li>
<li>A member lookup treats a relay that the member's relay lists name twice, or with and without a trailing root slash, as
one relay: it reads the relay once and counts it once toward a read's limit.</li>
<li>Group creation, invites and direct-chat starts always discover the members' current relay routes after
<code>marmot_prewarm_group_member_key_packages</code>; prewarmed outboxes only add hints to the KeyPackage read, so a prewarm
no longer makes them skip discovery.</li>
<li>Source builds generate <code>marmot.h</code> with cbindgen. Release bundles still include the matching header.</li>
<li>A member's <code>MemberResolutionStatusFfi::IncompatibleKeyPackage</code> now requires completed relay-list discovery,
complete KeyPackage reads and a completed read that finds no deletion request for the refused KeyPackage or its
slot. If any is incomplete, the status is <code>MemberResolutionStatusFfi::Incomplete</code>.</li>
<li>A member with no usable KeyPackage is <code>MemberResolutionStatusFfi::Incomplete</code>, not missing or incompatible, while
this device's KeyPackage journal keeps a publication of theirs that the lookup did not account for. The API
reference for <code>start_direct_conversation_with_options</code> states what accounts for one and how long the journal keeps
it.</li>
<li>A member with no KeyPackage is <code>MemberResolutionStatusFfi::Incomplete</code>, not missing, while a relay list tied with
theirs named a usable outbox that no KeyPackage read covered.</li>
<li>A member lookup treats a relay that the member's relay lists name twice, or with and without a trailing root slash, as
one relay: it reads the relay once and counts it once toward a read's limit.</li>
<li>Group creation, invites and direct-chat starts always discover the members' current relay routes after
<code>prewarm_group_member_key_packages</code>; prewarmed outboxes only add hints to the KeyPackage read, so a prewarm no longer
makes them skip discovery.</li>
<li>A new account database applies its schema through migration 227 in one transaction from a checked-in baseline,
then replays only later migrations. Opening a fresh account no longer replays every migration, which took seconds.
Databases with any recorded migration are unchanged.</li>
<li>Made <code>recovery_account_usage</code>, <code>recovery_account_paused_until</code>, and non-due <code>arm_due_recovery_probes</code> strictly read-only, and added an empty-table fast path to <code>recovery_coverage_newest_released</code>.</li>
</ul>
<h3 id="deprecated">Deprecated</h3>
<ul>
<li><code>wn messages timeline subscribe</code>, <code>wn chats subscribe-archived</code>, <code>wn groups subscribe-state</code> and
<code>wn notifications subscribe</code> served the terminal UI. They still work unchanged and will be removed in a future
release.</li>
</ul>
<h3 id="removed">Removed</h3>
<ul>
<li>Retired the <code>nightly-releases.yml</code> workflow and <code>nightly-meta/latest.json</code> update stream; retention continues expiring legacy <code>*-nightly.*</code> pre-releases older than 30 days.</li>
<li>The terminal UI is gone: <code>wn tui</code> no longer exists. This is a breaking change for anyone who used it; every chat,
group and message action it offered is a <code>wn</code> command. A home the TUI ran in may keep a <code>tui-media-cache/</code>
directory; after an unclean exit it can hold decrypted attachments. Delete it by hand.</li>
<li><code>wn settings theme</code> is removed. It was meant for the TUI, which never read it. <code>wn settings show</code> no longer prints a
<code>theme</code> field, and a <code>theme</code> value in an existing <code>settings.json</code> is ignored.</li>
</ul>
<h3 id="fixed">Fixed</h3>
<ul>
<li><code>marmot-app</code> account workers now track, cancel, and drain all worker-spawned async and blocking tasks (media HTTP transfers, attachment and avatar store completion, housekeeping/sweep/migration passes, retry timers, and post-create catch-up) before teardown evicts caches or removes account directories, and pass already-open storage handles instead of reopening databases in background tasks.</li>
<li><code>marmot-app</code> now acquires account teardown fences in one canonical order across <code>remove_account</code>, <code>deactivate_account</code>, and <code>reset_incomplete_account_setup</code>, preventing lock-order inversions and unfenced setup resets.</li>
<li><code>marmot-app</code> now splits host group-scoped and account-wide worker channels so parking account-wide commands at <code>PARKED_LIMIT</code> during <code>CheckSignIns</code> no longer starves group commands, and bounds in-memory deferred worker command queues with channel backpressure.</li>
<li><code>UnlinkedPublishGate</code> now caches per-account resolution without rescanning <code>account.json</code> on every call and always returns the shared account stop handle so recovery or <code>lift_failed_link_publish_stop</code> unblocks existing publishers after transient lookup errors.</li>
<li>Dropping <code>subscribe_messages</code>, <code>subscribe_timeline_messages</code>, <code>subscribe_chats</code>, <code>subscribe_group_state</code>, or <code>subscribe_notifications</code> now exits its background forwarding task immediately instead of leaking broadcast receivers until runtime shutdown.</li>
<li>Hardened low-level runtime hygiene in <code>marmot-app</code>: replaced unchecked mutex <code>.lock().unwrap()</code> calls in <code>client/sync.rs</code>, stopped emitting rejected or device-group-kind application messages into <code>SyncSummary.events</code>, and made reconnect <code>drain_deferred_hydration</code> cancellation-aware on shutdown.</li>
<li>Batched the recovery runner's re-check survey into one storage read and reused the unit states and relay cooldowns
already loaded by the debt survey, eliminating hundreds of per-unit SQLite lock acquisitions on every recovery step
for accounts with many chats.</li>
<li><code>wn-agent</code> answers a control request it cannot read with an <code>error</code> response instead of closing the connection
silently (mdk#2242): <code>unsupported_protocol</code> for a missing or wrong <code>marmot_agent_control</code>, <code>unknown_request</code> for an
unknown <code>type</code>, and <code>invalid_request</code> for anything else, naming a missing or repeated field and echoing the request
<code>id</code> when it could be read.</li>
<li>Detached quorum-met secondary relay publishes for frozen <code>OutboundFanout</code> commits and application messages into background completion tasks in <code>marmot-session</code> and <code>marmot-app</code> instead of cancelling them at quorum, preventing spurious <code>publish_acknowledgement_unknown</code> failures, secondary relay socket teardowns, and 30-second retries.</li>
<li>Migration <code>0233_drop_gen2_recovery_tables</code> cleans up any pre-PR-#3877 leaked group-route recovery
rows and orphaned group recovery rows across Gen-3 ledger tables, advancing
<code>account_recovery_coverage_uncover_state.pruned_through</code> and pruning relays referenced solely by
leaked rows.</li>
<li>Post-begin <code>debt_turn</code> failures in <code>RecoveryRunner</code> now refund the open unit/re-check attempt as
<code>Unanswered</code> instead of leaving an unsettled attempt open until runner stop.</li>
<li>Multi-step <code>RecoveryRunner</code> settle, reconnect, and explicit repair re-arm storage writes now run
atomically inside <code>SqliteAppStorage::with_transaction</code>.</li>
<li>An invite's or new chat's Welcome that reaches its delivery deadline (mdk#3589) now ends for good the first time MDK
sees the deadline passed while the Welcome is owed: a device clock set back afterwards no longer makes it sendable
again, and <code>redeliver_welcome</code> publishes nothing for it. A Welcome still staged with its unconfirmed commit is read
by the clock until that commit resolves, so a clock set back meanwhile can let it go out once the commit confirms. Its v5 <code>welcome_withdrawn</code> row with reason <code>expired</code> and its
<code>InviteDeliveryChanged</code> are recorded once, also when the deadline passed while the app was closed: then on the next
start. A relay attempt that started before the deadline and fails after it no longer reports
<code>WelcomeDeliveryPending</code>. On the first start after this upgrade, every Welcome already past its deadline is recorded
this way.</li>
<li>An invite's or new chat's Welcome that no inbox relay stores is no longer retried for weeks (mdk#3589). It has a
delivery deadline, 7 days after it was made or its KeyPackage's expiry if sooner; after that nothing sends it, not
the startup retry, maintenance or <code>redeliver_welcome</code>, it leaves <code>pending_welcome_deliveries</code>, and
<code>invite_deliveries</code> reads it <code>Undeliverable</code> with what its latest attempt found. When the deadline passes while the app runs, the v5
audit records the end as <code>welcome_withdrawn</code> with reason <code>expired</code>. A Welcome owed from before this upgrade is held to 7 days from its gift
wrap's timestamp, so the oldest end on the first start. The startup retry no longer skips relay backoff: it asks
only relays never asked and those whose backoff has passed. The invitee stays a member.</li>
<li>Cancelling a Swift task now cancels the throwing MarmotKit call it awaits, commands and subscription receives
alike, and releases the native references that call holds without <code>shutdownAndClose()</code> (mdk#3670). Calls whose
work must finish, such as <code>shutdownAndClose()</code>, <code>removeAccount()</code>, <code>signOut()</code>, <code>signOutAndWipe()</code> and the <code>login*</code>
calls, still run to completion, and the receives generated without <code>throws</code> gain throwing <code>nextCancellable()</code>
adapters. An audit of every async export found eight whose steps could be torn by a cancel; they now keep running
when a Kotlin or Swift caller cancels them: sign-out, sign-in, account removal, the three logins, NIP-46 signer
removal and the audit-log switch. Overlapping audit-log switch calls end with the last stored value.</li>
<li>When the app's account worker publishes a Welcome (an invite's, a new chat's, or a retry of either), the first pass
now reaches every inbox relay of its recipient, not only the first relay that acknowledged it. Each relay is asked
on its own. The Welcome is still marked delivered at the first acknowledgement, and the host and the account worker
do not wait for the other relays. Their answers are recorded once all of them have answered. If the worker stops
waiting first (at the shutdown bound, a reconnect, sign-out or unlink), nothing more is recorded: those relays stay
owed and are retried after their backoff, and one that already stored the Welcome answers duplicate. A Welcome whose
only acknowledgement came from a relay that accepts gift wraps but cannot serve them back no longer depends on a
retry 30 seconds later, which a closed app never ran. <code>redeliver_welcome</code> and runtimes that publish Welcomes inline
still stop at the first acknowledgement.</li>
<li>An invite's Welcome whose recipient has no usable inbox relay no longer retries, and records a routing failure, on
every maintenance pass while it is owed (mdk#2261, in part). Its recipient is retried 10 minutes later, then at
doubling intervals up to 6 hours; the pacing is kept in memory, so each app start still makes one attempt. Each
retry uses the recipient's inbox route as the account last loaded it from the local directory cache: MDK does not
look the recipient's relay list up again, so such a Welcome still goes out only once a new list reaches the cache
and the route table, in practice through a new invite to that person. The audit records why no route was found:
<code>no_eligible_route</code> for an empty or unusable list, <code>route_resolution_failed</code> for no list known.</li>
<li>A device linked soon after another no longer shows the account's accepted chats as invitations for up to an hour,
where a decline turned into a leave on every device (mdk#3556). Each device broadcasts its small state to a newly
listed device at once, and adds it to a chat only after that chat's invitation decision went out. During a relay
outage the chat can still show as an invitation until the decision is delivered. The account database advances to
schema 222.</li>
<li>Automatic recipient rejoin in <code>Phase::Challenge</code> no longer burns <code>MAX_RECIPIENT_ATTEMPTS</code> while
its trusted device group is held by an epoch gap; maintenance waits until the hold expires.</li>
<li>A group with an empty-required retained prior route no longer skips epoch-gap return visits on its
servable current route.</li>
<li>An epoch-gap visit whose required sources all stop pursuing (broken without a live probe, retired,
or saturated) now finishes with backoff and parks visibly instead of locking <code>in_progress</code> forever.</li>
<li>Releasing a receipt for a group with an already-exhausted epoch gap no longer un-parks and flickers
its <code>HistoryNotice</code>.</li>
<li>Leaving a stalled epoch onto a <code>ContestedForkDeferral</code> now clears the superseded older
<code>stalled_epoch</code> intent and handoff while still scheduling local convergence.</li>
<li><code>TransportDeferredCapacity</code> resource refusals emitted in both <code>GroupEvent</code> and <code>IngestOutcome</code>
during one ingest are now observed once by the stall detector.</li>
<li>Admitted finite requests in <code>transport-nostr-adapter</code> against a shared global queued-byte budget (192 MiB default, FIFO reservation with single-request exclusivity above capacity and sharing-group reservation so <code>FiniteRequests::sharing</code> reserves its shared budget once plus one private frame per active relay) so concurrent sweeps and directory reads bound queued frame memory without starving peer relays.</li>
<li>Purged all route-keyed recovery ledger, unit, fence, staged-event, loss-bound, and copy tables (plus relays referenced exclusively by deleted routes) atomically when routes are deleted, terminal groups are locally deleted, or groups are forgotten locally under <code>secure_delete</code>.</li>
<li>Pruned empty retired <code>account_recovery_units</code> rows and aged unreferenced <code>account_recovery_relays</code> rows during retention pruning (<code>prune_recovery_coverage</code>) so dropped relays and routes do not accumulate permanently.</li>
<li>Prioritize open conversations (fenced open conversations first, then unfenced open conversations and the account inbox) ahead of background fenced groups in the history recovery runner so a batched group live-REQ fence cannot starve the active chat or incoming Welcomes.</li>
<li>Unified GroupContext admin-policy (<code>0x8003</code>) and group-lifecycle (<code>0x800c</code>) validation across Legacy and Current profiles, rejected caller-supplied <code>0x800c</code> overrides during group creation and <code>UpdateAppComponents</code>, rejected joining <code>Disbanded</code> Welcomes in both profiles, and tightened wire bounds on <code>DeviceRosterV1::devices</code> and <code>SiblingWelcome::decode</code> relay lists (#3795, #2455, #2456).</li>
<li><code>AccountDeviceRuntime::key_package_network_maintenance_due</code> and <code>maintenance_due</code> no longer report KeyPackage publication work as continuously owed when zero writable KeyPackage publication endpoints are configured, while keeping private-material expiry deadlines scheduled (follow-up to #3777).</li>
<li>Expired KeyPackages can now be retired from local MLS storage after their lifetime elapses, and session maintenance no longer republishes, fans out, or retains expired pending or current KeyPackages (mdk#3730).</li>
<li>Fallback KeyPackage relay routing now excludes relays that the account's NIP-65 list explicitly declared as read-only when declared write relays are empty or unsafe, and persisted KeyPackage retries honor current relay policy without stranding empty-route intents (mdk#3730).</li>
<li>Background KeyPackage maintenance (startup cutover, worker maintenance, KeyPackage catch-up, and automatic group-recovery recipient Challenge publication) is now deferred while interactive onboarding is unfinished, unifying invite/group recovery and KeyPackage catch-up under <code>maintenance_passes</code> (mdk#3730).</li>
<li>Resend a device's current KeyPackage when a relay that previously accepted it serves the device's older KeyPackage again.</li>
<li>Switched <code>transport-nostr</code>'s live directory notification forwarder from SDK first-seen <code>ClientNotification::Event</code> to per-message <code>ClientNotification::Message(RelayMessage::Event)</code> with independent supplied-bytes verification on every copy so SDK pool deduplication cannot hide later relay copies or rebuild replays.</li>
<li>Guarded <code>nostr-directory</code>'s cached KeyPackage and kind-3 contact-list ingestion against older or equal-second stale replays and existing KeyPackage deletion/replacement barriers, and cleared cached <code>entry.key_package</code> entries when live kind-5 deletions or newer malformed kind-30443 replacements fence them.</li>
<li>Hardened <code>media-store</code> local file handling and concurrency invariants (mdk#3799, mdk#2554): in-flight file tracking
now uses per-file reference counts so concurrent readers and sweeps do not drop active leases prematurely, cached
readers check a revocation generation before re-insertion (invalidated both before and after loss commits) and mark
missing files lost on reopen without swallowing catalog errors, reopen and trim paths reject symlinks and non-regular
files (clearing invalid wire checkpoints and continuing sweeps without opening them), writer buffers zeroize on drop
and honor poisoned state on flush, catalog sweeps verify regular files and valid layout sizes, and file-length/offset
math uses checked arithmetic.</li>
<li>Hardened <code>marmot-account</code> account-wipe cleanup and local secret I/O (mdk#3799, mdk#819, mdk#2145): account removal
now resolves shared-credential checks before the tombstone rename commit and unconditionally scrubs tombstoned local
secret files and removes the tombstone directory post-commit before propagating any independent secret-store deletion
error; Windows secret reads verify live handle linkage so scrubbed or moved-aside handles are rejected and retried;
tombstone roots use owner-only permissions; local secret reads reject symlinks and oversized files and pre-allocate
the bounded zeroizing buffer; and zero-scrub overwrites use bounded fixed chunks.</li>
<li>Hardened <code>fs-private</code> local directory, file, and Unix socket helpers (mdk#3799): directory and file opens pass
<code>O_NONBLOCK</code>, private file helpers verify regular files and tighten permissions before truncating, and private Unix
socket binds serialize staging within a process so concurrent same-PID binds cannot collide.</li>
<li>Odin hosts can statically link the Markdown parser without duplicate runtime symbols. The parser also builds for
GNU Windows targets with LLVM-MinGW.</li>
<li>Bounded secondary catch-up <code>RetryableUnavailable</code> retries on already-confirmed <code>OutboundFanout</code> commits and already-accepted application messages with exponential backoff (<code>5s</code> doubling up to <code>1h</code>) and a <code>24h</code> secondary catch-up retention TTL so dead secondary relays do not spin or accumulate perpetual fanout rows, while keeping below-quorum and unconfirmed (<code>Pending</code>) commits on prompt <code>5s</code> retries without ever expiring them.</li>
<li>Aligned <code>transport-nostr-adapter</code> per-attempt publish timeouts (<code>6s</code> SDK OK/AUTH wait, <code>7s</code> attempt ceiling, <code>500ms</code> retry backoff, <code>5s</code> connect wait) strictly inside the <code>20s</code> outer publish deadline (<code>SDK_RELAY_PUBLISH_OVERALL_WAIT</code>), preventing second publish attempts from being aborted mid-flight on slow relays.</li>
<li>Consolidated maintenance Welcome retries onto detached background Welcome waves (<code>WelcomeRuns</code>), aligned unmet Welcome retry retention to <code>deliver_until</code> (clamping to <code>24h</code> secondary catch-up only after <code>required_acks</code> is met) so <code>attempt_count</code> and hourly exponential backoff do not reset daily, and reconciled unmet Welcome targets against current inbox routing so updated or cleared kind-10050 lists take effect promptly.</li>
<li>Paced due maintenance <code>SelfUpdate</code> commits to at most two per maintenance pass, prioritizing manual and post-join rotations ahead of periodic leaf-refresh backlogs so multi-group upgrades or resumes do not trigger burst commit storms.</li>
<li>A finite history read whose caller stops polling it while its REQ waits to be queued no longer holds up live
events on that relay connection. Before, the read could hold the SDK's subscription lock until it was polled
again.</li>
<li>Quiesced three permanent 15-second background wake loops: watched Welcomes held by fanout backoff, route-retry pacing, or detached publishes now schedule maintenance at their stored retry/expiry times; parked <code>Unrecoverable</code> groups and manual rejoin offers awaiting explicit confirmation no longer keep session maintenance owed; and parked (<code>NeedsDeepRepair</code>) epoch-gap demands no longer keep the 15-second recovery seam polling.</li>
<li>Coalesced contiguous covered and retired spans in periodic NIP-77 recovery re-checks and clamped re-checks to a
rejoined group's copy floor (excluding <code>BeforeThisCopy</code> spans), eliminating high-request re-check storms over
fragmented pre-rejoin history.</li>
<li>Scoped <code>CursorPersistence::Frozen</code> wake-collection recovery (such as iOS Notification Service Extension wakes)
strictly to groups that actually hold a buffered live frame behind a fence and suppressed background epoch-gap
backfill visits during non-repair frozen wakes, avoiding account-wide sweeps across quiet unhydrated groups.</li>
<li>Reconnecting a relay now immediately clears per-unit unreachable retry waits on that relay (while keeping timed
probes for parked broken units intact), so live-fenced groups resume history recovery and message delivery without
stalling for the 30-second unreachable retry wait.</li>
<li>Fixed a <code>RecoveryRunner</code> background multi-lane deadlock where polling per-relay lanes in-task via <code>FuturesUnordered</code> could leave a lane holding a FIFO permit on the bounded worker-turn channel while <code>plan_background_lanes</code> awaited its own turn; background lanes now run on a <code>tokio::task::JoinSet</code> (abort-on-drop, cleanly drained on shutdown and foreground passes/repairs) and <code>AccountRunnerHost</code>'s turn channel is sized to <code>1 + RUNNER_MAX_CONCURRENT_RELAY_LANES</code>.</li>
<li>Fixed <code>SqliteAppStorage::transport_reconciliation_inventory_in_range</code> opening a raw nested deferred transaction when called inside <code>SqliteAppStorage::with_transaction</code>, which caused multi-group <code>RecoveryRunner</code> batch planning (<code>select::begin_batch</code>) to fail with <code>LocalFailure</code> on NIP-77 relays.</li>
<li>Fixed <code>RecoveryRunner</code> background multi-lane scheduling dropping <code>next_due</code> when spawning fewer than <code>max_concurrent_relay_lanes</code> lanes so a cooling or backed-off relay now wakes on schedule even while a slower lane stays in flight.</li>
<li>Engine audit error details use a closed classifier without forwarding free-form error text, projection error display
omits raw message identifiers, symmetric key holders and group-image transfer types redact <code>Debug</code> output and erase
keys on drop, and SQLCipher salt reads enforce a size limit without including account paths in errors (mdk#3796).</li>
<li><code>marmot-app</code>: Disappearing-message retention sweeps now query SQLite directly for groups with expiring rows instead of skipping groups whose current policy is <code>0</code> or omitting non-chat-list groups, so previously sent disappearing messages still expire after retention is turned off. <code>RetentionSweepReport.groups</code> now lists only visible groups that had expired rows at sweep time.</li>
<li><code>marmot-app</code>: Backup passes now require complete multi-relay pointer discovery before condemning blobs or replacing pointers, and bound replacement pointer timestamps (including persisted replaceable-record floors) against excessive future clock skew.</li>
<li><code>marmot-app</code>: Blossom uploads and deletions now complete host and dial-safety validation before signing BUD-01 authorization events.</li>
<li><code>marmot-app</code>: Host-facing Welcome redelivery now enforces group visibility so internal device-group Welcomes remain hidden from host redelivery calls.</li>
<li>Bounded active dry-run NIP-77 comparisons in <code>transport-nostr-adapter</code> (<code>sync_watching_neg_cap_detailed</code>) by the caller's <code>deadline</code>, so a relay sending non-converging <code>NEG-MSG</code> frames that continually reset <code>idle_timeout</code> cannot hold a per-relay NEG permit indefinitely.</li>
<li>Stopped the account worker from retrying epoch-pinned invitation-decision sends on every unrelated loop turn while the trusted device group is still settling a local commit or pending convergence inputs.</li>
<li>Hardened <code>storage-sqlite</code> database opening, deletion, compaction, and directory/media-catalog operations: SQLCipher
compatibility and busy-timeout pragmas now apply in the order SQLCipher requires, migration <code>0228</code> and all
<code>storage-sqlite</code> read/write boundaries canonicalize persisted <code>group_id_hex</code> values and checkpoint scopes to lowercase
ASCII, key-package eviction watermarks preserve stronger deletion barriers across batch evictions, read-then-write
storage transactions acquire immediate write locks under WAL contention, media-catalog paging and compaction recovery
handle limits, retries, and close interrupts cleanly, and secure pruning scrubs full UTF-8 byte lengths and removes
invalidated edits targeting pruned messages.</li>
<li>Swift bindings no longer deadlock when cancelling an async MarmotKit <code>Task</code> concurrently with a native <code>RustFuture::wake</code> (mdk#3821): <code>uniffiRustCallAsync</code> now dispatches native future cancellation off Swift's <code>onCancel</code> handler (avoiding lock-order inversion between <code>AsyncTask</code>'s <code>StatusRecordLock</code> and <code>uniffi_core::RustFuture</code>'s scheduler mutex) and checks <code>Task.isCancelled</code> before polling so a pre-cancelled or woken-after-cancel task does not issue another native poll.</li>
<li>Shared relay-wide <code>observed_cap</code> evidence across units of the same route kind on the same relay and added timestamp-guided single-event splitting for history sweeps on relays without a published NIP-11 <code>max_limit</code>, avoiding blind halving traps on sparse chats while keeping <code>SliceProof</code> strictly evidence-based.</li>
<li>Capped the recovery runner's idle sleep at 15 minutes when a future deadline is scheduled and woke the runner on <code>ConnectivityRestored</code> so mobile suspend/resume and wall-clock jumps do not leave overdue probes or retries asleep.</li>
<li>Removed the redundant account-wide <code>require_fresh_activation()</code> and <code>prepare_transport()</code> teardown from post-join history collection, relying on targeted group-subscription sync and per-route family reissue (including on rejoins) so healthy inbox and unrelated group subscriptions stay intact, and fixed <code>observe_replay_boundary</code> so a fresh relay reader after <code>deactivate_account</code> + re-activation is treated as an initial session connection rather than mid-session <code>ReceiverLoss</code> while still rejecting stale frames from the deactivated reader.</li>
<li>Preserved durable relay <code>unreachable_streak</code> and exponential cooldown state across bare reconnect notifications until a recovery attempt actually answers, allowing at most one bounded reconnect probe per continuous outage spell (spent as soon as the probe begins so timeouts cannot spin) so 5-second reconnect flaps cannot reset backoff, and prioritized healthy relays (<code>unreachable_streak == 0</code>) ahead of degraded relays in recovery selection.</li>
<li>Switched live kind-1059 inbox delivery in <code>transport-nostr-adapter</code> from SDK first-seen <code>ClientNotification::Event</code> to per-message <code>ClientNotification::Message(RelayMessage::Event)</code> with independent supplied-bytes verification, preventing SDK pool deduplication from hiding later relay copies or replays after retired attempts or queue drops.</li>
<li>Shut down authenticated publish SDK clients on eviction (once caller references drop), account deactivation, and <code>MarmotRelayPlane::shutdown()</code>, and shut down adapter-owned anonymous publish SDK clients when the last adapter clone drops or the account is deactivated (leaving held adapters usable across receive-plane shutdown); joined in-flight delivery spill writers and loss-marker persistence tasks during plane shutdown, and switched discarded NIP-46 signer transports from <code>disconnect()</code> to <code>shutdown()</code>.</li>
<li>An invite's Welcome whose recipient has no usable inbox relay (no kind-10050 list known, an empty one, or none this
device may dial) is now delivered once the recipient's list can be found, without a re-invite (mdk#2261). After each
paced retry that finds no route (10 minutes, doubling, at most 6 hours, and once per app start), MDK looks the
recipient's inbox relay list up again beside the account worker, at most four lookups per account at once and 30
seconds each, and sends the Welcome as soon as the list gives a route. Whether an owed Welcome still needs the
lookup is checked when it starts and at each worker turn. A failed lookup shows as the new <code>InboxLookupFailed</code>
problem in <code>invite_deliveries</code>, and the next attempt that finds no route records the existing v5
<code>route_resolution_failed</code> reason.</li>
<li><code>drain_events</code> no longer keeps the peak allocation of a large event backlog: a drain larger than one background
replay sweep (128 events) hands its buffer to the caller and leaves a bounded one behind, while routine drains still
reuse the buffer (mdk#3585).</li>
<li>Re-deferring an unopenable <code>PeelDeferred</code> row across an epoch sweep preserves its original arrival epoch instead of
restamping it to the tip epoch.</li>
<li>Deferred-peel sweeps at the retry-budget or residence-budget cutoff attempt a newly arrived peel context once before
deleting the row, so a commit that unlocks the row on the cutoff sweep decrypts instead of being discarded.</li>
<li>Replaced raw-pointer RAII cleanup guards (<code>PendingCommitCleanupGuard</code>, <code>NewGroupCleanupGuard</code>, and
<code>PreparingEvolutionGuard</code>) with <code>Arc&lt;S&gt;</code> stored on <code>Engine&lt;S&gt;</code>, eliminating raw-pointer aliasing UB and all <code>unsafe</code>
blocks in <code>cgka-engine</code> without changing public API signatures.</li>
<li>Validated and allocated pending-publish state before committing durable staging rows across all commit-staging paths,
ran <code>PendingCommitCleanupGuard</code>'s pending-commit and stored-proposal cleanup inside one storage transaction, and
retained ownership of failed <code>SelfRemove</code> staging cleanups across engine retries, outbound sends, and session-open
hydration (quarantining the group with <code>PendingCommitRecoveryFailed</code> if a storage fault persists until hydration
retry) so failed staging leaves neither orphaned SQLite records nor wedged proposal queues.</li>
<li>Audit error details use a closed classifier rather than forwarding raw error display strings, and
<code>OpenMlsProjectionError::Display</code> omits raw message identifiers (mdk#3796).</li>
<li>A Welcome now joins a group in which a member never committed after being added and the KeyPackage lifetime that
member's leaf still carries has ended. The join no longer judges the lifetimes of leaves already in the tree (RFC
9420 §7.3); each was judged when its Add was committed and applied. Before, every Welcome into such a group failed
for every invitee, and the delivery was ignored as <code>invalid_encoding</code>.</li>
<li>Opening directory caches from several threads on an app root's first start (a new install, or the first start of a
build that cleans up future-dated caches) no longer deletes a cache another thread had just opened (mdk#3895). That
cache then failed with <code>SQLITE_READONLY_DBMOVED</code> until the app restarted. The one-time cleanup now finishes before
any cache opens.</li>
<li>An invite's Welcome past its delivery deadline (mdk#3589) reads <code>Undeliverable</code> in <code>invite_deliveries</code> for good once
MDK has seen the deadline pass with the Welcome owed (its commit confirmed), even if the device clock is set back, with one <code>InviteDeliveryChanged</code>: on the next
start when the deadline passed while the app was closed, sent before the account worker's first turn. A relay attempt that started before the deadline and fails
after it no longer reports <code>WelcomeDeliveryPending</code>.</li>
<li>Removing a linked device that rewrote or cleared its own roster entry's tag signature key removes its device-group
leaf: removal and chat cleanup also find a committed leaf by a device tag that names the slot and verifies under that
leaf's own key. A device that moved to another device group keeps its chat leaves whatever keys its slot had, and a
removed device's leftover chat leaf is still counted past 30 days (mdk#3679).</li>
<li>An invite's Welcome past its delivery deadline (mdk#3589) is no longer sent by the startup retry and leaves
<code>pending_welcome_deliveries</code>; <code>invite_deliveries</code> reads it <code>Undeliverable</code>. The startup retry keeps relay backoff.</li>
<li>A device removed from the account can no longer change its siblings' small state (mdk#3680). It kept its last
device-group epoch's keys for the app-message window, so until the device group moved five more epochs it could
still send updates and broadcast requests, and a decline or read position at the highest version could not be
undone. A device now takes a small-state update or broadcast request only from a leaf whose device tag reads, at
the message's epoch, as a device its roster lists, and sends its own only once its leaf is tagged: a newly linked
device's first broadcast waits for its tag commit instead of going out untagged.</li>
<li>When the app's account worker publishes a Welcome (an invite's, a new chat's, or a retry of either), the first pass
now reaches every inbox relay of its recipient, not only the first relay that acknowledged it. Each relay is asked
on its own. The Welcome is still marked delivered at the first acknowledgement, and the host and the account worker
do not wait for the other relays. Their answers are recorded once all of them have answered. If the worker stops
waiting first (at the shutdown bound, a reconnect, sign-out or unlink), nothing more is recorded: those relays stay
owed and are retried after their backoff, and one that already stored the Welcome answers duplicate. A Welcome whose
only acknowledgement came from a relay that accepts gift wraps but cannot serve them back no longer depends on a
retry 30 seconds later, which a closed app never ran. <code>redeliver_welcome</code> and runtimes that publish Welcomes inline
still stop at the first acknowledgement.</li>
<li>An invite's Welcome whose recipient has no usable inbox relay no longer retries, and records a routing failure, on
every maintenance pass while it is owed (mdk#2261, in part). Its recipient is retried 10 minutes later, then at
doubling intervals up to 6 hours; the pacing is kept in memory, so each app start still makes one attempt. Each
retry uses the recipient's inbox route as the account last loaded it from the local directory cache: MDK does not
look the recipient's relay list up again, so such a Welcome still goes out only once a new list reaches the cache
and the route table, in practice through a new invite to that person. The audit records why no route was found:
<code>no_eligible_route</code> for an empty or unusable list, <code>route_resolution_failed</code> for no list known.</li>
<li>A newly linked device no longer waits up to an hour for its siblings' small state, showing a chat the account already
accepted as an invitation, with an &quot;invited you&quot; notification, when every sibling broadcast within the last hour
(mdk#3556). A device whose trusted roster lists a device its last broadcast was not made for broadcasts at once, and
adds that device to a chat only once it has sent the chat's invitation decision. A send that reaches no relay holds
the Add for a later pass instead of letting the Welcome go first. Invitation decisions now go out before other small
state, and a winning decision read from an update older than the last broadcast is sent again. While no relay
acknowledges the decision's page, the Add can still go first and the chat shows as an invitation until the session's
retry delivers it.</li>
<li>An admin deleting their own chat message sends an author kind 5, so every client shows it as deleted by its author
(<code>DeletionSource::Author</code>) rather than by an admin. Kind 4891 is for another account's content only.</li>
<li>A member removed from a chat, or who left it, and then added back gets a kind-1210 &quot;member added&quot; row naming who
added them, the same row the adder's timeline shows.</li>
<li>The README now states that chat history imported from another device, and backups, leave out group system rows
and deleted-message placeholders, and why.</li>
<li>A locally deleted chat that a newer message brings back keeps the invitation standing it had (mdk#3555): an
unanswered invitation comes back pending with its inviter, and a sibling Add forwards it as pending, instead of
showing a chat the user never accepted. A sibling's accept or decline that arrived while the chat was deleted is
re-applied when it comes back. A chat deleted before this release comes back accepted, as before.</li>
<li>Automatic rejoin passes epoch-gap-held groups into <code>prepare_group_recovery_holding</code> so held device
groups do not burn recipient rejoin attempts.</li>
<li>Multi-route groups with an empty-required retained prior route still run epoch-gap visits on their
servable routes.</li>
<li>Epoch-gap visits whose required sources all become broken (without a probe), retired, or saturated
finish with backoff and park visibly instead of staying locked <code>in_progress</code>.</li>
<li>Leaving a stalled epoch onto a <code>ContestedForkDeferral</code> clears the superseded older <code>stalled_epoch</code>
intent and pending handoff while still scheduling local convergence.</li>
<li><code>TransportDeferredCapacity</code> refusals present in both <code>GroupEvent</code> and <code>IngestOutcome</code> on one
ingest are observed once instead of twice.</li>
<li>Existing-key onboarding searches public records without prompting external signers. An inbox relay can request one authenticated check if anonymous checks fail. A stalled signer pauses for reconnection and retry, and repair signing has a deadline (#3725).</li>
<li>Existing-key setup offers signer reconnection when an external signer cannot authorize an inbox check. If a signed inbox check fails at a relay, Retry can try another relay already listed in the account's inbox declaration.</li>
<li>Preserve verified relay-list records returned before an incomplete, NIP-67, or <code>CLOSED</code> inspection end, classify persistent NIP-67 <code>auth</code> hints as <code>AuthenticationRequired</code>, classify <code>rate-limited:</code> and bare <code>error:</code> <code>CLOSED</code> reasons as transient, retry transient relay-list lookups once within <code>CHECK_WAIT</code>, and fail fast on bare <code>auth-required:</code> <code>CLOSED</code> replies without an <code>AUTH</code> challenge (#3721, #3724).</li>
<li>Reuse completed kind-10002 EOSE answers on the <code>Relays</code> step without redialing declared endpoints, and prevent incomplete lookups from overwriting a newer checkpointed relay list with an older copy or <code>None</code> (#3721, #3728).</li>
<li>Lossless one-click relay repair preserves invalid URLs, unknown markers, and long (&gt;16) NIP-65 lists (marking long previews inconclusive), and copies allowed <code>r</code>-tag URLs into <code>relay</code> tags on kind-10050 inbox lists while keeping the 16-relay inbox cap (#3727).</li>
<li>Preserve an unapproved relay repair proposal as <code>inconclusive</code> under a bumped revision when one source fails during approval while an authoritative source still confirms the basis is newest (#3722).</li>
<li>Surface per-relay refusal findings on repair publication and initial KeyPackage publication; offer <code>CancelRepair</code> and <code>EditRelays</code> after definitive all-target repair refusals, and offer <code>EditRelays</code> to update NIP-65 write relays when initial KeyPackage publication is refused (#3723, #3747).</li>
<li>History-bundle file keys and group-image upload/download records redact <code>Debug</code> output and erase key material on
drop, and SQLCipher salt reads enforce a size cap and omit account paths from errors (mdk#3796).</li>
<li>An invitation answer refused while the device group's epoch settles goes out on the worker turn after it settles
also when a maintenance pass in between ends early on a failed read, instead of waiting for the 15 s maintenance
retry (mdk#3573).</li>
<li>An invitation answer that a linked device must send again after a fork between linked devices goes out on the
worker turn after the device group's epoch settles, instead of waiting up to 15 s for the next maintenance pass
(mdk#3573).</li>
<li>When a live receive's state save fails, the worker's short retry still runs if a route sync succeeds in between.
Before, an activity delivered once by that receive waited up to 15 s for the next maintenance pass.</li>
<li>A device-group message pinned to an epoch is refused before it writes its withdrawal record while this device's
own device-group commit is still unpublished. Before, each retry in that window wrote a record that could push
older ones out of the bounded record table.</li>
<li>An owed invite Welcome with no usable inbox route is delivered once the account worker's lookup of the recipient's
inbox relay list finds one (mdk#2261): the worker looks the list up after each paced retry that found no route, and
sends the Welcome without a re-invite.</li>
<li><code>marmot_invite_deliveries</code> keeps reporting <code>MARMOT_INVITE_DELIVERY_STATE_KIND_UNDELIVERABLE</code> for an invite's Welcome
that no relay acknowledged by its delivery deadline (7 days after it was staged with the invite, or its KeyPackage's
expiry if sooner; mdk#3589), once its invite's commit is confirmed even if the device clock is set back, and the change is announced once: on the next start
when the deadline passed while the app was closed.</li>
<li><code>marmot_invite_deliveries</code> now reports <code>MARMOT_INVITE_DELIVERY_STATE_KIND_UNDELIVERABLE</code> for an invite's Welcome
that no relay stored by its delivery deadline, 7 days after the invite or its KeyPackage's expiry if sooner
(mdk#3589); that Welcome is never sent again and leaves <code>marmot_pending_welcome_deliveries</code>.</li>
<li>An invite's Welcome that no relay acknowledged by its delivery deadline (7 days after it was staged with the invite,
or its KeyPackage's expiry if sooner; mdk#3589) reads <code>Undeliverable</code> in <code>invite_deliveries</code> for good once its
invite's commit is confirmed, even if the device clock is set back, and <code>InviteDeliveryChanged</code> announces it once: on the next start when the deadline passed
while the app was closed.</li>
<li>An invite's Welcome that no inbox relay stores is no longer retried forever (mdk#3589). It is sent until its delivery
deadline, 7 days after the invite or its KeyPackage's expiry if sooner, then reads <code>Undeliverable</code> in
<code>invite_deliveries</code> with its latest attempt's problem, and leaves <code>pending_welcome_deliveries</code>. A Welcome owed from
before this upgrade is held to 7 days from its gift wrap's timestamp. The startup retry now keeps each relay's
backoff. The invitee stays a member.</li>
<li><code>sign_out</code>, <code>sign_in_account</code>, <code>remove_account</code>, <code>login</code>, <code>login_external_signer</code>,
<code>login_recovering_incomplete_setup</code>, <code>set_audit_log_settings</code> and <code>nip46_remove</code> keep running when their call is
cancelled, on Kotlin and Swift (mdk#3670). A cancel between their steps could leave a withdrawn KeyPackage slot on
a signed-in account, a paused setup that sign-in never resumed, an account whose moderation reports were already
purged, a half-imported account that a retry rejects as existing, a worker still using a removed signer, or running
sessions that disagree with the stored audit-log switch. Running sessions now apply the stored audit-log switch, so
overlapping <code>set_audit_log_settings</code> calls end with the last stored value.</li>
<li>An admin's own message deletion now reports <code>deletionSource: Author</code>, and a member added back to a chat after being
removed or leaving gets a &quot;member added&quot; <code>groupSystem</code> row naming who added them.</li>
<li>Swift <code>uniffiRustCallAsync</code> no longer ABBA-deadlocks when <code>Task.cancel()</code> races with <code>RustFuture::wake</code> (mdk#3821): cancellation is dispatched off Swift's <code>onCancel</code> handler so <code>rust_future_cancel</code> never acquires <code>RustFuture</code>'s mutex while <code>libswift_Concurrency</code> holds <code>AsyncTask</code>'s <code>StatusRecordLock</code>, and the poll loop checks <code>Task.isCancelled</code> before each native poll.</li>
<li>A chat's <code>activity_sort_at</code> is its latest message, read position or retained floor, and falls back to
<code>conversation_created_at</code> only when it has none. A chat a linked device or a restore stored after it began, with
older history imported, no longer sorts at the time this device stored it (mdk#3580). Migration 0220 re-sorts the
rows the old rule anchored at creation.</li>
<li>Migration 0222 adds <code>small_state_broadcast_devices</code>: the roster devices, slot and <code>linked_at</code>, that this device's
last small-state broadcast was made for. <code>begin_small_state_broadcast</code> takes them and <code>SmallStateBroadcast</code> returns
them as <code>devices</code>, so <code>SmallStateSchedule</code> and <code>SmallStateBroadcast</code> are no longer <code>Copy</code> (mdk#3556).</li>
<li>Releasing a receipt for a group with an already-exhausted epoch gap preserves its parked state
instead of un-parking and re-parking its <code>HistoryNotice</code>.</li>
<li>Group deletion and local wipe (<code>delete_group_tx</code>, <code>forget_group_local_data</code>) purge
<code>account_recovery_epoch_gaps</code> alongside other group recovery state.</li>
<li>Purged all route-keyed recovery tables (including <code>account_recovery_staged</code>, <code>account_recovery_coverage*</code>, <code>account_recovery_units*</code>, <code>account_delivery_loss_evidence_routes</code>, and <code>account_recovery_copy_*</code>) and exclusive <code>account_recovery_relays</code> rows on route deletion, terminal <code>delete_local_group_data</code>, <code>delete_group</code>, and <code>forget_group_local_data</code>.</li>
<li>Pruned empty retired <code>account_recovery_units</code> rows and aged unreferenced <code>account_recovery_relays</code> rows in <code>prune_recovery_coverage</code>.</li>
<li>An agent item whose first event this device lacks is shown from the first edit of it this device received, not the
one with the earliest <code>created_at</code>. Any member can send such an edit and choose its timestamp, so a backdated one
could take the item from its agent.</li>
<li>Hardened SQLCipher open pragma ordering (<code>cipher_compatibility</code> after <code>PRAGMA key</code>, <code>busy_timeout</code> before keying),
key-package eviction watermark dominance, malformed directory profile resilience, lowercase hex canonicalization of
<code>group_id_hex</code> across migration <code>0228</code> and all read/write boundaries, immediate WAL write transactions, media-catalog
paging and busy retries, compaction recovery and close classification, secret zeroization, saturating SQLite integer
updates, chunked stale-component deletion, secure message pruning, and atomic multi-statement OpenMLS deletes.</li>
</ul>
<h3 id="security">Security</h3>
<ul>
<li>Enforced the local copy history floor (<code>join_epoch</code> and <code>local_copy_install_epoch</code>) before candidate-branch buffering and across convergence graph/pass seeding, atomically retained founding epoch anchors on group creation, and gated missing-anchor unrecoverable transitions on authenticated installed-copy lineage so unverified past-epoch headers outside a healthy group's retained history are rejected as stale instead of halting the group.</li>
<li>Enforced the local copy history floor (<code>join_epoch</code> and <code>local_copy_install_epoch</code>) before candidate-branch buffering and across convergence graph/pass seeding, atomically retained founding epoch anchors on group creation, and gated missing-anchor unrecoverable transitions on authenticated installed-copy lineage so unverified past-epoch headers outside a healthy group's retained history are rejected as stale instead of halting the group.</li>
</ul>
<h2 id="binding-surface-delta">Binding surface delta</h2>
<ul>
<li><strong>Baseline:</strong> <code>v0.19.0</code> (<code>3fce95465cdea1edc8456dbd1c6691d1c8dc1f2e</code>)</li>
<li><strong>Target:</strong> <code>8a7121ba542b69e21b13630951881053c3a4aae7</code> (classified <code>minor</code>, target <code>0.20.0</code>)</li>
</ul>
<h2 id="uniffi-marmot-uniffi">UniFFI (<code>marmot-uniffi</code>)</h2>
<h3 id="changed-function-signatures-breaking">Changed function signatures (breaking)</h3>
<ul>
<li><code>Marmot::account_devices_activation</code>
<ul>
<li>before: <code>pub async fn account_devices_activation( &amp;self, account_ref: String, group_id_hex: String, ) -&gt; Result&lt;AccountDevicesActivationFfi, MarmotKitError&gt;</code></li>
<li>after:  <code>pub async fn account_devices_activation( &amp;self, account_ref: String, group_id_hex: String, ) -&gt; Result&lt;AccountDevicesReadinessFfi, MarmotKitError&gt;</code></li>
</ul>
</li>
<li><code>Marmot::chats_closed_to_linked_devices</code>
<ul>
<li>before: <code>pub async fn chats_closed_to_linked_devices( &amp;self, account_ref: String, ) -&gt; Result&lt;u32, MarmotKitError&gt;</code></li>
<li>after:  <code>pub async fn chats_closed_to_linked_devices( &amp;self, account_ref: String, ) -&gt; Result&lt;Vec&lt;ChatClosedToLinkedDevicesFfi&gt;, MarmotKitError&gt;</code></li>
</ul>
</li>
</ul>
<h3 id="removed-or-changed-exported-types-breaking">Removed or changed exported types (breaking)</h3>
<ul>
<li>Changed <code>AppGroupMlsStateFfi</code></li>
<li>Changed <code>GroupManagementStateFfi</code></li>
<li>Changed <code>LinkChatProgressFfi</code></li>
<li>Changed <code>LocalSendStatusFfi</code></li>
<li>Changed <code>MarmotEventFfi</code></li>
<li>Changed <code>MarmotKitError</code></li>
<li>Changed <code>MarmotOptions</code></li>
<li>Changed <code>NotificationTrafficClassFfi</code></li>
<li>Changed <code>OnboardingIssueFfi</code></li>
<li>Changed <code>OnboardingOptionsFfi</code></li>
<li>Changed <code>OnboardingSnapshotFfi</code></li>
<li>Changed <code>TimelineMessageRecordFfi</code></li>
<li>Changed <code>TimelineReplyPreviewFfi</code></li>
<li>Changed <code>TimelineUpdateTriggerFfi</code></li>
</ul>
<h3 id="added-functions">Added functions</h3>
<ul>
<li><code>Marmot::account_relay_health</code>: <code>pub async fn account_relay_health( &amp;self, account_ref: String, ) -&gt; Result&lt;conversions::AccountRelayHealthFfi, MarmotKitError&gt;</code></li>
<li><code>Marmot::check_account_relays</code>: <code>pub async fn check_account_relays( &amp;self, account_ref: String, ) -&gt; Result&lt;conversions::AccountRelayHealthFfi, MarmotKitError&gt;</code></li>
<li><code>Marmot::invite_deliveries</code>: <code>pub async fn invite_deliveries( &amp;self, account_ref: String, group_id_hex: Option&lt;String&gt;, ) -&gt; Result&lt;Vec&lt;crate::conversions::InviteDeliveryFfi&gt;, MarmotKitError&gt;</code></li>
<li><code>Marmot::send_custom_event_with_client_token</code>: <code>pub async fn send_custom_event_with_client_token( &amp;self, account_ref: String, group_id_hex: String, kind: u64, tags: Vec&lt;Vec&lt;String&gt;&gt;, content: String, client_token: String, ) -&gt; Result&lt;LocalSendAcceptanceFfi, MarmotKitError&gt;</code></li>
<li><code>Marmot::submit_tagged_reply</code>: <code>pub async fn submit_tagged_reply( &amp;self, account_ref: String, group_id_hex: String, target_message_id: String, text: String, tags: Vec&lt;Vec&lt;String&gt;&gt;, client_token: String, ) -&gt; Result&lt;LocalSendAcceptanceFfi, MarmotKitError&gt;</code></li>
<li><code>Marmot::submit_tagged_sticker</code>: <code>pub async fn submit_tagged_sticker( &amp;self, account_ref: String, group_id_hex: String, sticker_ref: StickerRefFfi, tags: Vec&lt;Vec&lt;String&gt;&gt;, client_token: String, ) -&gt; Result&lt;LocalSendAcceptanceFfi, MarmotKitError&gt;</code></li>
<li><code>Marmot::submit_tagged_text</code>: <code>pub async fn submit_tagged_text( &amp;self, account_ref: String, group_id_hex: String, text: String, tags: Vec&lt;Vec&lt;String&gt;&gt;, client_token: String, ) -&gt; Result&lt;LocalSendAcceptanceFfi, MarmotKitError&gt;</code></li>
<li><code>Marmot::submit_thread_message</code>: <code>pub async fn submit_thread_message( &amp;self, account_ref: String, group_id_hex: String, parent_message_id: String, text: String, attachments: Vec&lt;MediaAttachmentReferenceFfi&gt;, tags: Vec&lt;Vec&lt;String&gt;&gt;, client_token: String, ) -&gt; Result&lt;LocalSendAcceptanceFfi, MarmotKitError&gt;</code></li>
<li><code>Marmot::withdraw_poll_vote</code>: <code>pub async fn withdraw_poll_vote( &amp;self, account_ref: String, group_id_hex: String, poll_event_id: String, ) -&gt; Result&lt;SendSummaryFfi, MarmotKitError&gt;</code></li>
</ul>
<h3 id="added-exported-types">Added exported types</h3>
<ul>
<li><code>AccountDevicesBlockFfi</code></li>
<li><code>AccountDevicesBlockerFfi</code></li>
<li><code>AccountDevicesReadinessFfi</code></li>
<li><code>AccountRelayHealthFfi</code></li>
<li><code>AccountRelayWarningFfi</code></li>
<li><code>AgentItemFfi</code></li>
<li><code>AgentItemStateFfi</code></li>
<li><code>ChatClosedToLinkedDevicesFfi</code></li>
<li><code>ChatClosedToLinkedDevicesReasonFfi</code></li>
<li><code>InviteCancelReasonFfi</code></li>
<li><code>InviteDeliveryFfi</code></li>
<li><code>InviteDeliveryProblemFfi</code></li>
<li><code>InviteDeliveryStateFfi</code></li>
<li><code>InviteDeviceDeliveryFfi</code></li>
<li><code>InviteRelayCountsFfi</code></li>
<li><code>OnboardingCreatedInboxListFfi</code></li>
<li><code>RelayHealthFaultFfi</code></li>
<li><code>RelayHealthRowFfi</code></li>
<li><code>RelayHealthStateFfi</code></li>
<li><code>RelayListPresenceFfi</code></li>
<li><code>RelayRepairActionFfi</code></li>
<li><code>RelayRoleFfi</code></li>
<li><code>RelayWarningKindFfi</code></li>
<li><code>RelayWarningSeverityFfi</code></li>
</ul>
<h2 id="c-abi-marmot-c">C ABI (<code>marmot-c</code>)</h2>
<h3 id="changed-function-signatures-breaking-1">Changed function signatures (breaking)</h3>
<ul>
<li><code>marmot_account_devices_activation</code>
<ul>
<li>before: <code>MarmotStatus marmot_account_devices_activation(const struct MarmotClient *client, const char *account_ref, const char *group_id_hex, enum MarmotAccountDevicesActivation *out);</code></li>
<li>after:  <code>MarmotStatus marmot_account_devices_activation(const struct MarmotClient *client, const char *account_ref, const char *group_id_hex, struct MarmotAccountDevicesReadiness **out);</code></li>
</ul>
</li>
<li><code>marmot_chats_closed_to_linked_devices</code>
<ul>
<li>before: <code>MarmotStatus marmot_chats_closed_to_linked_devices(const struct MarmotClient *client, const char *account_ref, uint32_t *out);</code></li>
<li>after:  <code>MarmotStatus marmot_chats_closed_to_linked_devices(const struct MarmotClient *client, const char *account_ref, struct MarmotChatClosedToLinkedDevicesList **out);</code></li>
</ul>
</li>
</ul>
<h3 id="removed-or-changed-exported-types-breaking-1">Removed or changed exported types (breaking)</h3>
<ul>
<li>Changed <code>MarmotAppGroupMlsState</code></li>
<li>Changed <code>MarmotClientOptions</code></li>
<li>Changed <code>MarmotEvent</code></li>
<li>Changed <code>MarmotEvent_Tag</code></li>
<li>Changed <code>MarmotGroupManagementState</code></li>
<li>Changed <code>MarmotLinkChatProgress</code></li>
<li>Changed <code>MarmotLocalSendStatus</code></li>
<li>Changed <code>MarmotNotificationTrafficClass</code></li>
<li>Changed <code>MarmotOnboardingIssue</code></li>
<li>Changed <code>MarmotOnboardingSnapshot</code></li>
<li>Changed <code>MarmotTimelineMessageRecord</code></li>
<li>Changed <code>MarmotTimelineReplyPreview</code></li>
<li>Changed <code>MarmotTimelineUpdateTrigger</code></li>
<li>Changed <code>enum MarmotStatus</code></li>
</ul>
<h3 id="added-functions-1">Added functions</h3>
<ul>
<li><code>marmot_account_devices_readiness_free</code>: <code>void marmot_account_devices_readiness_free(struct MarmotAccountDevicesReadiness *ptr);</code></li>
<li><code>marmot_account_relay_health</code>: <code>MarmotStatus marmot_account_relay_health(const struct MarmotClient *client, const char *account_ref, struct MarmotAccountRelayHealth **out);</code></li>
<li><code>marmot_account_relay_health_free</code>: <code>void marmot_account_relay_health_free(struct MarmotAccountRelayHealth *ptr);</code></li>
<li><code>marmot_begin_onboarding_with_options</code>: <code>MarmotStatus marmot_begin_onboarding_with_options(const struct MarmotClient *client, const char *nsec, const char *const *default_relays, uintptr_t default_relays_len, const char *const *discovery_relays, uintptr_t discovery_relays_len, const char *const *inbox_relays, uintptr_t inbox_relays_len, uint32_t flags, struct MarmotOnboardingSnapshot **out);</code></li>
<li><code>marmot_chat_closed_to_linked_devices_list_free</code>: <code>void marmot_chat_closed_to_linked_devices_list_free(struct MarmotChatClosedToLinkedDevicesList *list);</code></li>
<li><code>marmot_check_account_relays</code>: <code>MarmotStatus marmot_check_account_relays(const struct MarmotClient *client, const char *account_ref, struct MarmotAccountRelayHealth **out);</code></li>
<li><code>marmot_invite_deliveries</code>: <code>MarmotStatus marmot_invite_deliveries(const struct MarmotClient *client, const char *account_ref, const char *group_id_hex, struct MarmotInviteDeliveryList **out);</code></li>
<li><code>marmot_invite_delivery_list_free</code>: <code>void marmot_invite_delivery_list_free(struct MarmotInviteDeliveryList *list);</code></li>
<li><code>marmot_send_custom_event_with_client_token</code>: <code>MarmotStatus marmot_send_custom_event_with_client_token(const struct MarmotClient *client, const char *account_ref, const char *group_id_hex, uint64_t kind, const struct MarmotStringArray *tags, uintptr_t tags_len, const char *content, const char *client_token, struct MarmotLocalSendAcceptance **out);</code></li>
<li><code>marmot_submit_tagged_reply</code>: <code>MarmotStatus marmot_submit_tagged_reply(const struct MarmotClient *client, const char *account_ref, const char *group_id_hex, const char *target_message_id, const char *text, const struct MarmotStringArray *tags, uintptr_t tags_len, const char *client_token, struct MarmotLocalSendAcceptance **out);</code></li>
<li><code>marmot_submit_tagged_sticker</code>: <code>MarmotStatus marmot_submit_tagged_sticker(const struct MarmotClient *client, const char *account_ref, const char *group_id_hex, const char *pack_coordinate, const char *shortcode, const char *plaintext_sha256, const struct MarmotStringArray *tags, uintptr_t tags_len, const char *client_token, struct MarmotLocalSendAcceptance **out);</code></li>
<li><code>marmot_submit_tagged_text</code>: <code>MarmotStatus marmot_submit_tagged_text(const struct MarmotClient *client, const char *account_ref, const char *group_id_hex, const char *text, const struct MarmotStringArray *tags, uintptr_t tags_len, const char *client_token, struct MarmotLocalSendAcceptance **out);</code></li>
<li><code>marmot_submit_thread_message</code>: <code>MarmotStatus marmot_submit_thread_message(const struct MarmotClient *client, const char *account_ref, const char *group_id_hex, const char *parent_message_id, const char *text, const struct MarmotMediaAttachmentReference *attachments, uintptr_t attachments_len, const struct MarmotStringArray *tags, uintptr_t tags_len, const char *client_token, struct MarmotLocalSendAcceptance **out);</code></li>
<li><code>marmot_withdraw_poll_vote</code>: <code>MarmotStatus marmot_withdraw_poll_vote(const struct MarmotClient *client, const char *account_ref, const char *group_id_hex, const char *poll_event_id, struct MarmotSendSummary **out);</code></li>
</ul>
<h3 id="added-exported-types-1">Added exported types</h3>
<ul>
<li><code>MarmotAccountDevicesBlock</code></li>
<li><code>MarmotAccountDevicesBlocker</code></li>
<li><code>MarmotAccountDevicesReadiness</code></li>
<li><code>MarmotAccountRelayHealth</code></li>
<li><code>MarmotAccountRelayWarning</code></li>
<li><code>MarmotAgentItem</code></li>
<li><code>MarmotAgentItemState</code></li>
<li><code>MarmotChatClosedToLinkedDevices</code></li>
<li><code>MarmotChatClosedToLinkedDevicesList</code></li>
<li><code>MarmotChatClosedToLinkedDevicesReason</code></li>
<li><code>MarmotEvent_InviteDeliveryChanged_Body</code></li>
<li><code>MarmotEvent_RelayHealthChanged_Body</code></li>
<li><code>MarmotInviteCancelReason</code></li>
<li><code>MarmotInviteDelivery</code></li>
<li><code>MarmotInviteDeliveryList</code></li>
<li><code>MarmotInviteDeliveryProblem</code></li>
<li><code>MarmotInviteDeliveryState</code></li>
<li><code>MarmotInviteDeliveryStateKind</code></li>
<li><code>MarmotInviteDeviceDelivery</code></li>
<li><code>MarmotInviteRelayCounts</code></li>
<li><code>MarmotOnboardingCreatedInboxList</code></li>
<li><code>MarmotRelayHealthFault</code></li>
<li><code>MarmotRelayHealthRow</code></li>
<li><code>MarmotRelayHealthState</code></li>
<li><code>MarmotRelayListPresence</code></li>
<li><code>MarmotRelayRepairAction</code></li>
<li><code>MarmotRelayRole</code></li>
<li><code>MarmotRelayWarningKind</code></li>
<li><code>MarmotRelayWarningSeverity</code></li>
</ul>
<h2 id="sqlite-storage-migrations">SQLite Storage Migrations</h2>
<p>Downgrade across these migrations is unsupported. Upgrade all processes sharing an account database together and keep a pre-upgrade backup/export.</p>
<ul>
<li><code>crates/nostr-directory/src/cache/migrations.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0136_recovery_conversion.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0219_agent_item_order.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0220_chat_activity_creation_fallback.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0221_agent_item_expired_targets.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0222_small_state_broadcast_devices.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0223_local_deletion_invitation.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0224_epoch_gap_evidence_floor.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0225_welcome_delivery_ledger.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0226_local_submission_refused.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0227_welcome_expiry_mark.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0228_canonicalize_group_id_hex.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0229_unsealed_welcome.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0230_recovery_hot_path_indexes.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0231_link_chat_closed_count.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0232_epoch_gap_gen3.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/0233_drop_gen2_recovery_tables.rs</code></li>
<li><code>crates/storage-sqlite/src/base/migrations/baseline.sql</code></li>
<li><code>crates/storage-sqlite/src/shared/migrations.rs</code></li>
</ul>
`,g={__name:"upgrading.html",setup(u){return(p,n)=>{const t=d("DocumentationPage");return c(),a("div",null,[n[0]||(n[0]=o("h1",{id:"upgrade-guide",tabindex:"-1"},[o("a",{class:"header-anchor",href:"#upgrade-guide"},[o("span",null,"Upgrade guide")])],-1)),i(t,{document:{repo:e(r),version:e(s),sourceUrl:e(l),html:e(h)}},null,8,["document"])])}}},_=JSON.parse('{"path":"/docs/upgrading.html","title":"Upgrade guide","lang":"en-US","frontmatter":{"title":"Upgrade guide","description":"Review version-specific breaking changes and migration steps before upgrading an application to the latest stable MDK release.","pageClass":"mm-docs","editLink":false,"sidebarDepth":0,"head":[["link",{"rel":"canonical","href":"https://marmot.build/docs/upgrading.html"}],["link",{"rel":"describedby","href":"https://marmot.build/llms.txt"}],["meta",{"property":"og:type","content":"website"}],["meta",{"property":"og:site_name","content":"Marmot"}],["meta",{"property":"og:title","content":"Upgrade guide | Marmot"}],["meta",{"property":"og:description","content":"Review version-specific breaking changes and migration steps before upgrading an application to the latest stable MDK release."}],["meta",{"property":"og:url","content":"https://marmot.build/docs/upgrading.html"}],["meta",{"property":"og:image","content":"https://marmot.build/images/share.png"}],["meta",{"property":"og:image:width","content":"1200"}],["meta",{"property":"og:image:height","content":"630"}],["meta",{"property":"og:image:alt","content":"Marmot wordmark and illustration"}],["meta",{"name":"twitter:card","content":"summary_large_image"}],["link",{"rel":"alternate","type":"text/markdown","href":"https://marmot.build/docs/upgrading.md"}]]},"git":{"contributors":[{"name":"Vladimir Krstic","username":"","email":"hello@vladimir.design","commits":1},{"name":"erskingardner","username":"erskingardner","email":"202880+erskingardner@users.noreply.github.com","commits":1,"url":"https://github.com/erskingardner"}],"changelog":[{"hash":"0330b27fbdf24e99917ca75283be54594a9152e3","time":1794986838000,"email":"202880+erskingardner@users.noreply.github.com","author":"Jeff Gardner","message":"Add Marmot analytics and search discovery metadata"},{"hash":"c888f0667b4e8801123658fa88f21a9a1ee5c7b5","time":1794346037000,"email":"hello@vladimir.design","author":"Vladimir Krstic","message":"Refresh Marmot website and sync ecosystem content"}]},"filePathRelative":"docs/upgrading.md"}');export{g as comp,_ as data};
