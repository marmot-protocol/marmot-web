import{c as a,b as t,d as r,u as e,r as s,o as i}from"./app-D_AYFAek.js";const d="mdk",c="0.24.0",l="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/API-GUIDE.md",h=`<div id="complete-marmotkit-method-reference" class="mm-source-title">Complete MarmotKit method reference</div>
<p>This reference inventories the UniFFI exports and is maintained alongside source changes.
Start with the <a href="__MARMOT_BASE__docs/native-apps.html#integration-guide-and-api-reference">integration guide</a>
for API selection, lifecycle, localization and ownership. For the 0.14.0 changes, read
<a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/docs/integration/0.14.0.md">0.13.0 → 0.14.0</a>.</p>
<p>The <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/NATIVE-HOST-TESTS.md">native-host test recipe</a> exercises generated Swift against a local MockRelay
with an injected thread-safe <code>SecretStore</code>, bounded delivery assertions, and same-root reopening.
It also gives the corresponding Android configuration and callback signatures.</p>
<p>This inventories runtime/object methods, free functions and host callback methods. <code>AttachmentHistoryCursor</code>,
<code>AccountAttachmentCursor</code>, <code>ChatStorageCursor</code>, <code>RetainedAttachmentsCursor</code> and <code>ChatListDraftVersionFfi</code> are opaque
objects with no exported methods. Generated disposal/concurrency helpers are platform scaffolding, not additional
MDK commands. C has a separate <a href="__MARMOT_BASE__docs/c-api.html">complete symbol index</a>, including
its lifetime helpers and compatibility-only entry points.</p>
<h2 id="reading-the-reference">Reading the reference</h2>
<ul>
<li>The generated reference uses Rust export spelling and types. Swift and Kotlin normally expose
lowerCamelCase names (<code>attachment_local_assets</code> → <code>attachmentLocalAssets</code>). Constructors
and native integer/optional/list/error syntax follow generated code from your cohort.</li>
<li><code>async fn</code> becomes Swift async / Kotlin suspend. A synchronous <code>fn</code> can perform storage
I/O; run blocking operations off the UI thread. <code>Result</code> becomes the generated error path;
<code>Option</code> is successful absence/stream closure as specified by the individual contract.</li>
<li><strong>Current</strong> means supported for its stated purpose, not that every app needs it.
<strong>Lower-level</strong> means an intentional custom-client/primitive surface.
<strong>Compatibility</strong> means a newer path is recommended for that listed use case; it is not
a formal deprecation annotation, removal promise or requirement to rewrite custom clients.
<strong>Host callback</strong> means implement it in the host, not call it as a runtime command.</li>
<li>In the generated reference, source links lead to the Rust definitions. DTO field and variant
definitions live in <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/src/conversions/">conversions</a>, <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/src/errors.rs">errors</a>,
<a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/src/markdown.rs">Markdown types</a> and the generated binding from the same release.
Per-feature contracts in the README override no source behavior; report discrepancies.</li>
<li>Object methods use their owning type explicitly. Distinguish each <code>next</code>/<code>snapshot</code> contract:
a transfer subscription delivers its initial value from <code>next</code>, while a screen window
has a separate initial snapshot. Do not infer cancellation support from another handle.</li>
</ul>
<h2 id="maintaining-the-reference">Maintaining the reference</h2>
<p>Add guidance here for each new export and remove entries for deleted exports.
<code>just binding-docs-gate</code> generates both references with exact signatures and source links.
It requires one entry per export; review the prose against the implementation separately.</p>
<h2 id="swift-cancellation-adapters">Swift cancellation adapters</h2>
<p>The published <code>MarmotKit.swift</code> includes these Swift-only methods from
<a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/swift-support/CancellableSubscriptions.swift"><code>CancellableSubscriptions.swift</code></a>.
Each has the same result as the generated receive it names, but forwards Swift task cancellation to the
native future and throws <code>CancellationError</code>; those receives are generated without <code>throws</code>, so they cannot.
The last four generated <code>next()</code> methods throw and already forward cancellation; their adapters are the
same call, kept for existing hosts. Cancellation does not close the subscription.
These are not new Rust exports or Kotlin methods. See
<a href="__MARMOT_BASE__docs/native-apps.html#screen-snapshots-paging-and-ownership">subscription ownership</a> for concurrent receive and cancellation races.</p>
<table class="mm-responsive-table" role="table">
<thead role="rowgroup">
<tr role="row">
<th scope="col" role="columnheader">Subscription</th>
<th scope="col" role="columnheader">Swift signature</th>
</tr>
</thead>
<tbody role="rowgroup">
<tr role="row">
<td data-label="Subscription" role="cell"><code>BackupRestoreSubscription</code></td>
<td data-label="Swift signature" role="cell"><code>func nextCancellable() async throws -&gt; BackupRestoreStatusFfi?</code></td>
</tr>
<tr role="row">
<td data-label="Subscription" role="cell"><code>BlockListSubscription</code></td>
<td data-label="Swift signature" role="cell"><code>func nextCancellable() async throws -&gt; BlockListSnapshotFfi?</code></td>
</tr>
<tr role="row">
<td data-label="Subscription" role="cell"><code>ChatListSubscription</code></td>
<td data-label="Swift signature" role="cell"><code>func nextCancellable() async throws -&gt; ChatListRowFfi?</code></td>
</tr>
<tr role="row">
<td data-label="Subscription" role="cell"><code>ChatListSubscription</code></td>
<td data-label="Swift signature" role="cell"><code>func nextUpdateCancellable() async throws -&gt; ChatListSubscriptionUpdateFfi?</code></td>
</tr>
<tr role="row">
<td data-label="Subscription" role="cell"><code>ChatsSubscription</code></td>
<td data-label="Swift signature" role="cell"><code>func nextCancellable() async throws -&gt; AppGroupRecordFfi?</code></td>
</tr>
<tr role="row">
<td data-label="Subscription" role="cell"><code>EventsSubscription</code></td>
<td data-label="Swift signature" role="cell"><code>func nextCancellable() async throws -&gt; MarmotEventFfi?</code></td>
</tr>
<tr role="row">
<td data-label="Subscription" role="cell"><code>GroupStateSubscription</code></td>
<td data-label="Swift signature" role="cell"><code>func nextCancellable() async throws -&gt; AppGroupRecordFfi?</code></td>
</tr>
<tr role="row">
<td data-label="Subscription" role="cell"><code>MessagesSubscription</code></td>
<td data-label="Swift signature" role="cell"><code>func nextCancellable() async throws -&gt; MessageUpdateFfi?</code></td>
</tr>
<tr role="row">
<td data-label="Subscription" role="cell"><code>NotificationsSubscription</code></td>
<td data-label="Swift signature" role="cell"><code>func nextCancellable() async throws -&gt; NotificationUpdateFfi?</code></td>
</tr>
<tr role="row">
<td data-label="Subscription" role="cell"><code>OnboardingSubscription</code></td>
<td data-label="Swift signature" role="cell"><code>func nextCancellable() async throws -&gt; OnboardingSnapshotFfi?</code></td>
</tr>
<tr role="row">
<td data-label="Subscription" role="cell"><code>TimelineMessagesSubscription</code></td>
<td data-label="Swift signature" role="cell"><code>func nextCancellable() async throws -&gt; TimelinePageFfi?</code></td>
</tr>
<tr role="row">
<td data-label="Subscription" role="cell"><code>TimelineMessagesSubscription</code></td>
<td data-label="Swift signature" role="cell"><code>func nextUpdateCancellable() async throws -&gt; TimelineSubscriptionUpdateFfi?</code></td>
</tr>
<tr role="row">
<td data-label="Subscription" role="cell"><code>UserSearchSubscription</code></td>
<td data-label="Swift signature" role="cell"><code>func nextUpdateCancellable() async throws -&gt; UserSearchUpdateFfi?</code></td>
</tr>
<tr role="row">
<td data-label="Subscription" role="cell"><code>PresentedChatListSubscription</code></td>
<td data-label="Swift signature" role="cell"><code>func nextCancellable() async throws -&gt; PresentedChatListUpdateFfi?</code></td>
</tr>
<tr role="row">
<td data-label="Subscription" role="cell"><code>ChatListWindowSubscription</code></td>
<td data-label="Swift signature" role="cell"><code>func nextCancellable() async throws -&gt; ChatListWindowSnapshotFfi?</code></td>
</tr>
<tr role="row">
<td data-label="Subscription" role="cell"><code>AccountAttentionSubscription</code></td>
<td data-label="Swift signature" role="cell"><code>func nextCancellable() async throws -&gt; AccountAttentionSnapshotFfi?</code></td>
</tr>
<tr role="row">
<td data-label="Subscription" role="cell"><code>ConversationWindowSubscription</code></td>
<td data-label="Swift signature" role="cell"><code>func nextCancellable() async throws -&gt; ConversationWindowSnapshotFfi?</code></td>
</tr>
</tbody>
</table>
<h2 id="methods-by-source-module">Methods by source module</h2>
<p>Each expandable section lists every export in that module. Search this page for the exact
Rust or owning-type method name.</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/account.rs&lt;/summary&gt;</p>
<h3 id="marmotlist_accounts"><code>Marmot::list_accounts</code></h3>
<p><strong>Current.</strong></p>
<p>All accounts known to the runtime, in stable order. <code>running</code> is <code>false</code> for accounts that haven't been brought up by the current process yet.</p>
<h3 id="marmotaccount_unread_summary"><code>Marmot::account_unread_summary</code></h3>
<p><strong>Lower-level.</strong> One-shot unread query; prepared account badges use subscribe_account_attention.</p>
<p>Per-account unread aggregate for the account-switcher and application badge (mdk#461, mdk#1460). Each entry is read from that account's materialized chat-list projection, so this does not require switching into, or loading a full session/timeline for, any account — non-active (not-<code>running</code>) local-signing accounts are reported too. This legacy getter omits accounts whose projection read fails. <code>attention_only_conversations</code> counts each active pending invitation once and accepted manual-only reminders, without overlapping message totals. Archived chats and departed or departing groups contribute nothing.</p>
<h3 id="marmotremove_account"><code>Marmot::remove_account</code></h3>
<p><strong>Current.</strong></p>
<p>Remove a local-signing account from this device. The call keeps running when it is cancelled (mdk#3670).</p>
<h3 id="marmotsign_out_and_wipe"><code>Marmot::sign_out_and_wipe</code></h3>
<p><strong>Current.</strong></p>
<p>Destructive sign-out: leave every active MLS group (best-effort), delete this device's relay-published KeyPackage slot, then wipe all local state for this account (MLS state DB, cached media/secrets, SQL account row, and the secret-store nsec). After this returns the account ref is no longer valid for any further FFI call. The returned <code>WipeOutcomeFfi</code> reports each stage independently so the app can show progress and a partial-failure sheet (mdk#478).</p>
<p>With linked devices, it first asks the account's other devices to take it out, which can take about 30 seconds: show progress meanwhile. It leaves them the chats they can take it out of, counted in <code>groups_left_to_siblings</code>, and leaves the rest itself. When it could not ask them in time it tries to leave every chat itself, reporting any it cannot in <code>group_leave_failures</code>, and sets <code>siblings_not_reached</code>: tell the user its other devices may still list it until the user removes it from one of them. A chat this device is no longer in is neither left nor reported. In a chat its account administers with another account, and no other of its devices is in, it steps the account down first and counts the chat as left only once it sees its removal, waiting up to about 30 seconds more for all such chats (mdk#2818). Queued new member Leaves appear in <code>group_leave_failures</code>. Local cleanup still runs. The call keeps running when it is cancelled (mdk#2628).</p>
<h3 id="marmotsign_out"><code>Marmot::sign_out</code></h3>
<p><strong>Current.</strong></p>
<p>Non-destructive sign-out: deactivate the account on this device and, when <code>delete_key_packages</code> is <code>true</code> (the default behavior in the UI), publish one kind:5 deletion for this device's KeyPackage slot so nobody can add this device to a new group while it is signed out. The account's other devices keep their KeyPackages. The call keeps running when it is cancelled (mdk#3670).</p>
<h3 id="marmotcreate_identity"><code>Marmot::create_identity</code></h3>
<p><strong>Current.</strong></p>
<p>Compatibility entry point for creating a brand-new Nostr identity. This retains the historical terminal-success contract: relay lists and the initial KeyPackage are published when it returns. New callers may use <code>create_identity_with_profile</code> for the earlier local-ready boundary and an explicit readiness state. Public indexers receive best-effort copies of both relay lists and kind-0 metadata; KeyPackages remain on the advertised write relays. <code>inbox_relays</code> (default empty) sets the kind-10050 inbox list separately; empty declares <code>default_relays</code> in both lists.</p>
<h3 id="marmotcreate_identity_with_profile"><code>Marmot::create_identity_with_profile</code></h3>
<p><strong>Current.</strong></p>
<p>Create a generated identity and return at durable local readiness with the exact locally persisted default profile. <code>readiness</code> remains the authority for whether relay publication has completed; <code>LocalReady</code> must not be presented as invite-receivable. Account setup sends best-effort copies of both relay lists and the default kind-0 profile to public indexers. <code>inbox_relays</code> (default empty) sets the kind-10050 inbox list separately; empty declares <code>default_relays</code> in both lists.</p>
<h3 id="marmotcreate_identity_with_initial_profile"><code>Marmot::create_identity_with_initial_profile</code></h3>
<p><strong>Current.</strong></p>
<p>Create a generated identity whose first public kind-0 is the caller's <code>profile</code>, returning at durable local readiness like <code>create_identity_with_profile</code>. Use it whenever onboarding collects a name: creating with the generated default and then calling <code>publish_user_profile</code> exposes the default to relays first, and contacts can keep seeing it. The returned <code>profile</code> is the stamped copy that setup publishes and caches; <code>readiness</code> remains the authority for relay publication. A setup resumed past its first local step ignores <code>profile</code> and returns the profile its bootstrap publishes; change it afterwards with <code>publish_user_profile</code>. <code>inbox_relays</code> (default empty) sets the kind-10050 inbox list separately; empty declares <code>default_relays</code> in both lists.</p>
<h3 id="marmotaccount_setup_readiness"><code>Marmot::account_setup_readiness</code></h3>
<p><strong>Current.</strong></p>
<p>Read setup readiness without performing network I/O.</p>
<h3 id="marmotlogin"><code>Marmot::login</code></h3>
<p><strong>Compatibility.</strong> Prefer begin_onboarding for an interactive imported-account workflow.</p>
<p>Log in with an existing identity. <code>identity</code> can be an <code>nsec</code> (private key) for a local-signing account, or an <code>npub</code> to track a public identity without local signing. <code>inbox_relays</code> (default empty) sets the kind-10050 inbox list separately; empty declares <code>default_relays</code> in both lists. The call keeps running when it is cancelled (mdk#3670).</p>
<h3 id="marmotreset_incomplete_account_setup"><code>Marmot::reset_incomplete_account_setup</code></h3>
<p><strong>Current.</strong></p>
<p>Remove only the legacy ambiguous partial-account shape so a subsequent <code>login</code> with the same nsec can recreate it. The acknowledgement is required because old local state cannot prove that no KeyPackage was exposed before its stable slot was lost.</p>
<h3 id="marmotlogin_recovering_incomplete_setup"><code>Marmot::login_recovering_incomplete_setup</code></h3>
<p><strong>Current.</strong></p>
<p>Consent-gated one-call recovery for installations stranded before MDK had durable account-setup journals. This validates the same nsec, removes only the recognized ambiguous partial shape, preserves an existing account-id Keychain credential, and immediately retries login. <code>inbox_relays</code> (default empty) sets the kind-10050 inbox list separately; empty declares <code>default_relays</code> in both lists. The call keeps running when it is cancelled (mdk#3670).</p>
<h3 id="marmotlogin_external_signer"><code>Marmot::login_external_signer</code></h3>
<p><strong>Compatibility.</strong> Prefer begin_external_signer_onboarding for an interactive imported-account workflow. <strong>C:</strong> not exposed; external-signer callback vtable is not implemented.</p>
<p>Log in with an external account signer such as Amber/NIP-55. <code>inbox_relays</code> (default empty) sets the kind-10050 inbox list separately; empty declares <code>default_relays</code> in both lists. The call keeps running when it is cancelled, so it can still ask the signer to sign; declining rolls the setup back (mdk#3670).</p>
<h3 id="marmotregister_external_signer"><code>Marmot::register_external_signer</code></h3>
<p><strong>Current.</strong>  <strong>C:</strong> not exposed; external-signer callback vtable is not implemented.</p>
<p>Re-register an external signer for an already-known external account.</p>
<p>MDK can stop waiting for a callback, as when a Blossom authorization reaches its three-minute limit. A callback still waiting for a thread then never reaches the host, so the user is not prompted for an upload that already failed, but one already with the host keeps going until the host returns. Once one registration owes eight such callbacks, further Blossom authorization signatures (kind 24242) fail at once without reaching the host until that count falls below eight. Other signatures, decryption and the other callbacks are never refused, so a sticker, a KeyPackage or an incoming Welcome is never refused for it, and no call waits for a slot behind a pending prompt. Every callback still needs a thread from Tokio's shared blocking pool, so while that pool is saturated any callback can wait for a thread. A Blossom authorization the signer does not answer, because of the three-minute limit, a NIP-46 request timeout, this refusal or a host callback that returns <code>ExternalSignerUnanswered</code> after its own prompt times out, fails with <code>ExternalSignerUnanswered</code> without asking the next server: the signer is still registered, so check it and retry later instead of asking the user to register it again. Only Blossom uploads and deletes return it. Other signing paths, such as relay AUTH and KeyPackage signing, report a signer that does not answer as before, and onboarding repair reports <code>OnboardingIssueFfi::SignerUnavailable</code> after 60 seconds. Account identity-proof signing calls <code>sign_event</code> directly on the blocking thread opening the account, so it is neither counted nor refused.</p>
<h3 id="marmotsign_in_account"><code>Marmot::sign_in_account</code></h3>
<p><strong>Current.</strong></p>
<p>Re-activate a non-destructively signed-out local account. This clears the durable signed-out marker and starts the account worker again; relay list/key-package repair can still be driven by the existing publish commands after sign-in. The call keeps running when it is cancelled (mdk#3670).</p>
<h3 id="marmotpublish_relay_lists"><code>Marmot::publish_relay_lists</code></h3>
<p><strong>Current.</strong></p>
<p>Publish (or re-publish) the NIP-65 and inbox relay lists for <code>account_ref</code>. Each call writes fresh replaceable events to the account relays and schedules best-effort public indexer copies when eligible; call when the lists need publication rather than on every launch. Indexers are not advertised as account relays. <code>inbox_relays</code> (default empty) sets the kind-10050 inbox list separately; empty declares <code>default_relays</code> in both lists.</p>
<h3 id="marmotaccount_nip65_relays"><code>Marmot::account_nip65_relays</code></h3>
<p><strong>Current.</strong></p>
<p>Read the account NIP-65 relay list.</p>
<h3 id="marmotaccount_inbox_relays"><code>Marmot::account_inbox_relays</code></h3>
<p><strong>Current.</strong></p>
<p>Read the account inbox relay list.</p>
<h3 id="marmotaccount_key_packages"><code>Marmot::account_key_packages</code></h3>
<p><strong>Compatibility.</strong> Prefer local_account_key_packages then refresh_account_key_packages for settings UI.</p>
<p>List the local and relay-discovered Marmot KeyPackage publications for <code>account_ref</code>. Relay-backed rows are the current winner per addressable slot in the validated fetch window.</p>
<h3 id="marmotlocal_account_key_packages"><code>Marmot::local_account_key_packages</code></h3>
<p><strong>Current.</strong></p>
<p>Local-storage KeyPackage inventory with typed durable provenance. Does not wait for network startup or issue a directory query. Synchronous SQLCipher I/O on the calling thread; keep it off a UI or main thread.</p>
<h3 id="marmotrefresh_account_key_packages"><code>Marmot::refresh_account_key_packages</code></h3>
<p><strong>Current.</strong></p>
<p>Fetch validated relay observations, then merge a fresh local snapshot. Empty <code>bootstrap_relays</code> remains network-enabled. On failure, keep the previously rendered local result.</p>
<h3 id="marmotaccount_key_package_relay_events"><code>Marmot::account_key_package_relay_events</code></h3>
<p><strong>Current.</strong></p>
<p>Observed relay history for <code>account_ref</code>: current and superseded kind-30443 events from one validated fetch window. Clients can pass a superseded event id and its source relays to the existing deletion API.</p>
<h3 id="marmotpublish_new_key_package"><code>Marmot::publish_new_key_package</code></h3>
<p><strong>Current.</strong></p>
<p>Publish a new fresh KeyPackage for <code>account_ref</code>.</p>
<h3 id="marmotrotate_key_package"><code>Marmot::rotate_key_package</code></h3>
<p><strong>Current.</strong></p>
<p>Rotate the account's KeyPackage: mint and publish a fresh one, superseding the current slot. This is the sanctioned repair for an epoch-stalled group. <code>publish_new_key_package</code> is the same operation under its legacy name.</p>
<h3 id="marmotrepublish_key_package"><code>Marmot::republish_key_package</code></h3>
<p><strong>Current.</strong></p>
<p>Re-publish the latest cached KeyPackage when possible, otherwise publish a fresh one.</p>
<h3 id="marmotdelete_account_key_package"><code>Marmot::delete_account_key_package</code></h3>
<p><strong>Current.</strong></p>
<p>Publish a NIP-09 deletion for a KeyPackage event.</p>
<h3 id="marmotset_account_nip65_relays"><code>Marmot::set_account_nip65_relays</code></h3>
<p><strong>Current.</strong></p>
<p>Publish the account read/write relay selection to its operational relays and copy it to public indexers.</p>
<h3 id="marmotset_account_inbox_relays"><code>Marmot::set_account_inbox_relays</code></h3>
<p><strong>Current.</strong></p>
<p>Publish the account inbox relay selection to its operational relays and copy it to public indexers.</p>
<h3 id="marmotaccount_follows"><code>Marmot::account_follows</code></h3>
<p><strong>Current.</strong></p>
<p>Return the complete locally cached kind-3 follow list for <code>account_ref</code> as canonical lowercase public-key hex strings.</p>
<h3 id="marmotis_following"><code>Marmot::is_following</code></h3>
<p><strong>Current.</strong></p>
<p>Return whether <code>account_ref</code> currently follows <code>user_ref</code>, using the same local cache as <code>Self::account_follows</code>. <code>user_ref</code> accepts npub, hex, <code>nostr:npub…</code>, and Marmot profile links.</p>
<h3 id="marmotfollow_user"><code>Marmot::follow_user</code></h3>
<p><strong>Current.</strong></p>
<p>Follow <code>user_ref</code> while preserving every other entry in the account's current kind-3 contact list. Returns the complete updated list. Appends one <code>p</code> tag and republishes petnames, relay hints, other tags and the content unchanged. Returns <code>FollowListUnavailable</code> when no current list is found, and <code>FollowListTooLarge</code>, publishing nothing, when the list has 2,048 follows or more (the most MDK reads from one list).</p>
<h3 id="marmotunfollow_user"><code>Marmot::unfollow_user</code></h3>
<p><strong>Current.</strong></p>
<p>Unfollow <code>user_ref</code> while preserving every other entry in the account's current kind-3 contact list. Returns the complete updated list. Removes only <code>user_ref</code>'s <code>p</code> tags; errors as <code>follow_user</code>.</p>
<h3 id="marmotreveal_nsec"><code>Marmot::reveal_nsec</code></h3>
<p><strong>Current.</strong></p>
<p>Export the active account's raw private key in canonical <code>nsec1...</code> bech32 form for an in-app key-backup display (mdk#543).</p>
<h3 id="marmotexport_encrypted_secret_key"><code>Marmot::export_encrypted_secret_key</code></h3>
<p><strong>Current.</strong></p>
<p>Export the active account's private key as a password-encrypted NIP-49 <code>ncryptsec1...</code> bech32 backup string (mdk#544).</p>
<h3 id="marmotpublish_user_profile"><code>Marmot::publish_user_profile</code></h3>
<p><strong>Current.</strong></p>
<p>Publish Nostr kind:0 metadata with explicit caller-supplied relay overrides. Most app clients should use <code>publish_user_profile_using_account_relays</code> so relay selection remains owned by MDK. This override remains for diagnostics, tests, and specialized clients. Public indexers receive a best-effort copy of the same event.</p>
<h3 id="marmotpublish_user_profile_using_account_relays"><code>Marmot::publish_user_profile_using_account_relays</code></h3>
<p><strong>Current.</strong></p>
<p>Publish Nostr kind:0 metadata using one coherent snapshot of the selected account's MDK-owned relay configuration. Public indexers receive a best-effort copy of the same event.</p>
<h3 id="marmotupload_profile_image"><code>Marmot::upload_profile_image</code></h3>
<p><strong>Current.</strong></p>
<p>Upload a public raster profile image to Blossom with the account's signer. MDK losslessly strips EXIF, XMP, IPTC, comments, embedded thumbnails, and trailing container bytes from JPEG, PNG, WebP, and GIF images before upload (retaining only a canonical non-default <code>Orientation</code> tag <code>2..=8</code> when present) and rejects malformed containers before dialing. The returned HTTPS URL can be published as kind:0 <code>picture</code>.</p>
<h3 id="marmotdownload_profile_image"><code>Marmot::download_profile_image</code></h3>
<p><strong>Compatibility.</strong> Prefer avatar asset request/read for visible screen metadata.</p>
<p>Fetch one untrusted kind:0 profile <code>picture</code> URL with MDK dial-safe HTTPS policy, address pinning, and bounded streaming.
Pass the viewing account and the account whose kind:0 carried the URL. While the viewing account blocks that account,
MDK dials nothing and fails with <code>HeldForBlockedAccount</code>.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/attachment_access.rs&lt;/summary&gt;</p>
<h3 id="marmotattachment_local_assets"><code>Marmot::attachment_local_assets</code></h3>
<p><strong>Current.</strong></p>
<p>Local-only metadata for up to 64 original source slots in one group. Results preserve input order/duplicates. Each available asset carries <code>verification</code>: its <code>kind</code> from the bytes' own signature, whether that matches the declared type, its <code>open_class</code> and the <code>file_name</code> for any file written from it; see <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/ATTACHMENT-ACCESS.md#verified-type">verified type</a>. Only a bounded header of each body is read; no jobs are queued, downloads started or engine state hydrated. Requires no runtime start.</p>
<h3 id="marmotread_attachment_asset"><code>Marmot::read_attachment_asset</code></h3>
<p><strong>Current.</strong></p>
<p>Read 1..=1048576 bytes at an offset from an opaque local asset reference. Unavailable is distinct from available/empty EOF. Every call rechecks source visibility, expiry and account/store identity. No network fallback. Hosts own decoding and must discard assembled bytes if a chunk is unavailable.</p>
<h3 id="marmotopen_attachment_handoff"><code>Marmot::open_attachment_handoff</code></h3>
<p><strong>Current.</strong></p>
<p>Write a plaintext copy of one retained attachment for an OS surface that needs a real file (the Android package installer, the share sheet, &quot;open with&quot;, Quick Look) and lend it under a lease. Use it only for those surfaces; in-app display and playback keep using <code>read_attachment_asset</code>. <code>None</code> means the attachment is not held locally, exactly as <code>attachment_local_assets</code> reports it; no download is started. The copy is <code>&lt;account&gt;/handoff/&lt;lease&gt;/&lt;file_name&gt;</code>, created owner-only, where <code>file_name</code> is the attachment's own name made safe (basename only, no separators, control, bidirectional or invisible characters or edge dots, at most 128 bytes) with the extension of the kind its bytes are, never the sender's extension alone. The record's <code>verification</code> says what the copy is. It stays until <code>release_attachment_handoff</code>, account removal, or the account worker's next start in a new process; <code>shutdown_and_close</code> refuses new handoffs but keeps existing copies, and removing the attachment does not revoke a lease. Each call makes a separate copy. <code>control</code> reports copied bytes and cancels the copy, which then leaves nothing. Cancel only through <code>control</code>, never by cancelling the awaiting coroutine or task: a call cancelled just as it completes can drop the lease before the host sees it, leaving the copy until the account worker's next start in a new process deletes it. A copy the disk cannot hold beyond the attachment policy's <code>disk_reserve</code> fails with <code>StorageFull</code>. Works for bodies in the media store and in the legacy database layout. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/ATTACHMENT-ACCESS.md#handoff-leases">the handoff contract</a>.</p>
<h3 id="marmotrelease_attachment_handoff"><code>Marmot::release_attachment_handoff</code></h3>
<p><strong>Current.</strong></p>
<p>Delete a handoff copy once the OS surface is done with it (the installer or share activity returned, the controller was dismissed). Idempotent: an unknown or already released lease succeeds; a malformed one is rejected with <code>InvalidMediaReference</code>, which no retry fixes. A copy that cannot be deleted returns <code>Io</code> and stays leased, so retry the release. Do not use the path afterwards.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/attachment_controls.rs&lt;/summary&gt;</p>
<h3 id="attachmenttransfersubscriptionnext"><code>AttachmentTransferSubscription::next</code></h3>
<p><strong>Current.</strong></p>
<p>Initial snapshot, then replacements: a transfer state change at once, progress-only changes at most four per second. None means closed. Errors terminate this observation; close/drop never cancels acquisition.</p>
<h3 id="attachmenttransfersubscriptioncancel"><code>AttachmentTransferSubscription::cancel</code></h3>
<p><strong>Current.</strong></p>
<p>Stop observation and wake receivers; does not cancel acquisition.</p>
<h3 id="marmotattachment_download_policy"><code>Marmot::attachment_download_policy</code></h3>
<p><strong>Current.</strong></p>
<p>Read the durable per-account automatic acquisition, quota, disk-reserve and transfer-cap policy.</p>
<h3 id="marmotset_attachment_download_policy"><code>Marmot::set_attachment_download_policy</code></h3>
<p><strong>Current.</strong></p>
<p>Validate and persist acquisition policy; disabling automatic work preserves explicit work and retained files.</p>
<h3 id="marmotrequest_explicit_attachment"><code>Marmot::request_explicit_attachment</code></h3>
<p>Join a current source or promote automatic demand to explicit priority without resetting retry budgets or scheduled backoff. Use this for ordinary interactive demand; reserve <code>control_attachment(Retry)</code> and <code>download_attachment_again</code> for deliberate recovery. A returned opaque reference does not promise readiness: inspect transfer state and prefer local assets first. Active attempts retain their original size limit and deadline; promotion changes subsequent admission, not the existing transport budget. Cancelled, removed, exhausted and failed sources are not rearmed.</p>
<h3 id="marmotcontrol_attachment"><code>Marmot::control_attachment</code></h3>
<p><strong>Current.</strong></p>
<p>Cancel durably, retry explicitly, or remove local bytes. Returns false for obsolete references or ineligible operations; cancellation preserves ready bytes.</p>
<h3 id="marmotdownload_attachment_again"><code>Marmot::download_attachment_again</code></h3>
<p><strong>Current.</strong></p>
<p>Queue explicit acquisition for a current original source slot, clearing removal/cancellation; no reference means unavailable or obsolete.</p>
<h3 id="marmotattachment_transfer_snapshot"><code>Marmot::attachment_transfer_snapshot</code></h3>
<p><strong>Current.</strong></p>
<p>Read bounded transfer state for up to 64 source slots in one group without requesting a transfer.</p>
<h3 id="marmotsubscribe_attachment_transfers"><code>Marmot::subscribe_attachment_transfers</code></h3>
<p><strong>Current.</strong></p>
<p>Observe initial transfer state and complete replacements for bounded source slots: a row that appears, disappears or changes transfer state arrives as soon as the engine reports it, while progress-only replacements stay coalesced to at most four per second. Observation does not request a transfer.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/attachment_history.rs&lt;/summary&gt;</p>
<h3 id="marmotreaction_attachment"><code>Marmot::reaction_attachment</code></h3>
<p><strong>Current.</strong></p>
<p>Bounded local lookup for one active custom-emoji reaction, keyed by its <code>reactionMessageIdHex</code> within the account and chat. Returns the validated image attachment matching that reaction's shortcode, with its original message/source IDs and attachment index, or <code>None</code> when unavailable or unmatched. Starts no download. Use the target with ordinary automatic or explicit attachment acquisition and opaque local reads; re-resolve when the earliest active reaction ID changes. Never fetch an emoji tag URL directly. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/ATTACHMENT-HISTORY.md#reaction-artwork">reaction artwork</a>.</p>
<p>The reaction ID must contain exactly 64 hexadecimal characters; malformed IDs return <code>InvalidMediaReference</code>. The lookup considers original <code>imeta</code> indices 0–99 only, source tag JSON and each candidate slot up to 16 KiB, and reaction content up to 64 UTF-8 bytes including colons. Oversized metadata, artwork outside those indices, or no eligible match returns <code>None</code>. The first well-formed definition of the exact content shortcode wins; later duplicates cannot replace an unmatched first definition.</p>
<h3 id="marmotattachment_history_page"><code>Marmot::attachment_history_page</code></h3>
<p><strong>Current.</strong></p>
<p>Read 1..=100 attachment slots in canonical newest-first order. Rejected slots consume the limit. Filter categories within returned pages; an empty filtered page is not exhaustion while has_more is true. No downloads are started. Keep cursors/versions in memory only and restart after runtime reconstruction.</p>
<h3 id="marmotattachment_history_version"><code>Marmot::attachment_history_version</code></h3>
<p><strong>Current.</strong></p>
<p>Cheap local refresh signal, including for a fully loaded or empty library. Compare against the baseline version captured when the current collection began: replacing that baseline with a newer page can hide a destructive change to earlier rows.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/attachment_storage.rs&lt;/summary&gt;</p>
<h3 id="marmotattachment_removals"><code>Marmot::attachment_removals</code></h3>
<p><strong>Current.</strong></p>
<p>Read up to 1..=256 durable account-scoped attachment-body removal identities for
host-owned derivative eviction. The page contains <code>removals</code>, <code>next_cursor</code>,
<code>reset_required</code>, and <code>has_more</code>. Each removal carries the original
<code>group_id_hex</code>, <code>message_id_hex</code>, <code>source_message_id_hex</code>, <code>attachment_index</code>,
and historical <code>state</code> (<code>CleanedBySetting</code>, <code>Removed</code>, <code>CompletedUnretained</code>,
or <code>Unavailable</code>), not current byte-read authorization.</p>
<p>A missing cursor captures the current high water with no records and
<code>reset_required=true</code>. Reconcile the entire derivative cache before persisting
that captured cursor. Trimmed or unrecognized cursors, including another
store/incarnation's cursor, require the same reset; malformed cursors can fail.
Otherwise evict returned identities idempotently before persisting <code>next_cursor</code>
and continue while <code>has_more</code>. Cursors are durable strings and must not be logged.
The journal retains at most 4,096 records. This local query neither downloads nor
reads bodies. See the <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/ATTACHMENT-ACCESS.md#derivative-cache-removal-journal">reconciliation contract</a>.</p>
<h3 id="marmotattachment_storage_usage"><code>Marmot::attachment_storage_usage</code></h3>
<p><strong>Current.</strong></p>
<p>Account-wide attachment storage for a Manage storage screen: <code>media_bytes</code> (media-store files, a file shared by several attachments counted once), <code>legacy_bytes</code> (bodies still in the account database; they move to the media store in the background), <code>attachment_count</code>, the database's <code>database_bytes</code> and <code>database_free_bytes</code>, and <code>migration</code> with <code>migration_bytes</code>: where moving legacy bodies into the media store stands (<code>Running</code> with the bytes left, <code>Paused</code> with the free space it still needs, <code>NotNeeded</code>, <code>Complete</code>, or <code>Compacting</code> while the database returns its free pages to the filesystem, with the other figures from just before), and <code>cache_bytes</code>: the avatar and group-image cache, which <code>clear_avatar_cache</code> empties and which is fetched again on demand. Reads no bodies and starts no worker. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/ATTACHMENT-ACCESS.md#manage-storage">Manage storage</a>.</p>
<h3 id="marmotattachment_storage_by_chat"><code>Marmot::attachment_storage_by_chat</code></h3>
<p><strong>Current.</strong></p>
<p>Chats by retained attachment bytes, largest first, <code>limit</code> 1..=256 per page; pass the page's <code>next_cursor</code> to continue, and stop when it is absent (the last page may be empty). A stored file counts once per chat however many of its attachments share it; content shared with other chats counts in each, so per-chat totals can add up to more than <code>media_bytes</code>. Cursors are opaque handles: never persist them, and start over after a removal.</p>
<h3 id="marmotlargest_retained_attachments"><code>Marmot::largest_retained_attachments</code></h3>
<p><strong>Current.</strong></p>
<p>Retained attachments, largest first, <code>limit</code> 1..=256 per page, optionally within one chat (<code>group_id_hex</code>); continue with <code>next_cursor</code> as for <code>attachment_storage_by_chat</code>. Each entry's <code>target</code> works with <code>attachment_local_assets</code> (for an opaque reference to pass to <code>control_attachment</code> Remove) and <code>open_attachment_handoff</code>; <code>media_type</code> and <code>file_name</code> come from the published descriptor and are empty when it does not parse.</p>
<h3 id="marmotremove_chat_attachments"><code>Marmot::remove_chat_attachments</code></h3>
<p><strong>Current.</strong></p>
<p>Removes every retained attachment in one chat and returns how many it removed. Each removal is exactly <code>control_attachment</code> Remove: the attachment shows as removed and download-again stays allowed. Media-store files the removal releases are deleted before this returns, so their space frees at once; legacy database bodies free database pages, which return to the filesystem only when the database is compacted. Refresh usage and listings afterwards.</p>
<h3 id="marmotremove_attachments_older_than"><code>Marmot::remove_attachments_older_than</code></h3>
<p><strong>Current.</strong></p>
<p>Removes retained attachments of messages received before <code>received_before</code> (Unix seconds, the message's received time), across the account or within one chat (<code>group_id_hex</code>), with the same semantics and immediate reclaim as <code>remove_chat_attachments</code>. Returns how many it removed.</p>
<h3 id="marmotattachment_keep_media"><code>Marmot::attachment_keep_media</code></h3>
<p><strong>Current.</strong></p>
<p>Reads the account's &quot;Keep media&quot; setting for a settings screen: <code>Forever</code> (the default) unless the user chose <code>OneYear</code>, <code>SixMonths</code> or <code>ThirtyDays</code>. The setting is per account on this device and is not synced to the account's other devices. Local read; needs no started runtime.</p>
<h3 id="marmotset_attachment_keep_media"><code>Marmot::set_attachment_keep_media</code></h3>
<p><strong>Current.</strong></p>
<p>Stores the account's &quot;Keep media&quot; setting, then removes every retained attachment already past the new window before returning, and returns how many it removed so the host can confirm what was freed. Age is the message's received time, or the user's last explicit download of that attachment when later. Removed attachments read <code>CleanedBySetting</code> in transfer snapshots, distinct from <code>Removed</code> (removed by you); <code>download_attachment_again</code> works for both. Media-store space is freed before this returns. While the runtime runs, the account worker applies the window at start and hourly as attachments age, and automatic downloads of attachments past it are skipped, or dropped if already queued but unfinished (they count toward the returned number and read <code>CleanedBySetting</code> too). <code>Forever</code> removes nothing. Ask the user to confirm before shortening the window: Blossom servers may no longer hold old media, so a removed attachment may not download again.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/audit.rs&lt;/summary&gt;</p>
<h3 id="marmotaudit_log_settings"><code>Marmot::audit_log_settings</code></h3>
<p><strong>Current.</strong></p>
<p>Local forensic audit-log recording settings. Recording is opt-in and only applies to account sessions opened after the setting is enabled.</p>
<h3 id="marmotset_audit_log_settings"><code>Marmot::set_audit_log_settings</code></h3>
<p><strong>Current.</strong></p>
<p>Persist local forensic audit-log recording settings and return the stored value. Running sessions follow the stored value. The call keeps running when it is cancelled (mdk#3670).</p>
<h3 id="marmotaudit_log_retention"><code>Marmot::audit_log_retention</code></h3>
<p><strong>Current.</strong></p>
<p>Read the persisted local audit retention policy: maximum file age in days and per-account size budget in bytes. Defaults to 30 days and 256 MiB.</p>
<h3 id="marmotset_audit_log_retention"><code>Marmot::set_audit_log_retention</code></h3>
<p><strong>Current.</strong></p>
<p>Persist the local audit retention policy and return the stored value, with <code>max_age_days</code> clamped to 1-30 and <code>max_bytes_per_account</code> to at least 16 MiB. Files past the age are deleted whether or not v5 delivery accepted them; deleting undelivered data records an <code>ExpiredUndelivered</code> gap. Above the budget, only the oldest sealed segments that v5 delivery accepted, or that no v5 delivery will send, are deleted. A running app sweeps under the new policy shortly after; explicit delete and clear calls are unaffected.</p>
<h3 id="marmotset_audit_log_source"><code>Marmot::set_audit_log_source</code></h3>
<p><strong>Current.</strong></p>
<p>Set the in-memory source metadata (system hardware model, platform, app version) that each audit recorder opened afterwards writes into its <code>source_context</code> row, and return the trimmed stored value; a blank field becomes absent. Call it on every launch before opening accounts: recorders already open keep the source they started with. The hardware model must come from system model information, never a device name, hostname or serial number.</p>
<h3 id="marmotaudit_log_files"><code>Marmot::audit_log_files</code></h3>
<p><strong>Current.</strong></p>
<p>Local JSONL audit log files, including historical v4 files until retention expires them.</p>
<h3 id="marmotdelete_audit_log_file"><code>Marmot::delete_audit_log_file</code></h3>
<p><strong>Current.</strong></p>
<p>Delete one local JSONL audit log file (e.g. behind a &quot;clear audit log&quot; button).</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/avatar.rs&lt;/summary&gt;</p>
<h3 id="marmotrequest_avatar_assets"><code>Marmot::request_avatar_assets</code></h3>
<p><strong>Current.</strong></p>
<p>Pass up to 16 opaque targets from visible screen metadata. Does not await HTTP. This is the only way a held chat's
avatar (a pending invitation, an ended membership) is fetched before the hold ends. A blocked account's picture (a
blocked member's own, or a direct chat's whose peer is blocked) is never fetched while the block stands, whatever is
requested: its asset reports <code>HeldForBlockedAccount</code> until the account is unblocked.</p>
<h3 id="marmotread_avatar_assets"><code>Marmot::read_avatar_assets</code></h3>
<p><strong>Current.</strong></p>
<p>Local-only read, up to 16 references and a 1-byte..16-MiB aggregate byte budget. Results preserve input order; deferred entries can be retried in a later batch.</p>
<h3 id="marmotclear_avatar_cache"><code>Marmot::clear_avatar_cache</code></h3>
<p><strong>Current.</strong></p>
<p>Clear durable avatar bytes and demand; later visible requests can acquire again.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/chat_list.rs&lt;/summary&gt;</p>
<h3 id="marmotfolder_unread_mentions"><code>Marmot::folder_unread_mentions</code></h3>
<p><strong>Current.</strong> Returns unique MLS group IDs from local storage, with no guaranteed order.
An unread chat or thread message must carry a <code>p</code> tag for the account. An
inline-only mention can count toward the unread badge without matching this
query. Apply the host's chat-list scope separately.</p>
<p>Both folder queries reject the read if the resolved label belongs to another
account before the query returns.</p>
<h3 id="marmotfolder_pending_sends"><code>Marmot::folder_pending_sends</code></h3>
<p><strong>Current.</strong> Returns unique MLS group IDs from local storage, with no guaranteed order.
Includes outstanding local submissions and unpublished timeline messages, even
when a newer message is the chat preview. A submitted edit can count without a
timeline row of its own. Direct edits, reactions, and other modifiers without
their own row or submission do not count. Failed, refused, and delivered sends do not
qualify. Refresh after local submission or timeline delivery updates.</p>
<h3 id="marmotchat_list"><code>Marmot::chat_list</code></h3>
<p><strong>Lower-level.</strong> Raw full list; prepared bounded screens use open_chat_list_window.</p>
<p>Durable chat-list rows for fast app launch. Rows include the group title/avatar, last kind-9 preview, unread count, and read anchors.</p>
<h3 id="marmotchat_list_row"><code>Marmot::chat_list_row</code></h3>
<p><strong>Lower-level.</strong> Raw keyed row; selected presentation uses presented_chat_list_row.</p>
<p>Read one hydrated chat-list row for a known group.</p>
<h3 id="marmotexisting_direct_conversation"><code>Marmot::existing_direct_conversation</code></h3>
<p><strong>Current.</strong></p>
<p>Look up the reusable existing direct conversation with <code>peer_account_id</code>.</p>
<h3 id="marmotinitialize_chat_read_state"><code>Marmot::initialize_chat_read_state</code></h3>
<p><strong>Current.</strong></p>
<p>Establish the unread baseline the first time a user opens a group. Existing kind-9 history remains read; later remote kind-9 messages count until marked visible via <code>mark_timeline_message_read</code>.</p>
<h3 id="marmotmark_timeline_message_read"><code>Marmot::mark_timeline_message_read</code></h3>
<p><strong>Current.</strong></p>
<p>Mark a kind-9 timeline message visible/read. Own kind-9 messages can advance the marker too, which clears any earlier unread messages.</p>
<h3 id="marmotset_chat_manually_unread"><code>Marmot::set_chat_manually_unread</code></h3>
<p><strong>Current.</strong></p>
<p>Set or clear a manual unread reminder without moving the durable timeline read marker backwards.</p>
<h3 id="marmotset_chat_pinned"><code>Marmot::set_chat_pinned</code></h3>
<p><strong>Current.</strong></p>
<p>Pin or unpin one local chat. Newly pinned chats enter at the top of the manually ordered pinned section.</p>
<h3 id="marmotset_pinned_chat_order"><code>Marmot::set_pinned_chat_order</code></h3>
<p><strong>Current.</strong></p>
<p>Atomically replace the order of the current pinned set. The input must contain every currently pinned group exactly once.</p>
<h3 id="marmotchat_notification_settings"><code>Marmot::chat_notification_settings</code></h3>
<p><strong>Current.</strong></p>
<p>Read the current MDK timed/indefinite mute state for one chat.</p>
<h3 id="marmotset_chat_muted"><code>Marmot::set_chat_muted</code></h3>
<p><strong>Current.</strong></p>
<p>Mute one chat until an absolute Unix epoch millisecond timestamp, or indefinitely when <code>muted_until_ms</code> is <code>None</code>.
Ordinary notification updates stay suppressed, while direct mentions of the receiving account reach subscriptions with <code>NotificationUpdateFfi.is_mention = true</code>; blocked senders remain suppressed. Hosts apply their own notification permission and channel settings.</p>
<h3 id="marmotclear_chat_muted"><code>Marmot::clear_chat_muted</code></h3>
<p><strong>Current.</strong></p>
<p>Clear either a finite or indefinite MDK chat mute.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/chat_window.rs&lt;/summary&gt;</p>
<h3 id="marmotopen_chat_list_window"><code>Marmot::open_chat_list_window</code></h3>
<p><strong>Current.</strong></p>
<p>Bind to one account/view. None defaults to 50; explicit sizes must be 1–100.</p>
<h3 id="marmotchat_list_ids"><code>Marmot::chat_list_ids</code></h3>
<p><strong>Current.</strong></p>
<p>Select all: every chat ID in the view, in display order, including chats beyond the open window. The count is the list length. Use it for &quot;select all&quot; and bulk-action counts instead of the window's rows, which are bounded. While base rows are still being prepared it fails with <code>ChatPresentationNotReady</code> rather than returning a partial list; keep the action disabled and retry. The list is a snapshot: keep it as host checkbox state and call <code>revalidate_chat_list_ids</code> before acting.</p>
<h3 id="marmotrevalidate_chat_list_ids"><code>Marmot::revalidate_chat_list_ids</code></h3>
<p><strong>Current.</strong></p>
<p>The subset of a host selection still in the view, in the caller's order with duplicates dropped. It only removes: chats that joined the view after the selection was read are never added. IDs are normalized to lowercase hex, and a malformed ID fails the call with <code>InvalidHex</code>. Call it right before a bulk action, then run the existing per-chat commands (archive, local delete, leave), which still check their own preconditions; this read does not lock the selection.</p>
<h3 id="marmotopen_chat_list_query_window"><code>Marmot::open_chat_list_query_window</code></h3>
<p><strong>Current.</strong></p>
<p><code>open_chat_list_window</code> narrowed by a filter: the same subscription, window policy and commands over the chats a <code>ChatListViewQueryFfi</code> matches. The query is a base <code>view</code> plus <code>filter</code>, a flat node list where node 0 is the root and every other node is the child of exactly one node listed before it; an empty list means no filter. <code>All</code>, <code>Any</code> and <code>Not</code> combine <code>Condition</code> leaves (scope, unread, manual unread, mention, pinned, pending leave, disbanding, has draft, pending or failed send, direct or group kind, muted), <code>GroupIds</code>, <code>Text</code> and <code>MessageText</code>; an empty <code>All</code> matches every chat in the view and an empty <code>Any</code> none. A chat whose kind is still <code>Unknown</code> matches neither kind leaf. <code>Muted</code> is evaluated at each read, and a window testing it updates when a mute expires, even for a chat it does not show. <code>Text</code> matches the title, group name, description or a direct chat's peer profile name as a literal substring after trimming and lowercasing both, like user directory search; localized fallback titles are not searchable and blank text matches nothing. While any chat in the view still has presentation pending, a query with <code>Text</code> fails with <code>ChatPresentationNotReady</code> (an open window publishes it and retries) instead of returning part of the set. <code>MessageText</code> matches chats with a visible message containing the text by the same rule: a chat message or poll question the timeline shows, in its latest edit, not deleted, expired or from a blocked account, and not invalidated unless it is an own send shown as failed. Timeline <code>search</code> uses the same rule. It scans message history, so a window refuses it: this call fails with <code>InvalidChatListQuery</code> (<code>MessageTextInWindow</code>) before any read, and only <code>chat_list_query_ids</code> and <code>revalidate_chat_list_query_ids</code> accept it. Folder include/exclude lists are ordinary nodes, for example <code>All[Not(GroupIds(excluded)), Any[GroupIds(included), rule]]</code>. A malformed node list or a query over 8 levels, 64 nodes, 500 group IDs or 1024 bytes of text fails with <code>InvalidChatListQuery</code> before any read; a malformed group ID fails with <code>InvalidHex</code>. Use the same query value for the window, <code>chat_list_query_ids</code> and <code>revalidate_chat_list_query_ids</code> so list, count and selection agree; a query with <code>MessageText</code> has no window.</p>
<h3 id="marmotchat_list_query_ids"><code>Marmot::chat_list_query_ids</code></h3>
<p><strong>Current.</strong></p>
<p>Select all for a filtered query: every chat ID the query matches, in display order, beyond the open window, from the same compiled condition the window pages through. Same readiness and snapshot rules as <code>chat_list_ids</code>, and the same query validation as <code>open_chat_list_query_window</code>, except that it accepts <code>MessageText</code>, whose cost grows with message history. A query with <code>MessageText</code> also fails with <code>ChatPresentationNotReady</code> while retained deletions and edits are still being backfilled into the timeline.</p>
<h3 id="marmotrevalidate_chat_list_query_ids"><code>Marmot::revalidate_chat_list_query_ids</code></h3>
<p><strong>Current.</strong></p>
<p><code>revalidate_chat_list_ids</code> for a filtered query: the subset of a host selection that still matches, in the caller's order with duplicates dropped, never adding chats. Call it with the query the selection was read under, right before a bulk action.</p>
<h3 id="marmotsubscribe_account_attention"><code>Marmot::subscribe_account_attention</code></h3>
<p><strong>Current.</strong></p>
<p>Signed-in local/external accounts, independent of any list or active worker.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/compromise_warning.rs&lt;/summary&gt;</p>
<h3 id="marmotcompromise_warning"><code>Marmot::compromise_warning</code></h3>
<p><strong>Current.</strong></p>
<p>List the account's open compromise warning on this device: each item the user has not seen here, the earliest gathered first. An empty list means no warning is open. An item means someone holding the account's signing key, or a session with its remote signer, published where the account's devices did not: a sign-in answered This wasn't me (<code>RejectedSignIn</code>), or a KeyPackage this device found in its own slot that it did not make (<code>ForeignOwnSlotKeyPackage</code>, with its <code>key_package_ref_hex</code>; only the device that found it warns of it). Later releases add reasons; show one the app does not know as a generic one. The warning gathers this device's rejections and those in its device group's roster, so a rejection made on another device warns here too; rejections already in the first roster this device trusts count as seen. A rejected sign-in leaves the warning once its slot is linked as a device. The app writes the wording, and never says the account's devices stopped them. Read from local state with no network I/O. Always empty unless the host turns device groups on. Refresh on <code>MarmotEventFfi::CompromiseWarningChanged</code>, which also fires once each time the account's worker opens, so it may fire with no visible change. Runs on the account worker.</p>
<h3 id="marmotdismiss_compromise_warning"><code>Marmot::dismiss_compromise_warning</code></h3>
<p><strong>Current.</strong></p>
<p>Dismiss the compromise warning on this device: everything it gathers now is marked seen here, and it stays closed until a new rejection arrives. Other devices' warnings are unchanged, and a rejection that branch selection drops and brings back stays seen. A refusal is <code>MarmotKitError::Runtime</code> whose details read <code>device group refused: roster_unsupported</code>, while device groups are off. Raises <code>CompromiseWarningChanged</code> when something was marked seen. Runs on the account worker.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/peer_pq_keys.rs&lt;/summary&gt;</p>
<h3 id="marmotpeer_pq_key_alerts"><code>Marmot::peer_pq_key_alerts</code></h3>
<p><strong>Current.</strong></p>
<p>List the peer key alerts on this device, the earliest first (mdk#4157). This device pins each peer account to every post-quantum (<code>ML-DSA-44</code>) key it verifies for it on first contact, and each key the user confirms since; an alert names a peer account later seen with another key, or with none while pinned. That may be someone holding the peer's signing key, a contact who lost their key and made a new one, or another of the contact's devices that does not hold its account's key yet: ask the user to check with them. <code>source</code> says where: <code>KeyPackage</code> (a KeyPackage chosen to invite the account, which was not used), <code>Welcome</code> (a leaf of a group this device was invited to; <code>accept_group_invite</code> fails with <code>MarmotKitError::PeerPqKeyUnconfirmed</code> until the key is confirmed) or <code>Commit</code> (a leaf another member added or replaced in a group this device is in; the change applied). <code>group_id_hex</code> and <code>leaf_index</code> name the leaf, and are <code>None</code> for a KeyPackage. Key hashes are SHA-256 in lowercase hex; <code>observed_pq_key_hash_hex</code> is <code>None</code> when the KeyPackage or leaf carried no post-quantum proof. <code>pinned_pq_key_hash_hex</code> is the key most recently pinned; the account may have others. A group alert leaves once its leaf does, or once this device's copy of the group ends. Read from local state with no network I/O. Refresh on <code>MarmotEventFfi::PeerPqKeyAlertsChanged</code>. Runs on the account worker.</p>
<h3 id="marmotconfirm_peer_pq_key"><code>Marmot::confirm_peer_pq_key</code></h3>
<p><strong>Current.</strong></p>
<p>Accept the key an alert observed for <code>peer_account_id_hex</code>: pass its <code>observed_pq_key_hash_hex</code>, or <code>None</code> when it carried none (which forgets the account's pins until it shows a key again). Adds that key to the account's pinned keys, drops the account's alerts for it, and lets the account's KeyPackages with that key be invited. A held invite can be accepted once every leaf of that account in it carries a pinned key. Raises <code>PeerPqKeyAlertsChanged</code> when an alert was dropped. Runs on the account worker.</p>
<h3 id="marmotdismiss_peer_pq_key_alert"><code>Marmot::dismiss_peer_pq_key_alert</code></h3>
<p><strong>Current.</strong></p>
<p>Hide the alerts for <code>observed_pq_key_hash_hex</code> on <code>peer_account_id_hex</code> without accepting the key. The pins stay, so a held invite stays refused and KeyPackages with that key stay unused. Raises <code>PeerPqKeyAlertsChanged</code> when an alert was hidden. Runs on the account worker.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/conversation_window.rs&lt;/summary&gt;</p>
<h3 id="marmotopen_conversation_window"><code>Marmot::open_conversation_window</code></h3>
<p><strong>Current.</strong></p>
<p>Open first unread/latest or an explicit message. No implicit mark-read. Zero timeout uses 30 seconds; timeout/cancellation abandons the opening. Mode Message requires a message id; other modes reject one. None rows uses 50.</p>
<h3 id="marmotsend_message_draft"><code>Marmot::send_message_draft</code></h3>
<p><strong>Current.</strong></p>
<p>Submit exactly the selected draft revision. Prepared media must match its descriptors. Clears only on durable acceptance; do not clear again in the host after delivery.</p>
<h3 id="marmotselected_message_draft"><code>Marmot::selected_message_draft</code></h3>
<p><strong>Current.</strong></p>
<p>Descriptor-only selected draft with an opaque store/group-scoped revision.</p>
<h3 id="marmotclear_message_draft_if_revision"><code>Marmot::clear_message_draft_if_revision</code></h3>
<p><strong>Current.</strong></p>
<p>Clear only the exact revision the caller observed; handle conflict instead of erasing a newer draft.</p>
<h3 id="marmotsave_message_draft_if_revision"><code>Marmot::save_message_draft_if_revision</code></h3>
<p><strong>Current.</strong></p>
<p>Save composer state conditional on the observed revision; use the returned result/revision for subsequent edits.</p>
<h3 id="marmotmessage_draft_attachment_if_revision"><code>Marmot::message_draft_attachment_if_revision</code></h3>
<p><strong>Current.</strong></p>
<p>Read only the requested local attachment, rejecting a changed selected draft. A file-backed attachment is <code>InvalidMessageDraft</code>: read it with <code>read_message_draft_attachment</code>.</p>
<h3 id="marmotsave_message_draft_inputs_if_revision"><code>Marmot::save_message_draft_inputs_if_revision</code></h3>
<p><strong>Current.</strong> <strong>C:</strong> <code>marmot_save_message_draft_inputs_if_revision</code>.</p>
<p>The save to use once a draft can hold file-backed attachments. Each input is a new inline body (<code>Inline</code>), an attachment the draft already holds, kept by id (<code>Retained</code>) without reading or copying its body, so typing a caption next to a large video stays cheap, or the id of an attachment to remove (<code>Removed</code>). Every attachment the draft holds that the save does not name stays: a save from a composer that has not loaded the draft, or that races a staging copy, never drops a file it did not know about. <code>Removed</code> deletes an attachment, and its staged file before this returns; removing an id the draft does not hold changes nothing. An <code>Inline</code> input with an id the draft holds replaces that attachment's body, releasing a staged file it had. The named attachments come first, in the inputs' order, then the kept ones in their stored order. A retained id the draft does not hold is <code>InvalidMessageDraft</code>; a stale revision is <code>MessageDraftRevisionConflict</code>. <code>save_message_draft_if_revision</code> remains for drafts with inline bodies only, and still replaces the whole attachment list.</p>
<h3 id="marmotstage_message_draft_attachment_file"><code>Marmot::stage_message_draft_attachment_file</code></h3>
<p><strong>Current.</strong> <strong>C:</strong> <code>marmot_stage_message_draft_attachment_file</code>.</p>
<p>Add a large attachment to a draft from a host file instead of a byte array. The file (a regular file, not a symlink; <code>expected_size</code> must match when set, and it must not change while it is read) is copied with bounded buffers into the account's encrypted media store, and the draft owns that copy: it survives text saves and restarts and is released when the draft drops it, is cleared or is sent. The host may delete its own file once this returns. Attachments may reach the encrypted-media blob limit (the limit less the 16-byte AEAD tag), with at most 64 per draft and the draft within one upload batch (<code>max_file_media_ciphertext_bytes()</code>). These limits, a duplicate id and a copy the disk cannot hold beyond the attachment policy's <code>disk_reserve</code> (<code>StorageFull</code>) are refused before anything is copied. The media type is stored in its canonical form (lowercase, parameters dropped), as the upload will describe it; a type with no canonical form is refused before copying too. <code>revision</code> must be current when the call starts; text saves made while the file copies do not lose it, but the next save with an older revision conflicts, so reload with <code>selected_message_draft</code> after this returns. A draft cleared, deleted or sent during the copy stays so, and the copy is discarded with <code>MessageDraftRevisionConflict</code>. <code>control</code> reports copied bytes and cancels; a cancelled or failed copy leaves no file and no change to the draft.</p>
<h3 id="marmotread_message_draft_attachment"><code>Marmot::read_message_draft_attachment</code></h3>
<p><strong>Current.</strong> <strong>C:</strong> <code>marmot_read_message_draft_attachment</code>.</p>
<p>Read 1..=1048576 bytes at <code>offset</code> from one draft attachment, inline or file-backed, for previews and thumbnails without hydrating the whole body. <code>None</code> means the draft holds no such attachment; an empty result is the end. Every call rechecks <code>revision</code>, so a draft edited between chunks conflicts and the host must restart from a fresh revision; for long reads or OS surfaces that need a file, prefer <code>open_message_draft_attachment_handoff</code>. <code>message_draft_attachment_if_revision</code> refuses file-backed attachments.</p>
<h3 id="marmotopen_message_draft_attachment_handoff"><code>Marmot::open_message_draft_attachment_handoff</code></h3>
<p><strong>Current.</strong> <strong>C:</strong> <code>marmot_open_message_draft_attachment_handoff</code>.</p>
<p><code>open_attachment_handoff</code> for a draft attachment: writes a plaintext copy under the account's <code>handoff/</code> directory for an OS surface that needs a real file (AVFoundation thumbnails, playback, share sheets) and lends it under a lease. The revision is checked once, before the copy; later draft edits neither interrupt it nor revoke the lease. <code>None</code> means the draft holds no such attachment. Release the copy with <code>release_attachment_handoff</code>. <code>StorageFull</code>, the <code>control</code> contract and the cancellation rules are those of <code>open_attachment_handoff</code>: cancel only through <code>control</code>, never by cancelling the awaiting task.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/device_link.rs&lt;/summary&gt;</p>
<h3 id="marmotcancel_device_link"><code>Marmot::cancel_device_link</code></h3>
<p><strong>Current.</strong></p>
<p>On the new device, request cancellation of the link. This does not guarantee notification of the other device: cancellation while waiting in <code>Joining</code> can end locally without sending a cancellation message. Before an authenticated Welcome is admitted, successful cancellation ends <code>new_device</code> as <code>Ended { reason: Cancelled }</code>. Cancelling while still waiting in <code>Joining</code> persists a private cancel marker (<code>0o600</code> in the account directory) before withdrawing this device's Welcome expectation; if withdrawal fails, the call returns an error, the current worker retries while the in-memory link remains active, and any restart or Welcome ingest replays the withdrawal before admitting a Welcome. After a restart while an unjoined Welcome wait (<code>AwaitingWelcome</code> or a <code>Waiting</code> move) still survives on disk, <code>cancel_device_link</code> withdraws that wait and ends <code>new_device</code> as <code>Ended { reason: Cancelled }</code>. Cancellation does not undo an already-admitted Welcome: an ordinary link can resolve as <code>Linked</code>; for a move, inspect <code>moves</code> for the durable outcome. Refused as <code>MarmotKitError::Runtime</code> with details <code>device group refused: pairing_unsupported</code> with device groups off, or <code>device group refused: no_link_in_progress</code> when no link or unjoined Welcome wait is in progress.</p>
<h3 id="marmotconfirm_device_link_match"><code>Marmot::confirm_device_link_match</code></h3>
<p><strong>Current.</strong></p>
<p>On the new device, record that the user says both screens show the same emoji. <code>new_device</code> moves to <code>WaitingForOtherDevice</code> until the other device's user chooses Link device, then <code>Joining</code> while that device adds this one, then <code>Linked</code> once its Welcome arrives. This device joins only through a Welcome into the device group the other device's verified confirmation named, sent by the leaf that confirmation named, and only while the link waits for it. A mismatch is the user's to report: cancel instead. Refused with <code>no_link_in_progress</code> when there is no link to confirm, and ends the link with a reason when the exchange fails a check or time ran out.</p>
<h3 id="marmotdecline_device_link"><code>Marmot::decline_device_link</code></h3>
<p><strong>Current.</strong></p>
<p>On a device already signed in, Not now for the prompt <code>prompt_id</code>: the prompt goes and the new device's link ends with <code>CancelledElsewhere</code>. Refused with <code>unknown_prompt</code> for a stale prompt.</p>
<h3 id="marmotdevice_link_activity"><code>Marmot::device_link_activity</code></h3>
<p><strong>Current.</strong></p>
<p>Read incoming link attempts from the selected account's last published view.
Call on initial load and after <code>DeviceLinkActivityChanged</code>, which fires
before the worker waits on an external signer or relay to send its reply.
An absent value means
unavailable, including when the worker is absent or has exited, a reconnect is
waiting to reopen the account's client, device groups are disabled, or a
pairing drive could not read the view. The published list
can be empty before the worker first checks for attempts. Invalid, signed-out and
public-only accounts return an error, as do a stopped runtime and closed
storage. Each entry has an opaque id scoped to the worker, <code>received_at</code>,
and a display state. <code>received_at</code> is when this device read the request, in
Unix seconds by its own clock; the sender's timestamp is not used. <code>Linking</code>
and <code>Linked</code> come only from links this device approved. An attempt for a device
another device added to the roster is omitted unless this device has
attempt-level evidence about it (it already ended, was superseded as
<code>CancelledElsewhere</code>, or arrived for a slot already listed in the roster such
as a move request), so a <code>Pending</code> entry can disappear once another device adds
the new device. Keep comparison codes and roster details in the interactive
flow.</p>
<p>Use this read for notices, including on accounts using an external signer.
After resolving the account, the call reads the worker's published memory
without starting a worker, requesting signing, advancing pairing, or sending
anything. It reports observations retained by the worker. The list can change
or disappear when the worker restarts or reconnects.</p>
<h3 id="marmotdevice_link_snapshot"><code>Marmot::device_link_snapshot</code></h3>
<p><strong>Current.</strong></p>
<p>Current linking and durable move progress: <code>new_device</code> while this device asked to be linked, <code>prompts</code> for the sign-ins it can link, newest last, and <code>moves</code> as described in <a href="__MARMOT_BASE__docs/native-apps.html#moving-this-device-to-another-device-group">move guidance</a>. Each prompt's state says what to show: <code>Preparing</code> while the sign-in's KeyPackage is checked, <code>Comparing</code> with the code, <code>CompetingRequests</code>, <code>RateLimited</code> until <code>retry_at</code>, <code>CannotLink</code> with what its client lacks (a <code>device_group:</code> entry names a requirement an older post-quantum device group lacks), <code>UpdateNewDevice</code> (linking needs the post-quantum suite and the new device's app doesn't offer it) or <code>UpdateThisDevice</code> (the new device asked with a post-quantum suite this device lacks), <code>TooManyDevices</code>, <code>Linking</code>, <code>Linked</code>, <code>AddedElsewhere</code> (&quot;&lt;device_label&gt; was added by &lt;added_by_label&gt;&quot;) or <code>Ended</code> with a reason. Re-read on <code>MarmotEventFfi::DeviceLinkChanged</code>, which also fires each time the account's worker opens or reconnects; unconfirmed comparisons end because their secrets are memory-only, while admitted native/move work keeps its durable owner. Refused with device groups off (<code>pairing_unsupported</code>). Runs on the account worker and sends what linking owes. The snapshot's <code>chat_progress</code> gives the approver's remaining Adds or, on the new device, the remaining local joins among the reported chats. An absent entry means unavailable.</p>
<h3 id="marmotdismiss_device_group_move_sibling"><code>Marmot::dismiss_device_group_move_sibling</code></h3>
<p>End one local old-sibling recognition hint from <code>device_link_snapshot().moves</code>. Pass its opaque <code>move_id</code> and the
hint's <code>slot_id_hex</code>; this neither links, removes nor trusts the sibling. The returned snapshot reflects the hint.
Refused when device linking is disabled or the move/sibling is unknown. Refresh on <code>DeviceLinkChanged</code>; see
<a href="__MARMOT_BASE__docs/native-apps.html#moving-this-device-to-another-device-group">move guidance</a>.</p>
<h3 id="marmotlink_device"><code>Marmot::link_device</code></h3>
<p><strong>Current.</strong></p>
<p>On a device already signed in, Link device for the prompt <code>prompt_id</code>, offered while its state is <code>Comparing</code>. <code>label</code> is the name the user gave the new device: not blank, at most 64 bytes (<code>label_invalid</code>). Offer <code>add_to_all_chats</code> and <code>bring_history</code> as toggles, both on by default. The prompt moves to <code>Linking</code> until the new device's confirmation verifies; then this device creates the account's device group on a first link, or adds the new device to the one it trusts, in one commit that also writes its roster entry. That commit is the approval. Its Welcome goes out only once relays confirm the commit, and the prompt remains <code>Linking</code> until the new device's first selected own change is present; a Welcome not taken by relays remains under its existing bounded delivery owner. A commit whose publish is retried keeps the prompt <code>Linking</code>. A device group that is still settling makes this device retry while the new device waits for its Welcome. A commit that rolls back, or a link not confirmed before the new device stops waiting, ends the prompt with <code>LinkFailed</code>. Refused with <code>unknown_prompt</code> for a stale prompt, including one from before the client reopened, <code>link_unavailable</code> while more than one sign-in competes or the code is not shown, <code>device_already_linked</code>, <code>sign_in_rejected</code> when its sign-in was rejected after the prompt appeared (the prompt then ends <code>Rejected</code>), or <code>too_many_devices</code> at 20 devices (remove one first).</p>
<h3 id="marmotreset_device_group_for_repair"><code>Marmot::reset_device_group_for_repair</code></h3>
<p><strong>Current.</strong></p>
<p>After explicit user confirmation, discard only this device's quiet trusted hidden device-group copy before fresh code pairing. Keeps ordinary chat data, drafts/settings, account credentials and stable slot; abandons old link-bound preparations, while shared values and security decisions retain their ordinary synchronization rules. This sends no removal, authenticates no device and repairs no chat membership. Active pairing/Move or unsettled native work returns <code>device_group_busy</code> without a deadline; no trusted copy returns <code>no_device_group</code>. An unlinked device cannot bypass removal. Cancellation after reset restores nothing, while a fresh already-confirmed link keeps its ordinary durable Welcome wait. Duplicate membership, rejection and capacity can still refuse the new link. Refused with device groups off; see <a href="__MARMOT_BASE__docs/native-apps.html#explicit-local-device-group-reset-before-fresh-pairing">the shared reset contract</a>.</p>
<h3 id="marmotstart_device_link"><code>Marmot::start_device_link</code></h3>
<p><strong>Current.</strong></p>
<p>Ask a device of this account already signed in to link this one, returning its current comparison state. If this device already trusts a different device group, the same flow moves only this device; keep showing the old trust until <code>snapshot.moves</code> reports Made, as described in <a href="__MARMOT_BASE__docs/native-apps.html#moving-this-device-to-another-device-group">move guidance</a>. The request names this device's published KeyPackage, never one this device already joined a group by, so publish one first, and again after such a join (<code>key_package_not_published</code>). <code>new_device</code> starts at <code>WaitingForAnswer</code>: ask the user to open the app on a device already signed in. Once one answers it moves to <code>Comparing</code> with the seven emoji both screens show, each with an English <code>description</code> for screen readers; offer &quot;They match&quot; (<code>confirm_device_link_match</code>) and cancel (<code>cancel_device_link</code>). Refresh on <code>MarmotEventFfi::DeviceLinkChanged</code>. Refused with <code>MarmotKitError::Runtime</code> (details <code>device group refused: &lt;reason&gt;</code>) while a link is in progress (<code>pairing_in_progress</code>) or device groups are off (<code>pairing_unsupported</code>). Runs on the account worker and sends one gift-wrapped request to the account's relays.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/directory.rs&lt;/summary&gt;</p>
<h3 id="marmotdisplay_name"><code>Marmot::display_name</code></h3>
<p><strong>Current.</strong></p>
<p>Best-effort cached display name for an account id. Returns the Nostr kind:0 display_name/name when the runtime has projected one, or the local account label if the id refers to one of our own accounts. <code>None</code> when nothing is known yet — call <code>refresh_profile</code> to fetch.</p>
<h3 id="marmotnpub"><code>Marmot::npub</code></h3>
<p><strong>Current.</strong></p>
<p>Convert a hex account id (Nostr public key) into its <code>npub…</code> bech32 form for display. <code>None</code> if the hex isn't a valid public key.</p>
<h3 id="marmotaccount_id_hex"><code>Marmot::account_id_hex</code></h3>
<p><strong>Current.</strong></p>
<p>Normalize a public-key reference (hex, <code>npub</code>, <code>nostr:npub</code>, <code>nprofile</code>, <code>nostr:nprofile</code>, or a <code>marmot://profile/</code> link) to canonical hex. <code>None</code> if it isn't a valid public identity reference. nprofile relay hints are discarded. Duplicate type-0 TLV entries keep the first key. After wrapper normalization, the nprofile fallback rejects encoded tokens longer than 1023 UTF-8 bytes; a valid 1023-byte token still decodes when wrapped. Used to resolve a scanned or deep-linked mention back to the account id the rest of the API expects.</p>
<h3 id="marmotdefault_profile_pseudonym"><code>Marmot::default_profile_pseudonym</code></h3>
<p><strong>Current.</strong></p>
<p>Deterministic cosmetic display name for a canonical hex account id.</p>
<h3 id="marmotrandom_profile_pseudonym"><code>Marmot::random_profile_pseudonym</code></h3>
<p><strong>Current.</strong></p>
<p>Random cosmetic display name from the shared wordlists.</p>
<h3 id="marmotparse_markdown"><code>Marmot::parse_markdown</code></h3>
<p><strong>Current.</strong></p>
<p>Parse plaintext message content into the same Markdown AST returned on message and timeline records. Useful for draft previews and host-side fallback rendering.</p>
<p>Local-time timestamps are <code>MarkdownInlineFfi::Timestamp { unix_seconds: i64, style: MarkdownTimestampStyleFfi }</code>, preserving signed seconds and a typed style rather
than formatted text. The nine styles are <code>ShortTime</code>, <code>LongTime</code>, <code>ShortDate</code>,
<code>LongDate</code>, <code>ShortDateTime</code> (the parser's default), <code>LongDateTime</code>, <code>CompactDateTime</code>,
<code>CompactDateTimeSeconds</code> and <code>Relative</code>. Invalid syntax remains literal text.
Hosts format using the device locale/timezone at render time, refresh after
locale/timezone/clock changes and resume, and refresh visible <code>Relative</code> nodes as
time passes. See <a href="__MARMOT_BASE__docs/native-apps.html#markdown-rendering">Markdown rendering</a> for the style
mapping and optional absolute-time tooltip/accessibility guidance.</p>
<p>Each <code>Link</code> and <code>Autolink</code> carries a <code>MarkdownLinkVerdictFfi</code>: <code>Inert</code>, <code>InApp { url }</code>
or <code>External { url, display_host, confirmation_reasons }</code>. Hosts open the verdict's
<code>url</code> rather than the source destination, and confirm an external link first when
<code>confirmation_reasons</code> is not empty. Render event text through this call to give
its links the same verdicts. See <a href="__MARMOT_BASE__docs/native-apps.html#link-safety">Link safety</a>.</p>
<h3 id="marmotuser_profile"><code>Marmot::user_profile</code></h3>
<p><strong>Current.</strong></p>
<p>Full cached Nostr kind:0 profile for an account id (name, display name, about, picture, nip05, lud16), if the runtime has one projected. The local account's own profile is cached immediately after <code>publish_user_profile</code> from the submitted value, without reparsing it. Other accounts' profiles populate via <code>refresh_profile</code> / <code>refresh_directory</code> and are sanitized on ingest: <code>about</code> keeps normalized LF line breaks, and every other known string stays single-line. Tab and other controls (NUL, ESC, BEL, DEL, C1) are removed. A cached bio flattened by an older build stays until a newer event replaces it; an equal timestamp does not. Returns <code>None</code> when nothing is cached yet.</p>
<h3 id="marmotcached_identity_projections"><code>Marmot::cached_identity_projections</code></h3>
<p><strong>Current.</strong></p>
<p>Bounded local cached-identity page for many account IDs.</p>
<h3 id="marmotfollow_availability_page"><code>Marmot::follow_availability_page</code></h3>
<p><strong>Current.</strong></p>
<p>Read the selected account's direct follows from its encrypted cache without networking. Results use canonical account ids in keyset order. Pass <code>next_cursor</code> as <code>after</code> for the next page; <code>limit</code> clamps to 1 through 100. Keep this synchronous SQLCipher read off the UI thread. <code>ready</code> means a current compatible KeyPackage has not expired, not that a particular client is installed. <code>unknown</code> covers missing, stale, incomplete, malformed, replaced, and expired results. A completed clean, deleted, or obsolete miss is <code>not_found</code> for 15 minutes.</p>
<h3 id="marmotrefresh_follow_availability"><code>Marmot::refresh_follow_availability</code></h3>
<p><strong>Current.</strong></p>
<p>Refresh at most 100 direct follows with four concurrent target lookups, a 10-second target deadline, a five-minute overall deadline, and at most two relay fetches per target. Results persist per target and can be paged while the call runs. Concurrent calls share one refresh and completed refreshes have a 60-second cadence. The returned aggregate distinguishes complete, partial, cancelled, throttled, and failed outcomes without exposing followed identities in telemetry.</p>
<h3 id="marmotfollow_availability_status"><code>Marmot::follow_availability_status</code></h3>
<p><strong>Current.</strong></p>
<p>Return the current or last direct-follow refresh status for this account, including its operation id, phase, aggregate result counts, and truncation flag. Poll this method while a refresh runs; page the projection for per-account states. An account with no refresh returns <code>Idle</code> without an operation id.</p>
<h3 id="marmotcancel_follow_availability"><code>Marmot::cancel_follow_availability</code></h3>
<p><strong>Current.</strong></p>
<p>Cancel the running refresh identified by <code>operation_id</code>. Returns <code>false</code> when that operation already finished or a newer operation replaced it, so a stale status cannot cancel newer work. Committed results remain readable. Use the operation id from <code>follow_availability_status</code> or the refresh result.</p>
<h3 id="marmotuser_profile_website"><code>Marmot::user_profile_website</code></h3>
<p><strong>Current.</strong></p>
<p>Cached Nostr kind:0 <code>website</code> metadata for an account id, when it is a string. The generic profile record intentionally exposes the fields the host can publish; this read-only accessor preserves arbitrary kind:0 metadata while still making the standard website field available to profile presentation surfaces.</p>
<h3 id="marmotrefresh_profile"><code>Marmot::refresh_profile</code></h3>
<p><strong>Current.</strong></p>
<p>Fetch and cache an account's own Nostr kind:0 profile from <code>relays</code>. After this resolves, <code>user_profile</code> / <code>display_name</code> return the freshly-fetched metadata (name, picture, etc.) for that account.</p>
<h3 id="marmotrefresh_profiles"><code>Marmot::refresh_profiles</code></h3>
<p><strong>Current.</strong></p>
<p>Fetch and cache Nostr kind:0 profiles for up to 100 account IDs in one batched relay lookup using MDK-selected relays for <code>account_ref</code>, returning one refreshed <code>CachedIdentityProjectionFfi</code> row per input in order. Duplicates are preserved and invalid IDs return rows with <code>account_id_hex = None</code> without aborting the batch. Empty input validates <code>account_ref</code> and returns immediately without network I/O; batches over 100 IDs fail with <code>InvalidCachedIdentityPage</code>.</p>
<h3 id="marmotuser_relay_lists"><code>Marmot::user_relay_lists</code></h3>
<p><strong>Current.</strong></p>
<p>Cached NIP-65 and inbox relay lists for any account id — no network. An account with nothing cached yet returns an empty status with both kinds in <code>missing</code> rather than erroring; call <code>refresh_user_relay_lists</code> to fetch.</p>
<h3 id="marmotrefresh_user_relay_lists"><code>Marmot::refresh_user_relay_lists</code></h3>
<p><strong>Current.</strong></p>
<p>Fetch an account's published NIP-65 and inbox relay lists from <code>relays</code>, updating the cache. An account with nothing published reports both kinds in <code>missing</code> rather than erroring.</p>
<h3 id="marmotsearch_cached_users"><code>Marmot::search_cached_users</code></h3>
<p><strong>Current.</strong></p>
<p>Search public identities cached through any connected account, without network or group-membership work. Follow flags refer only to the selected searcher. Call off the UI thread; zero limit returns no rows.</p>
<h3 id="marmotsearch_users"><code>Marmot::search_users</code></h3>
<p><strong>Current.</strong></p>
<p>Stream cached public identities across accounts, then independent provider and graph results. The radius window bounds known social distances; cached/provider identities without a known distance remain discoverable. Those identities can recur when paging radii: deduplicate by account id across pages as well as within each subscription.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/draft.rs&lt;/summary&gt;</p>
<h3 id="marmotmessage_drafts"><code>Marmot::message_drafts</code></h3>
<p><strong>Current.</strong></p>
<p>Metadata-only saved composer drafts for an account, newest-updated first. Attachment plaintext is intentionally omitted from this list; call <code>messageDraft</code> when restoring one selected composer. Hosts must delete empty or sent drafts; deleting a group also removes its draft.</p>
<h3 id="marmotmessage_draft"><code>Marmot::message_draft</code></h3>
<p><strong>Compatibility.</strong> Prefer selected_message_draft for the revisioned composer.</p>
<p>The saved composer draft for an account and MLS group, if one exists.</p>
<h3 id="marmotsave_message_draft"><code>Marmot::save_message_draft</code></h3>
<p><strong>Compatibility.</strong> Prefer save_message_draft_if_revision for concurrent composer safety.</p>
<p>Upsert a composer draft into the account's encrypted SQLCipher store.</p>
<h3 id="marmotdelete_message_draft"><code>Marmot::delete_message_draft</code></h3>
<p><strong>Compatibility.</strong> Prefer clear_message_draft_if_revision for concurrent composer safety.</p>
<p>Delete a saved composer draft. This is a no-op when no draft exists.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/group.rs&lt;/summary&gt;</p>
<h3 id="marmotprewarm_group_member_key_packages"><code>Marmot::prewarm_group_member_key_packages</code></h3>
<p><strong>Current.</strong></p>
<p>Resolve the current composition roster before Create is tapped. The result is aggregate-only; no package is reserved or consumed, and the later create call discovers routes and fetches packages again.</p>
<h3 id="marmotstart_direct_conversation"><code>Marmot::start_direct_conversation</code></h3>
<p><strong>Current.</strong> Recommended for an explicit direct-chat start.</p>
<p>Accepts a hex or npub peer identity. The account worker serializes lookup and creation, reusing the deterministic local direct-conversation selection or creating an unnamed group with both accounts as founding admins. Reuse preserves existing roles without an admin-policy commit.</p>
<p>The returned string encodes the canonical opaque MLS group id as hex. Success confirms local creation or reuse, not Welcome delivery. Retained Welcome delivery continues independently. Cancellation detaches the wait without cancelling admitted work. Retry after response loss or delayed projection recovers and reuses the canonical engine group. If a matching canonical group is eligible for reuse but cannot hydrate, retry returns an error rather than creating another group. Removed and disbanded copies do not block a fresh start. Same-account concurrent starts return one local group. Simultaneous starts by different accounts can produce two groups, each with both accounts as admins.</p>
<p>No immutable cross-client DM provenance exists, so legacy and generic groups keep their authoritative roles. An unnamed two-member roster does not authorize automatic repair. Generic creator-only clients remain interoperable but produce asymmetric groups until they adopt this operation. A non-admin recipient cannot self-promote.</p>
<h3 id="marmotstart_direct_conversation_with_options"><code>Marmot::start_direct_conversation_with_options</code></h3>
<p><strong>Current.</strong> Use when the new direct chat should found with a disappearing-message duration, such as the user's default.</p>
<p><code>start_direct_conversation</code> with founding options. <code>DirectConversationOptionsFfi.disappearingMessageSecs</code> uses the same values as <code>CreateGroupOptionsFfi</code>: <code>0</code> disables expiry and adds no founding requirement. A nonzero value is written into the founding MLS state and Welcome, so the recipient joins with the same duration and no follow-up retention commit is sent. Do not emulate this with <code>updateMessageRetention</code> after the start: a reused chat would have its policy overwritten.</p>
<p>Options apply only when the call creates the group. Reuse, retry and same-account concurrent starts return the existing canonical group with its founding duration and roles, even when they propose a different duration. A nonzero duration requires message retention support, as in <code>create_group_with_options</code>.</p>
<p>When a lookup finds only KeyPackages incompatible with the chat's founding requirements, it returns <code>MarmotKitError::IncompatibleKeyPackage</code> (<code>MARMOT_STATUS_INCOMPATIBLE_KEY_PACKAGE</code> in C) if relay-list discovery, the KeyPackage reads and one more read all completed. KeyPackage reads return only the deletion requests tagged with the KeyPackage kind, so on every relay they covered the lookup also asks for a deletion request naming the newest refused KeyPackage or its <code>d</code> slot. If it finds one, that KeyPackage is dropped and the recipient's remaining KeyPackages decide the result. If any of the three did not complete, it returns <code>MarmotKitError::DirectoryLookupIncomplete</code>. Either refusal creates no chat. The lookup is bounded: complete discovery requires reading relay lists on the configured directory relays and on every eligible outbox the newest list names. KeyPackage reads cover those outboxes, a tied list's outboxes when one read admits them, and at most eight more configured directory relays. A relay that a list names twice, or with and without a trailing root slash, is one relay: it is read once and counts once toward a read's limit. A compatible KeyPackage published only elsewhere is not seen.</p>
<p>If the newest list names an eligible outbox not queried for relay lists, finding no usable KeyPackage returns <code>MarmotKitError::DirectoryLookupIncomplete</code>, even after a deletion removes the last known slot. Finding no usable KeyPackage also returns this error while this device's journal keeps a publication of the recipient in a <code>d</code> slot that the lookup did not account for: its reads returned neither that publication nor a newer one in the same slot (not counting one dated past the clock-skew allowance), the journal knows no newer one there either, and no deletion request covers it. The journal keeps a publication for 30 days and five minutes from its creation and holds a bounded number of publications and deletion requests. A publication it has dropped no longer blocks a verdict, and a deletion request it has dropped no longer accounts for one. A relay list published in the same second as the recipient's and naming other relays never supports an incompatibility. If a tied list names an eligible outbox that no KeyPackage read covered, the start reports an incomplete lookup rather than a missing KeyPackage. This can happen when the two lists together name more outboxes than one read admits. The same rules apply to <code>start_direct_conversation</code>.</p>
<h3 id="marmotcreate_group"><code>Marmot::create_group</code></h3>
<p><strong>Current.</strong></p>
<p>Create an MLS group with <code>name</code> and the available members (<code>npub</code> or hex account id). Returns an optional <code>group_id_hex</code> and ordered per-account outcomes. A nonempty request with no available members returns no group id and creates no group; empty member input still creates a creator-only group. A present id confirms local canonicalization, not Welcome delivery. <code>WelcomeDeliveryPending</code> is a delivery-failure signal, not an acknowledgement. Subscribe before creation and/or query <code>pending_welcome_deliveries</code> afterward before presenting invitation success.</p>
<h3 id="marmotcreate_group_with_options"><code>Marmot::create_group_with_options</code></h3>
<p><strong>Current.</strong></p>
<p>Create a group with founding options, returning the same optional group id and ordered member outcomes as <code>create_group</code>.</p>
<p>Use <code>initialAdmins</code> to grant founding members admin rights in the first Welcome. The creator is always an admin and may appear in <code>initialAdmins</code>. Keep the creator out of <code>memberRefs</code>. Each other admin must appear in <code>memberRefs</code>. An invitee the runtime could not include receives no role. Check that the invitee's <code>memberOutcomes</code> entry is <code>Selected</code> before showing the admin grant as successful. Omitting <code>initialAdmins</code> leaves the creator as the sole admin.</p>
<p>A nonzero retention value is written into the founding MLS state and Welcome; it does not emit a follow-up retention commit or publication.</p>
<h3 id="marmotcreate_group_detailed"><code>Marmot::create_group_detailed</code></h3>
<p><strong>Current.</strong></p>
<p>Return ordered member outcomes and an optional created group containing the exact durable chat-list row available at the response boundary. <code>created</code> is absent when a nonempty request has no available members.</p>
<h3 id="marmotcreate_group_with_options_detailed"><code>Marmot::create_group_with_options_detailed</code></h3>
<p><strong>Current.</strong></p>
<p>Create a group with the same founding options as <code>create_group_with_options</code>, returning ordered member outcomes and an optional created group with the durable chat-list row. No group is created when a nonempty request has no available members.</p>
<h3 id="marmotcreate_group_with_initial_image"><code>Marmot::create_group_with_initial_image</code></h3>
<p><strong>Current.</strong></p>
<p>Create a group with an optional initial avatar, returning the same optional group id and ordered member outcomes as <code>create_group</code>. MDK prefers an encrypted Blossom image and uses <code>source_url</code> only when the selected founding members do not all support that component but do support URL avatars.</p>
<h3 id="marmotstage_prepared_group_image"><code>Marmot::stage_prepared_group_image</code></h3>
<p><strong>Current.</strong></p>
<p>Validate, losslessly strip EXIF/XMP/IPTC/comment/trailing container metadata (retaining only a canonical non-default <code>Orientation</code> tag <code>2..=8</code> when present), and durably encrypt a founding image without performing any network transfer. The opaque id survives process restart; keys, ciphertext, and the content hash stay inside MDK's SQLCipher database.</p>
<h3 id="marmotupload_prepared_group_image"><code>Marmot::upload_prepared_group_image</code></h3>
<p><strong>Current.</strong></p>
<p>Upload a staged founding image. A transfer failure is returned as an error after its failed status is durably recorded, and can be retried with the same id; an already uploaded id performs no duplicate HTTP transfer.</p>
<h3 id="marmotprepared_group_image_status"><code>Marmot::prepared_group_image_status</code></h3>
<p><strong>Current.</strong></p>
<p>Read one prepared group-image operation status.</p>
<h3 id="marmotprepared_group_images"><code>Marmot::prepared_group_images</code></h3>
<p><strong>Current.</strong></p>
<p>List prepared group-image operations.</p>
<h3 id="marmotcreate_group_with_prepared_initial_image"><code>Marmot::create_group_with_prepared_initial_image</code></h3>
<p><strong>Current.</strong></p>
<p>Create with an already-uploaded <code>upload_id</code>; the image component is present in epoch-zero metadata and no Blossom request occurs on this call. Returns an optional group id and ordered member outcomes. Reusing a consumed id returns its original canonical group and stored selection report, not newly resolved input. A legacy, corrupt, or unsupported report returns <code>CreatedGroupMemberReportUnavailable</code> with the canonical group id rather than inventing outcomes or creating a duplicate.</p>
<h3 id="marmotcreate_group_with_initial_image_detailed"><code>Marmot::create_group_with_initial_image_detailed</code></h3>
<p><strong>Current.</strong></p>
<p>Create a group with an initial image, returning ordered member outcomes and an optional created group with the durable chat-list row. No group is created when a nonempty request has no available members.</p>
<h3 id="marmotnormalize_member_ref"><code>Marmot::normalize_member_ref</code></h3>
<p><strong>Current.</strong></p>
<p>Normalize a member reference for group-management UI. Accepts hex, <code>npub</code>, <code>nostr:npub...</code>, <code>nprofile</code>, <code>nostr:nprofile...</code>, and <code>marmot://profile/...</code> references. nprofile relay hints are discarded and never used for routing or membership authorization. Duplicate type-0 TLV entries keep the first key. After wrapper normalization, the nprofile fallback rejects encoded tokens longer than 1023 UTF-8 bytes; a valid 1023-byte token still decodes when wrapped.</p>
<h3 id="marmotgroup_members"><code>Marmot::group_members</code></h3>
<p><strong>Current.</strong></p>
<p>Membership roster for <code>group_id_hex</code>: one row per member account, with how many of its devices are in the group (<code>device_count</code>). An account with several devices is one member.</p>
<h3 id="marmotgroup_member_ids_page"><code>Marmot::group_member_ids_page</code></h3>
<p><strong>Current.</strong></p>
<p>Identifier-only rosters for a bounded page of groups. Each member account appears once, however many devices it has in the group.</p>
<h3 id="marmotgroup_details"><code>Marmot::group_details</code></h3>
<p><strong>Current.</strong></p>
<p>Group plus enriched member rows for detail screens, one per member account with its <code>device_count</code>. Admin counts and last-admin checks therefore count accounts.</p>
<h3 id="marmotgroup_conversation_snapshot"><code>Marmot::group_conversation_snapshot</code></h3>
<p><strong>Current.</strong></p>
<p>Group details and management state captured for conversation loading in one worker command. The authoritative group record, roster, and MLS state share one session/snapshot frontier; management state is derived from those exact returned details without another await.</p>
<h3 id="marmotgroup_roster"><code>Marmot::group_roster</code></h3>
<p><strong>Current.</strong></p>
<p>Lightweight membership roster projection for membership screens: one entry per member account with its <code>device_count</code>, and <code>member_count</code> counts accounts.</p>
<h3 id="marmotgroup_management_state"><code>Marmot::group_management_state</code></h3>
<p><strong>Current.</strong></p>
<p>Current caller permissions plus per-member action availability. Accepts any <code>group_id_hex</code> along an authenticated <code>ReInit</code> lineage chain and resolves to the current live head when stitched; an unjoined <code>Reinitialized</code> predecessor exposes terminal capabilities with composer disabled.</p>
<h3 id="marmotenable_group_disbanding"><code>Marmot::enable_group_disbanding</code></h3>
<p><strong>Current.</strong></p>
<p>Install lifecycle-v1 and require it in one admin Commit.</p>
<h3 id="marmotaccount_devices_activation"><code>Marmot::account_devices_activation</code></h3>
<p><strong>Current.</strong></p>
<p>What turning on account-devices in the group waits on, so its own devices can later add and remove each other there without an admin. Ask before offering <code>enable_account_devices</code>, and show the reason when <code>activation</code> is not <code>Eligible</code>; any member can ask to show what the group waits on. <code>activation</code> is the group's reason, the same for every member, with <code>NotAdmin</code> only once every device is ready. <code>own_account</code> is set when this account's own devices hold it back, so the user can update or replace them. <code>blocking_accounts</code> names each account that holds it back with one reason (<code>NeedsUpdate</code>, <code>NeedsReplacement</code> or <code>DeviceLimitExceeded</code>), so an admin knows whom to ask; it is empty unless this account is an active admin. No answer says which of an account's devices hold it back, or how many. It is advisory: <code>enable_account_devices</code> checks again.</p>
<h3 id="marmotenable_account_devices"><code>Marmot::enable_account_devices</code></h3>
<p><strong>Current.</strong></p>
<p>Turn on account-devices (<code>marmot.group.account-devices.v1</code>) in one admin Commit now. While device groups are on, an admin's device also turns it on by itself once the group is eligible, after a random delay of up to 15 minutes, so hosts need not offer the action; a group can never turn it off. Refused before anything is published with <code>AccountDevicesActivationRefused</code>, carrying the same group reason, unless <code>account_devices_activation</code> would answer <code>Eligible</code>.</p>
<h3 id="marmotdisband_group"><code>Marmot::disband_group</code></h3>
<p><strong>Current.</strong></p>
<p>Durably accept an irreversible disband request. Completion is observed through normal group state updates after bounded convergence.</p>
<h3 id="marmotacknowledge_disband_failure"><code>Marmot::acknowledge_disband_failure</code></h3>
<p><strong>Current.</strong></p>
<p>Acknowledge the recorded group-disband failure.</p>
<h3 id="marmotinvite_members"><code>Marmot::invite_members</code></h3>
<p><strong>Current.</strong></p>
<p>Invite the available accounts in <code>member_refs</code> atomically into one Commit, returning ordered per-account outcomes. <code>summary</code> is absent for nonempty all-unavailable input; no Commit is created. Selection is not Welcome delivery. Empty input, oversized or mixed-limit invites, active durable invite plans on the group (<code>GroupCommitPending</code>), native membership-edit refusals, authorization, and global runtime failures remain errors; use <code>invite_members_with_plan</code> for durable size-driven multi-batch execution and typed per-invitee execution failures.</p>
<h3 id="marmotinvite_members_with_initial_admins"><code>Marmot::invite_members_with_initial_admins</code></h3>
<p><strong>Current.</strong></p>
<p>Invite available accounts in <code>member_refs</code> and grant admin to selected accounts named in <code>initial_admin_refs</code> atomically in the same Commit. Every initial admin must be a requested invitee; unavailable invitees receive no role. Returns the same optional summary and ordered member outcomes as <code>invite_members</code>; use <code>invite_members_with_plan</code> for durable multi-batch invites.</p>
<h3 id="marmotinvite_members_with_plan"><code>Marmot::invite_members_with_plan</code></h3>
<p><strong>Current.</strong></p>
<p>Invite available accounts in <code>member_refs</code> (and promote <code>initial_admin_refs</code> in the same batch that adds them), returning <code>InviteMembersWithPlanResultFfi</code> (<code>invite</code> + optional <code>plan: Option&lt;AppInvitePlanFfi&gt;</code>). When all selected invitees fit within relay event limits and no durable invite plan is active on the group, executes on the single-Commit fast path with <code>plan = None</code>. Otherwise persists a SQLite-backed durable invite plan before staging batch 1 (<code>source</code> is <code>Invite</code> or <code>FoundingCreate</code>), splits across sequential inline and/or external-reference (<code>tree_mode</code> <code>Inline</code> / <code>Reference</code>) <code>Add</code> Commits when needed, keeps <code>initial_admins</code> aligned with the batch that adds them, surfaces <code>held_reason: Option&lt;AppInvitePlanHoldReasonFfi&gt;</code> (<code>GroupCommitUndelivered</code> / <code>GroupCatchingUp</code>) when waiting on delivery or catch-up, records typed per-invitee refusals (<code>EventTooLarge</code>, <code>MissingKeyPackage</code>, <code>MissingRequiredCapabilities</code>, <code>BlobUploadFailed</code>, <code>StageFailed</code>, etc.) without blocking valid invitees, and resumes queued batches across worker maintenance and restarts.</p>
<h3 id="marmotinvite_plans"><code>Marmot::invite_plans</code></h3>
<p><strong>Current.</strong></p>
<p>List durable batched invite plans (<code>Vec&lt;AppInvitePlanFfi&gt;</code>) for <code>group_id_hex</code>, or all active durable invite plans across the account when <code>group_id_hex</code> is <code>None</code>. Local SQLite read; sends nothing. Inspect <code>status</code>, <code>held_reason</code>, <code>pending_batches</code>, <code>in_flight</code>, and <code>members</code> to track background progress or typed per-invitee failures.</p>
<h3 id="marmotinvite_plan"><code>Marmot::invite_plan</code></h3>
<p><strong>Current.</strong></p>
<p>Read one durable batched invite plan (<code>Option&lt;AppInvitePlanFfi&gt;</code>) by <code>plan_id</code>. Local SQLite read; returns <code>None</code> when absent.</p>
<h3 id="marmotexpired_invitations"><code>Marmot::expired_invitations</code></h3>
<p><strong>Current.</strong></p>
<p>List durable unresolved expired-invitation observations (<code>Vec&lt;AppExpiredInvitationFfi&gt;</code>) for <code>group_id_hex</code>, or across all groups of the account when <code>group_id_hex</code> is <code>None</code>. Local SQLite read; returns observations recorded after an external-reference invitation's 30-day Blossom availability deadline passes with no sign of that invitee joining. Hosts can offer remove, re-invite, or dismiss actions from these observations.</p>
<h3 id="marmotdismiss_expired_invitation"><code>Marmot::dismiss_expired_invitation</code></h3>
<p><strong>Current.</strong></p>
<p>Mark one expired-invitation observation identified by <code>custody_id</code> dismissed locally so it is no longer surfaced by <code>expired_invitations</code>. Sends nothing on the network.</p>
<h3 id="marmotremove_members"><code>Marmot::remove_members</code></h3>
<p><strong>Current.</strong></p>
<p>Request removal of selected members; use the detailed variant for operation outcomes.</p>
<h3 id="marmotleave_group"><code>Marmot::leave_group</code></h3>
<p><strong>Current.</strong></p>
<p>Queue leaving a group; retained local history is separate from membership. An admin gets <code>AdminCannotSelfRemove</code> until <code>self_demote_admin</code> (<code>requires_self_demote_before_leave</code>); with device groups on (the default), core demotes a nonlast admin itself.</p>
<h3 id="marmotcancel_leave"><code>Marmot::cancel_leave</code></h3>
<p><strong>Current.</strong></p>
<p>Cancel this account's blocked leave, on this device only. A leave is blocked when the selected branch makes the account the group's last active admin, so no Commit can finish it; the chat keeps reading as leaving (<code>leave_request_pending</code>) with <code>leave_blocked</code> set, and hosts offer Cancel while <code>GroupManagementStateFfi::can_cancel_leave</code> holds. Cancel makes the chat joined again and the account can send. While the group is still settling, or in any other state, it returns <code>LeaveNotBlocked</code>; read the state again before offering Cancel. With device groups on, it leaves the shared Decline alone, so each linked device cancels its own leave.</p>
<h3 id="marmotdismiss_reinit_successor_notice"><code>Marmot::dismiss_reinit_successor_notice</code></h3>
<p><strong>Current.</strong></p>
<p>Dismiss the &quot;successor group not received&quot; notice of a reinitialized group, on this device. Offer it while <code>AppGroupRecordFfi::successor_status</code> is <code>NotReceived</code>; afterwards the group reads <code>Dismissed</code> and stays a read-only chat, which <code>delete_group_local</code> removes if the user wants it gone. Dismissing erases the group's resumption secret and unused <code>ReInit</code> offers now instead of at the abandonment deadline, so the successor can no longer be joined here and an ordinary invitation can bring the account back. Pass the reinitialized group's own id; a group that was not reinitialized is refused. Nothing is published.</p>
<h3 id="marmotforget_group_local"><code>Marmot::forget_group_local</code></h3>
<p><strong>Current.</strong></p>
<p>Reset a group on this account-device, without sending an MLS leave or disband. Erases local history and protocol state, cancels group work, and rejects old welcomes. A valid Welcome whose authenticated inner creation time is strictly newer than the reset's Unix-second cutoff can join the same group with fresh state. Equal-second invitations are rejected; receipt time and outer wrapper time do not establish freshness. Hosts should close the group's UI subscriptions and clear their media caches. Returns true when resetting, false when already awaiting a fresh Welcome.</p>
<h3 id="marmotdelete_group_local"><code>Marmot::delete_group_local</code></h3>
<p><strong>Current.</strong></p>
<p>Delete this group's local app data without performing an MLS leave. The caller should cancel any active UI subscriptions for the group before invoking the wipe. The runtime removes the active transport route, then transactionally drops the chat-list/account projection, plaintext app events, timeline rows, push-token rows, and cached encrypted-media epoch secrets. MLS/OpenMLS group state is left intact; a future fresh group delivery can recreate a local chat row. Returns true if any local rows or a live route were removed.</p>
<h3 id="marmotgroup_app_component"><code>Marmot::group_app_component</code></h3>
<p><strong>Current.</strong></p>
<p>Read one application-owned group component from local committed MLS state. <code>None</code> is absence; a record with empty <code>data</code> is present empty state. <code>component_id</code> must be at or above <code>APP_OWNED_APP_COMPONENT_ID_START</code> (<code>0xf000</code>), otherwise <code>InvalidAppComponent</code> is returned; use the typed profile, image, retention and policy APIs for protocol settings. The protocol registry allocates upward from <code>0x8001</code>, so an id picked merely because it is unassigned today can be taken by a later registry entry — applications allocate inside the application range instead, and version their own payloads. Reads are serialized through the account worker and may wait behind an in-flight mutation, so refresh after group events (including <code>EpochChanged</code> and convergence) and after local updates.</p>
<h3 id="marmotupdate_app_component"><code>Marmot::update_app_component</code></h3>
<p><strong>Current.</strong></p>
<p>Replace one optional application-owned component through an admin-authorized MLS commit. Ids below <code>APP_OWNED_APP_COMPONENT_ID_START</code> (<code>0xf000</code>), components the group requires, and <code>data</code> longer than <code>APP_COMPONENT_DATA_MAX_LEN</code> (4096 bytes) are rejected with <code>InvalidAppComponent</code>. Before staging, the engine rejects updates whose resulting application-owned state exceeds 32 entries or 8192 encoded bytes (including entry ids and TLS payload length prefixes). Replacements count once; empty values still occupy a slot. The value is re-encoded into the GroupContext of every later commit and into every Welcome, so this is a settings channel rather than a blob store. Empty <code>data</code> stores an empty payload; it does not remove the component. The value survives message expiry and reaches newly invited members in their Welcome without sharing earlier application-message history, and unsupported clients preserve the bytes without interpreting them. Publication and convergence semantics match other group mutations: handle publication uncertainty and <code>GroupChangeSuperseded</code> rather than assuming a local change wins every later concurrent commit. The runtime does not retry an application's desired value.</p>
<h3 id="marmotupdate_message_retention"><code>Marmot::update_message_retention</code></h3>
<p><strong>Current.</strong></p>
<p>Set the per-group disappearing-message retention, wrapping the engine's <code>update_message_retention</code>. <code>disappearing_message_secs</code> of <code>0</code> disables expiry; any positive value is the retention window in seconds. Thin passthrough over the already-public engine API (mdk#571).</p>
<h3 id="marmotacknowledge_group_catching_up"><code>Marmot::acknowledge_group_catching_up</code></h3>
<p><strong>Current.</strong></p>
<p>Call only after a group change failed with <code>GroupCatchingUp</code> and the user chose to continue anyway. The group may have moved past this device, so the change can split the group for everyone (mdk#2258). Records the acknowledgement for the group at the device's current epoch, then retry the original change. It admits exactly one change attempt and is consumed even if that attempt fails, so a different change asks again. It is not persisted, so a restarted app asks again too. Returns <code>false</code>, recording nothing, when the group is not actively catching up (including once automatic epoch-gap recovery has parked/been dismissed or reached its 24-hour cap). It is a separate call rather than a flag on every group-change method. Runs on the account worker; no network I/O.</p>
<h3 id="marmotacknowledge_group_commit_undelivered"><code>Marmot::acknowledge_group_commit_undelivered</code></h3>
<p><strong>Current.</strong></p>
<p>Call only after a group change failed with <code>GroupCommitUndelivered</code> and the user chose to continue anyway. A change of yours confirmed on its first relay acknowledgement but some group relays have not accepted it, or a group relay refused it for good, so members who read only those relays may not have it, or the new change built on it (mdk#2255, mdk#2333). Dismisses every relay refusal in the group for good: <code>group_commit_delivery</code> stops listing them and they no longer gate, across restarts too. It also records the acknowledgement for the changes owed or refused now; retry the original change. That admits exactly one change attempt and is consumed even if that attempt fails, so a different change asks again, and it is not persisted. A change that starts gating afterwards, such as a new refusal, asks again. Returns <code>false</code>, recording nothing, when no relay is owed or has refused a change of yours. Distinct from <code>acknowledge_group_catching_up</code>; a change can need both. Hosts can also call it from a &quot;dismiss&quot; action on the refusal warning. Runs on the account worker; no network I/O.</p>
<h3 id="marmotgroup_commit_delivery"><code>Marmot::group_commit_delivery</code></h3>
<p><strong>Current.</strong></p>
<p>Returns the group's oldest change of yours that a group relay refused, until the user acknowledges it, or else the oldest change some group relays have not accepted yet; <code>None</code> once no relay is owed a change of yours and every relay refusal has been acknowledged (mdk#2255, mdk#2333). <code>owed_relay_urls</code> lists the relays MDK is still retrying with the exact event; secondary catch-up retries for an already-confirmed change stop 24 hours after first acceptance so dead relays do not accumulate indefinitely. <code>refused_relays</code> lists the relays that refused the change for good, each with its <code>cause</code>: <code>TooLarge</code> (the relay's size answer, its known limit, or the 64 KiB commit floor at a relay of unknown limit; <code>size_class</code> when known) or <code>Rejected</code> (any other final answer). MDK will not deliver it there, and members who read only those relays may not have it; a refusal never says the relay lacks the change. Say, for example, &quot;relay X refused a change of yours: too large&quot;. <code>since</code> is when the first relay accepted the change, in Unix seconds. A newer change can be owed to other relays as well. Both are reported immediately, so use it to show the warning proactively. A refusal makes group changes fail with <code>GroupCommitUndelivered</code> at once, until acknowledged. With only owed relays, <code>Some</code> alone does not mean the next change fails: group changes fail only once <code>since</code> is two minutes old, because a healthy relay cut off at the first acknowledgement is retried after 30 seconds. What a host can offer: proceed (<code>acknowledge_group_commit_undelivered</code>), or ask an admin to change the group's relays. No event announces delivery completing, so poll while the indicator is visible. Local read on the account worker; no network I/O.</p>
<h3 id="marmotgroup_pending_commit"><code>Marmot::group_pending_commit</code></h3>
<p><strong>Current.</strong></p>
<p>Returns the group's own commit that has not confirmed yet, or <code>None</code> (mdk#2332). The group takes one commit at a time, so while this one is pending, group changes fail with <code>GroupCommitPending</code>, which wins over <code>GroupCatchingUp</code> and <code>GroupCommitUndelivered</code>; disbanding and an admin's leave are still accepted. Messages still send. The record names the commit by <code>commit_id_hex</code>, the change it carries by <code>intent_kind</code> (plus <code>queued_intent_id_hex</code> for a queued one; both absent for a commit MDK made on its own), and <code>first_attempt_at</code> (Unix seconds, absent before any attempt). <code>Sending</code> covers its first ten minutes, and any time no relay may hold it. <code>Stuck</code> means ten minutes have passed, some relay may hold it, and none has acknowledged it: MDK keeps resending it and reading it back, and never gives it up, because members may have seen it. <code>unconfirmed_relay_urls</code> may hold it without acknowledging, <code>owed_relay_urls</code> never received it, and <code>refused_relays</code> gave a final latest answer with its cause; a relay refusing a later attempt can stay unconfirmed from an earlier one. A pending commit ends by confirming, which no event announces, or by being given up, which <code>group_changes_not_delivered</code> reports for a change of yours. Poll while showing it. See <a href="__MARMOT_BASE__docs/native-apps.html#a-group-change-still-being-sent">A group change still being sent</a>. Local read on the account worker; no network I/O.</p>
<h3 id="marmotgroup_changes_not_delivered"><code>Marmot::group_changes_not_delivered</code></h3>
<p><strong>Current.</strong></p>
<p>Returns the group's changes of yours that were not applied, oldest first (mdk#2332). Each one's call answered <code>CompletionUnknown</code> (a direct change) or <code>AcceptedPending</code> (a queued one), and MDK later gave its commit up: no relay received it (<code>not_delivered</code>), it fits none of the group's relays (<code>event_too_large</code>), or every relay refused it (<code>refused</code>). Nothing reached members and MDK never sends it again; the user may make the change again. A record carries the group, the change's <code>intent_kind</code>, the <code>reason</code> and <code>at</code> (Unix seconds), and names the change only by <code>commit_id_hex</code> (plus <code>queued_intent_id_hex</code> for a queued one): a direct change's send result carries no id, so say which kind of change failed, in which group, and when. A record stays across restarts and later changes until <code>acknowledge_change_not_delivered</code>. <code>GroupChangeNotDelivered</code> and <code>QueuedIntentRefused</code> events only notify, so read this on start. A change rolled back inside its own call is that call's error and is never recorded, nor is one MDK makes on its own, nor a direct change staged by an earlier MDK release and given up after the upgrade: an empty list does not cover those. See <a href="__MARMOT_BASE__docs/native-apps.html#group-changes-that-were-not-applied">Group changes that were not applied</a>. Local read on the account worker; no network I/O.</p>
<h3 id="marmotacknowledge_change_not_delivered"><code>Marmot::acknowledge_change_not_delivered</code></h3>
<p><strong>Current.</strong></p>
<p>Delete one record of <code>group_changes_not_delivered</code> by its <code>commit_id_hex</code> once the user has seen it (mdk#2332). Returns <code>false</code>, changing nothing, when the group holds no such record, so a repeated call is harmless. A malformed id is an error. Nothing else clears a record except removing the group's local state. Local write on the account worker; no network I/O.</p>
<h3 id="marmotpending_welcome_deliveries"><code>Marmot::pending_welcome_deliveries</code></h3>
<p><strong>Current.</strong></p>
<p>Return the account's retained Welcome repair handles in oldest-first order after a locally canonical create or confirmed Add. This is a local account-worker read, not a new invitation or network retry. <code>size_class</code> explains an observed all-target refusal; earlier legacy exposure can be unknown after a crash or expired bookkeeping. Neither a present class nor None proves delivery or non-delivery; None means Unknown, including legacy rows or a later coarse legacy retry. A specific cause can disappear while the same debt remains. <code>recorded_at</code> is the local repair-index timestamp in Unix seconds, not proof that the recipient joined. The pending event stays once per process/Welcome; re-read this query for later causes. Use the matching regenerated bindings/native library. See <a href="__MARMOT_BASE__docs/native-apps.html#undelivered-welcomes">Welcome delivery and compatibility</a>.</p>
<h3 id="marmotinvite_deliveries"><code>Marmot::invite_deliveries</code></h3>
<p>Whether each of the account's invites reached the invited account's inbox relays (mdk#1706): one <code>InviteDeliveryFfi</code> per group and invited account, as its newest invite left it, for <code>group_id_hex</code> or every group when <code>None</code>. <code>RelayAccepted</code> means a relay stored the Welcome, not that the recipient received it or joined; an account reads <code>RelayAccepted</code> once any of its devices' Welcomes was stored, so show <code>accepted_device_count</code> of <code>device_count</code>. A local account-worker read of durable records: it answers after a restart and for a group not loaded yet, and sends nothing. <code>InviteDeliveryChanged</code> reports each change of state. Relays appear only as counts. A Welcome no relay acknowledged by its delivery deadline (7 days after it was staged with the invite, or its KeyPackage's expiry if sooner) reads <code>Undeliverable</code> with its latest attempt's problem, and is never sent again, whatever the device clock later reads. Only invites sent after this device upgraded are listed; an older Welcome stays in <code>pending_welcome_deliveries</code> until its delivery deadline. A Welcome whose deadline passes while the app is closed is announced once, on the next start, while its invite is still listed. Use the matching regenerated bindings/native library. See <a href="__MARMOT_BASE__docs/native-apps.html#invite-delivery">Invite delivery</a>.</p>
<h3 id="marmotgroup_recovery_status"><code>Marmot::group_recovery_status</code></h3>
<p><strong>Current.</strong></p>
<p>Re-read on GroupStateUpdated; display uncertainty separately from whether the user accepted the original invitation. <code>history_may_be_incomplete</code> and <code>history_notice_ids</code> report recovery parked on this group's own history; account-wide occurrences are listed only by <code>history_notices</code>, and each id can be passed to <code>dismiss_history_notice</code>.</p>
<h3 id="marmotconfirm_group_rejoin"><code>Marmot::confirm_group_rejoin</code></h3>
<p><strong>Current.</strong></p>
<p>Call only after explicit user consent to replace the active copy. Show the offer's authenticated inviter and pass its exact id and state token.</p>
<h3 id="marmotdecline_group_rejoin"><code>Marmot::decline_group_rejoin</code></h3>
<p><strong>Current.</strong></p>
<p>Decline a proposed recovery rejoin.</p>
<h3 id="marmotpending_external_tree_invites"><code>Marmot::pending_external_tree_invites</code></h3>
<p><strong>Current.</strong></p>
<p>List incoming invites whose external ratchet tree is hosted only outside the deployment's configured media servers (<code>new_group_media_endpoints</code>) and therefore await explicit user consent before any external host is contacted (<code>mdk#4312</code>). Each <code>PendingExternalTreeInviteFfi</code> carries <code>delivery_id_hex</code>, optional <code>transport_sender_hex</code> (<code>None</code> for identity-free post-quantum Welcomes), unverified group metadata (<code>unverified_group_id_hex</code>, <code>unverified_group_name</code>, <code>unverified_group_description</code>), deduplicated display-safe <code>external_hosts</code> (<code>ascii</code> and <code>unicode</code>; show both when they differ), <code>blob_size</code>, <code>received_at</code>, and <code>available_until</code>. Expired or blocked invites are pruned locally with no network I/O. Refresh on <code>MarmotEventFfi::PendingExternalTreeInvitesChanged</code>. Runs on the account worker.</p>
<h3 id="marmotaccept_external_tree_invite"><code>Marmot::accept_external_tree_invite</code></h3>
<p><strong>Current.</strong></p>
<p>Consent to download the external ratchet tree for <code>delivery_id_hex</code> from its external host(s) and complete the MLS Welcome ingest (<code>mdk#4312</code>). Call only after showing the user the invite's <code>external_hosts</code> and explaining that the group metadata cannot be MLS-authenticated until the fetch succeeds. Runs the Blossom fetch off the account worker under dial safety and download budgets; returns <code>ExternalTreeInviteAcceptOutcomeFfi</code> (<code>Joined</code>, <code>RejoinOfferCreated</code>, or <code>AlreadyProcessed</code>). On transient fetch failure, leaves the invite pending and retryable; on expiry, retires it and records an expired-invite notice.</p>
<h3 id="marmotdecline_external_tree_invite"><code>Marmot::decline_external_tree_invite</code></h3>
<p><strong>Current.</strong></p>
<p>Decline a consent-pending external ratchet-tree invite by <code>delivery_id_hex</code> without contacting any external host or consuming any KeyPackage (<code>mdk#4312</code>). Marks only the delivery wrapper rejected so relay resync does not re-surface the same delivery, and raises <code>MarmotEventFfi::PendingExternalTreeInvitesChanged</code>. Returns <code>true</code> if a pending invite was declined, <code>false</code> if none matched. Runs on the account worker.</p>
<h3 id="marmotaccept_group_invite"><code>Marmot::accept_group_invite</code></h3>
<p><strong>Current.</strong></p>
<p>Accept a pending group invitation.</p>
<h3 id="marmotdecline_group_invite"><code>Marmot::decline_group_invite</code></h3>
<p><strong>Current.</strong></p>
<p>Decline a pending group invitation. An invitee the invite made an admin gets <code>AdminCannotSelfRemove</code> until <code>self_demote_admin</code> (<code>requires_self_demote_before_leave</code>), unless device groups are on (the default).</p>
<h3 id="marmotupdate_group_profile"><code>Marmot::update_group_profile</code></h3>
<p><strong>Current.</strong></p>
<p>Update the group name and description.</p>
<h3 id="marmotupdate_group_image"><code>Marmot::update_group_image</code></h3>
<p><strong>Current.</strong></p>
<p>Encrypt and upload a group avatar to Blossom, then commit the <code>marmot.group.blossom.image.v1</code> component. <code>plaintext</code> must contain the encoded image bytes; MDK losslessly strips EXIF/XMP/IPTC/comment/trailing container metadata (retaining only a canonical non-default <code>Orientation</code> tag <code>2..=8</code> when present) before encryption. Use <code>clear_group_image</code> to remove an existing encrypted Blossom avatar.</p>
<h3 id="marmotclear_group_image"><code>Marmot::clear_group_image</code></h3>
<p><strong>Current.</strong></p>
<p>Clear the group's encrypted Blossom avatar by committing the absent <code>marmot.group.blossom.image.v1</code> component state.</p>
<h3 id="marmotdownload_group_blossom_image"><code>Marmot::download_group_blossom_image</code></h3>
<p><strong>Compatibility.</strong> Prefer avatar asset request/read for visible screen metadata.</p>
<p>Fetch and decrypt the group's encrypted Blossom avatar (<code>marmot.group.blossom.image.v1</code>) into raw image bytes (PNG/JPEG/…). Errors when the group has no Blossom image set. Presence and the content hash (for caching) are on <code>AppGroupRecordFfi::image_hash_hex</code>; when the group also carries a URL avatar, the URL takes precedence for rendering.</p>
<h3 id="marmotupdate_group_avatar_url"><code>Marmot::update_group_avatar_url</code></h3>
<p><strong>Current.</strong></p>
<p>Set (or clear, with <code>url = None</code>) the group's URL-based avatar (<code>marmot.group.avatar-url.v1</code>). The URL is validated (https-only, no localhost/private hosts) and normalized before it is committed.</p>
<h3 id="marmotreplace_encrypted_media_blob_endpoints"><code>Marmot::replace_encrypted_media_blob_endpoints</code></h3>
<p><strong>Current.</strong></p>
<p>Replace the group's encrypted-media default blob endpoints as a full <code>marmot.group.encrypted-media.v1</code> component update. Requires the caller to be an admin.</p>
<h3 id="marmotpromote_admin"><code>Marmot::promote_admin</code></h3>
<p><strong>Current.</strong></p>
<p>Grant admin rights to <code>member_ref</code> (npub or hex). Requires the caller to be an admin; publishes a group state update.</p>
<h3 id="marmotdemote_admin"><code>Marmot::demote_admin</code></h3>
<p><strong>Current.</strong></p>
<p>Revoke <code>member_ref</code>'s admin rights.</p>
<h3 id="marmotself_demote_admin"><code>Marmot::self_demote_admin</code></h3>
<p><strong>Current.</strong></p>
<p>Step down as an admin of <code>group_id_hex</code> (demote the active account).</p>
<h3 id="marmotinvite_members_detailed"><code>Marmot::invite_members_detailed</code></h3>
<p><strong>Current.</strong></p>
<p>Return the optional invitation summary and ordered member outcomes together with refreshed group details and management state. The snapshots remain available when the invitation is a no-op.</p>
<h3 id="marmotinvite_members_detailed_with_initial_admins"><code>Marmot::invite_members_detailed_with_initial_admins</code></h3>
<p><strong>Current.</strong></p>
<p>Return the same invitation result as <code>invite_members_with_initial_admins</code>, plus refreshed group details and management state, including when the invitation is a no-op.</p>
<h3 id="marmotremove_members_detailed"><code>Marmot::remove_members_detailed</code></h3>
<p><strong>Current.</strong></p>
<p>Remove selected members and return detailed operation outcome.</p>
<h3 id="marmotpromote_admin_detailed"><code>Marmot::promote_admin_detailed</code></h3>
<p><strong>Current.</strong></p>
<p>Promote selected members and return detailed operation outcome.</p>
<h3 id="marmotdemote_admin_detailed"><code>Marmot::demote_admin_detailed</code></h3>
<p><strong>Current.</strong></p>
<p>Demote selected administrators and return detailed operation outcome.</p>
<h3 id="marmotself_demote_admin_detailed"><code>Marmot::self_demote_admin_detailed</code></h3>
<p><strong>Current.</strong></p>
<p>Demote the current account and return detailed operation outcome.</p>
<h3 id="marmotgroup_mls_state"><code>Marmot::group_mls_state</code></h3>
<p><strong>Current.</strong></p>
<p>Current MLS state (<code>GroupLifecycleStateFfi</code>, epoch, member count, required components) for the conversation developer/debug view. <code>GroupLifecycleStateFfi::Reinitialized</code> denotes a superseded predecessor pending successor join or continuity stitch; hide the message composer whenever <code>AppGroupRecordFfi::reinitialized</code> is set or <code>lifecycle_state</code> is <code>GroupLifecycleStateFfi::Reinitialized</code>.</p>
<h3 id="marmotquarantined_groups"><code>Marmot::quarantined_groups</code></h3>
<p><strong>Current.</strong></p>
<p>Stored groups that failed session-open hydration and were skipped so the rest of the account could open (mdk#151 / #417). These groups are not in the live roster and otherwise vanish from the account with no explanation; surface them in a per-group recovery flow (mdk#426) distinct from healthy and archived groups, using <code>reason</code> to pick the per-reason guidance, and offer <code>Self::retry_hydrate_quarantined_group</code>.</p>
<h3 id="marmotretry_hydrate_quarantined_group"><code>Marmot::retry_hydrate_quarantined_group</code></h3>
<p><strong>Current.</strong></p>
<p>Re-attempt hydration of a single quarantined group (mdk#426).</p>
<h3 id="marmotset_group_archived"><code>Marmot::set_group_archived</code></h3>
<p><strong>Current.</strong></p>
<p>Flag a group archived (or restore it). Local-only projection state — it does not change membership or publish anything. The chats list filters archived groups unless <code>include_archived</code> is set.</p>
<h3 id="marmotgroup_maintenance_status"><code>Marmot::group_maintenance_status</code></h3>
<p><strong>Current.</strong></p>
<p>Inspect maintenance status for a group.</p>
<h3 id="marmotkey_package_maintenance_status"><code>Marmot::key_package_maintenance_status</code></h3>
<p><strong>Current.</strong></p>
<p>Inspect account KeyPackage maintenance status.</p>
<h3 id="marmotschedule_group_self_update"><code>Marmot::schedule_group_self_update</code></h3>
<p><strong>Current.</strong></p>
<p>Schedule a group self-update.</p>
<h3 id="marmotperiodic_maintenance_policy"><code>Marmot::periodic_maintenance_policy</code></h3>
<p><strong>Current.</strong></p>
<p>Read periodic maintenance policy.</p>
<h3 id="marmotset_periodic_maintenance_policy"><code>Marmot::set_periodic_maintenance_policy</code></h3>
<p><strong>Current.</strong></p>
<p>Set periodic maintenance policy.</p>
<h3 id="marmotpause_maintenance"><code>Marmot::pause_maintenance</code></h3>
<p><strong>Current.</strong></p>
<p>Pause maintenance for an account.</p>
<h3 id="marmotresume_maintenance"><code>Marmot::resume_maintenance</code></h3>
<p><strong>Current.</strong></p>
<p>Resume maintenance for an account.</p>
<h3 id="marmotrun_due_maintenance"><code>Marmot::run_due_maintenance</code></h3>
<p><strong>Current.</strong></p>
<p>Run due maintenance for an account.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/history_notice.rs&lt;/summary&gt;</p>
<h3 id="marmothistory_notices"><code>Marmot::history_notices</code></h3>
<p><strong>Current.</strong></p>
<p>List the account's &quot;history may be incomplete&quot; notices, oldest first. Each is one parked recovery occurrence: automatic recovery stopped retrying because it could not prove some history complete. <code>cause</code> picks the host's wording; <code>group_id_hex</code> names the affected group for a group-scoped occurrence (an epoch gap) and is <code>None</code> when the account's history as a whole may be incomplete (delivery or notification loss, incremental or explicit history). The list is local and durable, needs no network, and is cheap to re-read: refresh it on <code>MarmotEventFfi::HistoryNoticesChanged</code>. A group's own occurrences also appear in <code>group_recovery_status</code> as <code>history_may_be_incomplete</code> and <code>history_notice_ids</code>. Treat <code>notice_id</code> as opaque; it changes when new evidence re-arms recovery, so never store it as an identity of a group or account.</p>
<h3 id="marmotaccount_recovery_status"><code>Marmot::account_recovery_status</code></h3>
<p><strong>Current.</strong></p>
<p>Read the account's recovery in one call: <code>catching_up_group_ids_hex</code> lists the groups whose history is still being fetched (lowercase hex, sorted), <code>inbox_catching_up</code> says whether the inbox's is, and <code>notices</code> holds every notice exactly as <code>history_notices</code> lists them. Show the first two as &quot;catching up&quot; and the notices as &quot;history may be incomplete&quot;. It reads local state on the account worker, needs no network, and is cheap to re-read: refresh it on <code>MarmotEventFfi::RecoveryStatusChanged</code>. The recovery runner supplies the catching-up fields.</p>
<h3 id="marmotdismiss_history_notice"><code>Marmot::dismiss_history_notice</code></h3>
<p><strong>Current.</strong></p>
<p>Dismiss one notice after the user accepts that this history may be incomplete. The dismissal is durable and is recorded as its own outcome, never as recovered history. It retires exactly that occurrence; for delivery or notification loss the transport cursor may advance again once no loss recovery remains pending. Returns <code>false</code>, changing nothing, for a stale id (new evidence re-armed recovery, or it was already dismissed); re-read the list and show the current notices. A malformed id is <code>InvalidHex</code>. New loss, a higher missing epoch, a later startup comparison or a new explicit repair can raise a new notice with a new id. Runs on the account worker in order with other mutations; it performs no network I/O.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/linked_device.rs&lt;/summary&gt;</p>
<h3 id="marmotlinked_devices"><code>Marmot::linked_devices</code></h3>
<p><strong>Current.</strong></p>
<p>List this account's own devices for a Devices screen, from the roster of the device group this device trusts: this device first (<code>is_this_device</code>), then by <code>linked_at</code>. Every entry is this account's own device, never another account's, and it is read from local group state with no network I/O, so it is cheap to re-read. <code>slot_id_hex</code> is the device's KeyPackage slot and the handle later device actions take; <code>label</code>, <code>client</code> and <code>platform</code> are empty until set, and <code>linked_by_slot_id_hex</code> is <code>None</code> for the device that founded the group. <code>last_active_at</code> is when a heartbeat last showed a sibling running, in Unix seconds: each device sends one in the device group at most hourly while it runs, and each is dated when it was created or, if earlier, when this device read it. It is <code>None</code> for this device and for a sibling none of whose heartbeats has counted. <code>inactive</code> is this device's own judgement for showing the user, 30 days after the later of that and when this device first found the sibling in the roster; it is never set for this device, and <code>status</code> <code>Inactive</code> is the roster's separate mark. The list is empty until this device trusts a device group (a single-device account has none), once that group is terminal, and always unless the host turns device groups on. The device group's own events never reach hosts: refresh on <code>MarmotEventFfi::LinkedDevicesChanged</code>, which may fire with no visible change. A roster that cannot be read fails with <code>MarmotKitError::Runtime</code> (details <code>device group refused: roster_unavailable</code>). Runs on the account worker.</p>
<h3 id="marmotchat_history_imports"><code>Marmot::chat_history_imports</code></h3>
<p><strong>Current.</strong></p>
<p>List the held chats whose history from another of this account's devices is arriving or has arrived, for progress beside each chat after a link (&quot;Book club: history imported&quot;). <code>Receiving</code> means a delivery arrived and waits to be imported, as while its bundle is fetched from the chat's media server; <code>retrying</code> turns on once an attempt to get its bundle failed, and it is tried again later. <code>Imported</code> names the device the latest import came from (<code>device_slot_id_hex</code>, and <code>device_label</code>, its name now) and when, in Unix seconds. A chat with a delivery still waiting reads <code>Receiving</code> even after an earlier import. Only facts are listed: a chat with no history to bring sends nothing, so no chat ever waits for one, and a delivery that expired after a week leaves nothing behind. A delivery for a chat this device does not hold yet is left out until it joins, since a host cannot name that chat. Empty while device groups are off. Refresh on <code>MarmotEventFfi::ChatHistoryImportsChanged</code>, which fires whenever this answer changes: a delivery arriving, importing, first failing or going, imported rows pruned or deleted with their chat, a source device renamed or removed, or a chat joined after its delivery arrived. It also fires once each time the account's worker opens or reconnects. An empty <code>device_label</code> means &quot;another device&quot;. The same source names each imported row in <code>TimelineMessageRecordFfi.imported_from</code>: draw &quot;Imported from &lt;device&gt;&quot; where rows change from imported to live. Runs on the account worker, with no network I/O.</p>
<h3 id="marmotkey_package_refresh_overdue"><code>Marmot::key_package_refresh_overdue</code></h3>
<p><strong>Current.</strong></p>
<p>Whether this device's device group has held its KeyPackage refresh back for a week, so the app warns the user. While this device trusts a device group, each KeyPackage it publishes is first announced in its own roster entry; if the device group can't take that Commit, the old KeyPackage stays in the slot, and at 30 days inviters stop treating the device as fresh. True once the KeyPackage this device would publish is still unannounced and its slot's newest publication is a week old, or there is none. A routine refresh never shows, and neither does one that is announced but failing at the relays. Always false until this device trusts a device group, and unless the host turns device groups on. Re-read on <code>MarmotEventFfi::KeyPackageRefreshOverdueChanged</code>, which carries no device or group identities and may fire with no visible change. Reads local state with no network I/O; runs on the account worker.</p>
<h3 id="marmotrename_linked_device"><code>Marmot::rename_linked_device</code></h3>
<p><strong>Current.</strong></p>
<p>Rename one of this account's devices, this one included, by its <code>slot_id_hex</code> from <code>linked_devices</code>: one roster commit in the device group that sets only that device's label. The label is at most 64 bytes of UTF-8, and an empty label clears it. It is refused with <code>MarmotKitError::Runtime</code> (details <code>device group refused: &lt;reason&gt;</code>) and nothing sent unless the host turns device groups on (<code>roster_unsupported</code>), for a label that is too long (<code>label_too_long</code>), without a device group (<code>no_device_group</code>), for a slot the roster doesn't list (<code>unknown_device</code>), and while the device group has an earlier change of this device's in flight (<code>device_group_busy</code>, retry later). A rename whose commit loses a fork is made again on a later maintenance pass, unless another user edit of that device won; that one stands. Show the label <code>linked_devices</code> returns after <code>LinkedDevicesChanged</code>. Runs on the account worker.</p>
<h3 id="marmotupdate_linked_device_settings"><code>Marmot::update_linked_device_settings</code></h3>
<p><strong>Current.</strong></p>
<p>Patch the supplied settings of any linked device, this one included; <code>None</code> preserves the value from the current account-worker roster. Earlier lost label/settings edits recover first; a patch that still matches afterwards sends no new edit. Retry <code>device_group_busy</code> while one remains unsettled. Other refusals are <code>roster_unsupported</code>, <code>no_device_group</code>, <code>unknown_device</code> and <code>roster_unavailable</code>. A competing user edit wins as a whole; re-read <code>linked_devices</code> on <code>LinkedDevicesChanged</code>. Add-to-all permits the available linked-device Add flow and off never leaves joined chats. History affects future sibling Adds and remaining transfers owed, without retroactive backfill; keep is stored for inactivity removal and does not cancel explicit removal or sign-out. See the <a href="__MARMOT_BASE__docs/native-apps.html#linked-devices">shared contract</a>.</p>
<h3 id="marmotremove_linked_device"><code>Marmot::remove_linked_device</code></h3>
<p><strong>Current.</strong></p>
<p>Remove another of this account's devices, by its <code>slot_id_hex</code> from <code>linked_devices</code>: from the device group and from every chat, and delete its KeyPackage slot so inviters stop adding it. The decision is recorded at once and carried out as the device group allows, so a busy device group only delays it; <code>linked_devices</code> lists the device with <code>removal_pending</code> until the device group takes the removal, then no longer lists it. Chats that can't take a same-account removal keep the device; <code>removed_device_leftover_chats</code> counts them. It is refused with <code>MarmotKitError::Runtime</code> (details <code>device group refused: &lt;reason&gt;</code>) and nothing recorded unless the host turns device groups on (<code>roster_unsupported</code>), without a device group (<code>no_device_group</code>), for a slot the roster doesn't list (<code>unknown_device</code>), for this device (<code>this_device</code>: sign out instead), and for a device whose link may still fail (<code>device_link_pending</code>). Refresh on <code>LinkedDevicesChanged</code>. Runs on the account worker.</p>
<h3 id="marmotremoved_device_leftover_chats"><code>Marmot::removed_device_leftover_chats</code></h3>
<p><strong>Current.</strong></p>
<p>How many chats this device is in still hold a device this account no longer has, because the chat does not take a same-account removal. That device is one this account removed, or one its device group stopped listing, as after a failed link. A chat admin can remove it; show the count beside the device list so the user knows to ask. Zero until this device trusts a device group, and always zero unless the host turns device groups on. It is not evented: read it when showing the device list. Runs on the account worker.</p>
<h3 id="marmotchats_closed_to_linked_devices"><code>Marmot::chats_closed_to_linked_devices</code></h3>
<p><strong>Current.</strong></p>
<p>The chats this device is in that can't take any device of this account, each with its <code>group_id_hex</code>, <code>reason</code> and <code>activation</code>: <code>AccountDevicesOff</code> (the chat doesn't require <code>marmot.group.account-devices.v1</code>; <code>activation</code> is the <code>activation</code> of the chat's <code>account_devices_activation</code> answer, so <code>Eligible</code> means this account can turn it on, <code>NotAdmin</code> that it waits on an admin, and the other reasons what it waits on), <code>ChatRelays</code> (it names no relays a sibling Welcome can carry) or <code>DeviceLimitReached</code> (it already holds this account's limit of 20 leaves; removing a device frees one). <code>activation</code> is <code>AlreadyEnabled</code> for the last two. Once a link this device approved is made, MDK adds the new device to this device's other chats by itself when its &quot;add to all my chats&quot; setting is on, for a week after the link; these chats are passed over, and both devices' link progress counts them as <code>closed</code>. A chat that can take this account's devices but whose requirements the new device's KeyPackages don't meet is passed over and not listed, so an empty list does not mean the new device reaches every chat. Group the list beside the device list, as &quot;N chats can't add your other devices&quot;. Empty until this device trusts a device group, and always empty unless the host turns device groups on. It is not evented: read it when showing the device list. Runs on the account worker.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/device_security.rs&lt;/summary&gt;</p>
<h3 id="marmotdevice_security_status"><code>Marmot::device_security_status</code></h3>
<p><strong>Current.</strong></p>
<p>What a device-group security screen shows, so a user can check by eye that every device of the account ended on the same post-quantum setup after linking. <code>device_group</code> is the device group this device trusts: its <code>group_id_hex</code>, MLS <code>ciphersuite</code> (<code>0x0001</code> classical, <code>0x0020</code> post-quantum) with <code>post_quantum</code>, the <code>required_app_components</code> every member must support, ascending, and one <code>DeviceGroupDeviceKeyFfi</code> per roster device (<code>slot_id_hex</code> as <code>linked_devices</code> names it, <code>is_this_device</code>, and <code>account_pq_key_hash_hex</code>, the account post-quantum key in that device's leaf, verified against the leaf, or <code>None</code> while the device has no leaf tagged with its slot or its leaf carries no valid proof). It is <code>None</code> until this device trusts a device group, and always unless the host turns device groups on. <code>account_pq_key_hash_hex</code> is the key this device's own proofs carry, for the device group's ciphersuite when it has one. <code>key_package_slots</code> has one <code>KeyPackageSlotStatusFfi</code> per configured ciphersuite, the primary (<code>0x0001</code>) slot first: <code>slot_id_hex</code> (<code>None</code> until the slot exists), <code>published</code> (a relay accepted its current KeyPackage and the slot was not withdrawn since) with that event's <code>event_id_hex</code> and <code>published_at</code>, <code>replacement_pending</code>, and the account key the current KeyPackage carries. Every key is shown as its SHA-256, 64 lowercase hex characters, the form <code>peer_pq_key_alerts</code> uses; show a short prefix for comparison by eye. Nothing secret is read or returned. A roster that cannot be read fails with <code>MarmotKitError::Runtime</code> (details <code>device group refused: roster_unavailable</code>). Reads local state with no network I/O; refresh on <code>LinkedDevicesChanged</code>, otherwise not evented. Runs on the account worker.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/media.rs&lt;/summary&gt;</p>
<h3 id="parse_media_imeta_tag"><code>parse_media_imeta_tag</code></h3>
<p><strong>Current free function.</strong> Generated Swift/Kotlin name: <code>parseMediaImetaTag</code>.</p>
<p>Parse one authenticated encrypted-media <code>imeta</code> tag using MDK's frozen V1 or current V2 validation rules.</p>
<h3 id="marmotbuild_media_imeta_tag"><code>Marmot::build_media_imeta_tag</code></h3>
<p><strong>Current.</strong></p>
<p>Build one outbound encrypted-media <code>imeta</code> tag without publishing it.</p>
<h3 id="marmotsend_media_attachments"><code>Marmot::send_media_attachments</code></h3>
<p><strong>Current.</strong></p>
<p>Send already-uploaded encrypted media attachments as a kind-9 chat carrying ordered NIP-92 <code>imeta</code> tags. Preserve each upload's local <code>source_epoch_identity</code>; missing provenance or a changed upload branch requires a fresh upload.</p>
<h3 id="marmotsend_tagged_media"><code>Marmot::send_tagged_media</code></h3>
<p><strong>Current.</strong></p>
<p><code>send_media_attachments</code> plus application tags on the same kind-9. For NIP-30 custom emoji, upload the image with <code>upload_media(send = false)</code>, then send its reference with an <code>[&quot;emoji&quot;, shortcode, reference.locators[0].value]</code> tag; receivers match the tag URL to the <code>imeta</code> locator and render that attachment inline. Preserve the returned reference's <code>source_epoch_identity</code>: sending requires the upload's exact branch, not only its epoch number. Missing provenance requires a fresh upload. Same tag limits as <code>send_tagged_text</code>. <code>upload_media</code> with <code>MediaUploadRequestFfi.message_tags</code> and <code>send = true</code> is the one-call equivalent.</p>
<h3 id="marmotsend_media_reference"><code>Marmot::send_media_reference</code></h3>
<p><strong>Current.</strong></p>
<p>Backward-compatible single-attachment send helper. Prefer <code>send_media_attachments</code> for new callers so one chat can carry ordered mixed media attachments.</p>
<h3 id="marmotupload_media"><code>Marmot::upload_media</code></h3>
<p><strong>Current.</strong></p>
<p>Encrypt plaintext attachments, upload the ciphertext blobs, and optionally send the resulting media references into the group. Upload references include local <code>source_epoch_identity</code>; preserve it unchanged when saving or sending them. Each body is first kept in the account's encrypted media store, so the sender reads its own attachments locally once the message is confirmed; a body the disk cannot hold beyond the attachment policy's <code>disk_reserve</code> fails with <code>StorageFull</code> before anything is uploaded.</p>
<p>MDK signs each ciphertext's Blossom upload with a fresh key, not the Nostr account key. Server fallback reuses that upload key for the same ciphertext. If no server accepts the upload key, the upload fails without asking the account to sign.</p>
<p>For JPEG, PNG/APNG, WebP, and GIF attachments (detected from magic bytes), MDK losslessly strips EXIF, XMP, IPTC, comments, embedded thumbnails, and trailing container bytes before staging and encryption (retaining only a canonical non-default <code>Orientation</code> tag <code>2..=8</code> when present) and fails closed if a supported image container is malformed. Other file types (such as PDF, video, audio, or HEIC/AVIF) pass through unchanged.</p>
<p>When the group has moved to another epoch or branch by the time an upload finishes, every upload call encrypts the stored bodies again at the current epoch and uploads them again, up to twice, before it returns or sends, under the same server rules as its first upload. A commit still held in convergence when the upload finishes is not seen then: admission can apply it and fail the same call with <code>MediaReferenceStaleEpoch</code>. When a ReInit replaced the group while the upload was in flight and this device has joined the successor, the bodies are encrypted again for the successor at its current epoch, and the returned references and a sent message belong to the successor (mdk#4194). Each re-upload leaves the superseded blob on the server. If the group keeps moving through both re-uploads, the call fails with <code>MediaReferenceStaleEpoch</code> and releases the stored bodies; with <code>send = false</code> that error now comes from the upload call itself. <code>processed_bytes</code> keeps its maximum through a re-upload. Byte uploads (<code>upload_media</code> and its client-token form) allow up to 48 minutes for the outer worker-response wait (<code>AccountWorkerResponseTimedOut</code>) so up to two re-uploads fit within the deadline; waiting for a media admission slot keeps the 16-minute bound.</p>
<h3 id="marmotupload_media_files"><code>Marmot::upload_media_files</code></h3>
<p><strong>Current.</strong> <strong>C:</strong> <code>marmot_upload_media_files</code>.</p>
<p>File-backed <code>upload_media</code> for large attachments. Each <code>source_path</code> (a regular file, not a symlink; <code>expected_size</code> must match when set, and the file must not change while it is read) is copied into the account's encrypted media store with 64 KiB buffers before the first PUT, so plaintext never crosses the FFI as a byte array. A source the disk cannot hold beyond the attachment policy's <code>disk_reserve</code> fails with <code>StorageFull</code> before anything is uploaded. The ciphertext is never written to disk: one pass over the stored copy computes its digest, and each PUT streams it again. Ordered server fallback re-sends identical ciphertext from offset 0; a server whose descriptor omits or mismatches <code>sha256</code>/<code>size</code> fails over. The batch ciphertext ceiling is <code>max_file_media_ciphertext_bytes()</code>, including each 16-byte AEAD tag. The stored copy becomes the sender's local attachment once the message is confirmed; no retention budget applies. Explicit large acquisitions stream ciphertext into private files and authenticate it before bounded local publication; resumable ciphertext checkpoints never grant readable plaintext. Legacy array APIs retain their smaller bounds. <code>control</code> reports monotonic <code>processed_bytes</code> and cancels preparation, transfer and fallback. There is no dedicated cancellation error variant: after an error, <code>control.is_cancelled()</code> is set when the host cancelled (<code>InvalidMediaReference</code>, detail <code>media transfer cancelled</code>) or when the upload was dropped in flight because the account worker stopped (<code>TransportClosed</code>); a failed upload does not set it. A failed or cancelled upload deletes its stored copies before returning; after a crash, the account worker's media sweep removes copies no upload owns, and an upload that is never sent expires after seven days. <code>processed_bytes</code> covers the copy, the digest pass and the transfer.</p>
<p>File-backed uploads have no fixed worker-response timeout; per-endpoint network deadlines still apply. A commit during the upload is handled as <code>upload_media</code> describes. Cancellation observed before message admission starts prevents publication. Admission is not interruptible once started, including while durable acceptance is pending.</p>
<h3 id="marmotupload_message_draft_attachments"><code>Marmot::upload_message_draft_attachments</code></h3>
<p><strong>Current.</strong> <strong>C:</strong> <code>marmot_upload_message_draft_attachments</code>.</p>
<p><code>upload_media_files</code> for a draft's own attachments: encrypts and uploads the attachments <code>attachment_ids</code> names (1..=64 distinct ids, in that order) from the copies the draft holds, inline or file-backed, so the host never re-reads or re-sends large bodies. Upload only: pass the returned references, in order, to <code>send_message_draft</code> with the same revision; they carry the draft's descriptors and the staged bodies' <code>plaintext_sha256</code>, and durable acceptance clears the draft, releasing its files. <code>revision</code> must be current when the bodies are read. <code>blossom_server</code> overrides the group's endpoints. Progress, cancellation, the batch bound, <code>StorageFull</code> and server fallback are as for <code>upload_media_files</code>; the draft and its files are untouched by the upload.</p>
<h3 id="marmotdownload_media"><code>Marmot::download_media</code></h3>
<p><strong>Compatibility.</strong> Prefer retained local access plus transfer controls for received chat media. Explicit one-shot fetch remains supported.</p>
<p>Fetch an encrypted media blob and decrypt it using the group's encrypted media component secret. The result's <code>verification</code> says what the returned bytes really are, as for a local asset.
Pass the id of the message that carries the reference. MDK checks its sender against the block list right before the
fetch starts: while the account blocks the sender it fetches nothing and fails with <code>HeldForBlockedAccount</code>, which a
host shows as a placeholder rather than an error. A message whose tags do not carry the reference is refused as
<code>MediaUnfetchable</code>. A fetch already running when the block lands may finish. A message no hop of the chat stores is
<code>MediaUnfetchable</code>.</p>
<h3 id="marmotlist_media"><code>Marmot::list_media</code></h3>
<p><strong>Compatibility.</strong> Prefer attachment_history_page/version for new media-library screens.</p>
<p>Typed media references projected from group message history. Host apps can pass a returned <code>reference</code> back to <code>download_media</code>.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/message.rs&lt;/summary&gt;</p>
<h3 id="marmotsend_text"><code>Marmot::send_text</code></h3>
<p><strong>Current.</strong></p>
<p>Send a plain UTF-8 text message. Structured payloads (reactions, replies, deletes, media) go through dedicated methods.</p>
<h3 id="marmotsend_tagged_text"><code>Marmot::send_tagged_text</code></h3>
<p><strong>Current.</strong></p>
<p>Send <code>send_text</code> content plus application tags on the same kind-9, e.g. NIP-30 <code>[&quot;emoji&quot;, shortcode, url]</code>. At most 64 tags and 16 KiB of tag values; <code>imeta</code> rows are rejected, and <code>e</code>/<code>q</code> rows need a non-empty target. Name custom emoji images through <code>send_tagged_media</code> instead: an <code>emoji</code> URL alone is not a decryptable Marmot media reference.</p>
<h3 id="marmotsend_tagged_sticker"><code>Marmot::send_tagged_sticker</code></h3>
<p><strong>Current.</strong></p>
<p>Send an authorized exact sticker reference with reply <code>e</code>, NIP-22 <code>E</code>/<code>K</code>/<code>P</code>, or effect tags on the same kind-9 message. Rejects <code>imeta</code> and extra <code>sticker</code> rows. Context is bounded to 64 tags and 16 KiB of tag values. Native sticker authorization and normal send admission still apply; this does not upload media. <code>send_sticker</code> keeps its existing signature and sends without context.</p>
<h3 id="marmotsend_sticker"><code>Marmot::send_sticker</code></h3>
<p><strong>Current.</strong></p>
<p>Sends a kind-9 message carrying one exact sticker reference. The account must already have that reference in its projection, so a host cannot send an arbitrary URL.</p>
<h3 id="marmotretry_group_convergence"><code>Marmot::retry_group_convergence</code></h3>
<p><strong>Current.</strong></p>
<p>Re-attempt publishing a group's pending (committed-but-undelivered) commit(s) without minting a new event.</p>
<h3 id="marmotreact_to_message"><code>Marmot::react_to_message</code></h3>
<p><strong>Current.</strong></p>
<p>React to <code>target_message_id</code> with <code>emoji</code> (an &quot;add&quot; reaction).</p>
<h3 id="marmotreact_with_media"><code>Marmot::react_with_media</code></h3>
<p><strong>Current.</strong></p>
<p>React with a custom emoji image. <code>emoji</code> is the reaction content (e.g. <code>:shortcode:</code>), <code>attachments</code> are already-uploaded references emitted as <code>imeta</code> on the kind-7, and <code>tags</code> name them (NIP-30 <code>[&quot;emoji&quot;, shortcode, url]</code>). The reaction retains its media epoch secret like a chat, so the image stays decryptable after the group advances. Preserve the returned reference's <code>source_epoch_identity</code>; missing provenance or a changed upload branch requires a fresh upload. Same tag limits as <code>send_tagged_text</code>; repeating an existing reaction with the same content is a no-op.</p>
<h3 id="marmotunreact_from_message"><code>Marmot::unreact_from_message</code></h3>
<p><strong>Current.</strong></p>
<p>Remove all of this account's active reactions from <code>target_message_id</code>.</p>
<h3 id="marmotunreact_from_message_matching"><code>Marmot::unreact_from_message_matching</code></h3>
<p><strong>Current.</strong></p>
<p>Remove every locally observed active reaction event by the account whose content
exactly matches <code>emoji</code>, including duplicate events from its other devices.
Other emoji and other accounts' reactions remain. <code>ReactionNotFound</code> means the
local projection has no match; refresh authoritative state before treating
absence as an idempotent convergence outcome. It does not establish that other
devices or pending deliveries have caught up. An admitted runtime command may
finish after cancellation, so refresh before retrying.</p>
<h3 id="marmotreply_to_message"><code>Marmot::reply_to_message</code></h3>
<p><strong>Current.</strong></p>
<p>Send <code>text</code> as a reply that quotes <code>target_message_id</code>.</p>
<h3 id="marmotsend_thread_message"><code>Marmot::send_thread_message</code></h3>
<p><strong>Current.</strong></p>
<p>Send a NIP-22 thread message (kind 1111) that answers <code>parent_message_id</code>: text, already-uploaded attachments (keep each upload's <code>source_epoch_identity</code>), or both, plus application tags such as NIP-30 <code>emoji</code>. MDK finds the parent's thread in this device's timeline and builds the <code>E</code>/<code>K</code>/<code>P</code> root and <code>e</code>/<code>k</code> parent tags; <code>tags</code> must not carry those, or <code>imeta</code>. The parent must be stored and not deleted. Use it only from a thread view. A client without one answers any message, a thread message included, with <code>reply_to_message</code> (kind 9). Rows expose the result as <code>thread</code> and <code>reply_to_message_id_hex</code>; see <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/docs/marmot-architecture/overview/thread-messages.md">the thread-message contract</a>.</p>
<h3 id="marmotdelete_message"><code>Marmot::delete_message</code></h3>
<p><strong>Current.</strong></p>
<p>Mark <code>target_message_id</code> deleted for the whole group. This is a tombstone — the original stays in everyone's store; clients render a &quot;message deleted&quot; placeholder.</p>
<h3 id="marmotdiscard_failed_send"><code>Marmot::discard_failed_send</code></h3>
<p><strong>Current.</strong></p>
<p>Remove a failed own send from this device without publishing anything. Offer it, instead of <code>delete_message</code>, on a row whose <code>invalidation_status</code> is <code>local_publish_failed</code>: a delete would tell the group about a message nobody received. <code>Discarded</code> securely deletes the row, its edits and its media references, and timeline subscribers receive the row's removal with reason <code>Cleared</code>; purge <code>media_ciphertext_sha256</code> from any decrypted-media cache. <code>erasure_pending</code> means secure WAL truncation is still owed; the next secure delete in the group retries it. <code>StillSending</code> means the group has a send the engine may still publish, which could be this one, so nothing changed: keep the row and offer the action again later. <code>NotFailedSend</code> means the row was delivered, is still pending, was confirmed by a peer's reaction, or is already gone.</p>
<h3 id="marmotsecure_delete_expired"><code>Marmot::secure_delete_expired</code></h3>
<p><strong>Current.</strong></p>
<p>Securely scrub and prune expired disappearing-message plaintext for a group according to its active retention component. The media hash list identifies pruned encrypted-media blobs so host apps can purge their own decrypted-media disk caches keyed by ciphertext hash.</p>
<h3 id="marmotsweep_expired_retention"><code>Marmot::sweep_expired_retention</code></h3>
<p><strong>Current.</strong></p>
<p>Run the engine-owned disappearing-message sweep for one account using the supplied Unix wall-clock time in milliseconds. Each group reports pruning, a fail-closed deferral, or a privacy-safe failure category.</p>
<h3 id="marmotnext_retention_sweep_due"><code>Marmot::next_retention_sweep_due</code></h3>
<p><strong>Current.</strong></p>
<p>When <code>sweep_expired_retention</code> next has work to do for one account, given the supplied Unix wall-clock time in milliseconds, so a host can schedule its background sweep instead of waking on a fixed timer. <code>due_at_ms</code> is the first moment a sweep could prune something: the earliest pinned expiry plus the sweep's clock-skew tolerance, whatever the group's policy is today and whether or not the group is visible. It is at or before <code>now_ms</code> when a sweep would prune now, and <code>None</code> when nothing will expire. The sweep may still defer a group at that moment, for a newer row inside the tolerance or an unread one.</p>
<p>Expired rows the sweep defers as unread have no deadline of their own and are left out: they wait for the account to read them, or for their sender to be blocked. Ask again after anything that can add or free an expiry: a sweep, a sync, sending or recording a message, a retention change, marking messages read, or a block-list change.</p>
<p>Schedule defensively. A sweep whose prune fails (<code>RetentionSweepStatusFfi::Failed</code>) leaves its rows, so the answer stays due now: back off between such sweeps rather than sweeping again at once. A due time can also find nothing to prune, when a newer row inside the tolerance or an unread row defers the group, so keep a minimum gap between wakes. If this call itself fails, fall back to a timer.</p>
<h3 id="marmotedit_message"><code>Marmot::edit_message</code></h3>
<p><strong>Current.</strong></p>
<p>Edit <code>target_message_id</code> by publishing a kind-1009 event that references it and carries the replacement plaintext in <code>content</code>. Recipients honour the edit only when its authenticated author matches the target's author; MDK ignores mismatched edits. It returns <code>InvalidEditTarget</code>, publishing nothing, unless the target is an available chat message this account sent. Competing edits resolve by <code>created_at</code>, then the larger event id.</p>
<h3 id="marmotsend_custom_event"><code>Marmot::send_custom_event</code></h3>
<p><strong>Current.</strong></p>
<p>Send an app-defined event with an arbitrary non-reserved kind. <code>tags</code> and <code>content</code> pass through verbatim; kinds MDK owns (chat, reaction, edit, delete, agent, group system, push token, device group: 457, 458, 459, 460, 461, 473, 475, 476) are rejected so an app cannot forge protocol events. Custom events appear in the timeline as standalone rows and can be fetched via <code>Marmot::messages</code> with a <code>kinds</code> filter.</p>
<h3 id="marmotcreate_tagged_poll"><code>Marmot::create_tagged_poll</code></h3>
<p><strong>Current.</strong></p>
<p>Create the same encrypted NIP-88 poll as <code>create_poll</code>, adding reply <code>e</code>, NIP-22 <code>E</code>/<code>K</code>/<code>P</code>, or effect context on the same event. Rejects <code>imeta</code>, <code>option</code>, <code>polltype</code>, <code>endsAt</code>, and <code>response</code> context rows. Generated poll tags plus context must total at most 32; context also follows the tagged-text bounds of 64 tags and 16 KiB of values. Poll replies project the same reply target and preview as chat messages. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/POLLS.md">Polls</a> for question, option, deadline and vote semantics. The original <code>create_poll</code> remains available without context.</p>
<h3 id="marmotcreate_poll"><code>Marmot::create_poll</code></h3>
<p><strong>Current.</strong> Typed API for an encrypted NIP-88 group poll; do not build kinds 1068/1018 through <code>send_custom_event</code>.</p>
<p>Pass two through ten option labels and an optional Unix-seconds deadline no more than 30 days after creation. MDK
validates bounded display text, assigns stable option ids in display order, and exposes results through the timeline
poll projection. Creation follows MDK's canonical conversation classification: named two-member conversations are
groups, while unnamed two-member conversations are direct. Polls are neither anonymous nor election-grade. See
<a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/POLLS.md">Polls</a>.</p>
<h3 id="marmotcast_poll_vote"><code>Marmot::cast_poll_vote</code></h3>
<p><strong>Current.</strong> Use for a complete replacement selection on an existing encrypted group poll.</p>
<p>The poll must already be a valid local timeline row in this group and remain open. Pass one option id for single choice
or one through ten unique ids for multiple choice; use the ids from <code>TimelineMessageRecordFfi.poll</code>, not option labels.
To clear the last selection, use <code>withdraw_poll_vote</code>. MDK checks the deadline against the response event's timestamp
at send time. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/POLLS.md">Polls</a>.</p>
<h3 id="marmotwithdraw_poll_vote"><code>Marmot::withdraw_poll_vote</code></h3>
<p>Clear this account's selection in an open single-choice or multiple-choice poll. Pass the poll event id from the same
group's timeline. The call sends an encrypted response and rejects a closed poll. Once the withdrawal takes effect,
the account is absent from <code>poll_votes</code> and can vote again while the poll remains open. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/POLLS.md">Polls</a> for
mixed-version behavior.</p>
<h3 id="marmotmessage_reactions"><code>Marmot::message_reactions</code></h3>
<p>Read every effective user/emoji pair for an exact account/group/message. Use for reaction details, because conversation references contain only a bounded preview. Returns one local snapshot, ordered by timestamp/sender/emoji, with duplicate events collapsed to the latest pair. Blocked reactors and hidden, deleted, invalidated or retention-pruned targets are excluded. Run off the UI thread, refresh on installed conversation revisions, and discard results when the owning screen closes. No network work, localization or durable client cache is involved; records are caller-owned. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/CONVERSATION-WINDOW.md#complete-reaction-details">conversation details</a>.</p>
<h3 id="marmotpoll_votes"><code>Marmot::poll_votes</code></h3>
<p><strong>Current.</strong> Use for a &quot;View votes&quot; sheet that lists who chose each option.</p>
<p>Returns one page of each voter's effective selection, resolved by the same rules as <code>TimelineMessageRecordFfi.poll</code>:
all pages together hold <code>participants</code> entries whose selections sum to each option's <code>votes</code>. Polls are not anonymous;
every member can already read each response and its sender. Blocked voters stay listed because the shared tally still
counts them; mark them with the account's block list. A missing, deleted, hidden, or non-poll row returns an empty
page. Votes are ordered by <code>(voted_at, voter_account_id_hex)</code>. Omit both cursor fields for the first page, then pass the
last vote's <code>voted_at</code> and <code>voter_account_id_hex</code> while <code>has_more_after</code> is true. <code>limit</code> is 1..=100 because retained
votes from former members are not bounded by the current group size. Re-read from the start when the poll row is
reprojected, and run this synchronous query off the UI thread. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/POLLS.md">Polls</a>.</p>
<h3 id="marmotmessages"><code>Marmot::messages</code></h3>
<p><strong>Lower-level.</strong> Raw stored messages; complete conversation screens use open_conversation_window.</p>
<p>Initial history fetch for a group (or, when <code>group_id_hex</code> is None, the account-wide tail). Used to populate the conversation view before the subscription stream takes over.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/moderation.rs&lt;/summary&gt;</p>
<h3 id="marmotreport_message"><code>Marmot::report_message</code></h3>
<p><strong>Current.</strong></p>
<p>Publish a report with a typed reason and explanation for a target message.</p>
<h3 id="marmotdismiss_reports"><code>Marmot::dismiss_reports</code></h3>
<p><strong>Current.</strong></p>
<p>Publish an admin dismissal label for selected reports.</p>
<h3 id="marmotcontent_reports"><code>Marmot::content_reports</code></h3>
<p><strong>Current.</strong></p>
<p>Read a bounded page of reports with per-report dismissal state.</p>
<h3 id="marmotreported_message"><code>Marmot::reported_message</code></h3>
<p><strong>Current.</strong></p>
<p>Read the report target through deletion-masked timeline presentation.</p>
<h3 id="marmotreport_dismissals"><code>Marmot::report_dismissals</code></h3>
<p><strong>Current.</strong></p>
<p>Read a bounded page of dismissal labels.</p>
<h3 id="marmotsubmit_moderation_report"><code>Marmot::submit_moderation_report</code></h3>
<p><strong>Current.</strong></p>
<p>Privately report a user to the deployment's moderation team: a NIP-56 kind-1984 report about <code>reported_pubkey</code> (hex or <code>npub</code>), sealed by the account key and gift-wrapped per NIP-59 to the configured reports key, published only to the configured relays. It carries the reported key, the NIP-56 type mapped from <code>reason</code>, the deployment's <code>report</code> label and the trimmed explanation (at most 1,000 characters; empty is omitted), with a NIP-59-randomized <code>created_at</code> timestamp; it never carries message content, message ids, group ids, relay metadata or whether the reporter also blocked the account. Additive to <code>report_message</code>, which stays the in-group path and is unchanged; &quot;Block and Report&quot; still calls <code>block_user</code> separately. <code>Published</code>, <code>AcceptedPending</code> and <code>CompletionUnknown</code> follow send summaries: the two retained states are queued, retried on catch-up and must not be resubmitted. A repeat of the same reported key and reason within 10 minutes returns the existing outcome regardless of <code>origin</code>. Typed errors: <code>ModerationReportingNotConfigured</code>, <code>InvalidReportedPublicKey</code>, <code>CannotReportSelf</code>, <code>ModerationReportRateLimited</code> (20 per account per hour). Sign-out and wipe delete the account's queued reports. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/docs/marmot-architecture/moderation-reports.md">moderation reports</a>.</p>
<h3 id="marmotmoderation_reporting_available"><code>Marmot::moderation_reporting_available</code></h3>
<p><strong>Current.</strong></p>
<p>True when a valid moderation-report destination is installed (from <code>MarmotOptions.moderation_report_config</code> or <code>configure_moderation_reporting</code>). Gate the report-to-operator affordance on it.</p>
<h3 id="marmotconfigure_moderation_reporting"><code>Marmot::configure_moderation_reporting</code></h3>
<p><strong>Current.</strong></p>
<p>Install (<code>Some</code>) or clear (<code>None</code>) the moderation-report destination at runtime and learn why one was rejected. The recipient is 64-character hex or <code>npub</code>; every relay must pass the relay safety policy. One bad entry rejects the whole destination with <code>InvalidModerationReportConfig</code> and leaves reporting unconfigured; nothing is partially applied. Prefer <code>MarmotOptions.moderation_report_config</code> set per build flavor so production and staging never mix.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/notification.rs&lt;/summary&gt;</p>
<h3 id="marmotnotification_settings"><code>Marmot::notification_settings</code></h3>
<p><strong>Current.</strong></p>
<p>Read account notification settings.</p>
<h3 id="marmotset_local_notifications_enabled"><code>Marmot::set_local_notifications_enabled</code></h3>
<p><strong>Current.</strong></p>
<p>Set local notification generation preference.</p>
<h3 id="marmotset_native_push_enabled"><code>Marmot::set_native_push_enabled</code></h3>
<p><strong>Current.</strong></p>
<p>Set native push preference.</p>
<h3 id="marmotcatch_up_accounts"><code>Marmot::catch_up_accounts</code></h3>
<p><strong>Current.</strong></p>
<p>Run bounded account catch-up work.</p>
<h3 id="marmotnotify_connectivity_restored"><code>Marmot::notify_connectivity_restored</code></h3>
<p><strong>Current.</strong></p>
<p>Interrupt retry backoff for durable outbound work after the host has observed usable connectivity. This is a scheduling signal only; it does not recreate application events or weaken exact-replay guarantees.</p>
<h3 id="marmotcollect_notifications_after_wake"><code>Marmot::collect_notifications_after_wake</code></h3>
<p><strong>Current.</strong></p>
<p>Collect notifications after bounded wake/catch-up processing.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/onboarding.rs&lt;/summary&gt;</p>
<h3 id="onboardingsubscriptionsnapshot"><code>OnboardingSubscription::snapshot</code></h3>
<p><strong>Current.</strong></p>
<p>Read the initial/current snapshot for this handle; follow its feature contract for one-shot versus repeatable reads.</p>
<p>Each finding preserves typed context, check purpose/outcome, declared capability,
allowed finding actions, and optional original observation revision. Keep rows
with the same endpoint separate. See the <a href="__MARMOT_BASE__docs/native-apps.html#interactive-account-onboarding">evidence limits</a>;
<code>InspectionCompleted</code> directory-query success is not event-publication evidence.</p>
<h3 id="onboardingsubscriptionnext"><code>OnboardingSubscription::next</code></h3>
<p><strong>Current.</strong></p>
<p>Wait for the next value; None means the observation ended. Bind one receive loop to this handle.</p>
<h3 id="marmotonboarding_recovery_required"><code>Marmot::onboarding_recovery_required</code></h3>
<p><strong>Current.</strong></p>
<p>Whether an unreadable or exhausted checkpoint needs explicit recovery.</p>
<h3 id="marmotrecover_onboarding"><code>Marmot::recover_onboarding</code></h3>
<p><strong>Current.</strong></p>
<p>Preserve opaque evidence, sign out, and retire the old attempt. Hosts invalidate old UI callbacks first, acknowledge latest-only retention, then explicitly begin again and use the snapshot's recovery_epoch.</p>
<h3 id="marmotpropose_onboarding_relay_repair"><code>Marmot::propose_onboarding_relay_repair</code></h3>
<p><strong>Current.</strong></p>
<p>Preview an exact, minimal general or inbox relay-list repair. The returned <code>proposal.relay_repair</code> carries the source event ID, ordered before/after tags, unchanged content, typed occurrence diff, and repair mode. This method only persists a revision-bound proposal; it never signs or publishes. Show the diff and use <code>approve_onboarding_repair</code> (or its epoch-aware variant) only when <code>ApproveRepair</code> is offered. <code>ManualReview</code> deliberately has no approval action; prefill an editor from <code>before_tags</code> or offer a separately labeled full reset. Offered as <code>RemoveUnusableRelays</code> when the preview is approvable and removes declared relays the check showed cannot serve their role; each removed change carries <code>removal_reason</code>. Preserve the account, attempt, recovery epoch, source event, and snapshot revision until approval.</p>
<h3 id="marmotapprove_onboarding_repair_in_epoch"><code>Marmot::approve_onboarding_repair_in_epoch</code></h3>
<p><strong>Current.</strong></p>
<p>Approve with the epoch and revision from the same displayed snapshot.</p>
<h3 id="marmotacknowledge_onboarding_single_device_in_epoch"><code>Marmot::acknowledge_onboarding_single_device_in_epoch</code></h3>
<p><strong>Current.</strong></p>
<p>Acknowledge with the epoch and revision from the displayed device notice.</p>
<h3 id="marmotcancel_onboarding"><code>Marmot::cancel_onboarding</code></h3>
<p><strong>Current.</strong></p>
<p>Cancel the current interactive onboarding attempt at any step, including approved or ready checkpoints. The identity stays signed out. Already journaled evidence is retained in the latest cancellation checkpoint; later cancellations replace it even if publication remains uncertain. A later explicit <code>begin_*_onboarding</code> starts a new attempt. Hosts should invalidate the UI attempt, ignore the old subscription, and await this call before beginning again. Open Chats stays host-owned.</p>
<h3 id="marmotacknowledge_onboarding_single_device"><code>Marmot::acknowledge_onboarding_single_device</code></h3>
<p><strong>Current.</strong></p>
<p>Record Continue anyway for the displayed notice, then resume setup.</p>
<h3 id="marmotbegin_onboarding"><code>Marmot::begin_onboarding</code></h3>
<p><strong>Current.</strong></p>
<p>Persist the identity and return before any network preflight or publication.</p>
<h3 id="marmotbegin_external_signer_onboarding"><code>Marmot::begin_external_signer_onboarding</code></h3>
<p><strong>Current.</strong>  <strong>C:</strong> not exposed; external-signer callback vtable is not implemented.</p>
<p>Begin interactive identity-only onboarding with a host signer; signer remains host-owned and must be registered after reconstruction.</p>
<h3 id="marmotonboarding_snapshot"><code>Marmot::onboarding_snapshot</code></h3>
<p><strong>Current.</strong></p>
<p>Read the persisted onboarding state.</p>
<h3 id="marmotsubscribe_onboarding"><code>Marmot::subscribe_onboarding</code></h3>
<p><strong>Current.</strong></p>
<p>Observe onboarding snapshots for one account.</p>
<h3 id="marmotset_onboarding_discovery_relays"><code>Marmot::set_onboarding_discovery_relays</code></h3>
<p><strong>Current.</strong></p>
<p>Change discovery sources for the workflow without modifying existing published account relay lists. When <code>OnboardingOptionsFfi.create_missing_inbox_list</code> is enabled, a complete lookup that confirms no kind-10050 inbox list exists can trigger automatic creation of the recommended inbox list.</p>
<h3 id="marmotrun_onboarding"><code>Marmot::run_onboarding</code></h3>
<p><strong>Current.</strong></p>
<p>Run/resume the durable onboarding workflow until ready or user input is required.</p>
<h3 id="marmotretry_onboarding_step"><code>Marmot::retry_onboarding_step</code></h3>
<p><strong>Current.</strong></p>
<p>Retry a step whose current snapshot offers Retry.</p>
<h3 id="marmotcontinue_onboarding_without"><code>Marmot::continue_onboarding_without</code></h3>
<p><strong>Current.</strong></p>
<p>Explicitly skip an optional step where the current snapshot permits it.</p>
<h3 id="marmotpropose_onboarding_recommended_relays"><code>Marmot::propose_onboarding_recommended_relays</code></h3>
<p><strong>Current.</strong></p>
<p>Append missing recommended relays while preserving all original relay tags and
NIP-65 roles, including declarations this runtime cannot use. Dial policy filters
connection attempts without deleting published entries. A policy-allowed outbox
or inbox route is required; proposal alone is not publication. After an
inconclusive check, call it only while the step offers <code>UseRecommendedRelays</code>; the
proposal then has <code>inconclusive</code> set.</p>
<h3 id="marmotpropose_onboarding_relays"><code>Marmot::propose_onboarding_relays</code></h3>
<p><strong>Current.</strong></p>
<p>Prepare explicit relay changes for approval. Accepted while the step offers <code>EditRelays</code>, including a <code>RetryableFailure</code> whose check was inconclusive; such a proposal has <code>inconclusive</code> set and needs an explicit at-your-own-risk confirmation before approval.</p>
<h3 id="marmotpropose_onboarding_profile"><code>Marmot::propose_onboarding_profile</code></h3>
<p><strong>Current.</strong></p>
<p>Prepare profile changes for approval.</p>
<h3 id="marmotpropose_onboarding_follows"><code>Marmot::propose_onboarding_follows</code></h3>
<p><strong>Current.</strong></p>
<p>Prepare follow-list changes for approval.</p>
<h3 id="marmotapprove_onboarding_repair"><code>Marmot::approve_onboarding_repair</code></h3>
<p><strong>Current.</strong></p>
<p>Approve the displayed revision for a non-recovered attempt; recovered attempts require the epoch-aware method.</p>
<h3 id="marmotcancel_onboarding_repair"><code>Marmot::cancel_onboarding_repair</code></h3>
<p><strong>Current.</strong></p>
<p>Dismiss an unapproved repair proposal; this cannot undo already-approved publication intent.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/presentation.rs&lt;/summary&gt;</p>
<h3 id="marmotpresented_chat_list"><code>Marmot::presented_chat_list</code></h3>
<p><strong>Lower-level.</strong> Selected full list; default paged screens use open_chat_list_window.</p>
<p>Local whole rows, including selected title/avatar. First use may await local preparation.</p>
<h3 id="marmotpresented_chat_list_row"><code>Marmot::presented_chat_list_row</code></h3>
<p><strong>Current.</strong></p>
<p>One complete row for creation/rebind; missing local groups return None.</p>
<h3 id="marmotopen_presented_chat_list"><code>Marmot::open_presented_chat_list</code></h3>
<p><strong>Lower-level.</strong> Live selected full list; default paged screens use open_chat_list_window.</p>
<p>Returns an attached handle containing the initial snapshot. Take its snapshot once, then consume whole replacement updates; dispose the old handle on account switch.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/product_analytics.rs&lt;/summary&gt;</p>
<h3 id="marmotusage_diagnostics_settings"><code>Marmot::usage_diagnostics_settings</code></h3>
<p><strong>Current.</strong></p>
<p>Read durable diagnostics-consent settings.</p>
<h3 id="marmotset_usage_diagnostics_consent"><code>Marmot::set_usage_diagnostics_consent</code></h3>
<p><strong>Current.</strong></p>
<p>Persist the user diagnostics-consent choice.</p>
<h3 id="marmotusage_diagnostics_status"><code>Marmot::usage_diagnostics_status</code></h3>
<p><strong>Current.</strong></p>
<p>Read diagnostics configuration/delivery status.</p>
<h3 id="marmotset_product_analytics_runtime_config"><code>Marmot::set_product_analytics_runtime_config</code></h3>
<p><strong>Current.</strong></p>
<p>Configure the consent-gated product-event pipeline.</p>
<h3 id="marmotrecord_product_event"><code>Marmot::record_product_event</code></h3>
<p><strong>Current.</strong></p>
<p>Record an event accepted by the configured closed product-event schema and consent policy.</p>
<h3 id="marmotset_product_analytics_activity"><code>Marmot::set_product_analytics_activity</code></h3>
<p><strong>Current.</strong></p>
<p>Update host activity state for product analytics.</p>
<h3 id="marmotflush_product_analytics"><code>Marmot::flush_product_analytics</code></h3>
<p><strong>Current.</strong></p>
<p>Flush pending eligible product analytics work.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/push.rs&lt;/summary&gt;</p>
<h3 id="marmotpush_registration"><code>Marmot::push_registration</code></h3>
<p><strong>Current.</strong></p>
<p>Read an account native-push registration.</p>
<h3 id="marmotupsert_push_registration"><code>Marmot::upsert_push_registration</code></h3>
<p><strong>Current.</strong></p>
<p>Register/update native push configuration with account ownership proof.</p>
<h3 id="marmotclear_push_registration"><code>Marmot::clear_push_registration</code></h3>
<p><strong>Current.</strong></p>
<p>Clear the account native-push registration.</p>
<h3 id="marmotgroup_push_debug_info"><code>Marmot::group_push_debug_info</code></h3>
<p><strong>Current.</strong></p>
<p>Inspect group push-routing debug information; do not log sensitive identifiers indiscriminately.</p>
<h3 id="marmotpush_server_kem_config"><code>Marmot::push_server_kem_config</code></h3>
<p><strong>Current.</strong></p>
<p>Read the <code>marmot-push-v2</code> authenticated server KEM configuration (<code>MLKEM768-X25519</code>, <code>0x647a</code>) bound to <code>server_pubkey_hex</code>: the key the host set, else the deployment's <code>push_server_kems</code> entry (with <code>updated_at_ms</code> 0), else <code>None</code>.</p>
<h3 id="marmotset_push_server_kem_public_key"><code>Marmot::set_push_server_kem_public_key</code></h3>
<p><strong>Current.</strong></p>
<p>Persist or rotate an authenticated <code>1,216</code>-byte <code>MLKEM768-X25519</code> (<code>0x647a</code>) server KEM public key tied to <code>server_pubkey_hex</code> and retry any pending push shares under the updated <code>server_key_id</code>. Fails closed on invalid server public keys or malformed KEM lengths; never pass unauthenticated peer- or relay-supplied keys.</p>
<h3 id="marmotupsert_push_registration_v2"><code>Marmot::upsert_push_registration_v2</code></h3>
<p><strong>Current.</strong></p>
<p>Register or update the account's native push token with an optional authenticated <code>1,216</code>-byte <code>MLKEM768-X25519</code> (<code>0x647a</code>) server KEM public key (<code>server_kem_pk</code>) and share across groups (publishing <code>marmot-push-v2</code> records where <code>LeafNode[0x8013]</code> and authenticated server KEM are available, with coexistence fallback to <code>marmot-push-v1</code> only when permitted by group policy).</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/reference.rs&lt;/summary&gt;</p>
<h3 id="decode_reference"><code>decode_reference</code></h3>
<p><strong>Current free function.</strong> Generated Swift/Kotlin name: <code>decodeReference</code>.</p>
<p>Decode one Nostr reference token into its typed target with no network, account or runtime access. Pass the token and the context that decides the accepted families: <code>npub</code>, <code>nprofile</code>, <code>note</code>, <code>nevent</code> and <code>naddr</code> cross bare or <code>nostr:</code>-wrapped wherever their family is admitted. <code>Identity</code> resolves account keys — bare hex keys plus <code>npub</code>/<code>nprofile</code> in both spellings; a <code>nostr:</code>-wrapped hex token is <code>Malformed</code> there, because hex crosses bare only in the identity context. <code>Event</code> resolves preview-style references: hex event ids in both spellings, <code>note</code>, <code>nevent</code>, <code>naddr</code>. <code>Prose</code> resolves explicit family references only — hex is ambiguous in prose (a bare 32 bytes is both an event id and a public key) and fails as <code>Malformed</code> in either spelling. The deprecated <code>nrelay</code> family is a bounded <code>Malformed</code> in all three contexts, bare or <code>nostr:</code>-wrapped. The target is a lowercase-hex public key, a lowercase-hex event id or a <code>(kind, author, d)</code> coordinate. The returned <code>relay_hints</code>, <code>author_hint</code> and <code>kind_hint</code> fields are untrusted query inputs, never identity. Failures are bounded reasons (<code>Malformed</code>, <code>UnsupportedFamily</code>, <code>SecretRejected</code>) on the function's own <code>ReferenceDecodeErrorFfi</code> error and never echo the input; an <code>nsec</code> is never resolved on any context. Use it wherever message prose or stored links must name an identity, event or coordinate: the preview methods accept only their own event-reference families, and follow-list methods only identity references.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/relay.rs&lt;/summary&gt;</p>
<h3 id="marmotretired_relay_hosts"><code>Marmot::retired_relay_hosts</code></h3>
<p><strong>Current.</strong></p>
<p>Hostnames the relay plane will never dial or adopt.</p>
<h3 id="marmotclassify_relay_endpoints"><code>Marmot::classify_relay_endpoints</code></h3>
<p><strong>Current.</strong></p>
<p>Classify relay URLs using the same policy enforced at the dial boundary.</p>
<h3 id="marmotaccount_relay_lists"><code>Marmot::account_relay_lists</code></h3>
<p><strong>Current.</strong></p>
<p>Per-account relay lists: the NIP-65 and inbox lists the account has published, plus the configured default/bootstrap sets.</p>
<h3 id="marmotrelay_health"><code>Marmot::relay_health</code></h3>
<p><strong>Current.</strong></p>
<p>Live relay-plane connection health (connected / connecting / disconnected counts, etc.) for the relay diagnostics view.</p>
<h3 id="marmotrelay_telemetry_settings"><code>Marmot::relay_telemetry_settings</code></h3>
<p><strong>Current.</strong></p>
<p>Device-wide relay telemetry export settings. Export is opt-in and stays inert until <code>export_enabled</code> is true and runtime/default config supplies a valid OTLP endpoint, bearer token, and resource attributes.</p>
<h3 id="marmottelemetry_install_id"><code>Marmot::telemetry_install_id</code></h3>
<p><strong>Current.</strong></p>
<p>Consent-bound random OTLP identifier, stable until revocation. Requires a current combined grant; never use this value in product events.</p>
<h3 id="marmotset_relay_telemetry_runtime_config"><code>Marmot::set_relay_telemetry_runtime_config</code></h3>
<p><strong>Current.</strong></p>
<p>Supply non-persisted OTLP runtime metadata: optional metrics URL override, bearer token from the host app's build-time secret, and resource attributes from the platform shell.</p>
<h3 id="marmotset_relay_telemetry_settings"><code>Marmot::set_relay_telemetry_settings</code></h3>
<p><strong>Current.</strong></p>
<p>Deprecated consent control. Use <code>set_usage_diagnostics_consent</code> instead. Enable requires a combined grant; disable revokes both exporters. This compatibility setter still updates the telemetry interval.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/sign_in.rs&lt;/summary&gt;</p>
<h3 id="marmotanswer_sign_in"><code>Marmot::answer_sign_in</code></h3>
<p><strong>Current.</strong></p>
<p>Answer the unrecognized sign-in in <code>slot_id_hex</code>. <code>NotNow</code> keeps it listed without a prompt. <code>Reject</code> records that it was not the user: it leaves this device's list, and its slot goes into the device group's roster as rejected, in one commit once that group is quiet. Another device that still shows it as a new sign-in's waiting prompt lists it as <code>RejectedElsewhere</code> until <code>Dismiss</code>; one there that was put off with <code>NotNow</code>, or found before that device, leaves its list. With no device group yet, the rejection stays on this device and goes into the roster of the group it later creates or joins. <code>Dismiss</code> only ends a prompt another device already answered. A refusal is <code>MarmotKitError::Runtime</code> whose details read <code>device group refused: &lt;reason&gt;</code>, the reason being <code>sign_in_unknown</code> (not listed), <code>sign_in_answered</code>, <code>sign_in_answered_elsewhere</code> (only Dismiss applies), <code>sign_in_unanswered</code> (Dismiss before any device answered), or <code>roster_unsupported</code>; re-read the list after one. An answer raises <code>UnrecognizedSignInsChanged</code>. Runs on the account worker.</p>
<h3 id="marmotcheck_sign_ins"><code>Marmot::check_sign_ins</code></h3>
<p><strong>Current.</strong></p>
<p>Check the account's KeyPackage slots for new sign-ins now, for a pull-to-refresh or a Check now action, and return the list after the check. The check reads every slot from each of the account's KeyPackage relays, and restarts the six-hour schedule. Only a complete read marks a sign-in as signed out. A read that reached no relay fails with <code>MarmotKitError::Runtime</code> (<code>device group refused: key_packages_unreachable</code>), and the list is unchanged. Runs on the account worker and waits on the network.</p>
<h3 id="marmotstart_fresh"><code>Marmot::start_fresh</code></h3>
<p><strong>Current.</strong></p>
<p>Start this device without the devices its first sign-in check found, for &quot;No, start fresh&quot; when the user no longer has them: every sign-in from before this device is answered <code>NotNow</code>, now and when one is listed later, so none prompts. It rejects nothing and raises no compromise warning, so one of those devices can still link this one. A refusal is <code>MarmotKitError::Runtime</code> whose details read <code>device group refused: &lt;reason&gt;</code>, the reason being <code>sign_ins_unchecked</code> (before the first check), <code>device_group_exists</code> (this device trusts a device group), or <code>roster_unsupported</code>. Raises <code>UnrecognizedSignInsChanged</code> when a listed sign-in changed. Runs on the account worker.</p>
<h3 id="marmotstarted_fresh"><code>Marmot::started_fresh</code></h3>
<p><strong>Current.</strong></p>
<p>Whether this device started fresh and still trusts no device group, so the app can say that only chats it is invited to from now on are here. It turns false once the device trusts a device group; re-read after <code>start_fresh</code> and on <code>LinkedDevicesChanged</code>. Read from local state with no network I/O. Always false unless the host turns device groups on. Runs on the account worker.</p>
<h3 id="marmotunrecognized_sign_ins"><code>Marmot::unrecognized_sign_ins</code></h3>
<p><strong>Current.</strong></p>
<p>List the sign-ins of this account that this device does not recognize, the earliest to appear first. Each is a fresh, valid KeyPackage of this account in a slot that neither this device nor the roster of its device group knows: someone holding the account's key signed in there. An entry with <code>before_this_device</code> was found by this device's first check, so it was signed in before this device: ask whether the user still has it, with <code>last_seen_at</code>. Any other is new: ask whether it was them, with <code>client</code> and <code>appeared_at</code>. A <code>LinkedElsewhere</code> or <code>RejectedElsewhere</code> entry was answered on another device while its prompt waited here; offer Dismiss. A sign-in whose slot empties stays listed with <code>signed_in</code> false. One with <code>other_pq_key</code> holds another post-quantum key than the account's, or none: contacts will see a security warning until it is linked from this device, so lead &quot;that was me&quot; into linking; it is set only while this device holds the account's key in a post-quantum device group. Linking one is device pairing's, started from its <code>slot_id_hex</code>. Read from local state with no network I/O; the account checks its slots at open, every six hours, and soon after one of its KeyPackages arrives live. Always empty unless the host turns device groups on. Refresh on <code>MarmotEventFfi::UnrecognizedSignInsChanged</code>, which may fire with no visible change. Runs on the account worker.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/sticker.rs&lt;/summary&gt;</p>
<h3 id="marmotsticker_packs"><code>Marmot::sticker_packs</code></h3>
<p><strong>Current.</strong></p>
<p>Reads the encrypted sticker projection off the UI thread. <code>installed_only</code> selects the installed list; search matches public title and description only.</p>
<h3 id="marmotsticker_pack"><code>Marmot::sticker_pack</code></h3>
<p><strong>Current.</strong></p>
<p>Reads one cached pack without network I/O. Returns none when the coordinate is absent; use <code>fetch_sticker_pack</code> for an explicit network fetch.</p>
<h3 id="marmotsticker_pack_share_link"><code>Marmot::sticker_pack_share_link</code></h3>
<p><strong>Current.</strong></p>
<p>Builds <code>https://sonarprivacy.xyz/stickers?a=...</code> from a valid pack coordinate without network I/O. Call off the UI thread because it reads local storage. Includes up to eight normalized, unique relay candidates retained by pack fetches, or current account relays when none remain usable. Both sources pass the current relay safety policy. New fetch candidates displace older hints. Hints are candidates, not confirmed event locations; oversized hints are omitted to keep links within the parser's 2048-character limit. An uncached coordinate can be shared. Invalid coordinates return <code>InvalidSticker</code>.</p>
<h3 id="marmotsync_sticker_packs"><code>Marmot::sync_sticker_packs</code></h3>
<p><strong>Current.</strong></p>
<p>Refreshes at most <code>MAX_DISCOVERY_PACKS</code> recent public packs and separately refreshes cached installed packs. Pending install changes are published only after a complete installed-list read. Uninstalled discovery above that bound is pruned; installed packs, pending operations, and message-referenced assets stay.</p>
<h3 id="marmotfetch_sticker_pack"><code>Marmot::fetch_sticker_pack</code></h3>
<p><strong>Current.</strong></p>
<p>Fetches one pack by coordinate or trusted Sonar link, querying the link's relay hints and the account relays; the newest version wins NIP-01 ordering, so a hint cannot hide a newer pack. The requested coordinate is protected from discovery eviction. Call this when the user opens a shared pack, not from a background crawl.</p>
<h3 id="marmotinstall_sticker_pack"><code>Marmot::install_sticker_pack</code></h3>
<p><strong>Current.</strong></p>
<p>After a complete installed-list read, signs the proposed list before saving local install intent. A signing refusal does not queue this install. Without a complete read, intent stays pending for a later <code>sync_sticker_packs</code>. This is the user action after previewing a pack; it does not upload sticker bytes.</p>
<h3 id="marmotuninstall_sticker_pack"><code>Marmot::uninstall_sticker_pack</code></h3>
<p><strong>Current.</strong></p>
<p>After a complete installed-list read, signs the proposed list before saving local uninstall intent. A signing refusal does not queue this uninstall. Without a complete read, intent stays pending for a later <code>sync_sticker_packs</code>. Previously received messages can still resolve their exact historical asset.</p>
<h3 id="marmotimport_signal_sticker_pack"><code>Marmot::import_signal_sticker_pack</code></h3>
<p><strong>Current.</strong></p>
<p>Validates a canonical HTTPS Signal pack link, then refuses before any network call. The pinned importer dials Signal's CDN without address pinning, so this command does not download, upload, or publish until that fetch can be injected. The Signal key stays in memory only and is not persisted.</p>
<h3 id="marmotfetch_sticker_asset"><code>Marmot::fetch_sticker_asset</code></h3>
<p><strong>Current.</strong></p>
<p>Downloads one exact sticker after the account has its <code>(coordinate, shortcode, hash)</code> mapping. Hosts pass the typed reference from a timeline row; MDK never asks the host to parse tags. A missing mapping returns <code>StickerNotFound</code> rather than fetching an unvalidated URL.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/subscription.rs&lt;/summary&gt;</p>
<h3 id="marmotsubscribe_events"><code>Marmot::subscribe_events</code></h3>
<p><strong>Current.</strong></p>
<p>Top-level event firehose. One subscription, every account, every event type. Useful for global diagnostics; specific UIs prefer the per-account chats/messages/group-state subscriptions below.</p>
<h3 id="marmotsubscribe_notifications"><code>Marmot::subscribe_notifications</code></h3>
<p><strong>Current.</strong></p>
<p>Observe prepared runtime notification events.</p>
<h3 id="marmotsubscribe_chats"><code>Marmot::subscribe_chats</code></h3>
<p><strong>Lower-level.</strong> Raw chat/group subscription; prepared screens use open_chat_list_window.</p>
<p>Per-account chats list. Emits whenever a group's projection changes.</p>
<h3 id="marmotsubscribe_chat_list"><code>Marmot::subscribe_chat_list</code></h3>
<p><strong>Lower-level.</strong> Raw list subscription; prepared screens use open_chat_list_window.</p>
<p>Per-account durable chat-list projection. Async for the same tokio-runtime reason as <code>Marmot::subscribe_chats</code>.</p>
<h3 id="marmotsubscribe_messages"><code>Marmot::subscribe_messages</code></h3>
<p><strong>Lower-level.</strong> Raw message subscription; complete screens use open_conversation_window.</p>
<p>Messages for a specific group (when <code>group_id_hex</code> is <code>Some</code>) or every message across the account (when <code>None</code>). <code>limit</code> caps the initial snapshot to the latest N rows; live updates continue after the snapshot. <code>kinds</code> restricts to the listed inner app-event kinds (e.g. an app-defined custom kind); <code>None</code> or an empty list streams all kinds. Async for the same tokio-runtime reason as <code>Marmot::subscribe_chats</code>.</p>
<h3 id="marmotsubscribe_timeline_messages"><code>Marmot::subscribe_timeline_messages</code></h3>
<p><strong>Lower-level.</strong> Custom timeline subscription; complete screens use open_conversation_window.</p>
<p>Live materialized timeline updates for a group or account-wide tail. The snapshot
and each <code>next()</code> result replace the retained window in ascending display order.
Use the handle's <code>paginate_backwards</code> and <code>paginate_forwards</code> methods rather than
merging cursor pages. The lower-level
<a href="#marmottimeline_messages"><code>timeline_messages</code> contract</a> describes selection order
and cursor boundaries; complete chat screens use the
<a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/CONVERSATION-WINDOW.md#open-and-render">conversation window</a>.</p>
<h3 id="marmotsubscribe_group_state"><code>Marmot::subscribe_group_state</code></h3>
<p><strong>Current.</strong></p>
<p>Member/profile/roster changes for one group. Async for the same tokio-runtime reason as <code>Marmot::subscribe_chats</code>.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/telemetry.rs&lt;/summary&gt;</p>
<h3 id="marmotrecord_host_timing"><code>Marmot::record_host_timing</code></h3>
<p><strong>Current.</strong></p>
<p>Record an app-defined timing in the consent-gated product event pipeline. Register <code>name</code> with <code>elapsed: DurationBucket</code> and <code>outcome: Enum</code> choices <code>success</code>/<code>failure</code> in the product analytics config. Milliseconds are bucketed before recording; this does not add an OTLP performance metric.</p>
<h3 id="marmotrecord_host_performance"><code>Marmot::record_host_performance</code></h3>
<p><strong>Current.</strong></p>
<p>Record one approved host-app milestone.</p>
<h3 id="marmotapp_performance_snapshot"><code>Marmot::app_performance_snapshot</code></h3>
<p><strong>Current.</strong></p>
<p>Read the process-wide app-performance snapshot for debug/diagnostics surfaces and on-demand support dumps.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/timeline.rs&lt;/summary&gt;</p>
<h3 id="marmotmessage_edit_history"><code>Marmot::message_edit_history</code></h3>
<p><strong>Current.</strong></p>
<p>Accepted edit versions, oldest first within a latest-first page (1..=100). Supply both cursor fields from the first version to load older versions. Run this synchronous details query off the UI thread; screens already carry effective content.</p>
<h3 id="marmottimeline_messages"><code>Marmot::timeline_messages</code></h3>
<p><strong>Lower-level.</strong> Supported custom timeline page. Complete chat screens start from
<a href="#marmotopen_conversation_window"><code>open_conversation_window</code></a> and use the
<a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/CONVERSATION-WINDOW.md#paging-and-lifetime">conversation window paging and lifetime contract</a>.</p>
<p>Materialized conversation timeline for a group or account-wide tail. This read is
synchronous and local; run it off the UI thread. Custom live timelines can use
<a href="#marmotsubscribe_timeline_messages"><code>subscribe_timeline_messages</code></a> and its
<a href="#timelinemessagessubscriptionpaginate_backwards"><code>paginate_backwards</code></a> and
<a href="#timelinemessagessubscriptionpaginate_forwards"><code>paginate_forwards</code></a> methods.
Those methods return a bounded replacement window, not a page to merge.</p>
<p><code>TimelinePageFfi.messages</code> is always in ascending display order, including initial
and Before pages. Selection direction does not change returned order:</p>
<ul>
<li>No cursor selects the last <code>limit</code> matching rows (default 50, capped at 200).</li>
<li><code>before</code> selects the nearest preceding rows, excluding the boundary row.</li>
<li><code>after</code> selects the nearest following rows, excluding the boundary row.</li>
</ul>
<p><code>TimelineMessageQueryFfi</code> carries the cursor directly, without a separate cursor
DTO. Older-page queries copy the <strong>first</strong> row's <code>timeline_at</code> and <code>message_id_hex</code>
into <code>before</code> and <code>before_message_id</code>. Newer-page queries copy the <strong>last</strong> row into
<code>after</code> and <code>after_message_id</code>. Both fields in a pair are required; half cursors
and requests with both directions fail. Keep the group scope and filters unchanged.</p>
<p>Group queries use canonical display order unless <code>search_wall_clock</code> is true.
An epoch-establishing system row precedes the authenticated application rows in
that epoch, which precede the next epoch boundary. For example, an epoch-7 message
at time 200 precedes an epoch-8 message at time 150. Storage resolves the cursor's
canonical key by message id. Keep the returned order and cursor fields rather than
sorting by timestamp or inventing a timestamp-only cursor. If the cursor row is no
longer retained, the query fails; restart without a cursor.</p>
<p>Account-wide and wall-clock queries order by <code>(timeline_at, message_id_hex)</code>.
Equal timestamps still require the message-id tie-breaker. Account-wide queries
with <code>search_wall_clock = true</code> add <code>group_id_hex</code> as the final tie-breaker;
paging also requires the boundary row's group in <code>cursor_group_id</code>.</p>
<p>Flags describe locally stored matching rows, not remote history completeness.
The cursor-facing flag records navigation context, even when the page is empty:</p>
<table class="mm-responsive-table" role="table">
<thead role="rowgroup">
<tr role="row">
<th scope="col" role="columnheader">Query</th>
<th scope="col" role="columnheader"><code>has_more_before</code></th>
<th scope="col" role="columnheader"><code>has_more_after</code></th>
</tr>
</thead>
<tbody role="rowgroup">
<tr role="row">
<td data-label="Query" role="cell">No cursor</td>
<td data-label="has_more_before" role="cell">More older matching rows than fit in the tail</td>
<td data-label="has_more_after" role="cell"><code>false</code></td>
</tr>
<tr role="row">
<td data-label="Query" role="cell">Before</td>
<td data-label="has_more_before" role="cell">More older matching rows than fit before the cursor</td>
<td data-label="has_more_after" role="cell"><code>true</code> (cursor-side context)</td>
</tr>
<tr role="row">
<td data-label="Query" role="cell">After</td>
<td data-label="has_more_before" role="cell"><code>true</code> (cursor-side context)</td>
<td data-label="has_more_after" role="cell">More newer matching rows than fit after the cursor</td>
</tr>
</tbody>
</table>
<p>This Rust example uses the actual binding DTO. <code>kit</code>, <code>account</code>, and <code>group</code> are
an open <code>Marmot</code>, an account reference, and an MLS group id in hex. The enclosing
function returns <code>Result&lt;(), MarmotKitError&gt;</code>. Run it off the UI thread:</p>
<pre><code class="language-rs">let query = TimelineMessageQueryFfi {
    group_id_hex: Some(group),
    limit: Some(50),
    ..Default::default()
};
let initial = kit.timeline_messages(account.clone(), query.clone())?;
if !initial.has_more_before {
    return Ok(());
}
let Some(first) = initial.messages.first() else { return Ok(()); };
let older = kit.timeline_messages(account.clone(), TimelineMessageQueryFfi {
    before: Some(first.timeline_at),
    before_message_id: Some(first.message_id_hex.clone()),
    ..query.clone()
})?;
let Some(last) = older.messages.last() else { return Ok(()); };
let newer = kit.timeline_messages(account, TimelineMessageQueryFfi {
    after: Some(last.timeline_at),
    after_message_id: Some(last.message_id_hex.clone()),
    ..query
})?;
</code></pre>
<p><code>initial</code>, <code>older</code>, and <code>newer</code> each remain in ascending display order. <code>newer</code>
starts after <code>older</code>'s last row; it can revisit the initial page but does not
repeat its cursor row. Each request starts from the cursor-free <code>query</code>, so the
After request does not accidentally retain a Before pair. Equal timestamps and
different canonical epochs use the same boundary-row selection.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/user_blocks.rs&lt;/summary&gt;</p>
<h3 id="blocklistsubscriptionsnapshot"><code>BlockListSubscription::snapshot</code></h3>
<p><strong>Current.</strong></p>
<p>Read the initial/current snapshot for this handle; follow its feature contract for one-shot versus repeatable reads.</p>
<h3 id="blocklistsubscriptionnext"><code>BlockListSubscription::next</code></h3>
<p><strong>Current.</strong></p>
<p>Wait for the next value; None means the observation ended. Bind one receive loop to this handle.</p>
<h3 id="marmotblock_user"><code>Marmot::block_user</code></h3>
<p><strong>Current.</strong></p>
<p>Block a user for the account.</p>
<h3 id="marmotunblock_user"><code>Marmot::unblock_user</code></h3>
<p><strong>Current.</strong></p>
<p>Remove a user block.</p>
<h3 id="marmotget_blocked_users"><code>Marmot::get_blocked_users</code></h3>
<p><strong>Current.</strong></p>
<p>Read the current blocked-user collection.</p>
<h3 id="marmotis_user_blocked"><code>Marmot::is_user_blocked</code></h3>
<p><strong>Current.</strong></p>
<p>Check one user block.</p>
<h3 id="marmotsubscribe_blocked_users"><code>Marmot::subscribe_blocked_users</code></h3>
<p><strong>Current.</strong></p>
<p>Observe block-list snapshots.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;conversions/conversation_window.rs&lt;/summary&gt;</p>
<h3 id="messagedraftrevisionffiincludes_chat_list_version"><code>MessageDraftRevisionFfi::includes_chat_list_version</code></h3>
<p>Compare a chat-list row’s opaque <code>draft_version</code> with this captured composer revision. True means the same account store/group and a version no newer than this revision; false includes foreign store/group metadata and newer identical edits. This is presentation correlation, not mutation authorization. Keep both values device-local and use revision-checked cleanup. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/CHAT-LIST-ROWS.md#pending-send-draft-presentation-0130">pending-send draft presentation</a>.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;conversions/attachment_history.rs&lt;/summary&gt;</p>
<h3 id="attachmenthistoryversionchange_since"><code>AttachmentHistoryVersion::change_since</code></h3>
<p><strong>Current.</strong></p>
<p>Compare current with an older version, including after the last page. RestartRequired means discard all loaded rows before restarting at the head.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;conversions/emoji_set.rs&lt;/summary&gt;</p>
<h3 id="emojisetinstallcontrolffinew"><code>EmojiSetInstallControlFfi::new</code></h3>
<p><strong>Current constructor.</strong> <strong>C:</strong> <code>marmot_emoji_set_install_control_new</code>.</p>
<p>Create one control per <code>install_emoji_set</code> call and pass it in; it is never reused across installs. A control that is already cancelled makes the install fail with <code>EmojiSetInstallCancelled</code> before any download.</p>
<h3 id="emojisetinstallcontrolfficancel"><code>EmojiSetInstallControlFfi::cancel</code></h3>
<p><strong>Current.</strong> <strong>C:</strong> <code>marmot_emoji_set_install_control_cancel</code>.</p>
<p>Request cancellation from any thread. The install starts no new download, drops those in flight, stores nothing and fails promptly with <code>EmojiSetInstallCancelled</code>; a cancelled reinstall leaves the previous snapshot readable. Install is all-or-nothing: the final atomic write is not interruptible, so a cancellation that arrives once it has started is too late and the install succeeds. Needed because cancelling the host's task does not reach the Rust future under UniFFI 0.29.</p>
<h3 id="emojisetinstallcontrolffiis_cancelled"><code>EmojiSetInstallControlFfi::is_cancelled</code></h3>
<p><strong>Current.</strong> <strong>C:</strong> <code>marmot_emoji_set_install_control_is_cancelled</code>.</p>
<p>Whether cancellation was requested, by <code>cancel()</code> or by the runtime: <code>shutdown</code> and <code>shutdown_and_close</code> cancel every running install the same way, so a backgrounded app never keeps downloading or writes after close.</p>
<h3 id="emojisetinstallcontrolffiprogress"><code>EmojiSetInstallControlFfi::progress</code></h3>
<p><strong>Current.</strong> <strong>C:</strong> <code>marmot_emoji_set_install_control_progress</code>.</p>
<p>Poll for a determinate progress bar: <code>completed_emoji</code> of <code>total_emoji</code> entries finished (stored, skipped or given up on), and <code>transferred_bytes</code> received from image hosts. <code>total_emoji</code> is the stored version's valid emoji count and stays 0 until the install has read it; <code>completed_emoji</code> reaches it when an install succeeds. Bytes are counted as each download finishes, not while it streams.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;conversions/media.rs&lt;/summary&gt;</p>
<h3 id="mediafiletransfercontrolffinew"><code>MediaFileTransferControlFfi::new</code></h3>
<p><strong>Current constructor.</strong> <strong>C:</strong> <code>marmot_media_file_transfer_control_new</code>.</p>
<p>Create one control per file-backed operation; it is never reused across operations.</p>
<h3 id="mediafiletransfercontrolfficancel"><code>MediaFileTransferControlFfi::cancel</code></h3>
<p><strong>Current.</strong> <strong>C:</strong> <code>marmot_media_file_transfer_control_cancel</code>.</p>
<p>Request cancellation. Preparation, body transfer and server fallback stop at the next chunk; nothing is published when cancellation is observed before message admission starts. Admission is not interruptible once started, even before durable acceptance returns; cancellation cannot retract an admitted message.</p>
<h3 id="mediafiletransfercontrolffiis_cancelled"><code>MediaFileTransferControlFfi::is_cancelled</code></h3>
<p><strong>Current.</strong> <strong>C:</strong> <code>marmot_media_file_transfer_control_is_cancelled</code>.</p>
<p>Whether <code>cancel</code> was called. It is not an outcome: await the operation's result.</p>
<h3 id="mediafiletransfercontrolffiprocessed_bytes"><code>MediaFileTransferControlFfi::processed_bytes</code></h3>
<p><strong>Current.</strong> <strong>C:</strong> <code>marmot_media_file_transfer_control_processed_bytes</code>.</p>
<p>Monotonic local work counter across the copy into the encrypted media store, the digest pass and the transfer of the current attachment. Not a percentage or a delivery signal.</p>
<h3 id="max_file_media_ciphertext_bytes"><code>max_file_media_ciphertext_bytes</code></h3>
<p><strong>Current free function.</strong> Generated Swift/Kotlin name: <code>maxFileMediaCiphertextBytes</code>. <strong>C:</strong> <code>marmot_max_file_media_ciphertext_bytes</code>.</p>
<p>Per-batch ciphertext ceiling for file-backed uploads (an implementation resource bound, not protocol).</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;external_signer.rs&lt;/summary&gt;</p>
<h3 id="externalaccountsignerffipublic_key"><code>ExternalAccountSignerFfi::public_key</code></h3>
<p><strong>Host callback.</strong>  <strong>C:</strong> not exposed; external-signer callback vtable is not implemented.</p>
<p>Return the signer account public key as hex or npub.</p>
<h3 id="externalaccountsignerffisign_event"><code>ExternalAccountSignerFfi::sign_event</code></h3>
<p><strong>Host callback.</strong>  <strong>C:</strong> not exposed; external-signer callback vtable is not implemented.</p>
<p>Sign a serialized unsigned Nostr event and return the signed event JSON. Account identity proofs arrive as local, never-published <code>kind 450</code> (<code>0x8009</code>) and <code>kind 490</code> (<code>0x8011</code>) events; a signer that allowlists kinds must allow both.</p>
<h3 id="externalaccountsignerffinip04_encrypt"><code>ExternalAccountSignerFfi::nip04_encrypt</code></h3>
<p><strong>Host callback.</strong>  <strong>C:</strong> not exposed; external-signer callback vtable is not implemented.</p>
<p>NIP-04 encrypt/decrypt support for legacy Nostr surfaces.</p>
<h3 id="externalaccountsignerffinip04_decrypt"><code>ExternalAccountSignerFfi::nip04_decrypt</code></h3>
<p><strong>Host callback.</strong>  <strong>C:</strong> not exposed; external-signer callback vtable is not implemented.</p>
<p>Host callback for legacy NIP-04 decryption; return an unsupported error if not implemented.</p>
<h3 id="externalaccountsignerffinip44_encrypt"><code>ExternalAccountSignerFfi::nip44_encrypt</code></h3>
<p><strong>Host callback.</strong>  <strong>C:</strong> not exposed; external-signer callback vtable is not implemented.</p>
<p>NIP-44 encrypt/decrypt support for gift-wrap and encrypted app data.</p>
<h3 id="externalaccountsignerffinip44_decrypt"><code>ExternalAccountSignerFfi::nip44_decrypt</code></h3>
<p><strong>Host callback.</strong>  <strong>C:</strong> not exposed; external-signer callback vtable is not implemented.</p>
<p>Host callback for NIP-44 payload decryption.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;lib.rs&lt;/summary&gt;</p>
<h3 id="marmotnew_with_configuration"><code>Marmot::new_with_configuration</code></h3>
<p><strong>Current.</strong></p>
<p>Open with any combination of runtime options, including the required deployment. The other constructors are wrappers around this entry point and take the deployment as their last argument.</p>
<h3 id="marmotnew_with_experimental_device_groups"><code>Marmot::new_with_experimental_device_groups</code></h3>
<p>The same open as <code>new_with_configuration</code>: every constructor opens with <a href="__MARMOT_BASE__docs/native-apps.html#device-groups">device groups</a> on. Kept so existing hosts keep compiling.</p>
<h3 id="marmotnew_with_options"><code>Marmot::new_with_options</code></h3>
<p><strong>Compatibility.</strong> Prefer new_with_configuration when combining settings.</p>
<p>Open with an explicit relay policy and optional host-owned key storage. Existing constructors retain their public-only relay policy.</p>
<h3 id="marmotnew"><code>Marmot::new</code></h3>
<p><strong>Current.</strong></p>
<p>Open the Marmot app at <code>root_path</code>, configured with the given default relay URLs and <code>deployment</code>. Account secrets (Nostr private keys) are stored in the platform keyring (Keychain on Apple platforms, Android's native keyring on Android) under the deployment's <code>keychain_service</code> — not in a plaintext file. Fallible because initializing the platform secret store can fail or another process may own the same root (<code>MarmotKitError::RuntimeBusy</code>). Root ownership is nonblocking and remains held until the final <code>Marmot</code>/runtime handle is dropped, even after <code>Marmot::shutdown</code>. Call <code>Marmot::start</code> before subscribing to events.</p>
<h3 id="marmotnew_with_secret_store"><code>Marmot::new_with_secret_store</code></h3>
<p><strong>Compatibility.</strong> Prefer new_with_configuration when combining settings.</p>
<p>Open the Marmot app with host-supplied account-secret storage instead of the platform keychain. Identical to <code>Marmot::new</code> except that every read, write, and removal of an account signing key goes through <code>secret_store</code>.</p>
<h3 id="marmotnew_with_cursor_persistence"><code>Marmot::new_with_cursor_persistence</code></h3>
<p><strong>Compatibility.</strong> Prefer new_with_configuration when combining settings.</p>
<p>Construct with explicit advancing/frozen relay cursor behavior; new_with_configuration composes this with other options.</p>
<h3 id="marmotnew_with_client_name"><code>Marmot::new_with_client_name</code></h3>
<p><strong>Compatibility.</strong> Prefer new_with_configuration when combining settings.</p>
<p>Open with an optional public client label for new KeyPackage publications. Existing constructors remain untagged. Whitespace-only labels, and labels longer than 64 bytes once trimmed, are omitted rather than truncated. Hosts must supply this on every foreground/background runtime construction.</p>
<h3 id="marmotstart"><code>Marmot::start</code></h3>
<p><strong>Current.</strong></p>
<p>Bring the runtime to local readiness.</p>
<h3 id="marmotshutdown"><code>Marmot::shutdown</code></h3>
<p><strong>Current.</strong></p>
<p>Tear the runtime down. Drops all subscriptions; long-lived <code>EventsSubscription</code> / <code>ChatsSubscription</code> / etc. instances on the host side will see their <code>next()</code> return <code>None</code> shortly after.</p>
<h3 id="marmotshutdown_and_close"><code>Marmot::shutdown_and_close</code></h3>
<p><strong>Current.</strong></p>
<p>Terminally stop work, close storage and release root ownership; reconstruct before further reads/work.</p>
<h3 id="marmotstorage_is_closed"><code>Marmot::storage_is_closed</code></h3>
<p><strong>Current.</strong></p>
<p>True once <code>Marmot::shutdown_and_close</code> has closed the store. A host can check this to confirm it is safe to be suspended, or to notice it is holding a spent handle and needs a fresh one.</p>
<h3 id="marmotis_stopping"><code>Marmot::is_stopping</code></h3>
<p><strong>Current.</strong></p>
<p>True once shutdown has started. Host apps can use this to avoid launching more subscriptions or account work while they are moving to the background.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;secret_store.rs&lt;/summary&gt;</p>
<h3 id="secretstorehas_secret_for_label"><code>SecretStore::has_secret_for_label</code></h3>
<p><strong>Host callback.</strong></p>
<p>Whether a credential is stored under <code>label</code>.</p>
<h3 id="secretstorehas_secret_for_account_id"><code>SecretStore::has_secret_for_account_id</code></h3>
<p><strong>Host callback.</strong></p>
<p>Whether a credential is stored under <code>account_id_hex</code>. Stores that key one credential per label report <code>false</code>.</p>
<h3 id="secretstorewrite_secret"><code>SecretStore::write_secret</code></h3>
<p><strong>Host callback.</strong></p>
<p>Persist <code>secret_key_hex</code> for this account, replacing any existing credential.</p>
<h3 id="secretstoreload_secret"><code>SecretStore::load_secret</code></h3>
<p><strong>Host callback.</strong></p>
<p>Return the stored secret-key hex, or <code>MarmotKitError::SecretNotFound</code> when this account has no credential.</p>
<h3 id="secretstoreremove_secret"><code>SecretStore::remove_secret</code></h3>
<p><strong>Host callback.</strong></p>
<p>Remove this account's credential. Removing a missing credential succeeds.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;subscriptions/chat_window.rs&lt;/summary&gt;</p>
<h3 id="chatlistwindowsubscriptionsnapshot"><code>ChatListWindowSubscription::snapshot</code></h3>
<p><strong>Current.</strong></p>
<p>Take the initial complete replacement once, before driving next().</p>
<h3 id="chatlistwindowsubscriptionnext"><code>ChatListWindowSubscription::next</code></h3>
<p><strong>Current.</strong></p>
<p>One receiver per handle. Cancellation does not consume an update.</p>
<h3 id="chatlistwindowsubscriptionpage"><code>ChatListWindowSubscription::page</code></h3>
<p><strong>Current.</strong></p>
<p>1–100 rows, at most 200 retained. Uses the installed snapshot's sequence. This can run while next() waits; accepted commands survive caller cancellation.</p>
<h3 id="chatlistwindowsubscriptionset_visible_anchor"><code>ChatListWindowSubscription::set_visible_anchor</code></h3>
<p><strong>Current.</strong></p>
<p>Stable row identity, not pixel offset. A missing/outside anchor is rejected.</p>
<h3 id="chatlistwindowsubscriptionreturn_to_top"><code>ChatListWindowSubscription::return_to_top</code></h3>
<p><strong>Current.</strong></p>
<p>Navigate the prepared chat list back to its current head with sequence validation.</p>
<h3 id="accountattentionsubscriptionsnapshot"><code>AccountAttentionSubscription::snapshot</code></h3>
<p><strong>Current.</strong></p>
<p>Take the initial account set once. Unavailable entries never contain invented totals.</p>
<h3 id="accountattentionsubscriptionnext"><code>AccountAttentionSubscription::next</code></h3>
<p><strong>Current.</strong></p>
<p>Wait for the next value; None means the observation ended. Bind one receive loop to this handle.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;subscriptions/conversation_window.rs&lt;/summary&gt;</p>
<h3 id="conversationwindowsubscriptionsnapshot"><code>ConversationWindowSubscription::snapshot</code></h3>
<p><strong>Current.</strong></p>
<p>Take once before next(). Complete replacements include every visible identity.</p>
<h3 id="conversationwindowsubscriptionnext"><code>ConversationWindowSubscription::next</code></h3>
<p><strong>Current.</strong></p>
<p>One receiver; cancellation leaves pending replacements available. Worker replacement is terminal: reopen the conversation after Closed/None with a fresh generation.</p>
<h3 id="conversationwindowsubscriptioncancel"><code>ConversationWindowSubscription::cancel</code></h3>
<p><strong>Current.</strong></p>
<p>Wake receivers/commands and release the retained runtime window. Idempotent. Drop the native object too when finished. Previously returned snapshots stay valid.</p>
<h3 id="conversationwindowsubscriptionpage"><code>ConversationWindowSubscription::page</code></h3>
<p><strong>Current.</strong></p>
<p>1–200 rows, at most 200 retained; report a new visible anchor to page beyond saturated context. Zero timeout uses 30 seconds. After timeout/cancellation an accepted command may still complete through next(); refresh before retrying.</p>
<h3 id="conversationwindowsubscriptionset_visible_anchor"><code>ConversationWindowSubscription::set_visible_anchor</code></h3>
<p><strong>Current.</strong></p>
<p>Report a row in the installed replacement, not a pixel offset. No read acknowledgement.</p>
<h3 id="conversationwindowsubscriptionreturn_to_latest"><code>ConversationWindowSubscription::return_to_latest</code></h3>
<p><strong>Current.</strong></p>
<p>Resume following new arrivals. Retains the current row budget (up to 200).</p>
<h3 id="conversationwindowsubscriptionjump_to_message"><code>ConversationWindowSubscription::jump_to_message</code></h3>
<p><strong>Current.</strong></p>
<p>Missing targets fail explicitly. Commands may run while next() waits.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;subscriptions.rs&lt;/summary&gt;</p>
<h3 id="chatssubscriptionsnapshot"><code>ChatsSubscription::snapshot</code></h3>
<p><strong>Lower-level.</strong> For the corresponding lower-level subscription; use prepared screen windows for default chat UI.</p>
<p>Read the initial/current snapshot for this handle; follow its feature contract for one-shot versus repeatable reads.</p>
<h3 id="chatssubscriptionnext"><code>ChatsSubscription::next</code></h3>
<p><strong>Lower-level.</strong> For the corresponding lower-level subscription; use prepared screen windows for default chat UI.</p>
<p>Wait for the next value; None means the observation ended. Bind one receive loop to this handle.</p>
<h3 id="chatlistsubscriptionsnapshot"><code>ChatListSubscription::snapshot</code></h3>
<p><strong>Lower-level.</strong> For the corresponding lower-level subscription; use prepared screen windows for default chat UI.</p>
<p>Read the initial/current snapshot for this handle; follow its feature contract for one-shot versus repeatable reads.</p>
<h3 id="chatlistsubscriptionnext"><code>ChatListSubscription::next</code></h3>
<p><strong>Lower-level.</strong> For the corresponding lower-level subscription; use prepared screen windows for default chat UI.</p>
<p>Legacy row-only update stream.</p>
<h3 id="chatlistsubscriptionnext_update"><code>ChatListSubscription::next_update</code></h3>
<p><strong>Lower-level.</strong> For the corresponding lower-level subscription; use prepared screen windows for default chat UI.</p>
<p>Typed update stream, including atomic full-list replacement snapshots.</p>
<h3 id="messagessubscriptionsnapshot"><code>MessagesSubscription::snapshot</code></h3>
<p><strong>Lower-level.</strong> For the corresponding lower-level subscription; use prepared screen windows for default chat UI.</p>
<p>Read the initial/current snapshot for this handle; follow its feature contract for one-shot versus repeatable reads.</p>
<h3 id="messagessubscriptionnext"><code>MessagesSubscription::next</code></h3>
<p><strong>Lower-level.</strong> For the corresponding lower-level subscription; use prepared screen windows for default chat UI.</p>
<p>Wait for the next value; None means the observation ended. Bind one receive loop to this handle.</p>
<h3 id="timelinemessagessubscriptionsnapshot"><code>TimelineMessagesSubscription::snapshot</code></h3>
<p><strong>Lower-level.</strong> For the corresponding lower-level subscription; use prepared screen windows for default chat UI.</p>
<p>Read the initial/current snapshot for this handle; follow its feature contract for one-shot versus repeatable reads.</p>
<h3 id="timelinemessagessubscriptionnext"><code>TimelineMessagesSubscription::next</code></h3>
<p><strong>Lower-level.</strong> For the corresponding lower-level subscription; use prepared screen windows for default chat UI.</p>
<p>Await the next live update and return the resulting authoritative window. Windowing (ordering, dedup, head-anchoring while scrolled back, and the cap) is owned by the runtime, so this returns exactly the bounded window pagination operates on — render it directly. Use <code>next_update</code>(Self::next_update) instead to receive the raw delta.</p>
<h3 id="timelinemessagessubscriptionnext_update"><code>TimelineMessagesSubscription::next_update</code></h3>
<p><strong>Lower-level.</strong> For the corresponding lower-level subscription; use prepared screen windows for default chat UI.</p>
<p>Consume raw timeline deltas or a replacement page. Use either next or next_update, not both; the host maintains delta ordering and bounds.</p>
<h3 id="timelinemessagessubscriptionpaginate_backwards"><code>TimelineMessagesSubscription::paginate_backwards</code></h3>
<p><strong>Lower-level.</strong> For the corresponding lower-level subscription; use prepared screen windows for default chat UI.</p>
<p>Extend the window toward older history by up to <code>count</code> messages. Render the returned page directly. It is sorted, deduplicated, capped, and includes both pagination flags. Storage reads run off the caller thread. Pagination does not wait for a parked <code>next()</code> call, but it can wait for a refresh retry.</p>
<h3 id="timelinemessagessubscriptionpaginate_forwards"><code>TimelineMessagesSubscription::paginate_forwards</code></h3>
<p><strong>Lower-level.</strong> For the corresponding lower-level subscription; use prepared screen windows for default chat UI.</p>
<p>Extend the window toward the live head by up to <code>count</code> messages. Reaching the head clears <code>has_more_after</code>. The threading and refresh rules are the same as for <a href="#timelinemessagessubscriptionpaginate_backwards"><code>paginate_backwards</code></a>.</p>
<h3 id="groupstatesubscriptionsnapshot"><code>GroupStateSubscription::snapshot</code></h3>
<p><strong>Current.</strong></p>
<p>Read the initial/current snapshot for this handle; follow its feature contract for one-shot versus repeatable reads.</p>
<h3 id="groupstatesubscriptionnext"><code>GroupStateSubscription::next</code></h3>
<p><strong>Current.</strong></p>
<p>Wait for the next value; None means the observation ended. Bind one receive loop to this handle.</p>
<h3 id="eventssubscriptionnext"><code>EventsSubscription::next</code></h3>
<p><strong>Current.</strong></p>
<p>Wait for the next value; None means the observation ended. Bind one receive loop to this handle.</p>
<h3 id="notificationssubscriptionnext"><code>NotificationsSubscription::next</code></h3>
<p><strong>Current.</strong></p>
<p>Wait for the next value; None means the observation ended. Bind one receive loop to this handle.</p>
<h3 id="usersearchsubscriptionnext_update"><code>UserSearchSubscription::next_update</code></h3>
<p><strong>Current.</strong></p>
<p>Await the next step of the search, or <code>None</code> once it is over.</p>
<h3 id="presentedchatlistsubscriptionsnapshot"><code>PresentedChatListSubscription::snapshot</code></h3>
<p><strong>Lower-level.</strong> For the corresponding lower-level subscription; use prepared screen windows for default chat UI.</p>
<p>Take the initial snapshot once, with generation and sequence zero.</p>
<h3 id="presentedchatlistsubscriptionnext"><code>PresentedChatListSubscription::next</code></h3>
<p><strong>Lower-level.</strong> For the corresponding lower-level subscription; use prepared screen windows for default chat UI.</p>
<p>Wait for the next value; None means the observation ended. Bind one receive loop to this handle.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;Host-managed automatic attachment acquisition&lt;/summary&gt;</p>
<h3 id="marmotautomatic_fetch_policy"><code>Marmot::automatic_fetch_policy</code></h3>
<p>Read the account's durable <code>AutomaticFetchPolicyFfi</code> (<code>images</code>, <code>videos</code>, <code>audio</code>, <code>files</code>, <code>remote_avatars</code>, <code>sender_audience</code>, <code>host_policy</code>). Defaults to <code>Always</code> for images/audio/remote avatars, <code>UnmeteredOnly</code> for videos, <code>Never</code> for files, <code>AllMembers</code> sender audience, and <code>TrustedServersOnly</code> host policy.</p>
<h3 id="marmotset_automatic_fetch_policy"><code>Marmot::set_automatic_fetch_policy</code></h3>
<p>Persist the account's durable <code>AutomaticFetchPolicyFfi</code>. Immediately revokes stale in-flight automatic approvals, pauses affected automatic transfers, and wakes attachment and avatar workers.</p>
<h3 id="marmotbegin_network_class_update"><code>Marmot::begin_network_class_update</code></h3>
<p>Revoke current runtime network approval and issue a single-use runtime/account generation token before evaluating OS network or Lockdown Mode state. Works in both <code>NativeAutomatic</code> and <code>HostManaged</code> modes. Do not persist the token or reuse it across callbacks.</p>
<h3 id="marmotset_runtime_network_class"><code>Marmot::set_runtime_network_class</code></h3>
<p>Apply a runtime-only <code>RuntimeNetworkClassFfi</code> (<code>Unknown</code>, <code>Offline</code>, <code>Metered</code>, <code>Unmetered</code>, <code>Restricted</code>) for the current, unused generation. Stale or replayed generations return <code>false</code>. Never persisted to disk. <code>Restricted</code> denies all automatic fetches (OS Lockdown Mode, R9).</p>
<h3 id="marmottrusted_fetch_senders"><code>Marmot::trusted_fetch_senders</code></h3>
<p>List all explicitly trusted sender public keys (lowercase 64-character hex) for this account's automatic fetch policy. Private to the local account store; never published to Nostr.</p>
<h3 id="marmotset_trusted_fetch_sender"><code>Marmot::set_trusted_fetch_sender</code></h3>
<p>Add (<code>trusted = true</code>) or remove (<code>trusted = false</code>) a sender public key in this account's explicit trusted-sender allowlist. Returns whether membership changed. Removing trust immediately revokes in-flight automatic approvals while preserving already-ready local files.</p>
<h3 id="marmotclear_trusted_fetch_senders"><code>Marmot::clear_trusted_fetch_senders</code></h3>
<p>Clear all explicitly trusted sender public keys for this account. Returns whether any entries were removed. Immediately revokes in-flight automatic approvals while preserving already-ready local files.</p>
<h3 id="marmotbegin_attachment_permission_update"><code>Marmot::begin_attachment_permission_update</code></h3>
<p>Deprecated compatibility shim: revoke automatic permission for this account before asynchronous network/preference evaluation. Prefer <code>begin_network_class_update</code> and <code>set_runtime_network_class</code>. Returns a single-use runtime/account generation. Requires HostManaged construction; do not persist the token or mint a new one from a stale callback. See the <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/ATTACHMENT-ACCESS.md#host-managed-automatic-acquisition-0104">host-managed contract</a>.</p>
<h3 id="marmotrequest_automatic_attachment"><code>Marmot::request_automatic_attachment</code></h3>
<p>Submit idempotent automatic demand for an authoritative original source slot. Returns current status plus whether work was newly queued; preserves suppression, history, deadlines and retry budgets. Use from foreground and restored workers; never substitute explicit download-again or legacy downloadMedia after a local miss. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/ATTACHMENT-ACCESS.md#android-migration">Android migration</a>.</p>
<h3 id="marmotset_attachment_automatic_permission"><code>Marmot::set_attachment_automatic_permission</code></h3>
<p>Apply media-category permission using the generation captured before evaluating host policy. False means stale, foreign or already consumed; it is not permission to retry with a fresh token. Approval is runtime-only and cannot override the durable automatic policy. See the <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/ATTACHMENT-ACCESS.md#host-managed-automatic-acquisition-0104">permission lifecycle</a>.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;Durable local sends and caller correlation&lt;/summary&gt;</p>
<h3 id="marmotlocal_send_status"><code>Marmot::local_send_status</code></h3>
<p>Read a retained submission's local state without relay I/O. <code>None</code> means no retained
association. <code>Completed</code> describes the worker attempt; inspect its summary disposition
and follow timeline updates for later delivery. <code>Queued</code> and <code>EngineOwned</code> name the
send's event (<code>message_id_hex</code>), so a host that lost the acceptance learns it by asking
rather than by submitting again. <code>RefusedNewMembers</code> is final: a send limited to member accounts
(<code>send_custom_event_to_members_with_client_token</code>) was not sent because an unlisted account was
present in the selected encryption epoch when the engine was about to encrypt. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md">local sends</a>.</p>
<h3 id="marmotedit_local_message_with_client_token"><code>Marmot::edit_local_message_with_client_token</code></h3>
<p>Durably admit a revision of an original text or reply submitted with a client
token, even while the original awaits relay publication. Use a new edit token
for each submitted revision. The return value is local acceptance, not
delivery; follow the edit token with <code>local_send_status</code> and preserve rejected
text for retry. The original token must belong to the same account and group.
See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md#edits-of-a-pending-local-send-0110">pending edits</a>.</p>
<h3 id="marmotreply_to_message_with_client_token"><code>Marmot::reply_to_message_with_client_token</code></h3>
<p>Durably admit a reply and bind its optimistic bubble to an opaque local token.
Returns local acceptance before relay publication. Repeating the original request
and token returns the same identity; changed requests are rejected. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md">local sends</a>.</p>
<h3 id="marmotsend_message_draft_with_client_token"><code>Marmot::send_message_draft_with_client_token</code></h3>
<p>Atomically consume exactly the supplied draft revision and retain its token-bound
message. Prepared attachments must match selected descriptors. Returns local
acceptance, not delivery; never clear a newer composer on completion. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md">local sends</a>.</p>
<h3 id="marmotsend_prepared_media_with_client_token"><code>Marmot::send_prepared_media_with_client_token</code></h3>
<p>Admit an uploaded ordinary-media snapshot with its stable client token and optional captured draft revision. Conditional consumption is transactional, bound to ordered plaintext SHA-256 hashes, and preserves newer drafts. For a reply, use <code>send_prepared_media_reply_with_client_token</code>. See the <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md#captured-ordinary-media-drafts">captured-media contract</a> for token replay, interruption recovery and matching bindings.</p>
<h3 id="marmotsend_prepared_media_reply_with_client_token"><code>Marmot::send_prepared_media_reply_with_client_token</code></h3>
<p><code>send_prepared_media_with_client_token</code> as a reply to <code>target_message_id</code>: the media event carries the <code>e</code> and <code>q</code> tags of <code>reply_to_message_with_client_token</code>, which refuses only a blank target. A captured draft is consumed only while that revision is current and replies to the same target; a newer or cleared draft never blocks admission. See the <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md#captured-ordinary-media-drafts">captured-media contract</a>.</p>
<h3 id="marmotsend_custom_event_with_client_token"><code>Marmot::send_custom_event_with_client_token</code></h3>
<p>Admit an app-defined event durably under <code>send_custom_event</code>'s rules, with the same
token correlation and status reporting as <code>send_text_with_client_token</code>. Use it for an
answer or a control sent to an agent (kind 1202): the same token after a restart returns
the same event and sends nothing, so a retried interrupt is not sent twice. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md">local sends</a>.</p>
<h3 id="marmotsend_custom_event_to_members_with_client_token"><code>Marmot::send_custom_event_to_members_with_client_token</code></h3>
<p><strong>C:</strong> <code>marmot_send_custom_event_to_members_with_client_token</code>.</p>
<p><code>send_custom_event_with_client_token</code> limited to the listed member accounts: 64-character
hex account public keys, including the sending account's. The list limits accounts, not
devices; history delivery to devices linked later is governed separately. Case, order,
and duplicates are ignored. If an unlisted account is present in the selected encryption
epoch when the engine is about to encrypt the event, it is not sent and <code>local_send_status</code>
reports <code>RefusedNewMembers</code> (re-check the group roster and submit again with a new token if
it should still be sent); an account that joined and left before encryption does not cause
refusal. The normalized member list is part of the request bound to <code>client_token</code>. See
<a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md">local sends</a>.</p>
<h3 id="marmotsend_text_with_client_token"><code>Marmot::send_text_with_client_token</code></h3>
<p>Admit text durably outside the account publication queue. Use one token per logical
submission and reconcile by the exact token on timeline rows. Acceptance survives
caller cancellation and restart; delivery uses ordinary subscriptions. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md">local sends</a>.</p>
<h3 id="marmotsubmit_tagged_media"><code>Marmot::submit_tagged_media</code></h3>
<p>Durably admit a kind-9 message carrying uploaded attachments and application
tags, such as NIP-30 custom emoji and inline reply references. Preserve upload
epoch identities and attachment order. Reuse the original token and payload
to recover the same local send identity. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md">retry and delivery status</a>.</p>
<h3 id="marmotsubmit_tagged_reply"><code>Marmot::submit_tagged_reply</code></h3>
<p>Durably admit a kind-9 inline reply with application tags. MDK supplies the
<code>e</code> and <code>q</code> tags from <code>target_message_id</code>. Use <code>submit_thread_message</code> for a
NIP-22 comment. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md">retry and delivery status</a>.</p>
<h3 id="marmotsubmit_tagged_sticker"><code>Marmot::submit_tagged_sticker</code></h3>
<p>Durably admit a pack sticker with context tags. MDK checks the coordinate,
shortcode, and hash against the account's catalog. Do not supply a <code>sticker</code>
or <code>imeta</code> tag. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md">retry and delivery status</a>.</p>
<h3 id="marmotsubmit_tagged_text"><code>Marmot::submit_tagged_text</code></h3>
<p>Durably admit a kind-9 text message with application tags. Do not pass
<code>imeta</code> tags. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md">retry and delivery status</a>.</p>
<h3 id="marmotsubmit_thread_message"><code>Marmot::submit_thread_message</code></h3>
<p>Durably admit a NIP-22 comment with text, uploaded attachments, or both.
MDK resolves <code>parent_message_id</code> in the local timeline and builds the placement
tags. Pass the attachment references with their upload epoch identity and in
display order. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md">retry and delivery status</a>.</p>
<h3 id="marmotupload_media_with_client_token"><code>Marmot::upload_media_with_client_token</code></h3>
<p>Upload encrypted attachments and optionally admit the resulting token-bound message.
The result includes uploaded references and optional local acceptance. Uploads themselves
are not idempotent or restart-resumable; query token status after unknown outcomes.
See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md">local sends</a> for cancellation and epoch-bound media handling.</p>
<h3 id="marmotabandon_uploaded_media"><code>Marmot::abandon_uploaded_media</code></h3>
<p>Release the staging of uploaded references the host will not admit, such as a <code>send = false</code> upload whose send was cancelled or refused for good. References a pending or engine-owned message owns keep their staging; repeating the call is safe. Returns once the release is durable. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md#media">local sends</a>.</p>
<h3 id="marmotupload_media_files_with_client_token"><code>Marmot::upload_media_files_with_client_token</code></h3>
<p><strong>C:</strong> <code>marmot_upload_media_files_with_client_token</code>.</p>
<p>File-backed <code>upload_media_with_client_token</code>: every attachment is stored locally and uploaded before durable token admission; a source the disk cannot hold fails with <code>StorageFull</code> before anything is uploaded. Cancellation observed before admission starts returns an error and admits nothing. Once admission starts it is not interruptible, even before durable acceptance returns; follow <code>local_send_status</code> and timeline delivery, including uncertain-delivery handling. Admission rejects references from a source epoch that is no longer current with <code>MediaReferenceStaleEpoch</code> (upload again). The epoch-pinned engine send runs after admission, so a refusal there, for an unsettled epoch or a branch change at the same epoch number, is reported by <code>local_send_status</code> as <code>Rejected</code>, which does not say why, rather than returned by the call. There is no fixed worker-response timeout; per-endpoint network deadlines still apply.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;Stateless public-event verification&lt;/summary&gt;</p>
<h3 id="verify_public_nostr_event_json"><code>verify_public_nostr_event_json</code></h3>
<p>Verify both the canonical ID and BIP-340 signature of a public Nostr event.
This stateless helper needs no <code>Marmot</code> object or account and returns <code>false</code>
for malformed JSON or failed verification. It does not establish an allowed
author, kind, tag, relay provenance, or MLS group-membership policy; the host
must enforce those separately and bound any untrusted JSON before passing it.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;Audit v5 tracker and configuration&lt;/summary&gt;</p>
<h3 id="marmotaudit_delivery_status_v5"><code>Marmot::audit_delivery_status_v5</code></h3>
<p>Read each account's persisted v5 OTLP delivery status without dialing or touching the delivery cursor. Use it to show &quot;audit delivery stalled since X: reason&quot;: <code>last_success_at_ms</code> against <code>last_failure</code>, whose <code>kind</code> separates local failures (<code>StateOverLimit</code>, <code>TooManyOpenFiles</code>, <code>LocalIo</code>, <code>LocalBlocked</code>) from receiver verdicts and whose <code>http_status</code> is set when the receiver answered. <code>paused</code> is true after <code>ReceiverBlocked</code> (for example <code>401</code>) for the configured destination; changing the destination, endpoint or token, or calling <code>post_audit_log_tracker_update_v5</code>, retries it. <code>ReceiverRejected</code> counts rows the receiver refused in <code>rejected_batches</code> while delivery continues. <code>backlog</code> is the last measured undelivered bytes, segments, gaps and oldest undelivered record time, as of <code>observed_at_ms</code>. Accounts that never ran a v5 pass report no failure and no backlog.</p>
<h3 id="marmotpost_audit_log_tracker_update_v5"><code>Marmot::post_audit_log_tracker_update_v5</code></h3>
<p>Run an immediate v5 OTLP delivery pass. Safe to call unconditionally: <code>enabled</code> reports the audit recording switch, and <code>v5</code> is absent when no dedicated sender is configured; when present, accepted batches, pending accounts, blocked accounts, and idle accounts report the delivery state. A manual pass also retries accounts whose automatic delivery is paused. Automatic activity triggers use the same v5 sender and retry policy.</p>
<h3 id="marmotset_audit_otlp_config_v5"><code>Marmot::set_audit_otlp_config_v5</code></h3>
<p>Install or remove an in-memory v5 OTLP audit destination. With <code>enabled: true</code>, provide a stable destination identity, an HTTPS <code>/v1/logs</code> endpoint, and a bearer token; local loopback testing additionally requires <code>allow_loopback_dev: true</code>. The returned configuration always omits the token. With <code>enabled: false</code>, the runtime clears the sender. This does not enable recording or persist credentials. A configuration change fences in-flight acknowledgments.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;Account attachment history&lt;/summary&gt;</p>
<h3 id="accountattachmentversionchange_since"><code>AccountAttachmentVersion::change_since</code></h3>
<p>Compare a freshly read account version with the original loaded-page baseline. RestartRequired discards loaded rows; Additions offers a head refresh while old-page cursors remain valid. The opaque value is not a row count; retain it in memory only.</p>
<h3 id="marmotaccount_attachment_history_page"><code>Marmot::account_attachment_history_page</code></h3>
<p>Read at most 100 indexed attachment candidates across one local account with group, sender and inclusive date constraints. Empty filtered pages can have a continuation. Keep handles in memory, replace pages on RestartRequired, and use the typed metadata with the existing on-demand open/download APIs. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/ACCOUNT-ATTACHMENT-HISTORY.md">Account attachment history</a> for bounds and ownership.</p>
<h3 id="marmotaccount_attachment_history_version"><code>Marmot::account_attachment_history_version</code></h3>
<p>Read the constant-work local account attachment change token, including after exhaustion. No network, acquisition or decryption starts. Keep the original loaded-page baseline and compare it using change_since; replace rows on RestartRequired and offer refresh on Additions.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;Native startup diagnostics&lt;/summary&gt;</p>
<h3 id="marmotset_startup_diagnostics_enabled"><code>Marmot::set_startup_diagnostics_enabled</code></h3>
<p>Explicitly enable or revoke bounded native progress for a diagnostic investigation. Capture is off by default and shared by clones of this app handle. It does not change database content, diagnostic-sharing/upload consent, network behavior or cryptographic settings. Re-enabling an already-enabled capture preserves its history; disabling clears it and fences in-flight observations from later captures. Enable before the first account policy read when diagnosing account opening.</p>
<h3 id="marmotstartup_diagnostics_snapshot"><code>Marmot::startup_diagnostics_snapshot</code></h3>
<p>Synchronously clone fixed native phases, monotonic durations and migration progress from independent memory. This does not query account storage or the keystore, and remains usable before <code>start</code> or while an account-opening future is blocked. At most 16 active scopes and 96 events are retained; drop counters expose truncation. Tokens are anonymous process-local scope numbers. No identifiers, paths, call arguments/results, keys or error messages are returned. Bound serialized host exports separately and collect only in an explicitly enabled diagnostic flow.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;Public event previews&lt;/summary&gt;</p>
<h3 id="marmotcached_public_event_previews"><code>Marmot::cached_public_event_previews</code></h3>
<p>Network-free read of cached public Nostr events referenced from message content, for first-frame rendering of event cards. Pass up to 16 <code>note</code>, <code>nevent</code>, <code>naddr</code> or hex event-ID references, with or without <code>nostr:</code>; each gets one row in input order, duplicates included, echoing the reference. <code>Present</code> rows carry the signature-verified event JSON and an optional <code>share_reference</code> with public relay hints for the same target. Use that URI for copying when present and fall back to the authored reference otherwise. <code>Deleted</code> means the author published a NIP-09 deletion; <code>Missing</code> is not durable, so call <code>resolve_public_event_preview</code>; <code>Unsupported</code> rows never resolve. More than 16 references fails with <code>InvalidPublicEventReferences</code>; split the batch. The cache is per account and survives restarts. A cold call may open the account's encrypted cache, so warm it off the UI thread. Read author names and avatars from <code>cached_identity_projections</code>.</p>
<h3 id="marmotresolve_public_event_preview"><code>Marmot::resolve_public_event_preview</code></h3>
<p>Keep this synchronous SQLCipher read off the UI thread. <code>ready</code> means a current compatible KeyPackage has not expired, not that a particular client is installed. <code>unknown</code> covers missing, stale, incomplete, malformed, replaced, and expired results. A completed clean, deleted, or obsolete miss is <code>not_found</code> for 15 minutes.
Fetch one referenced event from at most two safe relay hints plus the configured directory relays when it is missing or stale, store it if it verifies and matches, and return the resulting local state. An event-ID preview refetches after 30 minutes if relay coverage was incomplete or the preview predates relay hint retention. <code>naddr</code> previews also refetch after 30 minutes and keep the newest version. Author-signed NIP-09 deletions apply in either tag form: an <code>e</code> tag removes that event (an <code>naddr</code> falls back to the previous version), an <code>a</code> tag removes every version up to its timestamp. Calls within 30 seconds of a finished fetch for the same reference return local state without network I/O, as does any call while the row is fresh, so call it for every reference a screen shows. A failed or empty fetch keeps prior content and stores no miss.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;deployment.rs&lt;/summary&gt;</p>
<h3 id="marmot_deployment_neutral"><code>marmot_deployment_neutral</code></h3>
<p><strong>Current free function.</strong> Generated Swift/Kotlin name: <code>marmotDeploymentNeutral</code>. <strong>C:</strong> <code>marmot_deployment_neutral</code>.</p>
<p>A deployment with no services: recovery requires every relay on a route, onboarding searches only the host's discovery relays, there is no Open Ranking tier, moderation reporting refuses a destination, and the keychain service is <code>org.marmot-protocol.mdk</code>. With no media servers new groups stay text-only, and with no group-image server group images are refused. Start here and fill in the services your deployment operates.</p>
<h3 id="marmot_deployment_white_noise"><code>marmot_deployment_white_noise</code></h3>
<p><strong>Current free function.</strong> Generated Swift/Kotlin name: <code>marmotDeploymentWhiteNoise</code>. <strong>C:</strong> <code>marmot_deployment_white_noise</code>.</p>
<p>White Noise's deployment: its recovery relays, discovery indexers, media and image servers, Vertex Open Ranking, moderation label namespace, keychain service <code>com.marmot.whitenoise</code>, its relays' 2 MiB event limit and its staging and production push servers' <code>marmot-push-v2</code> keys. White Noise apps pass it to every constructor. Keep <code>keychain_service</code> unchanged for an existing install, or its account secrets are stranded.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;Backup recovery and observation&lt;/summary&gt;</p>
<h3 id="backuprestoresubscriptionnext"><code>BackupRestoreSubscription::next</code></h3>
<p>Wait for the next aggregate progress or availability revision; <code>None</code> means the worker closed. This receive is cancellation-safe. Closing the observer does not cancel restore; use the named operation command.</p>
<h3 id="backuprestoresubscriptionsnapshot"><code>BackupRestoreSubscription::snapshot</code></h3>
<p>Take the initial status exactly once; later calls return <code>None</code>. Use <code>next</code> for changes or <code>backupRestoreStatus</code> for a fresh read. This observer owns neither recovery words nor the operation.</p>
<h3 id="marmotbackup_history_availability"><code>Marmot::backup_history_availability</code></h3>
<p>Read private words-again hints for a currently joined chat, using its variable-length MLS group id. A hint does not prove downloadable content or create membership; <code>recovery_public_key_hex</code> is variable-length lowercase hex (2,446 hex chars for Recovery Key v2 <code>tagged_pk</code>, or 64 hex chars for legacy 32-byte v1 keys). Re-read after a restore-watch revision or real join.</p>
<h3 id="marmotbackup_restore_status"><code>Marmot::backup_restore_status</code></h3>
<p>Read aggregate status without changing the operation. <code>Complete</code> means eligible work settled, not global completeness or proof that a pointer existed. Counts retain committed prefixes after cancellation.</p>
<h3 id="marmotbackup_settings"><code>Marmot::backup_settings</code></h3>
<p>Read the selected account backup settings, including whether this device writes. Use this authoritative read after setup or a concurrent setting change; submitting a change is not proof it remains selected.</p>
<h3 id="marmotbegin_backup_restore"><code>Marmot::begin_backup_restore</code></h3>
<p>Start one ephemeral manual history-only restore per account from existing recovery words; accepts both 24-word Recovery Key v2 and legacy 12-word v1 phrases and rejects other word counts. Only current own-leaf member chats can receive history; current keys and archived preferences stay unchanged. Keep the returned opaque operation token for cancellation. Clear host-owned word copies promptly; generated strings are not secure buffers.</p>
<h3 id="marmotbegin_recovery_words"><code>Marmot::begin_recovery_words</code></h3>
<p>Generate twenty-four new BIP-39 words (Recovery Key v2: <code>MLKEM768-X25519</code>, <code>HKDF-SHA384</code>, <code>ChaCha20Poly1305</code>) for backup setup and two 1-based confirmation positions. Show once and confirm answers in that order. Never persist or log the words; this is separate from restoring with existing words.</p>
<h3 id="marmotcancel_backup_restore"><code>Marmot::cancel_backup_restore</code></h3>
<p>Cancel only the named account-scoped operation. A stale valid token returns false; a malformed token is rejected. Committed history remains. Retry requires words again; dropping a watch does not call this command.</p>
<h3 id="marmotcancel_recovery_words"><code>Marmot::cancel_recovery_words</code></h3>
<p>Forget a pending recovery-word confirmation without changing existing account backups. Clear host-managed display/input copies separately.</p>
<h3 id="marmotconfirm_recovery_words"><code>Marmot::confirm_recovery_words</code></h3>
<p>Confirm the two requested words in position order. Busy or error results keep the core setup for another try. MDK guards its owned queued answers; caller/generated copies still need host handling. Read backup settings again to render the selected outcome.</p>
<h3 id="marmotrun_due_backup_pass"><code>Marmot::run_due_backup_pass</code></h3>
<p>Await one current or newly admitted due pass through serialized settlement and credit release. NotStarted means this call joined/admitted none; FinishedAttempt includes failed attempts and does not prove pointer publication. This neither forces work nor waits for future due work or global idleness. Cancelling the host await detaches only the waiter; worker stop/replacement returns TransportClosed. The host bounds its OS task lifetime; disabled device groups return NotStarted without starting a worker.</p>
<h3 id="marmotset_runtime_backup_background_conditions"><code>Marmot::set_runtime_backup_background_conditions</code></h3>
<p>Report the runtime-wide current Wi-Fi and charging facts before workers exist and on changes; both are required for background admission. The latest report survives account-worker replacement and intervals with no workers, while a new runtime starts closed. This requires no account and starts no worker; eligible reports wake existing due dispatchers. An admitted pass settles after false. Manual restore remains independent.</p>
<h3 id="marmotset_backup_background_conditions"><code>Marmot::set_backup_background_conditions</code></h3>
<p>Compatibility wrapper for the runtime-wide platform report. It validates the existing active, signable, fully onboarded account before changing the shared facts and never starts that account worker. Prefer the account-free runtime setter; no parameter or return layout changed. Admitted passes settle after false; manual restore is independent.</p>
<h3 id="marmotturn_off_backups"><code>Marmot::turn_off_backups</code></h3>
<p>Disable future account backups through the selected account setting. Existing archives remain; this is not archive deletion or cancellation of an already admitted pass.</p>
<h3 id="marmotwatch_backup_restore"><code>Marmot::watch_backup_restore</code></h3>
<p>Observe one initial snapshot and later progress/availability revisions. Closing the watch stops observation only. Keep its account context and cancel explicitly with the operation token when desired.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;commands/emoji_set.rs&lt;/summary&gt;</p>
<h3 id="marmotemoji_set"><code>Marmot::emoji_set</code></h3>
<p>Reads one stored set by coordinate (<code>30030:&lt;pubkey&gt;:&lt;d&gt;</code>) or <code>naddr</code> without network I/O, on the blocking pool. Returns none when it is not stored; use <code>fetch_emoji_set</code> for an explicit network fetch.</p>
<h3 id="marmotemoji_sets"><code>Marmot::emoji_sets</code></h3>
<p>Reads the encrypted emoji set projection on the blocking pool, off the caller's thread. <code>installed_only</code> returns installed snapshots in install order; otherwise the newest discovered sets first. <code>search</code> matches title, description, author (hex or <code>npub</code>) and shortcodes. No network I/O.</p>
<h3 id="marmotfetch_emoji_set"><code>Marmot::fetch_emoji_set</code></h3>
<p>Fetches one set from a pasted coordinate or <code>naddr</code>, trying up to 8 of the <code>naddr</code>'s relay hints and then the account relays, and stores it. Text only. Refused with <code>InvalidEmojiSet</code> for malformed input or a set with no valid emoji, <code>EmojiSetNotFound</code> when no relay has it.</p>
<h3 id="marmotfetch_emoji_set_asset"><code>Marmot::fetch_emoji_set_asset</code></h3>
<p>Downloads and validates one emoji of a stored set for a preview, with the same limits as install. Nothing is stored. Kept as its own call so the host can disclose it: it reveals the user's IP address to the image host the set's author chose, so call it only after the user opens the set. <code>expected_event_id_hex</code> is the <code>event_id_hex</code> of the version shown: when a sync or fetch has stored another version since, the call fails with <code>EmojiSetChanged</code> before any download.</p>
<h3 id="marmotfetch_emoji_set_cover"><code>Marmot::fetch_emoji_set_cover</code></h3>
<p>Downloads and validates a stored set's cover image (<code>image_url</code>, its <code>image</code> tag) under the emoji image limits, through the same hardened public fetch as <code>fetch_emoji_set_asset</code>. Nothing is stored. It reveals the user's IP address to the host the set's author chose, so call it only after the user opens the set, never from a list; MDK loads it so the host never fetches set images itself. <code>expected_event_id_hex</code> is the version shown: another stored version fails with <code>EmojiSetChanged</code> before any download. A set without a cover fails with <code>EmojiSetNotFound</code>.</p>
<h3 id="marmotinstall_emoji_set"><code>Marmot::install_emoji_set</code></h3>
<p>Snapshots the stored set version (its event id), downloads each emoji once over hardened HTTPS (public hosts only, redirects re-checked), validates it (4 MiB, 4096 px per side, 200 frames, PNG/APNG, GIF, WebP or JPEG decided by the bytes; a response typed as a non-image such as <code>text/html</code> is refused, any <code>image/*</code> type is accepted) and stores the bytes and SHA-256 under the account. <code>expected_event_id_hex</code> binds the install to the version the user was shown, including a reinstall for <code>update_available</code>: another stored version fails with <code>EmojiSetChanged</code> (carrying <code>current_event_id_hex</code>) before any download, and nothing stored fails with <code>EmojiSetNotFound</code>; install never fetches the set itself. <code>control</code> (<code>EmojiSetInstallControlFfi</code>) reports progress and cancels; a cancelled install, or one stopped by runtime shutdown or close, fails with <code>EmojiSetInstallCancelled</code> and stores nothing, leaving any previous snapshot as it was. Invalid, duplicate, failed and over-cap entries are reported in <code>skipped</code>, not fatal. Reinstalling the installed version keeps each verified image whose refresh fails or does not fit; that entry stays installed, counts in <code>installed_count</code> and is not in <code>skipped</code>. A later change to the set's URLs or images never reaches the stored bytes until the user reinstalls. Caps: 50 installed sets, 500 emoji and 32 MiB per set, 128 MiB in all (<code>EmojiSetLimit</code>). Reveals the user's IP address to every image host in the set: call only after the user taps Install.</p>
<h3 id="marmotinstalled_custom_emoji"><code>Marmot::installed_custom_emoji</code></h3>
<p>Every installed emoji, flattened in set install order then set order, for a picker: set coordinate and title, author, shortcode, MIME, dimensions, frames, SHA-256 and size. No URL. Shortcode collisions between installed sets are flagged with <code>shortcode_collision</code>, not resolved; host built-ins such as <code>marmot</code> and <code>wn</code> win in the host. No network I/O; the read runs on the blocking pool.</p>
<h3 id="marmotread_installed_custom_emoji"><code>Marmot::read_installed_custom_emoji</code></h3>
<p>Reads an installed emoji's stored bytes (up to 4 MiB), checked against the SHA-256 recorded at install; a mismatch is an error, never other bytes. No network I/O; the read and hash run on the blocking pool. To use an emoji in a chat, upload these bytes as an encrypted attachment (<code>send_tagged_media</code>); never put the set's image URL or address in a message.</p>
<h3 id="marmotsync_emoji_sets"><code>Marmot::sync_emoji_sets</code></h3>
<p>Fetches up to 60 of the newest kind-30030 sets from the account's relays (the sticker discovery relays), keeping only the newest version of each address and at most 16 versions per fetch. Sets with no valid emoji are hidden. A <code>search</code> that is an <code>npub</code> or hex public key narrows the fetch to that author. Text only: never fetches an image.</p>
<h3 id="marmotuninstall_emoji_set"><code>Marmot::uninstall_emoji_set</code></h3>
<p>Removes an installed snapshot and its stored bytes. Returns whether the set was installed. The discovered set stays in the projection. No network I/O.</p>
<h3 id="marmotuser_emoji_list"><code>Marmot::user_emoji_list</code></h3>
<p>Reads the account's own kind-10030 emoji list and the kind-30030 sets its <code>a</code> tags point to (at most 64), for suggestions. Its loose <code>emoji</code> tags come back as <code>own_emoji</code>, installable as the pseudo-set <code>10030:&lt;pubkey&gt;:</code>. Text only. MDK never publishes or edits kind 10030; it is a public list shared with other clients.</p>
<p>&lt;/details&gt;</p>
<h2 id="relay-liveness">Relay liveness</h2>
<h3 id="marmotaccount_relay_liveness"><code>Marmot::account_relay_liveness</code></h3>
<p>Read every configured relay's canonical URL and current account-pool state without dialing.
Unobserved sessions are <code>Unknown</code>; closed configured sessions retain <code>Offline</code>. Optional attempt times and
bounded connection-error categories are session-local. See the <a href="__MARMOT_BASE__docs/native-apps.html#relay-liveness">state and privacy contract</a>;
aggregate <code>relay_health</code> is unchanged.</p>
<h3 id="marmotreconnect_relay"><code>Marmot::reconnect_relay</code></h3>
<p>Reconnect one configured relay through its running account worker after the normal dial-safety check, preserving existing
socket roles and ownership. New manual connections follow configured membership, independently of UI observers.
After dispatch, wait up to five seconds for the next observed attempt state, which may be <code>Connecting</code> rather than a successful
connection. Use the liveness subscription for the eventual outcome; this does not establish message delivery.</p>
<h3 id="marmotsubscribe_relay_liveness"><code>Marmot::subscribe_relay_liveness</code></h3>
<p>Open an account-scoped observer before reading its initial snapshot. Take <code>snapshot()</code> once, then apply each
<code>next()</code> list as a complete replacement. Updates follow socket, account-pool, and configured-list changes without
polling and may coalesce intermediate states. Close the observer when leaving the settings screen.</p>
<h3 id="relaylivenesssubscriptioncancel"><code>RelayLivenessSubscription::cancel</code></h3>
<p>Stop this observer and wake pending receives with <code>None</code>. Future receives also return <code>None</code>.
The call does not disconnect the account's relays; release the foreign handle separately.</p>
<h3 id="relaylivenesssubscriptionnext"><code>RelayLivenessSubscription::next</code></h3>
<p>Wait for a complete replacement list. Slow consumers may skip intermediate states; cancellation does not consume
an update. <code>None</code> ends the stream after close or runtime shutdown. A read failure propagates as <code>MarmotKitError</code>
and ends this observer. Snapshot production runs on MDK's runtime, not the calling host thread.</p>
<h3 id="relaylivenesssubscriptionsnapshot"><code>RelayLivenessSubscription::snapshot</code></h3>
<p>Take the initial list once; subsequent calls return an empty list. An empty first list is valid for an account
without configured relay entries. This method does not consume a later update or initiate a connection.</p>
<h2 id="account-relay-health">Account relay health</h2>
<h3 id="marmotaccount_relay_health"><code>Marmot::account_relay_health</code></h3>
<p>Read the account's relay health from its cached inbox and NIP-65 lists, the dial policy and this process's inbox checks: one row per relay with its
roles, state, policy fault and liveness, and warnings about invitations sent through the published inbox list, each
with a severity, the relays it concerns and the actions that would fix it. Never dials. An inbox list MDK does not hold reads as
<code>inbox_list: Unknown</code> and raises no warning. Re-read on <code>RelayHealthChanged</code>. See the
<a href="__MARMOT_BASE__docs/native-apps.html#account-relay-health">conditions for each warning</a>; keep a default branch over its enums.</p>
<h3 id="marmotcheck_account_relays"><code>Marmot::check_account_relays</code></h3>
<p>Ask the account's worker to check whether its inbox relays serve the account's inbox, then return
<code>account_relay_health</code> as it reads after the check. The worker gives each allowed inbox relay (the first 16 by URL) one
bounded read of the account's gift wraps (kind 1059 addressed to it) on a connection of its own, answered with the
signer it holds, within 15 seconds; a relay the policy refuses is never dialed. A remote or host signer may be asked to
sign a relay's authentication challenge, so call it from a user action for such an account. While a check of the
account runs it is refused at once with <code>RelayCheckRunning</code>; without a running account worker it fails as the account
not being active and dials nothing. A check in which no relay answered changes nothing. The returned health is the
answer; <code>RelayHealthChanged</code> follows a changed answer from the worker. See
<a href="__MARMOT_BASE__docs/native-apps.html#account-relay-health">what each state means</a>.</p>
<p>&lt;details&gt;
&lt;summary&gt;nip46.rs&lt;/summary&gt;</p>
<h3 id="marmotnip46_new"><code>Marmot::nip46_new</code></h3>
<p>Create an offline MDK-owned session from a bunker URI, pairing config, or secret export. Review and approve permissions before URI access or connection. Imports do not silently approve grants. No host signer callback is retained; the handle belongs to its creating Marmot object.</p>
<p><a href="__MARMOT_BASE__docs/native-apps.html#nip-46-accounts">Session lifecycle</a></p>
<h3 id="marmotbegin_nip46_onboarding"><code>Marmot::begin_nip46_onboarding</code></h3>
<p><strong>Current.</strong></p>
<p>Adopt an already-verified <code>Ready</code> MDK-owned NIP-46 session into MDK's durable interactive onboarding flow without publishing relay lists or KeyPackages yet. Await successful <code>connect</code> first; other states, foreign-owner handles (<code>ExternalSignerMismatch</code>), unlinked accounts, and existing local-signing accounts are rejected without mutating account state. Persists the NIP-46 credentials and gates the account until <code>run_onboarding</code> reaches <code>snapshot.ready</code>. Cold restarts restore the NIP-46 session and keep the account gated; <code>nip46_resume</code> returns the live session during setup, and <code>cancel_onboarding</code> / <code>recover_onboarding</code> detach and erase the local pairing.</p>
<p><a href="__MARMOT_BASE__docs/native-apps.html#nip-46-accounts">Session lifecycle</a></p>
<h3 id="marmotnip46_login"><code>Marmot::nip46_login</code></h3>
<p><strong>Compatibility.</strong> Prefer <code>begin_nip46_onboarding</code> for an interactive imported-account workflow.</p>
<p>Create or reopen the external account using the verified shared signer and persist its communication credentials through MDK's configured secret store. Requires a successful explicit <code>connect</code> and an already-verified <code>Ready</code> session; other states are rejected without connecting, discovering relays, or creating an account. Messaging relay-list discovery and default publication follow external-signer login. Empty inbox relays reuse defaults. A session from another Marmot object returns <code>ExternalSignerMismatch</code> before network work.</p>
<p>Once Native adoption is admitted, caller cancellation only stops waiting; runtime-owned work continues. Pairing is a separate bounded, caller-cancellable <code>connect</code> call and makes no account changes while unbound. Explicit session cancel, disconnect, or logout interrupts adoption; shutdown interrupts and settles owned work before returning.</p>
<p>Adoption retains its admission generation through binding and network waits. A later explicit reconnect cannot resume adoption retired by disconnect.</p>
<p>Rollback does not reset newer-generation transport state or cancel its pending requests.</p>
<p>Before commit, a failed Native handoff restores the previous local callback and grant record without deleting pre-existing credentials. Completed accounts rebind without reopening setup and restore prior activation on failure. Already-published KeyPackages are not retracted. New and incomplete accounts retain pairing for possibly exposed publication retries. Post-commit journal cleanup errors do not revoke a network-ready account. Account sign-out cleanup remains explicit; legacy host login behavior is unchanged.</p>
<p><a href="__MARMOT_BASE__docs/native-apps.html#nip-46-accounts">Session lifecycle</a></p>
<h3 id="marmotnip46_register"><code>Marmot::nip46_register</code></h3>
<p>Attach a verified imported session to an existing account, persist credentials, and activate the worker. A different attached session must be removed before replacement. A foreign-owner handle returns <code>ExternalSignerMismatch</code>. Ordinary cold startup restores MDK-owned sessions without this import path.</p>
<p>Admitted adoption outlives caller cancellation and is interrupted and settled by shutdown, as with <code>nip46_login</code>. If no prior callback exists, a verified pairing remains attached for recovery when worker startup fails.</p>
<p><a href="__MARMOT_BASE__docs/native-apps.html#nip-46-accounts">Session lifecycle</a></p>
<h3 id="marmotnip46_resume"><code>Marmot::nip46_resume</code></h3>
<p>Obtain the account's shared session from MDK-owned credentials, without a host descriptor or signer callback. Persisted approval is retained unchanged; changed required grants need explicit review. Startup restores local credentials before workers; a missing account-identity proof can require bounded remote signing.</p>
<p><a href="__MARMOT_BASE__docs/native-apps.html#nip-46-accounts">Session lifecycle</a></p>
<h3 id="marmotnip46_remove"><code>Marmot::nip46_remove</code></h3>
<p>Detach the account's shared session and remove its persisted communication credentials. This does not replace account sign-out or data wiping. The call keeps running when it is cancelled (mdk#3670).</p>
<p><a href="__MARMOT_BASE__docs/native-apps.html#nip-46-accounts">Session lifecycle</a></p>
<h3 id="nip46sessionffipermissions"><code>Nip46SessionFfi::permissions</code></h3>
<p>Read the currently required version and grants without recording review, approving access, or doing network work.</p>
<h3 id="nip46sessionffireview_permissions"><code>Nip46SessionFfi::review_permissions</code></h3>
<p>Record the exact required snapshot for user review. Review does not approve; display its version and grants before calling approval.</p>
<h3 id="nip46sessionffiapprove_permissions"><code>Nip46SessionFfi::approve_permissions</code></h3>
<p>Approve only the previously reviewed version and exact grant set after user consent. Missing review or changed grants return <code>PermissionApprovalRequired</code>. An imported descriptor, including one exported with approval metadata, does not grant access by itself. Bound account credential persistence runs on a blocking worker and finishes even if the foreign caller cancels its wait.</p>
<h3 id="nip46sessionfficonnect"><code>Nip46SessionFfi::connect</code></h3>
<p>Pair or reconnect, verify the pinned account public key, and adopt policy-checked signer relay changes. Returns user hex; messaging relays are unchanged. Requires permission approval. The independently driven native transport does not block the host or Tokio async workers. Cancelling a pending foreign call cancels its scoped request.</p>
<h3 id="nip46sessionffipairing_offer"><code>Nip46SessionFfi::pairing_offer</code></h3>
<p>Install the client-pairing listener and await relay subscription acknowledgements before returning the credential-bearing URI. Display that URI only after this call succeeds, then await connect while the pairing UI remains visible. Requires explicit permission approval and an unpaired client-initiated session. Cancellation retires the offer; obtain and display a fresh one before retrying.</p>
<h3 id="nip46sessionffiuri"><code>Nip46SessionFfi::uri</code></h3>
<p>Return the credential-bearing pairing URI locally after permission approval. This accessor does not install a listener; use <code>pairing_offer</code> before displaying a client-initiated QR code. Never log or persist either URI as ordinary settings.</p>
<h3 id="nip46sessionffiexport"><code>Nip46SessionFfi::export</code></h3>
<p>Export secret communication credentials and pinned identities as compatibility JSON for an optional encrypted-vault backup. MDK-owned resume does not require this export. Logged-out credentials cannot be exported.</p>
<h3 id="nip46sessionffistatus"><code>Nip46SessionFfi::status</code></h3>
<p>Read local typed state, optional privacy-safe error, auth URL, request ID, and generation. No keys, pairing URI, or signer request payload is included. <code>Approval</code> is an intermediate challenge, not successful RPC completion.</p>
<h3 id="nip46sessionffistate_json"><code>Nip46SessionFfi::state_json</code></h3>
<p>Read the compatibility JSON status used by C. Existing state/detail/auth-url fields are retained with request, generation, and typed-error metadata. No network work.</p>
<h3 id="nip46sessionffiping"><code>Nip46SessionFfi::ping</code></h3>
<p>Check the remote signer through the independently driven shared transport. Failures retain the typed session reason. Cancelling a pending foreign call cancels its scoped request without terminally cancelling the session.</p>
<h3 id="nip46sessionffidisconnect"><code>Nip46SessionFfi::disconnect</code></h3>
<p>Interrupt transport work and advance its generation while permitting explicit reconnection. Does not remove persisted credentials.</p>
<h3 id="nip46sessionfficancel_request"><code>Nip46SessionFfi::cancel_request</code></h3>
<p>Cancel one matching pending request without cancelling the session. Stale IDs return <code>RequestNotFound</code>; other sessions are unaffected.</p>
<h3 id="nip46sessionfficomplete_auth"><code>Nip46SessionFfi::complete_auth</code></h3>
<p>Acknowledge a matching auth challenge after reviewing its URL. The pending RPC still needs its final remote response. Stale IDs return <code>RequestNotFound</code>.</p>
<h3 id="nip46sessionfficancel"><code>Nip46SessionFfi::cancel</code></h3>
<p>Permanently cancel this session and interrupt pending work, including synchronous identity-proof callbacks. Does not remove persisted credentials or revoke an optional saved export.</p>
<h3 id="nip46sessionffilogout"><code>Nip46SessionFfi::logout</code></h3>
<p>Attempt bounded remote courtesy logout and erase the session's communication credentials even when no acknowledgement arrives or the foreign caller cancels its wait. Successful local erasure detaches the revoked signer so a fresh pairing can be registered in the same process. A vault deletion error stops signing but retains cleanup ownership; retry logout or account-level removal after the vault recovers. This does not sign out the MDK account; account sign-out already leaves attached handles logged out.</p>
<p>&lt;/details&gt;</p>
`,g={__name:"native-api.html",setup(p){return(m,o)=>{const n=s("DocumentationPage");return i(),a("div",null,[o[0]||(o[0]=t("h1",{id:"marmotkit-api",tabindex:"-1"},[t("a",{class:"header-anchor",href:"#marmotkit-api"},[t("span",null,"MarmotKit API")])],-1)),r(n,{document:{repo:e(d),version:e(c),sourceUrl:e(l),html:e(h)}},null,8,["document"])])}}},_=JSON.parse('{"path":"/docs/native-api.html","title":"MarmotKit API","lang":"en-US","frontmatter":{"title":"MarmotKit API","description":"Look up MarmotKit methods and types for accounts, encrypted messaging, groups, media, and other operations in native apps.","pageClass":"mm-docs","editLink":false,"sidebarDepth":0,"head":[["link",{"rel":"canonical","href":"https://marmot.build/docs/native-api.html"}],["link",{"rel":"describedby","href":"https://marmot.build/llms.txt"}],["meta",{"property":"og:type","content":"website"}],["meta",{"property":"og:site_name","content":"Marmot"}],["meta",{"property":"og:title","content":"MarmotKit API | Marmot"}],["meta",{"property":"og:description","content":"Look up MarmotKit methods and types for accounts, encrypted messaging, groups, media, and other operations in native apps."}],["meta",{"property":"og:url","content":"https://marmot.build/docs/native-api.html"}],["meta",{"property":"og:image","content":"https://marmot.build/images/share.png"}],["meta",{"property":"og:image:width","content":"1200"}],["meta",{"property":"og:image:height","content":"630"}],["meta",{"property":"og:image:alt","content":"Marmot wordmark and illustration"}],["meta",{"name":"twitter:card","content":"summary_large_image"}],["link",{"rel":"alternate","type":"text/markdown","href":"https://marmot.build/docs/native-api.md"}]]},"git":{"contributors":[{"name":"Vladimir Krstic","username":"","email":"hello@vladimir.design","commits":1},{"name":"erskingardner","username":"erskingardner","email":"202880+erskingardner@users.noreply.github.com","commits":1,"url":"https://github.com/erskingardner"}],"changelog":[{"hash":"0330b27fbdf24e99917ca75283be54594a9152e3","time":1794986838000,"email":"202880+erskingardner@users.noreply.github.com","author":"Jeff Gardner","message":"Add Marmot analytics and search discovery metadata"},{"hash":"c888f0667b4e8801123658fa88f21a9a1ee5c7b5","time":1794346037000,"email":"hello@vladimir.design","author":"Vladimir Krstic","message":"Refresh Marmot website and sync ecosystem content"}]},"filePathRelative":"docs/native-api.md"}');export{g as comp,_ as data};
