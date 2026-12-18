import{c as r,b as t,d as n,u as e,r as i,o as d}from"./app-D_AYFAek.js";const s="mdk",c="0.24.0",_="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-c/API-GUIDE.md",m=`<div id="complete-marmot-c-symbol-reference" class="mm-source-title">Complete Marmot C symbol reference</div>
<p>All <strong>C functions declared in the generated header</strong> are indexed below, including constructors,
commands, opaque-object operations, callbacks, free functions and compatibility shims.
Read <a href="__MARMOT_BASE__docs/c-interface.html">the C integration guide</a> first; this index does not replace its memory,
threading or error rules. The <a href="__MARMOT_BASE__docs/native-api.html">shared method reference</a>
explains which runtime methods to use. The generated reference adds C declarations and
links to <code>include/marmot.h</code>. Use the header from the same release as the library for
record layouts, discriminants, callback typedefs, and safety comments.</p>
<p>C-only helpers manage allocation and object lifetime. A <code>*_free</code> takes ownership only as
specified by its header contract; do not free embedded members separately. <code>*_next</code> calls
block and use timeout/closed status values. Not all subscriptions expose callbacks or an
explicit cancel operation. The source parity allowlist deliberately excludes UniFFI's
three external-signer entry points: <code>register_external_signer</code>, <code>login_external_signer</code>,
and <code>begin_external_signer_onboarding</code>.</p>
<p>The concrete <code>marmot_nip46_*</code> session adapter exposes NIP-46 login and registration
without a general C signer callback interface. See the
<a href="__MARMOT_BASE__docs/c-interface.html#nip-46-accounts">session lifecycle</a> for mixed accounts and restart.</p>
<p>Prefer <code>marmot_client_new_with_configuration</code> when combining options, prepared chat and
conversation windows for standard screens, and attachment history/access/controls for
new media UI. Older primitives remain supported.</p>
<p>Add guidance here for each new C function and remove entries for deleted functions.
<code>just binding-docs-gate</code> generates the header and both references. It requires one entry
per exported function; review the prose against the implementation separately.</p>
<p>&lt;details&gt;
&lt;summary&gt;marmot_a…&lt;/summary&gt;</p>
<h3 id="marmot_answer_sign_in"><code>marmot_answer_sign_in</code></h3>
<p>Answer the unrecognized sign-in in <code>slot_id_hex</code>. <code>response</code> is a <code>MarmotSignInResponse</code> discriminant passed as <code>uint32_t</code>: <code>NotNow</code> keeps it listed with no prompt, <code>Reject</code> records it as rejected in the device group's roster (now, or once this device has a quiet device group), and <code>Dismiss</code> only ends a prompt another device already answered. An out-of-range <code>response</code> is <code>MARMOT_STATUS_INVALID_ARGUMENT</code>; refusals such as an unknown or already answered sign-in are device-group errors. Blocks on the account worker; a rejection may commit to the device group.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotanswer_sign_in">Shared method and API guidance</a></p>
<h3 id="marmot_attachment_handoff_free"><code>marmot_attachment_handoff_free</code></h3>
<p>Free a <code>MarmotAttachmentHandoff</code> record and its strings. This frees memory only: it does not release the lease or delete the copy; call <code>marmot_release_attachment_handoff</code> for that. NULL is a no-op.</p>
<h3 id="marmot_attachment_local_asset_list_free"><code>marmot_attachment_local_asset_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_attachment_local_bytes_free"><code>marmot_attachment_local_bytes_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_attachment_local_assets"><code>marmot_attachment_local_assets</code></h3>
<p>Look up up to 64 original slots in one group, preserving input order/duplicates. Each available asset carries a <code>MarmotAttachmentVerification</code> sniffed from a bounded header of its bytes. Does not enqueue demand, start a worker or perform network work. # Safety Client/strings and targets[0..targets_len] must be live. Targets may be NULL only with zero length. Out must be writable. Inputs are borrowed, outputs owned.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotattachment_local_assets">Shared method and API guidance</a></p>
<h3 id="marmot_attachment_entry_free"><code>marmot_attachment_entry_free</code></h3>
<p>Deep-free one standalone owned entry returned by <code>marmot_reaction_attachment</code>, including all nested metadata. NULL is a no-op. Never pass a borrowed entry from an attachment page; the page owns those entries. The pointer must be NULL or an unfreed standalone result returned by this library.</p>
<h3 id="marmot_reaction_attachment"><code>marmot_reaction_attachment</code></h3>
<p>Bounded local lookup of one active custom-emoji reaction's matching encrypted artwork, keyed by the exact reaction event ID within the account and chat. Call off the UI thread. Writes an owned <code>MarmotAttachmentEntry</code>, or NULL with <code>MARMOT_STATUS_OK</code> when unavailable or unmatched. Use its original source target with ordinary attachment acquisition and opaque local reads, then free the standalone result with <code>marmot_attachment_entry_free</code>. Inputs are borrowed; the required out-pointer is cleared before work. The reaction ID is exactly 64 hexadecimal characters; malformed IDs return <code>MARMOT_STATUS_INVALID_MEDIA_REFERENCE</code>. See the <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/ATTACHMENT-HISTORY.md#reaction-artwork">shared reaction lookup limits and adoption contract</a>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotreaction_attachment">Shared method and API guidance</a></p>
<h3 id="marmot_attachment_page_read_free"><code>marmot_attachment_page_read_free</code></h3>
<p>Deep-free a page result and its cursor/version. NULL is a no-op. # Safety Value must be NULL or an owned result, not freed or borrowed by an active call.</p>
<h3 id="marmot_attachment_history_version_free"><code>marmot_attachment_history_version_free</code></h3>
<p>Free a standalone version returned by a version read or clone, not a page field. # Safety Value must be NULL or a standalone owned version, with no active borrows.</p>
<h3 id="marmot_attachment_history_version_clone"><code>marmot_attachment_history_version_clone</code></h3>
<p>Retain a standalone baseline version without retaining its owning page. Free the result with marmot_attachment_history_version_free. # Safety Value must be a live standalone version or borrowed page field; out must be writable.</p>
<h3 id="marmot_attachment_history_page"><code>marmot_attachment_history_page</code></h3>
<p>Blocking local read. Call off the UI thread; limit is 1..=100 slots. NULL cursor starts at the head. Cursor is borrowed for this call; no network work starts. # Safety Client and strings must be live; cursor must be NULL or live; out must be writable.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotattachment_history_page">Shared method and API guidance</a></p>
<h3 id="marmot_attachment_history_version"><code>marmot_attachment_history_version</code></h3>
<p>Blocking local revision read, including after exhaustion. Free the standalone result. # Safety Client/strings must be live and out writable.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotattachment_history_version">Shared method and API guidance</a></p>
<h3 id="marmot_attachment_history_version_change_since"><code>marmot_attachment_history_version_change_since</code></h3>
<p>Compare a current version with the retained baseline. Output is a MarmotAttachmentHistoryChange discriminant. # Safety Both versions must be live (standalone or borrowed page fields); out must be writable.</p>
<h3 id="marmot_account_unread_summary"><code>marmot_account_unread_summary</code></h3>
<p>Per-account unread aggregates for the account-switcher badge. Free with <code>marmot_account_unread_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotaccount_unread_summary">Shared method and API guidance</a></p>
<h3 id="marmot_approve_onboarding_repair_in_epoch"><code>marmot_approve_onboarding_repair_in_epoch</code></h3>
<p>Approve using the epoch and revision from the same displayed snapshot.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotapprove_onboarding_repair_in_epoch">Shared method and API guidance</a></p>
<h3 id="marmot_acknowledge_onboarding_single_device_in_epoch"><code>marmot_acknowledge_onboarding_single_device_in_epoch</code></h3>
<p>Acknowledge the displayed device notice in a recovered attempt.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotacknowledge_onboarding_single_device_in_epoch">Shared method and API guidance</a></p>
<h3 id="marmot_acknowledge_onboarding_single_device"><code>marmot_acknowledge_onboarding_single_device</code></h3>
<p>Acknowledge the displayed one-device notice and resume setup.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotacknowledge_onboarding_single_device">Shared method and API guidance</a></p>
<h3 id="marmot_account_nip65_relays"><code>marmot_account_nip65_relays</code></h3>
<p>The account's NIP-65 relay list. Free with <code>marmot_string_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotaccount_nip65_relays">Shared method and API guidance</a></p>
<h3 id="marmot_account_inbox_relays"><code>marmot_account_inbox_relays</code></h3>
<p>The account's inbox relay list. Free with <code>marmot_string_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotaccount_inbox_relays">Shared method and API guidance</a></p>
<h3 id="marmot_account_key_packages"><code>marmot_account_key_packages</code></h3>
<p>Local + current-slot relay-published KeyPackages for the account. Free with <code>marmot_account_key_package_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotaccount_key_packages">Shared method and API guidance</a></p>
<h3 id="marmot_account_key_package_relay_events"><code>marmot_account_key_package_relay_events</code></h3>
<p>Observed relay KeyPackage history, including superseded events. Free with <code>marmot_account_key_package_relay_event_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotaccount_key_package_relay_events">Shared method and API guidance</a></p>
<h3 id="marmot_accept_group_invite"><code>marmot_accept_group_invite</code></h3>
<p>Accept a pending group invite; writes the now-confirmed group record. Free with <code>marmot_app_group_record_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotaccept_group_invite">Shared method and API guidance</a></p>
<h3 id="marmot_account_relay_lists"><code>marmot_account_relay_lists</code></h3>
<p>The account's full relay-list state. Free with <code>marmot_account_relay_lists_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotaccount_relay_lists">Shared method and API guidance</a></p>
<h3 id="marmot_attachment_storage_by_chat"><code>marmot_attachment_storage_by_chat</code></h3>
<p>Blocking largest-first chat listing, <code>limit</code> 1..=256. Pass NULL for the first page, then the previous page's <code>next_cursor</code>, keeping that page alive for the call; stop when it is NULL. Free each page with <code>marmot_chat_storage_page_free</code>, which frees its cursor too. See the <a href="__MARMOT_BASE__docs/native-api.html#marmotattachment_storage_by_chat">shared contract</a>.</p>
<h3 id="marmot_attachment_storage_usage"><code>marmot_attachment_storage_usage</code></h3>
<p>Blocking account-wide storage summary; call off the UI thread. Free the result with <code>marmot_attachment_storage_usage_free</code>. See the <a href="__MARMOT_BASE__docs/native-api.html#marmotattachment_storage_usage">shared contract</a>.</p>
<h3 id="marmot_attachment_storage_usage_free"><code>marmot_attachment_storage_usage_free</code></h3>
<p>Free a <code>MarmotAttachmentStorageUsage</code>. NULL is a no-op.</p>
<h3 id="marmot_audit_log_settings"><code>marmot_audit_log_settings</code></h3>
<p>Current audit-log recorder settings. Free with <code>marmot_audit_log_settings_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotaudit_log_settings">Shared method and API guidance</a></p>
<h3 id="marmot_audit_log_retention"><code>marmot_audit_log_retention</code></h3>
<p>Current local audit-log retention policy. Free with <code>marmot_audit_log_retention_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotaudit_log_retention">Shared method and API guidance</a></p>
<h3 id="marmot_audit_log_files"><code>marmot_audit_log_files</code></h3>
<p>On-disk audit-log files. Free with <code>marmot_audit_log_file_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotaudit_log_files">Shared method and API guidance</a></p>
<h3 id="marmot_account_follows"><code>marmot_account_follows</code></h3>
<p>The account ids this account follows (NIP-02). Free with <code>marmot_string_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotaccount_follows">Shared method and API guidance</a></p>
<h3 id="marmot_acknowledge_disband_failure"><code>marmot_acknowledge_disband_failure</code></h3>
<p>Acknowledge a failed disband request so the UI can stop surfacing it. Writes whether a request was actually cleared.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotacknowledge_disband_failure">Shared method and API guidance</a></p>
<h3 id="marmot_account_setup_readiness"><code>marmot_account_setup_readiness</code></h3>
<p>How far the account's setup has progressed.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotaccount_setup_readiness">Shared method and API guidance</a></p>
<h3 id="marmot_account_id_hex"><code>marmot_account_id_hex</code></h3>
<p>Hex account id for an <code>npub</code>/hex/<code>nprofile</code> reference; NULL with <code>MARMOT_STATUS_OK</code> when the input does not decode. Accepts hex, <code>npub</code>, <code>nostr:npub</code>, <code>nprofile</code>, <code>nostr:nprofile</code>, and <code>marmot://profile/</code> links. nprofile relay hints are discarded. Duplicate type-0 TLV entries keep the first key. After wrapper normalization, encoded tokens longer than 1023 UTF-8 bytes are rejected; a valid 1023-byte token still decodes when wrapped. Free with <code>marmot_string_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotaccount_id_hex">Shared method and API guidance</a></p>
<h3 id="marmot_app_performance_snapshot"><code>marmot_app_performance_snapshot</code></h3>
<p>Process-wide performance counters. Aggregates only — no account, group, relay, or path information. Free with <code>marmot_app_performance_snapshot_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotapp_performance_snapshot">Shared method and API guidance</a></p>
<h3 id="marmot_approve_onboarding_repair"><code>marmot_approve_onboarding_repair</code></h3>
<p>Approve the proposal at the current snapshot revision and resume publication; stale revisions are rejected. Free the returned snapshot with <code>marmot_onboarding_snapshot_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotapprove_onboarding_repair">Shared method and API guidance</a></p>
<h3 id="marmot_attachment_transfer_subscription_next"><code>marmot_attachment_transfer_subscription_next</code></h3>
<p>Initial snapshot then replacements, at most four per second. Zero timeout waits indefinitely. Timeout does not consume updates. Free results with marmot_attachment_transfer_snapshot_free. # Safety Sub must be live and out writable. Use one receiver per handle.</p>
<h3 id="marmot_attachment_transfer_subscription_cancel"><code>marmot_attachment_transfer_subscription_cancel</code></h3>
<p>Close observation and wake receivers. Does not cancel downloads. # Safety Sub must remain live throughout the call.</p>
<h3 id="marmot_attachment_transfer_subscription_free"><code>marmot_attachment_transfer_subscription_free</code></h3>
<p>NULL-safe free. Already returned snapshots remain separately owned. # Safety Sub must be NULL or library-owned with no active calls.</p>
<h3 id="marmot_account_attention_subscription_snapshot"><code>marmot_account_attention_subscription_snapshot</code></h3>
<p>Take the initial snapshot once; a second call returns CLOSED. Result must be deep-freed. # Safety sub must be live and out writable.</p>
<h3 id="marmot_account_attention_subscription_next"><code>marmot_account_attention_subscription_next</code></h3>
<p>Receive a complete replacement. Zero timeout waits indefinitely. Timeout/error/closed leaves out NULL. Timeout does not consume an update. Free results with the matching snapshot_free. # Safety sub must remain live throughout the call; out must be writable. Use one receiver per handle.</p>
<h3 id="marmot_account_attention_subscription_free"><code>marmot_account_attention_subscription_free</code></h3>
<p>Cancel and free. NULL is a no-op; does not free previously returned snapshots. # Safety sub must be NULL or a library-owned handle with no active calls.</p>
<h3 id="marmot_account_summary_free"><code>marmot_account_summary_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_account_summary_list_free"><code>marmot_account_summary_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_account_unread_list_free"><code>marmot_account_unread_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_account_key_package_list_free"><code>marmot_account_key_package_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_account_key_package_inventory_entry_list_free"><code>marmot_account_key_package_inventory_entry_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_account_key_package_relay_event_list_free"><code>marmot_account_key_package_relay_event_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_audit_log_settings_free"><code>marmot_audit_log_settings_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_audit_log_retention_free"><code>marmot_audit_log_retention_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_audit_log_source_free"><code>marmot_audit_log_source_free</code></h3>
<p>Free the stored source copy returned by <code>marmot_set_audit_log_source</code>. NULL is a no-op.</p>
<h3 id="marmot_audit_log_file_free"><code>marmot_audit_log_file_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_audit_log_file_list_free"><code>marmot_audit_log_file_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_audit_log_delete_result_free"><code>marmot_audit_log_delete_result_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_app_group_record_free"><code>marmot_app_group_record_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_app_group_record_list_free"><code>marmot_app_group_record_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_app_group_member_record_list_free"><code>marmot_app_group_member_record_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_app_group_mls_state_free"><code>marmot_app_group_mls_state_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_app_quarantined_group_list_free"><code>marmot_app_quarantined_group_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_app_group_member_ids_free"><code>marmot_app_group_member_ids_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_app_group_member_ids_list_free"><code>marmot_app_group_member_ids_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_app_expired_invitation_free"><code>marmot_app_expired_invitation_free</code></h3>
<p>Free a <code>MarmotAppExpiredInvitation</code> struct returned by this library, including its strings. NULL is a no-op; never free nested fields separately.</p>
<h3 id="marmot_app_expired_invitation_list_free"><code>marmot_app_expired_invitation_list_free</code></h3>
<p>Free a <code>MarmotAppExpiredInvitationList</code> returned by <code>marmot_expired_invitations</code>, including every element's owned strings. NULL is a no-op; never free individual elements or fields separately.</p>
<h3 id="marmot_app_invite_plan_free"><code>marmot_app_invite_plan_free</code></h3>
<p>Free a <code>MarmotAppInvitePlan</code> returned by <code>marmot_invite_plan</code>, including its strings, batches, and member statuses. NULL is a no-op; never free nested fields separately.</p>
<h3 id="marmot_app_invite_plan_list_free"><code>marmot_app_invite_plan_list_free</code></h3>
<p>Free a <code>MarmotAppInvitePlanList</code> returned by <code>marmot_invite_plans</code>, including every plan's owned strings, batches, and member statuses. NULL is a no-op; never free individual elements or fields separately.</p>
<h3 id="marmot_app_message_record_free"><code>marmot_app_message_record_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_app_message_record_list_free"><code>marmot_app_message_record_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_account_relay_lists_free"><code>marmot_account_relay_lists_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_app_performance_snapshot_free"><code>marmot_app_performance_snapshot_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_account_attention_snapshot_free"><code>marmot_account_attention_snapshot_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_avatar_asset_free"><code>marmot_avatar_asset_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_avatar_asset_list_free"><code>marmot_avatar_asset_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_avatar_bytes_free"><code>marmot_avatar_bytes_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_avatar_bytes_list_free"><code>marmot_avatar_bytes_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_attachment_download_policy_free"><code>marmot_attachment_download_policy_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_attachment_transfer_snapshot_free"><code>marmot_attachment_transfer_snapshot_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_attachment_download_policy"><code>marmot_attachment_download_policy</code></h3>
<p>Read the effective durable policy. # Safety Client and strings must be live, out writable. Free the returned record.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotattachment_download_policy">Shared method and API guidance</a></p>
<h3 id="marmot_attachment_transfer_snapshot"><code>marmot_attachment_transfer_snapshot</code></h3>
<p>Read up to 64 progress entries in input order. No network demand is created. # Safety Inputs must be live; targets may be NULL only for zero length; out writable.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotattachment_transfer_snapshot">Shared method and API guidance</a></p>
<h3 id="marmot_group_app_component_free"><code>marmot_group_app_component_free</code></h3>
<p>Free a record returned by <code>marmot_group_app_component</code>. NULL is a no-op.</p>
<h3 id="marmot_group_commit_delivery_free"><code>marmot_group_commit_delivery_free</code></h3>
<p>Free a record returned by <code>marmot_group_commit_delivery</code>. NULL is a no-op.</p>
<h3 id="marmot_group_pending_commit_free"><code>marmot_group_pending_commit_free</code></h3>
<p>Free a record returned by <code>marmot_group_pending_commit</code>, with its relay lists. NULL is a no-op.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;marmot_b…&lt;/summary&gt;</p>
<h3 id="marmot_bytes_free"><code>marmot_bytes_free</code></h3>
<p>Free a byte buffer returned by this library as a <code>(data, len)</code> pair (e.g. <code>marmot_download_group_blossom_image</code>). <code>(NULL, 0)</code> is a no-op.</p>
<h3 id="marmot_block_user"><code>marmot_block_user</code></h3>
<p>Block a user privately and publish the updated list. Requires relay synchronization.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotblock_user">Shared method and API guidance</a></p>
<h3 id="marmot_build_media_imeta_tag"><code>marmot_build_media_imeta_tag</code></h3>
<p>Build the NIP-92 <code>imeta</code> tag for an already-uploaded attachment, so a host can compose the outgoing event itself. Free with <code>marmot_message_tag_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotbuild_media_imeta_tag">Shared method and API guidance</a></p>
<h3 id="marmot_begin_onboarding_with_options"><code>marmot_begin_onboarding_with_options</code></h3>
<p>Import an identity and persist its onboarding gate without publishing, configured by bitmask <code>flags</code>: <code>0</code> keeps both opt-in behaviors off, <code>MARMOT_ONBOARDING_CREATE_MISSING_INBOX_LIST</code> (<code>1</code>) automatically creates a kind-10050 inbox list from recommended defaults after complete discovery confirms none exists, and <code>MARMOT_ONBOARDING_PASS_DEVICE_NOTICE_WHEN_NONE_FOUND</code> (<code>2</code>) passes <code>SingleDevice</code> automatically when complete discovery finds <code>MARMOT_ONBOARDING_DEVICE_DISCOVERY_NONE_FOUND</code> while keeping <code>single_device_notice</code> populated. Unknown flag bits return <code>MARMOT_STATUS_INVALID_ARGUMENT</code> after clearing <code>*out</code>. Free the returned snapshot (including any nested <code>created_inbox_list</code>) with <code>marmot_onboarding_snapshot_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotbegin_onboarding">Shared method and API guidance</a></p>
<h3 id="marmot_begin_onboarding"><code>marmot_begin_onboarding</code></h3>
<p>Import an identity and persist its onboarding gate without publishing (<code>flags = 0</code>, delegating to <code>marmot_begin_onboarding_with_options</code>). Free the returned snapshot with <code>marmot_onboarding_snapshot_free</code>.</p>
<p>Snapshot findings include typed context, purpose, outcome, declared capability,
owned actions and optional observation revision. The snapshot free releases
those nested arrays and any <code>created_inbox_list</code>. See <a href="__MARMOT_BASE__docs/c-interface.html#onboarding-relay-repair">C diagnostic ownership</a>
and the shared evidence limits before interpreting directory-query success.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotbegin_onboarding">Shared method and API guidance</a></p>
<h3 id="marmot_block_list_subscription_next"><code>marmot_block_list_subscription_next</code></h3>
<p>Block until the next item, the timeout, or stream close. <code>timeout_ms == 0</code> waits indefinitely. Returns <code>MARMOT_STATUS_OK</code> (out set; free with <code>marmot_block_list_snapshot_free</code>), <code>MARMOT_STATUS_TIMEOUT</code>, or <code>MARMOT_STATUS_CLOSED</code> (out NULL for both).</p>
<h3 id="marmot_block_list_subscription_set_callback"><code>marmot_block_list_subscription_set_callback</code></h3>
<p>Install a callback pump for this subscription. <code>callback</code> runs on a runtime worker thread with a borrowed item pointer (valid only during the call; do not store or free it) and a final NULL item on close. <code>callback</code> and <code>user_data</code> access must be thread-safe. Fails if a callback is already installed.</p>
<h3 id="marmot_block_list_subscription_clear_callback"><code>marmot_block_list_subscription_clear_callback</code></h3>
<p>Request cancellation of this subscription's callback pump, if any. Non-blocking: a callback already running keeps executing after this returns (see the module docs).</p>
<h3 id="marmot_block_list_subscription_free"><code>marmot_block_list_subscription_free</code></h3>
<p>Free the subscription handle. Requests callback-pump cancellation without waiting (a callback may still be running after this returns — do not free <code>user_data</code> on that basis). NULL is a no-op. Free every handle before the client that created it.</p>
<h3 id="marmot_block_list_subscription_snapshot"><code>marmot_block_list_subscription_snapshot</code></h3>
<p>Take the initial snapshot once; subsequent calls return NULL. # Safety Subscription and output pointer must be valid.</p>
<h3 id="marmot_background_notification_collection_free"><code>marmot_background_notification_collection_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_blocked_user_list_free"><code>marmot_blocked_user_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_block_list_snapshot_free"><code>marmot_block_list_snapshot_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;marmot_c…&lt;/summary&gt;</p>
<h3 id="marmot_chat_storage_page_free"><code>marmot_chat_storage_page_free</code></h3>
<p>Deep-free a chat storage page, its rows and its borrowed cursor. NULL is a no-op.</p>
<h3 id="marmot_check_sign_ins"><code>marmot_check_sign_ins</code></h3>
<p>Check the account's KeyPackage slots for new sign-ins now and write the list after the check; blocks on the account worker and the network. A read that reached no relay fails and leaves the list unchanged. Free the list with <code>marmot_unrecognized_sign_in_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcheck_sign_ins">Shared method and API guidance</a></p>
<h3 id="marmot_client_new_with_options"><code>marmot_client_new_with_options</code></h3>
<p>Create a client with an explicit relay policy, optional host secret store and the required deployment. <code>store == NULL</code> selects the platform keychain. Loopback opt-in does not permit private/link-local relays or plaintext public endpoints. Ownership of the store transfers only on success, as with <code>marmot_client_new_with_secret_store</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotnew_with_options">Shared method and API guidance</a></p>
<h3 id="marmot_client_new"><code>marmot_client_new</code></h3>
<p>Create a Marmot client rooted at <code>root_path</code>, connected to <code>relay_urls</code> (<code>relay_urls_len</code> entries), for the required <code>deployment</code>, which is copied during the call. A NULL deployment returns <code>MARMOT_STATUS_NULL_POINTER</code> before anything opens. On success writes the new handle to <code>out_client</code>. Uses the platform keychain under the deployment's keychain service, matching the UniFFI constructor.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotnew">Shared method and API guidance</a></p>
<h3 id="marmot_client_new_with_cursor_persistence"><code>marmot_client_new_with_cursor_persistence</code></h3>
<p>Create a Marmot client with an explicit durable transport-cursor policy. Identical to <code>marmot_client_new</code>, which is <code>MARMOT_CURSOR_PERSISTENCE_ADVANCE</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotnew_with_cursor_persistence">Shared method and API guidance</a></p>
<h3 id="marmot_client_new_with_secret_store"><code>marmot_client_new_with_secret_store</code></h3>
<p>Create a Marmot client whose account signing keys live in caller-owned storage instead of the platform keychain. Otherwise identical to <code>marmot_client_new</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotnew_with_secret_store">Shared method and API guidance</a></p>
<h3 id="marmot_client_new_with_client_name"><code>marmot_client_new_with_client_name</code></h3>
<p>Open with an optional public client name for newly prepared KeyPackages and the required deployment. NULL, whitespace-only or over-long (more than 64 bytes once trimmed) <code>client_name</code> omits the tag; it is never truncated. Signed retries keep their original tags. NULL <code>store</code> selects the platform keychain. Store ownership transfers only on success, as with <code>marmot_client_new_with_secret_store</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotnew_with_client_name">Shared method and API guidance</a></p>
<h3 id="marmot_client_new_with_configuration"><code>marmot_client_new_with_configuration</code></h3>
<p>Create a client with combined relay, cursor, label and secret-storage options and the required deployment, copied during the call. NULL options uses defaults; a NULL deployment is refused, as with <code>marmot_client_new</code>. Store ownership transfers only on success, with the same callback lifetime contract as marmot_client_new_with_secret_store.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotnew_with_configuration">Shared method and API guidance</a></p>
<h3 id="marmot_client_new_with_experimental_device_groups"><code>marmot_client_new_with_experimental_device_groups</code></h3>
<p>The same open as <code>marmot_client_new_with_configuration</code>, with the same arguments and <code>MarmotClientOptions</code> layout: every constructor opens with <a href="__MARMOT_BASE__docs/c-interface.html#device-groups">device groups</a> on. Kept so existing hosts keep linking.</p>
<h3 id="marmot_client_start"><code>marmot_client_start</code></h3>
<p>Start the runtime (reconcile accounts, start workers, subscribe transport). Must be called before subscribing.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotstart">Shared method and API guidance</a></p>
<h3 id="marmot_client_shutdown"><code>marmot_client_shutdown</code></h3>
<p>Shut the runtime down. Open subscriptions drain and report <code>MARMOT_STATUS_CLOSED</code> from their next read.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotshutdown">Shared method and API guidance</a></p>
<h3 id="marmot_client_is_stopping"><code>marmot_client_is_stopping</code></h3>
<p>Whether the runtime is currently shutting down. Writes to <code>out_stopping</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotis_stopping">Shared method and API guidance</a></p>
<h3 id="marmot_client_free"><code>marmot_client_free</code></h3>
<p>Destroy a client handle. Call <code>marmot_client_shutdown</code> first for a graceful stop. NULL is a no-op. The handle must not be used afterwards.</p>
<h3 id="marmot_clear_avatar_cache"><code>marmot_clear_avatar_cache</code></h3>
<p>Remove this account's local avatar bytes and demand. Later visible requests may reacquire them.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotclear_avatar_cache">Shared method and API guidance</a></p>
<h3 id="marmot_cancel_onboarding"><code>marmot_cancel_onboarding</code></h3>
<p>Cancel unfinished onboarding, retaining the signed-out identity and private state. Cancellation is valid at every interactive step, including approved or ready attempts. It performs no relay deletion.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcancel_onboarding">Shared method and API guidance</a></p>
<h3 id="marmot_create_identity"><code>marmot_create_identity</code></h3>
<p>Create a brand-new Nostr identity, store its secret in the account secret store, and publish initial relay lists + key package. Free with <code>marmot_account_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcreate_identity">Shared method and API guidance</a></p>
<h3 id="marmot_start_direct_chat"><code>marmot_start_direct_chat</code></h3>
<p>Blocks on the shared explicit direct-conversation start operation. <code>account_ref</code> and the hex or npub <code>peer_account_id</code> are borrowed NUL-terminated UTF-8 strings. <code>out</code> is required and receives an owned hex MLS group id on success; free it with <code>marmot_string_free</code>. Success confirms canonical local state, not Welcome delivery. Local reuse, retry recovery, founding admins, concurrent starts, and legacy role limits follow the shared contract.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotstart_direct_conversation">Shared method and API guidance</a></p>
<h3 id="marmot_start_direct_chat_with_options"><code>marmot_start_direct_chat_with_options</code></h3>
<p><code>marmot_start_direct_chat</code> with a borrowed <code>MarmotDirectConversationOptions</code> carrying the founding <code>disappearing_message_secs</code>; <code>0</code> behaves exactly like <code>marmot_start_direct_chat</code>. <code>options</code> and <code>out</code> are required. The duration applies only when the call creates the group: reuse, retry and concurrent starts return the existing group with its founding duration and roles, whatever duration they propose.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotstart_direct_conversation_with_options">Shared method and API guidance</a></p>
<h3 id="marmot_create_group"><code>marmot_create_group</code></h3>
<p>Create an MLS group with the available members (<code>npub</code> or hex account id), returning ordered per-account outcomes. The result's <code>group_id_hex</code> is NULL when a nonempty request has no available members; no group is created. Empty member input still creates a creator-only group. Free the whole result with <code>marmot_group_creation_free</code>, not its nested fields.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcreate_group">Shared method and API guidance</a></p>
<h3 id="marmot_confirm_group_rejoin"><code>marmot_confirm_group_rejoin</code></h3>
<p>Only after explicit recipient consent. Free with marmot_group_recovery_status_free.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotconfirm_group_rejoin">Shared method and API guidance</a></p>
<h3 id="marmot_catch_up_accounts"><code>marmot_catch_up_accounts</code></h3>
<p>One-time catch-up across every running account (e.g. after a push wake).</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcatch_up_accounts">Shared method and API guidance</a></p>
<h3 id="marmot_clear_push_registration"><code>marmot_clear_push_registration</code></h3>
<p>Remove the account's push registration and share the removal. Free with <code>marmot_push_registration_share_outcome_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotclear_push_registration">Shared method and API guidance</a></p>
<h3 id="marmot_chat_list"><code>marmot_chat_list</code></h3>
<p>The account's chat list rows. Free with <code>marmot_chat_list_row_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotchat_list">Shared method and API guidance</a></p>
<h3 id="marmot_folder_unread_mentions"><code>marmot_folder_unread_mentions</code></h3>
<p>Free the returned group IDs with <code>marmot_string_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotfolder_unread_mentions">Unread mentions for folder rules</a></p>
<h3 id="marmot_folder_pending_sends"><code>marmot_folder_pending_sends</code></h3>
<p>Free the returned group IDs with <code>marmot_string_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotfolder_pending_sends">Pending sends for folder rules</a></p>
<h3 id="marmot_chat_notification_settings"><code>marmot_chat_notification_settings</code></h3>
<p>The conversation's local mute state. Free with <code>marmot_chat_notification_settings_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotchat_notification_settings">Shared method and API guidance</a></p>
<h3 id="marmot_clear_chat_muted"><code>marmot_clear_chat_muted</code></h3>
<p>Unmute a conversation. Free with <code>marmot_chat_notification_settings_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotclear_chat_muted">Shared method and API guidance</a></p>
<h3 id="marmot_chat_list_row"><code>marmot_chat_list_row</code></h3>
<p>The durable chat-list row for one group; writes NULL with <code>MARMOT_STATUS_OK</code> when the group has no row. Free with <code>marmot_chat_list_row_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotchat_list_row">Shared method and API guidance</a></p>
<h3 id="marmot_clear_group_image"><code>marmot_clear_group_image</code></h3>
<p>Clear the group's encrypted Blossom avatar by committing the absent image component. Requires admin. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotclear_group_image">Shared method and API guidance</a></p>
<h3 id="marmot_client_shutdown_and_close"><code>marmot_client_shutdown_and_close</code></h3>
<p>Shut the runtime down and release every local file lock, so a host can suspend without leaving the database leased. The client handle stays valid but the runtime is finished.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotshutdown_and_close">Shared method and API guidance</a></p>
<h3 id="marmot_create_identity_with_profile"><code>marmot_create_identity_with_profile</code></h3>
<p>Create a fresh identity and publish a default profile in one step. Free with <code>marmot_identity_creation_result_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcreate_identity_with_profile">Shared method and API guidance</a></p>
<h3 id="marmot_create_identity_with_initial_profile"><code>marmot_create_identity_with_initial_profile</code></h3>
<p>Create a fresh identity whose first public kind-0 is <code>profile</code>, returning at durable local readiness. Prefer it over <code>marmot_create_identity_with_profile</code> plus <code>marmot_publish_user_profile</code> when onboarding collects a name, so contacts never see the generated default. <code>profile</code> is borrowed and never freed by the library. Free the result with <code>marmot_identity_creation_result_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcreate_identity_with_initial_profile">Shared method and API guidance</a></p>
<h3 id="marmot_cached_identity_projections"><code>marmot_cached_identity_projections</code></h3>
<p>What the local directory cache holds for each requested id, one row per request in order. Free with <code>marmot_cached_identity_projection_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcached_identity_projections">Shared method and API guidance</a></p>
<h3 id="marmot_create_group_detailed"><code>marmot_create_group_detailed</code></h3>
<p><code>marmot_create_group</code> plus the durable chat-list row when a group is created. <code>created</code> may be NULL; <code>member_outcomes</code> remains available. Free the whole result with <code>marmot_detailed_creation_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcreate_group_detailed">Shared method and API guidance</a></p>
<h3 id="marmot_create_group_with_prepared_initial_image"><code>marmot_create_group_with_prepared_initial_image</code></h3>
<p>Create a group whose avatar is an already-staged prepared image, returning an optional group id and ordered member outcomes. A consumed upload returns its original group and stored selection report. A legacy or unreadable report returns <code>MARMOT_STATUS_CREATED_GROUP_MEMBER_REPORT_UNAVAILABLE</code> with the canonical group id in the error detail. Free successful results with <code>marmot_group_creation_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcreate_group_with_prepared_initial_image">Shared method and API guidance</a></p>
<h3 id="marmot_collect_notifications_after_wake"><code>marmot_collect_notifications_after_wake</code></h3>
<p>Run a bounded background collection pass after a push wake. <code>source</code> is a <code>MarmotNotificationWakeSource</code> discriminant; out-of-range values are rejected with <code>MARMOT_STATUS_INVALID_ARGUMENT</code>. Free with <code>marmot_background_notification_collection_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcollect_notifications_after_wake">Shared method and API guidance</a></p>
<h3 id="marmot_create_group_with_options"><code>marmot_create_group_with_options</code></h3>
<p>Create a group with description, an optional initial avatar, and disappearing-message retention. Returns the same optional group id and ordered member outcomes as <code>marmot_create_group</code>. Free with <code>marmot_group_creation_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcreate_group_with_options">Shared method and API guidance</a></p>
<h3 id="marmot_create_group_with_options_detailed"><code>marmot_create_group_with_options_detailed</code></h3>
<p><code>marmot_create_group_with_options</code> plus the durable chat-list row when a group is created. The optional <code>created</code> field and member outcomes share one owned root; free it with <code>marmot_detailed_creation_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcreate_group_with_options_detailed">Shared method and API guidance</a></p>
<h3 id="marmot_create_group_with_initial_image"><code>marmot_create_group_with_initial_image</code></h3>
<p>Create a group with an inline initial avatar; <code>initial_image</code> may be NULL. Returns the same optional group id and ordered member outcomes as <code>marmot_create_group</code>. Free with <code>marmot_group_creation_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcreate_group_with_initial_image">Shared method and API guidance</a></p>
<h3 id="marmot_create_group_with_initial_image_detailed"><code>marmot_create_group_with_initial_image_detailed</code></h3>
<p><code>marmot_create_group_with_initial_image</code> plus the durable chat-list row when a group is created. Free the optional <code>created</code> field and member outcomes together with <code>marmot_detailed_creation_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcreate_group_with_initial_image_detailed">Shared method and API guidance</a></p>
<h3 id="marmot_classify_relay_endpoints"><code>marmot_classify_relay_endpoints</code></h3>
<p>Classify relay endpoints against the dial-safety and retired-relay policies without dialing any of them. Free with <code>marmot_relay_endpoint_classification_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotclassify_relay_endpoints">Shared method and API guidance</a></p>
<h3 id="marmot_continue_onboarding_without"><code>marmot_continue_onboarding_without</code></h3>
<p>Explicitly skip an optional profile or follows step when offered. <code>step</code> is a MarmotOnboardingStep discriminant; out-of-range values return MARMOT_STATUS_INVALID_ARGUMENT. Free the returned snapshot with <code>marmot_onboarding_snapshot_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcontinue_onboarding_without">Shared method and API guidance</a></p>
<h3 id="marmot_cancel_onboarding_repair"><code>marmot_cancel_onboarding_repair</code></h3>
<p>Dismiss an unapproved repair proposal; an approved repair must be resumed. Free the returned snapshot with <code>marmot_onboarding_snapshot_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcancel_onboarding_repair">Shared method and API guidance</a></p>
<h3 id="marmot_content_reports"><code>marmot_content_reports</code></h3>
<div id="safety-client-must-be-a-live-handle-string-arguments-must-be-valid-nul-terminated-strings-nullable-ones-may-be-null-array-arguments-must-hold-their-stated-length-or-be-null-with-length-0-out-pointers-must-be-valid" class="mm-source-title">Safety <code>client</code> must be a live handle; string arguments must be valid NUL-terminated strings (nullable ones may be NULL); array arguments must hold their stated length (or be NULL with length 0); out-pointers must be valid.</div>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcontent_reports">Shared method and API guidance</a></p>
<h3 id="marmot_chats_subscription_next"><code>marmot_chats_subscription_next</code></h3>
<p>Block until the next item, the timeout, or stream close. <code>timeout_ms == 0</code> waits indefinitely. Returns <code>MARMOT_STATUS_OK</code> (out set; free with <code>marmot_app_group_record_free</code>), <code>MARMOT_STATUS_TIMEOUT</code>, or <code>MARMOT_STATUS_CLOSED</code> (out NULL for both).</p>
<h3 id="marmot_chats_subscription_set_callback"><code>marmot_chats_subscription_set_callback</code></h3>
<p>Install a callback pump for this subscription. <code>callback</code> runs on a runtime worker thread with a borrowed item pointer (valid only during the call; do not store or free it) and a final NULL item on close. <code>callback</code> and <code>user_data</code> access must be thread-safe. Fails if a callback is already installed.</p>
<h3 id="marmot_chats_subscription_clear_callback"><code>marmot_chats_subscription_clear_callback</code></h3>
<p>Request cancellation of this subscription's callback pump, if any. Non-blocking: a callback already running keeps executing after this returns (see the module docs).</p>
<h3 id="marmot_chats_subscription_free"><code>marmot_chats_subscription_free</code></h3>
<p>Free the subscription handle. Requests callback-pump cancellation without waiting (a callback may still be running after this returns — do not free <code>user_data</code> on that basis). NULL is a no-op. Free every handle before the client that created it.</p>
<h3 id="marmot_chats_subscription_snapshot"><code>marmot_chats_subscription_snapshot</code></h3>
<p>Take the initial chats snapshot. Yields the populated list exactly once: later calls write an EMPTY list, still with <code>MARMOT_STATUS_OK</code>. Free the list with <code>marmot_app_group_record_list_free</code>.</p>
<h3 id="marmot_chat_list_subscription_next"><code>marmot_chat_list_subscription_next</code></h3>
<p>Block until the next item, the timeout, or stream close. <code>timeout_ms == 0</code> waits indefinitely. Returns <code>MARMOT_STATUS_OK</code> (out set; free with <code>marmot_chat_list_row_free</code>), <code>MARMOT_STATUS_TIMEOUT</code>, or <code>MARMOT_STATUS_CLOSED</code> (out NULL for both).</p>
<h3 id="marmot_chat_list_subscription_set_callback"><code>marmot_chat_list_subscription_set_callback</code></h3>
<p>Install a callback pump for this subscription. <code>callback</code> runs on a runtime worker thread with a borrowed item pointer (valid only during the call; do not store or free it) and a final NULL item on close. <code>callback</code> and <code>user_data</code> access must be thread-safe. Fails if a callback is already installed.</p>
<h3 id="marmot_chat_list_subscription_clear_callback"><code>marmot_chat_list_subscription_clear_callback</code></h3>
<p>Request cancellation of this subscription's callback pump, if any. Non-blocking: a callback already running keeps executing after this returns (see the module docs).</p>
<h3 id="marmot_chat_list_subscription_free"><code>marmot_chat_list_subscription_free</code></h3>
<p>Free the subscription handle. Requests callback-pump cancellation without waiting (a callback may still be running after this returns — do not free <code>user_data</code> on that basis). NULL is a no-op. Free every handle before the client that created it.</p>
<h3 id="marmot_chat_list_subscription_snapshot"><code>marmot_chat_list_subscription_snapshot</code></h3>
<p>Take the initial chat-list snapshot. Yields the populated list exactly once: later calls write an EMPTY list, still with <code>MARMOT_STATUS_OK</code>. Free with <code>marmot_chat_list_row_list_free</code>.</p>
<h3 id="marmot_chat_list_subscription_next_update"><code>marmot_chat_list_subscription_next_update</code></h3>
<p>Block until the next raw chat-list delta (row upsert or removal). Free with <code>marmot_chat_list_subscription_update_free</code>.</p>
<h3 id="marmot_chat_list_window_subscription_snapshot"><code>marmot_chat_list_window_subscription_snapshot</code></h3>
<p>Take the initial snapshot once; a second call returns CLOSED. Result must be deep-freed. # Safety sub must be live and out writable.</p>
<h3 id="marmot_chat_list_window_subscription_next"><code>marmot_chat_list_window_subscription_next</code></h3>
<p>Receive a complete replacement. Zero timeout waits indefinitely. Timeout/error/closed leaves out NULL. Timeout does not consume an update. Free results with the matching snapshot_free. # Safety sub must remain live throughout the call; out must be writable. Use one receiver per handle.</p>
<h3 id="marmot_chat_list_window_subscription_free"><code>marmot_chat_list_window_subscription_free</code></h3>
<p>Cancel and free. NULL is a no-op; does not free previously returned snapshots. # Safety sub must be NULL or a library-owned handle with no active calls.</p>
<h3 id="marmot_chat_list_window_subscription_page"><code>marmot_chat_list_window_subscription_page</code></h3>
<p>Apply a window command to the current viewport, returning a complete replacement. May run while next waits. Background content changes keep a sequence usable; one older than a published viewport move, or not yet published, returns CHAT_WINDOW_STALE. The same completion also arrives through next; deduplicate by generation/sequence. # Safety sub must be live, any input string valid, and out writable. Never free during a call.</p>
<h3 id="marmot_chat_list_window_subscription_set_visible_anchor"><code>marmot_chat_list_window_subscription_set_visible_anchor</code></h3>
<p>Apply a window command to the current viewport, returning a complete replacement. May run while next waits. Background content changes keep a sequence usable; one older than a published viewport move, or not yet published, returns CHAT_WINDOW_STALE, as does an older sequence whose anchor row a background replacement dropped. The same completion also arrives through next; deduplicate by generation/sequence. # Safety sub must be live, any input string valid, and out writable. Never free during a call.</p>
<h3 id="marmot_chat_list_window_subscription_return_to_top"><code>marmot_chat_list_window_subscription_return_to_top</code></h3>
<p>Apply a window command to the current viewport, returning a complete replacement. May run while next waits. Background content changes keep a sequence usable; one older than a published viewport move, or not yet published, returns CHAT_WINDOW_STALE. The same completion also arrives through next; deduplicate by generation/sequence. # Safety sub must be live, any input string valid, and out writable. Never free during a call.</p>
<h3 id="marmot_conversation_window_subscription_snapshot"><code>marmot_conversation_window_subscription_snapshot</code></h3>
<p>Take the initial snapshot once; a second call returns CLOSED. Result must be deep-freed. # Safety sub must be live and out writable.</p>
<h3 id="marmot_conversation_window_subscription_next"><code>marmot_conversation_window_subscription_next</code></h3>
<p>Receive a complete replacement. Zero timeout waits indefinitely. Timeout/error/closed leaves out NULL. Timeout does not consume an update. Free results with the matching snapshot_free. # Safety sub must remain live throughout the call; out must be writable. Use one receiver per handle.</p>
<h3 id="marmot_conversation_window_subscription_free"><code>marmot_conversation_window_subscription_free</code></h3>
<p>Cancel and free. NULL is a no-op; does not free previously returned snapshots. # Safety sub must be NULL or a library-owned handle with no active calls.</p>
<h3 id="marmot_conversation_window_subscription_cancel"><code>marmot_conversation_window_subscription_cancel</code></h3>
<p>Close and wake pending receivers/commands. Idempotent; does not free this handle or snapshots. # Safety sub must remain live throughout all calls; free only after active calls return.</p>
<h3 id="marmot_conversation_window_subscription_page"><code>marmot_conversation_window_subscription_page</code></h3>
<p>Apply against the installed revision. May run while next waits; deduplicate completions by generation/sequence. Zero timeout uses 30 seconds. Accepted commands may complete after timeout through next; refresh before retrying. Extend history around the visible anchor; paging preserves that anchor at the retained-row cap. # Safety sub and borrowed revision/strings must remain live; out writable. Never free during a call.</p>
<h3 id="marmot_conversation_window_subscription_set_visible_anchor"><code>marmot_conversation_window_subscription_set_visible_anchor</code></h3>
<p>Apply against the installed revision. May run while next waits; deduplicate completions by generation/sequence. Zero timeout uses 30 seconds. Accepted commands may complete after timeout through next; refresh before retrying. Report a row in the installed window as the visible anchor; this does not acknowledge reads or encode pixel offsets. # Safety sub and borrowed revision/strings must remain live; out writable. Never free during a call.</p>
<h3 id="marmot_conversation_window_subscription_jump_to_message"><code>marmot_conversation_window_subscription_jump_to_message</code></h3>
<p>Apply against the installed revision. May run while next waits; deduplicate completions by generation/sequence. Zero timeout uses 30 seconds. Accepted commands may complete after timeout through next; refresh before retrying. Center the window on a retained message; a missing target fails explicitly. # Safety sub and borrowed revision/strings must remain live; out writable. Never free during a call.</p>
<h3 id="marmot_conversation_window_subscription_return_to_latest"><code>marmot_conversation_window_subscription_return_to_latest</code></h3>
<p>Apply against the installed revision. May run while next waits; deduplicate completions by generation/sequence. Zero timeout uses 30 seconds. Accepted commands may complete after timeout through next; refresh before retrying. Move to the latest message and resume following arrivals, retaining the current row budget. # Safety sub and borrowed revision/strings must remain live; out writable. Never free during a call.</p>
<h3 id="marmot_clear_message_draft_if_revision"><code>marmot_clear_message_draft_if_revision</code></h3>
<p>Clear only this selected revision; later edits are preserved. # Safety client, account and revision valid; revision's owning snapshot/draft must remain live; out writable.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotclear_message_draft_if_revision">Shared method and API guidance</a></p>
<h3 id="marmot_chat_pin_state_free"><code>marmot_chat_pin_state_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_chat_notification_settings_free"><code>marmot_chat_notification_settings_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_chat_list_row_free"><code>marmot_chat_list_row_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_chat_list_row_list_free"><code>marmot_chat_list_row_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_chat_list_subscription_update_free"><code>marmot_chat_list_subscription_update_free</code></h3>
<p>Free a chat-list delta returned by this library. NULL is a no-op.</p>
<h3 id="marmot_cached_identity_projection_free"><code>marmot_cached_identity_projection_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_cached_identity_projection_list_free"><code>marmot_cached_identity_projection_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_chat_list_window_snapshot_free"><code>marmot_chat_list_window_snapshot_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_conversation_window_snapshot_free"><code>marmot_conversation_window_snapshot_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_content_report_page_free"><code>marmot_content_report_page_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_request_explicit_attachment"><code>marmot_request_explicit_attachment</code></h3>
<p>Blocking equivalent of <a href="__MARMOT_BASE__docs/native-api.html#marmotrequest_explicit_attachment">explicit demand</a>. Joins/promotes without resetting budgets, backoff or active deadlines. Inputs are borrowed; free the optional opaque result with <code>marmot_string_free</code>. NULL means unavailable/suppressed, not a transfer failure. Use separate Retry/Download again operations for deliberate recovery.</p>
<h3 id="marmot_control_attachment"><code>marmot_control_attachment</code></h3>
<p>Apply a MarmotAttachmentControl discriminant to an opaque reference. # Safety Client/strings must be live and out writable. No inputs are retained.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcontrol_attachment">Shared method and API guidance</a></p>
<h3 id="marmot_cancel_device_link"><code>marmot_cancel_device_link</code></h3>
<p>On the new device, request cancellation of the link. This does not guarantee notification of the other device: cancellation while waiting in <code>Joining</code> can end locally without sending a cancellation message. Free the snapshot with <code>marmot_device_link_snapshot_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcancel_device_link">Shared method and API guidance</a></p>
<h3 id="marmot_compromise_warning"><code>marmot_compromise_warning</code></h3>
<p>List the account's open compromise warning on this device, each item the user has not seen here, the earliest gathered first; blocks on the account worker without network I/O. An empty list means no warning is open. Each <code>MarmotCompromiseWarningItem</code> carries its <code>reason</code>, the <code>slot_id_hex</code> the item names, <code>key_package_ref_hex</code> (set only for <code>MARMOT_COMPROMISE_WARNING_REASON_FOREIGN_OWN_SLOT_KEY_PACKAGE</code>) and <code>occurred_at</code>. <code>reason</code> is a <code>MarmotCompromiseWarningReason</code> discriminant carried as <code>uint32_t</code>: later releases add values, so show one the host does not know as a generic reason. Always empty unless the host turns device groups on. Re-read on <code>MARMOT_EVENT_COMPROMISE_WARNING_CHANGED</code>. Free the list with <code>marmot_compromise_warning_item_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcompromise_warning">Shared method and API guidance</a></p>
<h3 id="marmot_compromise_warning_item_list_free"><code>marmot_compromise_warning_item_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_confirm_device_link_match"><code>marmot_confirm_device_link_match</code></h3>
<p>On the new device, record that the user says both screens show the same emoji. Free the snapshot with <code>marmot_device_link_snapshot_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotconfirm_device_link_match">Shared method and API guidance</a></p>
<h3 id="marmot_confirm_peer_pq_key"><code>marmot_confirm_peer_pq_key</code></h3>
<p>Accept the key an alert observed for <code>peer_account_id_hex</code> (<code>observed_pq_key_hash_hex</code>, or NULL when it carried none), adding it to the account's pinned keys, and drop the account's alerts for it; blocks on the account worker. A held invite can then be accepted once every leaf of that account in it carries a pinned key.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotconfirm_peer_pq_key">Shared method and API guidance</a></p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;marmot_d…&lt;/summary&gt;</p>
<h3 id="marmot_delete_account_key_package"><code>marmot_delete_account_key_package</code></h3>
<p>Publish a NIP-09 deletion for a KeyPackage event. Writes the accepting-relay count.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdelete_account_key_package">Shared method and API guidance</a></p>
<h3 id="marmot_delete_group_local"><code>marmot_delete_group_local</code></h3>
<p>Delete this group's local app data without an MLS leave. Cancel active UI subscriptions for the group first. MLS state stays intact; a future fresh delivery can recreate a chat row. Writes true if any local rows or a live route were removed.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdelete_group_local">Shared method and API guidance</a></p>
<h3 id="marmot_decline_group_rejoin"><code>marmot_decline_group_rejoin</code></h3>
<p>Decline the selected replacement offer without changing active group state.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdecline_group_rejoin">Shared method and API guidance</a></p>
<h3 id="marmot_pending_external_tree_invites"><code>marmot_pending_external_tree_invites</code></h3>
<p>List incoming invites whose external ratchet tree is hosted only outside the deployment's media servers and therefore await explicit user consent before any external host is contacted. Local read; blocks on the account worker. Re-read on <code>MARMOT_EVENT_PENDING_EXTERNAL_TREE_INVITES_CHANGED</code>. Free with <code>marmot_pending_external_tree_invite_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotpending_external_tree_invites">Shared method and API guidance</a></p>
<h3 id="marmot_accept_external_tree_invite"><code>marmot_accept_external_tree_invite</code></h3>
<p>Consent to fetch the external ratchet tree for <code>delivery_id_hex</code> from its external host(s) and complete the MLS Welcome ingest. Call only after showing the invite's <code>external_hosts</code> and warning that group metadata cannot be MLS-authenticated until the fetch succeeds. Free with <code>marmot_external_tree_invite_accept_outcome_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotaccept_external_tree_invite">Shared method and API guidance</a></p>
<h3 id="marmot_decline_external_tree_invite"><code>marmot_decline_external_tree_invite</code></h3>
<p>Decline a consent-pending external ratchet-tree invite without contacting any external host or consuming any KeyPackage. Writes <code>true</code> if a pending invite was declined, <code>false</code> otherwise.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdecline_external_tree_invite">Shared method and API guidance</a></p>
<h3 id="marmot_pending_external_tree_invite_list_free"><code>marmot_pending_external_tree_invite_list_free</code></h3>
<p>Deep-free a <code>MarmotPendingExternalTreeInviteList</code> returned by <code>marmot_pending_external_tree_invites</code>. NULL-safe.</p>
<h3 id="marmot_external_tree_invite_accept_outcome_free"><code>marmot_external_tree_invite_accept_outcome_free</code></h3>
<p>Deep-free a <code>MarmotExternalTreeInviteAcceptOutcome</code> returned by <code>marmot_accept_external_tree_invite</code>. NULL-safe.</p>
<h3 id="marmot_dismiss_compromise_warning"><code>marmot_dismiss_compromise_warning</code></h3>
<p>Dismiss the compromise warning on this device: everything it gathers now is marked seen here, and it stays closed until a new rejection arrives; blocks on the account worker. Other devices' warnings are unchanged. While device groups are off it is refused with a device-group error.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdismiss_compromise_warning">Shared method and API guidance</a></p>
<h3 id="marmot_dismiss_peer_pq_key_alert"><code>marmot_dismiss_peer_pq_key_alert</code></h3>
<p>Hide the alerts for <code>observed_pq_key_hash_hex</code> on <code>peer_account_id_hex</code> without accepting the key; blocks on the account worker. The pins stay, so a held invite stays refused.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdismiss_peer_pq_key_alert">Shared method and API guidance</a></p>
<h3 id="marmot_dismiss_history_notice"><code>marmot_dismiss_history_notice</code></h3>
<p>Dismiss one &quot;history may be incomplete&quot; notice after the user accepts it; blocks until the account worker has durably retired that occurrence as its own outcome, never as recovered history. Writes true on retirement and false for a stale id (new evidence re-armed recovery, or it was already dismissed). A malformed id returns <code>MARMOT_STATUS_INVALID_HEX</code>. No network I/O.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdismiss_history_notice">Shared method and API guidance</a></p>
<h3 id="marmot_decline_group_invite"><code>marmot_decline_group_invite</code></h3>
<p>Decline a pending group invite; writes the updated group record plus the decline publish summary. An invitee the invite made an admin fails with <code>MARMOT_STATUS_ADMIN_CANNOT_SELF_REMOVE</code> until <code>marmot_self_demote_admin</code>, unless device groups are on (the default). Free with <code>marmot_group_invite_decline_result_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdecline_group_invite">Shared method and API guidance</a></p>
<h3 id="marmot_download_group_blossom_image"><code>marmot_download_group_blossom_image</code></h3>
<p>Fetch, verify, and decrypt the group's Blossom-hosted encrypted image. Needs a relay/Blossom, so it fails offline. Free the buffer with <code>marmot_bytes_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdownload_group_blossom_image">Shared method and API guidance</a></p>
<h3 id="marmot_demote_admin"><code>marmot_demote_admin</code></h3>
<p>Revoke <code>member_ref</code>'s admin rights. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdemote_admin">Shared method and API guidance</a></p>
<h3 id="marmot_demote_admin_detailed"><code>marmot_demote_admin_detailed</code></h3>
<p><code>marmot_demote_admin</code> plus refreshed details and management state. Free with <code>marmot_group_mutation_result_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdemote_admin_detailed">Shared method and API guidance</a></p>
<h3 id="marmot_delete_message"><code>marmot_delete_message</code></h3>
<p>Request deletion of an own message. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdelete_message">Shared method and API guidance</a></p>
<h3 id="marmot_delete_audit_log_file"><code>marmot_delete_audit_log_file</code></h3>
<p>Delete one on-disk audit-log file. Free with <code>marmot_audit_log_delete_result_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdelete_audit_log_file">Shared method and API guidance</a></p>
<h3 id="marmot_download_profile_image"><code>marmot_download_profile_image</code></h3>
<p>Fetch a profile image by URL, refusing anything over <code>max_bytes</code>. Free the buffer with <code>marmot_bytes_free</code>.
<code>profile_account_id_hex</code> is the account whose kind:0 named <code>url</code>; while <code>account_ref</code> blocks it nothing is dialed and
the call returns <code>MARMOT_STATUS_HELD_FOR_BLOCKED_ACCOUNT</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdownload_profile_image">Shared method and API guidance</a></p>
<h3 id="marmot_delete_message_draft"><code>marmot_delete_message_draft</code></h3>
<p>Discard the stored draft for a conversation. Absent is not an error.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdelete_message_draft">Shared method and API guidance</a></p>
<h3 id="marmot_disband_group"><code>marmot_disband_group</code></h3>
<p>Request terminal disbanding of the group. Writes this account's durable request outcome; free it with <code>marmot_disband_request_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdisband_group">Shared method and API guidance</a></p>
<h3 id="marmot_display_name"><code>marmot_display_name</code></h3>
<p>Best-effort display name for an account id from the local directory cache; writes NULL with <code>MARMOT_STATUS_OK</code> when unknown. Free with <code>marmot_string_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdisplay_name">Shared method and API guidance</a></p>
<h3 id="marmot_default_profile_pseudonym"><code>marmot_default_profile_pseudonym</code></h3>
<p>Deterministic cosmetic display name for a canonical hex account id. Free with <code>marmot_string_free</code>. Decode a scanned reference with <code>marmot_account_id_hex</code> first; the seed is hashed as supplied text.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdefault_profile_pseudonym">Shared method and API guidance</a></p>
<h3 id="marmot_download_media"><code>marmot_download_media</code></h3>
<p>Download, verify, and decrypt one attachment. Free with <code>marmot_media_download_result_free</code>.
<code>message_id_hex</code> is the message that carries <code>reference</code>. While the account blocks its sender nothing is dialed and
the call returns <code>MARMOT_STATUS_HELD_FOR_BLOCKED_ACCOUNT</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdownload_media">Shared method and API guidance</a></p>
<h3 id="marmot_dismiss_reports"><code>marmot_dismiss_reports</code></h3>
<div id="safety-client-must-be-a-live-handle-string-arguments-must-be-valid-nul-terminated-strings-nullable-ones-may-be-null-array-arguments-must-hold-their-stated-length-or-be-null-with-length-0-out-pointers-must-be-valid-1" class="mm-source-title">Safety <code>client</code> must be a live handle; string arguments must be valid NUL-terminated strings (nullable ones may be NULL); array arguments must hold their stated length (or be NULL with length 0); out-pointers must be valid.</div>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdismiss_reports">Shared method and API guidance</a></p>
<h3 id="marmot_disband_request_free"><code>marmot_disband_request_free</code></h3>
<p>Free a disband request returned by <code>marmot_disband_group</code>. NULL is a no-op. (Embedded copies inside a chat row are released by the row.)</p>
<h3 id="marmot_download_attachment_again"><code>marmot_download_attachment_again</code></h3>
<p>Explicitly request the current slot, including after cancellation/removal. NULL result is unavailable. # Safety Client, strings and target must be live; out writable. Free returned string with marmot_string_free.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdownload_attachment_again">Shared method and API guidance</a></p>
<h3 id="marmot_decline_device_link"><code>marmot_decline_device_link</code></h3>
<p>On a device already signed in, Not now for the prompt <code>prompt_id</code>. Free the snapshot with <code>marmot_device_link_snapshot_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdecline_device_link">Shared method and API guidance</a></p>
<h3 id="marmot_device_link_activity"><code>marmot_device_link_activity</code></h3>
<p>Read incoming link requests from the account worker's published view. On success, a NULL result means the view is unavailable. A present list can be empty before the worker first checks for requests. Refresh on <code>MARMOT_EVENT_DEVICE_LINK_ACTIVITY_CHANGED</code>. <code>received_at</code> is when this device read the request, by its own clock. Free the list with <code>marmot_device_link_attempt_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdevice_link_activity">Shared method and API guidance</a></p>
<h3 id="marmot_device_link_attempt_list_free"><code>marmot_device_link_attempt_list_free</code></h3>
<p>Free an activity list and all its entries. NULL is a no-op.</p>
<h3 id="marmot_device_link_snapshot"><code>marmot_device_link_snapshot</code></h3>
<p>Read the interactive linking snapshot after the account worker drives pairing. <code>new_device</code> is NULL unless this device asked to be linked; <code>prompts</code> lists the sign-ins it can link. The states are C tagged unions: <code>Comparing</code> carries <code>code</code>/<code>code_len</code> emoji, <code>CannotLink</code> carries <code>missing</code>/<code>missing_len</code> strings (a <code>device_group:</code> entry names a requirement an older post-quantum device group lacks), <code>UpdateNewDevice</code> and <code>UpdateThisDevice</code> name the device whose app must update for post-quantum linking, and <code>AddedElsewhere</code> carries both labels. Re-read on <code>MARMOT_EVENT_DEVICE_LINK_CHANGED</code>. Free with <code>marmot_device_link_snapshot_free</code>. The snapshot's <code>chat_progress</code> gives the approver's remaining Adds or, on the new device, the remaining local joins among the reported chats. An absent entry means unavailable.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdevice_link_snapshot">Shared method and API guidance</a></p>
<h3 id="marmot_device_link_snapshot_free"><code>marmot_device_link_snapshot_free</code></h3>
<p>Free a snapshot returned by this library, with every nested emoji, string and prompt. NULL is a no-op.</p>
<h3 id="marmot_device_security_status"><code>marmot_device_security_status</code></h3>
<p>Read what a device-group security screen shows; blocks on the account worker without network I/O. <code>device_group</code> is NULL until this device trusts a device group, and always while device groups are off; otherwise it carries the group's <code>group_id_hex</code>, <code>ciphersuite</code> (<code>0x0001</code> or <code>0x0020</code>) and <code>post_quantum</code>, the <code>required_app_components</code>/<code>required_app_components_len</code> array of <code>uint16_t</code> ids, ascending, and one <code>MarmotDeviceGroupDeviceKey</code> per roster device in <code>devices</code>/<code>devices_len</code>. <code>account_pq_key_hash_hex</code> is this device's own account post-quantum key. <code>key_package_slots</code>/<code>key_package_slots_len</code> holds one <code>MarmotKeyPackageSlotStatus</code> per configured ciphersuite, the primary slot first, with <code>published</code>, <code>event_id_hex</code>, <code>has_published_at</code>/<code>published_at</code> and <code>replacement_pending</code>. Every key is a SHA-256 in lowercase hex, NULL when there is none; nothing secret is returned. Fails with <code>MARMOT_STATUS_RUNTIME</code> (<code>device group refused: roster_unavailable</code>) when the roster cannot be read. Re-read on <code>MARMOT_EVENT_LINKED_DEVICES_CHANGED</code>. Free the result with <code>marmot_device_security_status_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdevice_security_status">Shared method and API guidance</a></p>
<h3 id="marmot_device_security_status_free"><code>marmot_device_security_status_free</code></h3>
<p>Free a status returned by this library, with its device group, devices and slots. NULL is a no-op.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;marmot_e…&lt;/summary&gt;</p>
<h3 id="marmot_export_encrypted_secret_key"><code>marmot_export_encrypted_secret_key</code></h3>
<p>Export the account's private key NIP-49-encrypted under <code>passphrase</code>. Free with <code>marmot_string_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotexport_encrypted_secret_key">Shared method and API guidance</a></p>
<h3 id="marmot_discard_failed_send"><code>marmot_discard_failed_send</code></h3>
<p>Remove a failed own send from this device without publishing anything; use it instead of <code>marmot_delete_message</code> for a row whose invalidation status is <code>local_publish_failed</code>. Read <code>outcome</code> before acting: only <code>Discarded</code> removed the row. Free with <code>marmot_discard_failed_send_result_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdiscard_failed_send">Shared method and API guidance</a></p>
<h3 id="marmot_discard_failed_send_result_free"><code>marmot_discard_failed_send_result_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_edit_message"><code>marmot_edit_message</code></h3>
<p>Edit an own message's content. Returns <code>MARMOT_STATUS_INVALID_EDIT_TARGET</code> unless the target is an available chat message this account sent. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotedit_message">Shared method and API guidance</a></p>
<h3 id="marmot_account_devices_activation"><code>marmot_account_devices_activation</code></h3>
<p>What turning on account-devices in the group waits on, written to <code>out</code>. Ask before offering <code>marmot_enable_account_devices</code>. <code>activation</code> is the group's reason for every member; <code>has_own_account</code>/<code>own_account</code> say when this account's own devices hold it back; <code>blocking_accounts</code> names each blocking account with one reason, only for an active admin. Never which of an account's devices, or how many. Free with <code>marmot_account_devices_readiness_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotaccount_devices_activation">Shared method and API guidance</a></p>
<h3 id="marmot_account_devices_readiness_free"><code>marmot_account_devices_readiness_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_enable_account_devices"><code>marmot_enable_account_devices</code></h3>
<p>Turn on account-devices in one admin Commit now; while device groups are on, an admin's device also turns it on by itself once the group is eligible, after a random delay of up to 15 minutes. It can never be turned off. Returns <code>MARMOT_STATUS_ACCOUNT_DEVICES_ACTIVATION_REFUSED</code> unless <code>marmot_account_devices_activation</code> would answer <code>ELIGIBLE</code>. Free with <code>marmot_group_mutation_result_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotenable_account_devices">Shared method and API guidance</a></p>
<h3 id="marmot_enable_group_disbanding"><code>marmot_enable_group_disbanding</code></h3>
<p>Opt the group into disbanding, so a later <code>marmot_disband_group</code> is accepted. Requires admin. Free with <code>marmot_group_mutation_result_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotenable_group_disbanding">Shared method and API guidance</a></p>
<h3 id="marmot_existing_direct_conversation"><code>marmot_existing_direct_conversation</code></h3>
<p>The existing one-to-one conversation with <code>peer_account_id</code>, or NULL with <code>MARMOT_STATUS_OK</code> when there is none. Check <code>reusable</code> before opening it. Free with <code>marmot_existing_direct_conversation_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotexisting_direct_conversation">Shared method and API guidance</a></p>
<h3 id="marmot_events_subscription_next"><code>marmot_events_subscription_next</code></h3>
<p>Block until the next item, the timeout, or stream close. <code>timeout_ms == 0</code> waits indefinitely. Returns <code>MARMOT_STATUS_OK</code> (out set; free with <code>marmot_event_free</code>), <code>MARMOT_STATUS_TIMEOUT</code>, or <code>MARMOT_STATUS_CLOSED</code> (out NULL for both).</p>
<h3 id="marmot_events_subscription_set_callback"><code>marmot_events_subscription_set_callback</code></h3>
<p>Install a callback pump for this subscription. <code>callback</code> runs on a runtime worker thread with a borrowed item pointer (valid only during the call; do not store or free it) and a final NULL item on close. <code>callback</code> and <code>user_data</code> access must be thread-safe. Fails if a callback is already installed.</p>
<h3 id="marmot_events_subscription_clear_callback"><code>marmot_events_subscription_clear_callback</code></h3>
<p>Request cancellation of this subscription's callback pump, if any. Non-blocking: a callback already running keeps executing after this returns (see the module docs).</p>
<h3 id="marmot_events_subscription_free"><code>marmot_events_subscription_free</code></h3>
<p>Free the subscription handle. Requests callback-pump cancellation without waiting (a callback may still be running after this returns — do not free <code>user_data</code> on that basis). NULL is a no-op. Free every handle before the client that created it.</p>
<h3 id="marmot_existing_direct_conversation_free"><code>marmot_existing_direct_conversation_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_event_free"><code>marmot_event_free</code></h3>
<p>Free an event returned by this library. NULL is a no-op.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;marmot_f…&lt;/summary&gt;</p>
<h3 id="marmot_fetch_sticker_asset"><code>marmot_fetch_sticker_asset</code></h3>
<p>Downloads one exact sticker after its reference is authorized. Free with <code>marmot_sticker_asset_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotfetch_sticker_asset">Shared method and API guidance</a></p>
<h3 id="marmot_fetch_sticker_pack"><code>marmot_fetch_sticker_pack</code></h3>
<p>Fetches one pack and protects that coordinate from discovery eviction. Free with <code>marmot_sticker_pack_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotfetch_sticker_pack">Shared method and API guidance</a></p>
<h3 id="marmot_forget_group_local"><code>marmot_forget_group_local</code></h3>
<p>Reset this group on this account-device without publishing. Deletes local app and MLS state; only a valid Welcome created after the reset can rejoin. Close group UI subscriptions and clear host-owned media caches first. Writes true for a new forget, false if already forgotten.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotforget_group_local">Shared method and API guidance</a></p>
<h3 id="marmot_follow_user"><code>marmot_follow_user</code></h3>
<p>Follow <code>user_ref</code> and publish the updated list, keeping its other tags and content. Writes the new follow set. Returns <code>MARMOT_STATUS_FOLLOW_LIST_TOO_LARGE</code>, publishing nothing, when the list has 2,048 follows or more. Free with <code>marmot_string_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotfollow_user">Shared method and API guidance</a></p>
<h3 id="marmot_flush_product_analytics"><code>marmot_flush_product_analytics</code></h3>
<div id="safety-client-must-be-a-live-handle-string-arguments-must-be-valid-nul-terminated-strings-nullable-ones-may-be-null-array-arguments-must-hold-their-stated-length-or-be-null-with-length-0-out-pointers-must-be-valid-2" class="mm-source-title">Safety <code>client</code> must be a live handle; string arguments must be valid NUL-terminated strings (nullable ones may be NULL); array arguments must hold their stated length (or be NULL with length 0); out-pointers must be valid.</div>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotflush_product_analytics">Shared method and API guidance</a></p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;marmot_g…&lt;/summary&gt;</p>
<h3 id="marmot_group_members"><code>marmot_group_members</code></h3>
<p>Membership roster for <code>group_id_hex</code>, one row per member account with its <code>device_count</code>. Free with <code>marmot_app_group_member_record_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotgroup_members">Shared method and API guidance</a></p>
<h3 id="marmot_group_details"><code>marmot_group_details</code></h3>
<p>Group plus enriched member rows for detail screens, one per member account with its <code>device_count</code>. Free with <code>marmot_group_details_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotgroup_details">Shared method and API guidance</a></p>
<h3 id="marmot_group_management_state"><code>marmot_group_management_state</code></h3>
<p>Current caller permissions plus per-member action availability. Free with <code>marmot_group_management_state_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotgroup_management_state">Shared method and API guidance</a></p>
<h3 id="marmot_acknowledge_group_catching_up"><code>marmot_acknowledge_group_catching_up</code></h3>
<p>After a group change returns <code>MARMOT_STATUS_GROUP_CATCHING_UP</code> and the user chooses to continue, record that they accept the change may split the group, then retry the change. Admits one change attempt at the device's current epoch, consumed even if it fails, and is not persisted. Writes false, recording nothing, when the group is not catching up. No network I/O.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotacknowledge_group_catching_up">Shared method and API guidance</a></p>
<h3 id="marmot_acknowledge_group_commit_undelivered"><code>marmot_acknowledge_group_commit_undelivered</code></h3>
<p>After a group change returns <code>MARMOT_STATUS_GROUP_COMMIT_UNDELIVERED</code> and the user chooses to continue, record that they accept members on relays still owed, or that refused, the group's changes may not follow, then retry the change. Dismisses every relay refusal in the group for good, across restarts too. Admits one change attempt, consumed even if it fails and not persisted, while only the changes owed or refused now gate. Writes false, recording nothing, when no relay is owed or has refused a change of yours. No network I/O.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotacknowledge_group_commit_undelivered">Shared method and API guidance</a></p>
<h3 id="marmot_group_commit_delivery"><code>marmot_group_commit_delivery</code></h3>
<p>The group's oldest change of yours that a group relay refused, until acknowledged, or else the oldest change some group relays have not accepted yet; writes NULL once no relay is owed a change of yours and every relay refusal has been acknowledged. <code>refused_relays</code> (<code>refused_relays_len</code> entries) lists each refusing relay with its <code>cause</code> (<code>MARMOT_GROUP_COMMIT_REFUSAL_CAUSE_TOO_LARGE</code>, with <code>size_class</code> when <code>has_size_class</code>, or <code>MARMOT_GROUP_COMMIT_REFUSAL_CAUSE_REJECTED</code>). Group changes return <code>MARMOT_STATUS_GROUP_COMMIT_UNDELIVERED</code> at once while it is non-empty; with only owed relays, only once <code>since</code> is two minutes old. Poll while showing it. Free with <code>marmot_group_commit_delivery_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotgroup_commit_delivery">Shared method and API guidance</a></p>
<h3 id="marmot_group_pending_commit"><code>marmot_group_pending_commit</code></h3>
<p>The group's own commit that has not confirmed yet, or NULL (mdk#2332). While it is pending, group changes return <code>MARMOT_STATUS_GROUP_COMMIT_PENDING</code>; disbanding and an admin's leave are still accepted. <code>state</code> is <code>MARMOT_GROUP_PENDING_COMMIT_STATE_SENDING</code> for its first ten minutes and while no relay may hold it, and <code>MARMOT_GROUP_PENDING_COMMIT_STATE_STUCK</code> once some relay may hold it and none has acknowledged it: MDK never gives that up. <code>queued_intent_id_hex</code> is NULL unless it carries a queued change of yours; <code>intent_kind</code> is NULL for a commit MDK made on its own; read <code>first_attempt_at</code> only when <code>has_first_attempt_at</code> is true. Poll while showing it. Free with <code>marmot_group_pending_commit_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotgroup_pending_commit">Shared method and API guidance</a></p>
<h3 id="marmot_group_changes_not_delivered"><code>marmot_group_changes_not_delivered</code></h3>
<p>The group's changes of yours that were not applied, oldest first (mdk#2332): each one's call answered <code>CompletionUnknown</code> (or <code>AcceptedPending</code>, queued) and MDK then gave its commit up. A record carries the group, <code>intent_kind</code>, <code>reason</code> (<code>not_delivered</code>, <code>event_too_large</code> or <code>refused</code>) and <code>at</code> (Unix seconds); <code>queued_intent_id_hex</code> is NULL for a direct change. Records stay across restarts and later changes until <code>marmot_acknowledge_change_not_delivered</code>; <code>MARMOT_GROUP_EVENT_KIND_GROUP_CHANGE_NOT_DELIVERED</code> only notifies, so read this on start. A direct change staged by an earlier MDK release and given up after the upgrade is not recorded, so an empty list does not cover those. Free with <code>marmot_group_change_not_delivered_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotgroup_changes_not_delivered">Shared method and API guidance</a></p>
<h3 id="marmot_acknowledge_change_not_delivered"><code>marmot_acknowledge_change_not_delivered</code></h3>
<p>Delete one record of <code>marmot_group_changes_not_delivered</code> by its <code>commit_id_hex</code> once the user has seen it (mdk#2332). Writes false, changing nothing, when the group holds no such record. No network I/O.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotacknowledge_change_not_delivered">Shared method and API guidance</a></p>
<h3 id="marmot_pending_welcome_deliveries"><code>marmot_pending_welcome_deliveries</code></h3>
<p>Write the account's current pending Welcome repair handles to required <code>out</code>, which is cleared before input/client work. This local query preserves native filtering and oldest-first order; it does not send another invitation or end delivery debt. Read <code>size_class</code> only when <code>has_size_class</code> is true; otherwise the cause is Unknown. A class explains the observed refusal, not delivery or non-delivery; earlier legacy exposure can be unknown. <code>recorded_at</code> is the local repair-index timestamp in Unix seconds. The pending event remains once per process/Welcome; query for later cause changes, including a specific cause becoming Unknown after a coarse legacy retry. The returned list owns its strings: release the entire result exactly once with <code>marmot_pending_welcome_delivery_list_free</code>. Use the matching header/library. See the <a href="__MARMOT_BASE__docs/native-api.html#marmotpending_welcome_deliveries">shared method guidance</a>.</p>
<h3 id="marmot_invite_deliveries"><code>marmot_invite_deliveries</code></h3>
<p>Write the account's invite deliveries (mdk#1706) to required <code>out</code>, which is cleared before input/client work: one <code>MarmotInviteDelivery</code> per group and invited account, for <code>group_id_hex</code> or every group when it is NULL. A local read of durable records; it sends nothing. Only invites sent after this device upgraded are listed; an older Welcome stays in <code>marmot_pending_welcome_deliveries</code>. In <code>MarmotInviteDeliveryState</code>, read <code>problem</code> only when <code>has_problem</code> is true and <code>cancel_reason</code> only when <code>kind</code> is <code>Cancelled</code>. <code>RelayAccepted</code> means a relay stored the Welcome, not that the recipient received it or joined. The list owns its strings and device arrays: release the entire result exactly once with <code>marmot_invite_delivery_list_free</code>. Use the matching header/library. See the <a href="__MARMOT_BASE__docs/native-api.html#marmotinvite_deliveries">shared method guidance</a>.</p>
<h3 id="marmot_group_recovery_status"><code>marmot_group_recovery_status</code></h3>
<p>Query advisory membership health and pending rejoin offers. Free with <code>marmot_group_recovery_status_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotgroup_recovery_status">Shared method and API guidance</a></p>
<h3 id="marmot_group_mls_state"><code>marmot_group_mls_state</code></h3>
<p>Current MLS state (epoch, member count, required components) for the conversation developer/debug view. Free with <code>marmot_app_group_mls_state_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotgroup_mls_state">Shared method and API guidance</a></p>
<h3 id="marmot_group_push_debug_info"><code>marmot_group_push_debug_info</code></h3>
<p>Per-group push token debug info. Free with <code>marmot_group_push_debug_info_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotgroup_push_debug_info">Shared method and API guidance</a></p>
<h3 id="marmot_get_blocked_users"><code>marmot_get_blocked_users</code></h3>
<p>Read the local blocked-user list, newest first. Free with <code>marmot_blocked_user_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotget_blocked_users">Shared method and API guidance</a></p>
<h3 id="marmot_group_member_ids_page"><code>marmot_group_member_ids_page</code></h3>
<p>Member account and admin ids for several groups in one read, each account once. Free with <code>marmot_app_group_member_ids_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotgroup_member_ids_page">Shared method and API guidance</a></p>
<h3 id="marmot_group_conversation_snapshot"><code>marmot_group_conversation_snapshot</code></h3>
<p>Group details and management state in one read. Free with <code>marmot_group_conversation_snapshot_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotgroup_conversation_snapshot">Shared method and API guidance</a></p>
<h3 id="marmot_group_roster"><code>marmot_group_roster</code></h3>
<p>The group's member roster at the current MLS epoch, one entry per member account with its <code>device_count</code>; <code>member_count</code> counts accounts. Free with <code>marmot_group_roster_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotgroup_roster">Shared method and API guidance</a></p>
<h3 id="marmot_group_maintenance_status"><code>marmot_group_maintenance_status</code></h3>
<p>One group's maintenance state. Free with <code>marmot_group_maintenance_status_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotgroup_maintenance_status">Shared method and API guidance</a></p>
<h3 id="marmot_group_app_component"><code>marmot_group_app_component</code></h3>
<p>Read application-owned group state for <code>component_id</code>. <code>out</code> must be a writable pointer-to-pointer. An absent component writes NULL to <code>*out</code> and still returns <code>MARMOT_STATUS_OK</code>; a written record with <code>data_len</code> of <code>0</code> is present empty state. Applications allocate ids at or above <code>0xf000</code>; every id below that is protocol space and returns <code>MARMOT_STATUS_INVALID_APP_COMPONENT</code>. Free with <code>marmot_group_app_component_free</code>.</p>
<h3 id="marmot_group_state_subscription_next"><code>marmot_group_state_subscription_next</code></h3>
<p>Block until the next item, the timeout, or stream close. <code>timeout_ms == 0</code> waits indefinitely. Returns <code>MARMOT_STATUS_OK</code> (out set; free with <code>marmot_app_group_record_free</code>), <code>MARMOT_STATUS_TIMEOUT</code>, or <code>MARMOT_STATUS_CLOSED</code> (out NULL for both).</p>
<h3 id="marmot_group_state_subscription_set_callback"><code>marmot_group_state_subscription_set_callback</code></h3>
<p>Install a callback pump for this subscription. <code>callback</code> runs on a runtime worker thread with a borrowed item pointer (valid only during the call; do not store or free it) and a final NULL item on close. <code>callback</code> and <code>user_data</code> access must be thread-safe. Fails if a callback is already installed.</p>
<h3 id="marmot_group_state_subscription_clear_callback"><code>marmot_group_state_subscription_clear_callback</code></h3>
<p>Request cancellation of this subscription's callback pump, if any. Non-blocking: a callback already running keeps executing after this returns (see the module docs).</p>
<h3 id="marmot_group_state_subscription_free"><code>marmot_group_state_subscription_free</code></h3>
<p>Free the subscription handle. Requests callback-pump cancellation without waiting (a callback may still be running after this returns — do not free <code>user_data</code> on that basis). NULL is a no-op. Free every handle before the client that created it.</p>
<h3 id="marmot_group_state_subscription_snapshot"><code>marmot_group_state_subscription_snapshot</code></h3>
<p>Take the initial group-record snapshot. Yields the record exactly once: later calls write NULL with <code>MARMOT_STATUS_OK</code>. Free with <code>marmot_app_group_record_free</code>.</p>
<h3 id="marmot_group_details_free"><code>marmot_group_details_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_group_management_state_free"><code>marmot_group_management_state_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_group_mutation_result_free"><code>marmot_group_mutation_result_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_group_invite_decline_result_free"><code>marmot_group_invite_decline_result_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_group_conversation_snapshot_free"><code>marmot_group_conversation_snapshot_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_group_roster_free"><code>marmot_group_roster_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_group_recovery_status_free"><code>marmot_group_recovery_status_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_group_maintenance_status_free"><code>marmot_group_maintenance_status_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_group_push_debug_info_free"><code>marmot_group_push_debug_info_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;marmot_h…&lt;/summary&gt;</p>
<h3 id="marmot_history_notices"><code>marmot_history_notices</code></h3>
<p>List the account's durable &quot;history may be incomplete&quot; notices, oldest first, from local storage; blocks on the account worker without network I/O. Re-read on <code>MARMOT_EVENT_HISTORY_NOTICES_CHANGED</code>. Each <code>MarmotHistoryNotice</code> carries an opaque <code>notice_id</code>, its <code>cause</code>, a nullable <code>group_id_hex</code> (NULL for an account-wide occurrence) and an optional parking time. Free the list with <code>marmot_history_notice_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmothistory_notices">Shared method and API guidance</a></p>
<h3 id="marmot_history_notice_list_free"><code>marmot_history_notice_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_account_recovery_status"><code>marmot_account_recovery_status</code></h3>
<p><strong>Current.</strong></p>
<p>Read the account's recovery from local state; blocks on the account worker without network I/O. The owned <code>MarmotAccountRecoveryStatus</code> lists the groups still catching up (<code>catching_up_group_ids_hex</code>/<code>catching_up_group_ids_hex_len</code>, lowercase hex, sorted), <code>inbox_catching_up</code>, and every notice (<code>notices</code>/<code>notices_len</code>) as <code>marmot_history_notices</code> lists them. Re-read on <code>MARMOT_EVENT_RECOVERY_STATUS_CHANGED</code>; the recovery runner supplies the catching-up fields. Free it with <code>marmot_account_recovery_status_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotaccount_recovery_status">Shared method and API guidance</a></p>
<h3 id="marmot_account_recovery_status_free"><code>marmot_account_recovery_status_free</code></h3>
<p><strong>Current.</strong></p>
<p>Free a status returned by <code>marmot_account_recovery_status</code>, its group ids and notices included. NULL is a no-op.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;marmot_i…&lt;/summary&gt;</p>
<h3 id="marmot_import_signal_sticker_pack"><code>marmot_import_signal_sticker_pack</code></h3>
<p>Validates a canonical Signal pack link, then refuses before any network call. The pinned importer cannot be address-pinned, so this command does not download or upload. Free with <code>marmot_sticker_import_result_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotimport_signal_sticker_pack">Shared method and API guidance</a></p>
<h3 id="marmot_install_sticker_pack"><code>marmot_install_sticker_pack</code></h3>
<p>After a complete installed-list read, signs the proposed list before saving install intent. A signing refusal does not queue this install. Without a complete read, intent stays pending for a later <code>marmot_sync_sticker_packs</code>. Free with <code>marmot_sticker_pack_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotinstall_sticker_pack">Shared method and API guidance</a></p>
<h3 id="marmot_invite_members"><code>marmot_invite_members</code></h3>
<p>Invite available members (<code>npub</code> or hex account id) atomically into one group Commit. Requires admin. Ordered outcomes report selection, not Welcome delivery. <code>summary</code> is NULL and no Commit is created for nonempty all-unavailable input. Empty input, oversized or mixed-limit invites, active durable invite plans on the group (<code>GroupCommitPending</code>), and native membership-edit refusals remain errors; use <code>marmot_invite_members_with_plan</code> for durable multi-batch execution. Free the whole result with <code>marmot_invite_members_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotinvite_members">Shared method and API guidance</a></p>
<h3 id="marmot_invite_members_detailed"><code>marmot_invite_members_detailed</code></h3>
<p><code>marmot_invite_members</code> plus refreshed details and management state, including when the invitation is a no-op. Free the whole result with <code>marmot_group_invite_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotinvite_members_detailed">Shared method and API guidance</a></p>
<h3 id="marmot_initialize_chat_read_state"><code>marmot_initialize_chat_read_state</code></h3>
<p>Initialize read state for a conversation being opened; writes the refreshed row, or NULL with <code>MARMOT_STATUS_OK</code> when the group has no row. Free with <code>marmot_chat_list_row_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotinitialize_chat_read_state">Shared method and API guidance</a></p>
<h3 id="marmot_is_user_blocked"><code>marmot_is_user_blocked</code></h3>
<p>Whether the local account currently blocks this public key.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotis_user_blocked">Shared method and API guidance</a></p>
<h3 id="marmot_is_following"><code>marmot_is_following</code></h3>
<p>Whether <code>user_ref</code> (<code>npub</code> or hex account id) is followed.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotis_following">Shared method and API guidance</a></p>
<h3 id="marmot_invite_members_with_initial_admins"><code>marmot_invite_members_with_initial_admins</code></h3>
<p><code>marmot_invite_members</code> where selected invitees named in <code>initial_admin_refs</code> join as admins atomically in the same Commit. Admin intent must name requested invitees; unavailable invitees receive no role. Use <code>marmot_invite_members_with_plan</code> for durable multi-batch invites. Free with <code>marmot_invite_members_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotinvite_members_with_initial_admins">Shared method and API guidance</a></p>
<h3 id="marmot_invite_members_with_plan"><code>marmot_invite_members_with_plan</code></h3>
<p>Invite <code>member_refs</code> (and promote <code>initial_admin_refs</code> in the batch that adds them) using durable size-driven batching when needed. On the single-Commit fast path, <code>out-&gt;plan</code> is NULL; otherwise <code>out-&gt;plan</code> carries the persisted <code>MarmotAppInvitePlan</code> (<code>plan_id</code>, <code>status</code>, <code>has_held_reason</code>/<code>held_reason</code>, <code>in_flight</code>, <code>pending_batches</code>, and <code>members</code> with typed per-invitee failures). Read <code>held_reason</code> only when <code>has_held_reason</code> is true, and read <code>failure</code> on a member only when <code>status.kind == MARMOT_APP_INVITE_PLAN_MEMBER_STATUS_KIND_FAILED</code>. Free the entire result with <code>marmot_invite_members_with_plan_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotinvite_members_with_plan">Shared method and API guidance</a></p>
<h3 id="marmot_invite_plans"><code>marmot_invite_plans</code></h3>
<p>List durable batched invite plans into required <code>out</code> (<code>MarmotAppInvitePlanList</code>) for <code>group_id_hex</code>, or all active durable plans for the account when <code>group_id_hex</code> is NULL. Local SQLite read; sends nothing. Free the entire list with <code>marmot_app_invite_plan_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotinvite_plans">Shared method and API guidance</a></p>
<h3 id="marmot_invite_plan"><code>marmot_invite_plan</code></h3>
<p>Read one durable batched invite plan by <code>plan_id</code> into required <code>out</code> (<code>MarmotAppInvitePlan *</code>). Writes NULL to <code>*out</code> with <code>MARMOT_STATUS_OK</code> when no matching plan exists. Free a non-NULL plan with <code>marmot_app_invite_plan_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotinvite_plan">Shared method and API guidance</a></p>
<h3 id="marmot_expired_invitations"><code>marmot_expired_invitations</code></h3>
<p>List durable unresolved expired-invitation observations into required <code>out</code> (<code>MarmotAppExpiredInvitationList</code>) for <code>group_id_hex</code>, or across all groups of the account when <code>group_id_hex</code> is NULL. Local SQLite read; sends nothing. Free the entire list with <code>marmot_app_expired_invitation_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotexpired_invitations">Shared method and API guidance</a></p>
<h3 id="marmot_dismiss_expired_invitation"><code>marmot_dismiss_expired_invitation</code></h3>
<p>Mark one durable expired-invitation observation identified by <code>custody_id</code> dismissed locally so <code>marmot_expired_invitations</code> no longer returns it. Sends nothing on the network.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdismiss_expired_invitation">Shared method and API guidance</a></p>
<h3 id="marmot_invite_members_detailed_with_initial_admins"><code>marmot_invite_members_detailed_with_initial_admins</code></h3>
<p><code>marmot_invite_members_with_initial_admins</code> plus refreshed details and management state. Free the whole result, including its nested invitation outcome, with <code>marmot_group_invite_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotinvite_members_detailed_with_initial_admins">Shared method and API guidance</a></p>
<h3 id="marmot_identity_creation_result_free"><code>marmot_identity_creation_result_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;marmot_k…&lt;/summary&gt;</p>
<h3 id="marmot_key_package_maintenance_status"><code>marmot_key_package_maintenance_status</code></h3>
<p>The account's KeyPackage slot state; writes NULL with <code>MARMOT_STATUS_OK</code> when no slot exists yet. Free with <code>marmot_key_package_maintenance_status_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotkey_package_maintenance_status">Shared method and API guidance</a></p>
<h3 id="marmot_key_package_maintenance_status_free"><code>marmot_key_package_maintenance_status_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;marmot_l…&lt;/summary&gt;</p>
<h3 id="marmot_key_package_refresh_overdue"><code>marmot_key_package_refresh_overdue</code></h3>
<p>Write whether this device's device group has held its KeyPackage refresh back for a week, so the app warns the user before inviters stop treating the device as fresh at 30 days; blocks on the account worker without network I/O. Always false until this device trusts a device group, and unless the host turns device groups on. Re-read on <code>MARMOT_EVENT_KEY_PACKAGE_REFRESH_OVERDUE_CHANGED</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotkey_package_refresh_overdue">Shared method and API guidance</a></p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;marmot_l…&lt;/summary&gt;</p>
<h3 id="marmot_largest_retained_attachments"><code>marmot_largest_retained_attachments</code></h3>
<p>Blocking largest-first attachment listing, <code>limit</code> 1..=256; <code>group_id_hex</code> NULL lists the whole account. Paging and cursor ownership as for <code>marmot_attachment_storage_by_chat</code>; free each page with <code>marmot_retained_attachments_page_free</code>. See the <a href="__MARMOT_BASE__docs/native-api.html#marmotlargest_retained_attachments">shared contract</a>.</p>
<h3 id="marmot_last_error_message"><code>marmot_last_error_message</code></h3>
<p>Return the detail message for the current thread's most recent failed <code>marmot_*</code> call, or NULL if there is none. The returned string is an owned copy: free it with <code>marmot_string_free</code>. Reading clears the slot.</p>
<h3 id="marmot_list_accounts"><code>marmot_list_accounts</code></h3>
<p>List every account known to this device. Free the result with <code>marmot_account_summary_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotlist_accounts">Shared method and API guidance</a></p>
<h3 id="marmot_login"><code>marmot_login</code></h3>
<p>Log in with an existing identity: an <code>nsec</code> (private key) for a local-signing account, or an <code>npub</code> to track a public identity. Free with <code>marmot_account_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotlogin">Shared method and API guidance</a></p>
<h3 id="marmot_local_account_key_packages"><code>marmot_local_account_key_packages</code></h3>
<p>Local-storage KeyPackage inventory with typed durable provenance. Synchronous SQLCipher I/O on the calling thread; keep it off a UI or main thread. Free with <code>marmot_account_key_package_inventory_entry_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotlocal_account_key_packages">Shared method and API guidance</a></p>
<h3 id="marmot_leave_group"><code>marmot_leave_group</code></h3>
<p>Leave as the active account. An admin fails with <code>MARMOT_STATUS_ADMIN_CANNOT_SELF_REMOVE</code> until <code>marmot_self_demote_admin</code>; with device groups on (the default) core demotes eligible admins, leaves matching linked copies and refuses the last admin, and failure can retain a recorded Decline or committed demotion. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotleave_group">Shared method and API guidance</a></p>
<h3 id="marmot_cancel_leave"><code>marmot_cancel_leave</code></h3>
<p>Cancel this account's blocked leave on this device. Offer it while <code>MarmotGroupManagementState.can_cancel_leave</code>: the account is the group's last active admin, so the leave cannot finish. The chat reads as joined again. While the group is still settling, or in any other state, it fails with <code>MARMOT_STATUS_LEAVE_NOT_BLOCKED</code>. Blocks on the account worker; nothing is published.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcancel_leave">Shared method and API guidance</a></p>
<h3 id="marmot_dismiss_reinit_successor_notice"><code>marmot_dismiss_reinit_successor_notice</code></h3>
<p>Dismiss the &quot;successor group not received&quot; notice of a reinitialized group on this device. Offer it while <code>MarmotAppGroupRecord.successor_status</code> is <code>MARMOT_RE_INIT_SUCCESSOR_STATUS_NOT_RECEIVED</code> (with <code>has_successor_status</code> set); afterwards it reads <code>MARMOT_RE_INIT_SUCCESSOR_STATUS_DISMISSED</code>. The successor can no longer be joined here. Pass the reinitialized group's own id. Blocks on the account worker; nothing is published.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotdismiss_reinit_successor_notice">Shared method and API guidance</a></p>
<h3 id="marmot_list_media"><code>marmot_list_media</code></h3>
<p>Stored media records for the group, capped by <code>limit</code> when <code>has_limit</code>. Free with <code>marmot_media_record_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotlist_media">Shared method and API guidance</a></p>
<h3 id="marmot_login_recovering_incomplete_setup"><code>marmot_login_recovering_incomplete_setup</code></h3>
<p>Sign in and finish a setup that was interrupted partway. Free with <code>marmot_account_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotlogin_recovering_incomplete_setup">Shared method and API guidance</a></p>
<h3 id="marmot_linked_devices"><code>marmot_linked_devices</code></h3>
<p>List this account's own devices from the roster of the device group this device trusts, this device first, then by <code>linked_at</code>; blocks on the account worker without network I/O. Empty until this device trusts a device group, and always empty unless the host turns device groups on. Re-read on <code>MARMOT_EVENT_LINKED_DEVICES_CHANGED</code>. Each <code>MarmotLinkedDevice</code> carries its <code>slot_id_hex</code> handle, <code>is_this_device</code>, <code>label</code>, <code>client</code> and <code>platform</code> (empty until set), <code>linked_at</code>, a nullable <code>linked_by_slot_id_hex</code> (NULL for the founder), its <code>status</code>, its three settings, <code>last_active_at</code> (Unix seconds, valid when <code>has_last_active_at</code>: when a heartbeat last showed it running, never for this device) and <code>inactive</code> (this device's own judgement, 30 days after the later of that and when it first found the device in the roster). Free the list with <code>marmot_linked_device_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotlinked_devices">Shared method and API guidance</a></p>
<h3 id="marmot_linked_device_list_free"><code>marmot_linked_device_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_chat_history_imports"><code>marmot_chat_history_imports</code></h3>
<p>List the held chats whose history from another of this account's devices is arriving or has arrived; blocks on the account worker without network I/O. Each <code>MarmotChatHistoryImport</code> carries its <code>group_id_hex</code> and a tagged <code>state</code>: <code>Receiving</code> (with <code>retrying</code> once an attempt to get its bundle failed) while a delivery waits to be imported, or <code>Imported</code> with the <code>MarmotHistoryImportSource</code> the latest import came from and <code>at</code>, in Unix seconds. An empty <code>device_label</code> means &quot;another device&quot;. Each imported <code>MarmotTimelineMessageRecord</code> names the same source in its nullable <code>imported_from</code>. Empty while device groups are off. Re-read on <code>MARMOT_EVENT_CHAT_HISTORY_IMPORTS_CHANGED</code>, which fires whenever this answer changes, a source device's rename or removal included. Free the list with <code>marmot_chat_history_import_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotchat_history_imports">Shared method and API guidance</a></p>
<h3 id="marmot_chat_history_import_list_free"><code>marmot_chat_history_import_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_link_device"><code>marmot_link_device</code></h3>
<p>On a device already signed in, Link device for the prompt <code>prompt_id</code>, with the new device's <code>label</code> (not blank, at most 64 bytes) and its two settings, both offered on by default. <code>add_to_all_chats</code> and <code>bring_history</code> are <code>uint8_t</code> flags. Free the snapshot with <code>marmot_device_link_snapshot_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotlink_device">Shared method and API guidance</a></p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;marmot_m…&lt;/summary&gt;</p>
<h3 id="marmot_mark_timeline_message_read"><code>marmot_mark_timeline_message_read</code></h3>
<p>Mark a timeline message read; writes the refreshed row, or NULL with <code>MARMOT_STATUS_OK</code>. Free with <code>marmot_chat_list_row_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotmark_timeline_message_read">Shared method and API guidance</a></p>
<h3 id="marmot_messages"><code>marmot_messages</code></h3>
<p>Stored raw app messages for a group (<code>group_id_hex</code> non-NULL) or the whole account (NULL), newest-last, capped by <code>limit</code> when <code>has_limit</code>. <code>kinds</code> restricts the result to those Nostr event kinds; pass NULL with length 0 for every kind. Free with <code>marmot_app_message_record_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotmessages">Shared method and API guidance</a></p>
<h3 id="marmot_message_drafts"><code>marmot_message_drafts</code></h3>
<p>Every stored draft for the account, attachment metadata only. Free with <code>marmot_message_draft_summary_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotmessage_drafts">Shared method and API guidance</a></p>
<h3 id="marmot_message_draft"><code>marmot_message_draft</code></h3>
<p>The stored draft for one conversation, with attachment bytes; writes NULL with <code>MARMOT_STATUS_OK</code> when there is none. Free with <code>marmot_message_draft_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotmessage_draft">Shared method and API guidance</a></p>
<h3 id="marmot_message_edit_history"><code>marmot_message_edit_history</code></h3>
<p>Read accepted edit versions separately from screen snapshots. Supply both cursor values, or has_before=0 and a NULL id for the newest page. Limit 1..=100. Free with marmot_timeline_edit_history_page_free. # Safety Client and strings must be valid, before_message_id nullable, out writable.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotmessage_edit_history">Shared method and API guidance</a></p>
<h3 id="marmot_messages_subscription_next"><code>marmot_messages_subscription_next</code></h3>
<p>Block until the next item, the timeout, or stream close. <code>timeout_ms == 0</code> waits indefinitely. Returns <code>MARMOT_STATUS_OK</code> (out set; free with <code>marmot_message_update_free</code>), <code>MARMOT_STATUS_TIMEOUT</code>, or <code>MARMOT_STATUS_CLOSED</code> (out NULL for both).</p>
<h3 id="marmot_messages_subscription_set_callback"><code>marmot_messages_subscription_set_callback</code></h3>
<p>Install a callback pump for this subscription. <code>callback</code> runs on a runtime worker thread with a borrowed item pointer (valid only during the call; do not store or free it) and a final NULL item on close. <code>callback</code> and <code>user_data</code> access must be thread-safe. Fails if a callback is already installed.</p>
<h3 id="marmot_messages_subscription_clear_callback"><code>marmot_messages_subscription_clear_callback</code></h3>
<p>Request cancellation of this subscription's callback pump, if any. Non-blocking: a callback already running keeps executing after this returns (see the module docs).</p>
<h3 id="marmot_messages_subscription_free"><code>marmot_messages_subscription_free</code></h3>
<p>Free the subscription handle. Requests callback-pump cancellation without waiting (a callback may still be running after this returns — do not free <code>user_data</code> on that basis). NULL is a no-op. Free every handle before the client that created it.</p>
<h3 id="marmot_messages_subscription_snapshot"><code>marmot_messages_subscription_snapshot</code></h3>
<p>Take the initial message-record snapshot. Yields the populated list exactly once: later calls write an EMPTY list, still with <code>MARMOT_STATUS_OK</code>. Free with <code>marmot_app_message_record_list_free</code>.</p>
<h3 id="marmot_message_draft_attachment_if_revision"><code>marmot_message_draft_attachment_if_revision</code></h3>
<p>Read one selected attachment. found=0 distinguishes absence from an empty acquired attachment. Free returned bytes with marmot_bytes_free; revision conflicts return an error. A file-backed attachment is <code>MARMOT_STATUS_INVALID_MESSAGE_DRAFT</code>: read it with <code>marmot_read_message_draft_attachment</code>. # Safety client, strings, revision valid; revision's owning draft stays live; all out pointers writable.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotmessage_draft_attachment_if_revision">Shared method and API guidance</a></p>
<h3 id="marmot_message_tag_free"><code>marmot_message_tag_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_message_draft_free"><code>marmot_message_draft_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_message_draft_summary_free"><code>marmot_message_draft_summary_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_message_draft_summary_list_free"><code>marmot_message_draft_summary_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_member_ref_free"><code>marmot_member_ref_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_member_key_package_prewarm_summary_free"><code>marmot_member_key_package_prewarm_summary_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_maintenance_run_summary_free"><code>marmot_maintenance_run_summary_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_markdown_document_free"><code>marmot_markdown_document_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_media_upload_result_free"><code>marmot_media_upload_result_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_media_download_result_free"><code>marmot_media_download_result_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_media_record_list_free"><code>marmot_media_record_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_message_update_free"><code>marmot_message_update_free</code></h3>
<p>Free a message update returned by this library. NULL is a no-op.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;marmot_n…&lt;/summary&gt;</p>
<h3 id="marmot_nip46_pairing_offer"><code>marmot_nip46_pairing_offer</code></h3>
<p>Install the client-pairing listener and await relay subscription acknowledgements before returning its credential-bearing URI. Display the URI only after this call succeeds, then connect while the pairing UI is visible. Requires explicit permission approval and an unpaired client-initiated session. Blocks; run off the UI thread. Free the URI with <code>marmot_string_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/c-interface.html#nip-46-accounts">Session contract</a></p>
<h3 id="marmot_nip46_approve_grants"><code>marmot_nip46_approve_grants</code></h3>
<p>Approve the exact version and grants previously returned by review, after user consent. Inputs are borrowed for the call. Missing review or changed grants return <code>MARMOT_STATUS_EXTERNAL_SIGNER_REJECTED</code>; no network request starts.</p>
<p><a href="__MARMOT_BASE__docs/c-interface.html#nip-46-accounts">Session contract</a></p>
<h3 id="marmot_nip46_cancel_request"><code>marmot_nip46_cancel_request</code></h3>
<p>Cancel one matching pending request without terminally cancelling the session. Stale IDs return <code>MARMOT_STATUS_INVALID_ARGUMENT</code>. The string is borrowed for the call.</p>
<p><a href="__MARMOT_BASE__docs/c-interface.html#nip-46-accounts">Session contract</a></p>
<h3 id="marmot_nip46_complete_auth"><code>marmot_nip46_complete_auth</code></h3>
<p>Acknowledge the auth challenge identified by the current status request ID. This does not complete its RPC, which still requires the signer's final response. Stale IDs return <code>MARMOT_STATUS_INVALID_ARGUMENT</code>.</p>
<p><a href="__MARMOT_BASE__docs/c-interface.html#nip-46-accounts">Session contract</a></p>
<h3 id="marmot_nip46_disconnect"><code>marmot_nip46_disconnect</code></h3>
<p>Interrupt transport work and advance the session generation. A later explicit connect can reconnect; persisted credentials are not removed. May race operations, but never handle free.</p>
<p><a href="__MARMOT_BASE__docs/c-interface.html#nip-46-accounts">Session contract</a></p>
<h3 id="marmot_nip46_ping"><code>marmot_nip46_ping</code></h3>
<p>Check the remote signer through the shared transport. Blocks; run off the UI thread. Transport and signer failures use the existing timeout/external-signer status codes.</p>
<p><a href="__MARMOT_BASE__docs/c-interface.html#nip-46-accounts">Session contract</a></p>
<h3 id="marmot_nip46_remove"><code>marmot_nip46_remove</code></h3>
<p>Detach the account-scoped shared signer and remove its persisted communication credentials. This does not replace account sign-out or account data wiping. Account input is borrowed; blocks on the runtime.</p>
<p><a href="__MARMOT_BASE__docs/c-interface.html#nip-46-accounts">Session contract</a></p>
<h3 id="marmot_nip46_resume"><code>marmot_nip46_resume</code></h3>
<p>Obtain the shared session restored from MDK-owned account credentials, without a host descriptor or callback. Persisted permission approval is retained. Out is cleared before runtime work; free the handle with <code>marmot_nip46_free</code> before its creating client. Freeing this handle leaves the account signer and other handles usable.</p>
<p><a href="__MARMOT_BASE__docs/c-interface.html#nip-46-accounts">Session contract</a></p>
<h3 id="marmot_nip46_review_grants"><code>marmot_nip46_review_grants</code></h3>
<p>Record the required permission snapshot and return JSON <code>version</code> and <code>grants</code> for display. Review does not approve. No network access; free the JSON string with <code>marmot_string_free</code>. A NULL out pointer refuses the operation before recording review.</p>
<p><a href="__MARMOT_BASE__docs/c-interface.html#nip-46-accounts">Session contract</a></p>
<h3 id="marmot_nip46_cancel"><code>marmot_nip46_cancel</code></h3>
<p>Permanently cancel the shared session's pending work, including its account signer and other handles, without removing MDK-owned credentials or revoking a saved export. Nonblocking and NULL-safe; may race calls, never free.</p>
<h3 id="marmot_nip46_connect"><code>marmot_nip46_connect</code></h3>
<p>Connect, verify the pinned user key, and adopt allowed signer relay changes. Run off UI. Free the returned user hex with <code>marmot_string_free</code>.</p>
<h3 id="marmot_nip46_export"><code>marmot_nip46_export</code></h3>
<p>Return durable client credentials and pinned identities as JSON. Store only in an encrypted vault; never log it. Free with <code>marmot_string_free</code>.</p>
<h3 id="marmot_nip46_free"><code>marmot_nip46_free</code></h3>
<p>Release only this C handle without cancelling the shared session, remote logout, or removing persisted credentials. MDK retains attached sessions, so account signing and other handles remain usable. An unbound session stops when its final owner drops. Explicit <code>marmot_nip46_cancel</code> remains terminal. Join all callers first and free before the creating client. NULL is a no-op.</p>
<h3 id="marmot_begin_nip46_onboarding"><code>marmot_begin_nip46_onboarding</code></h3>
<p>Adopt an already-verified <code>Ready</code> NIP-46 session into MDK's durable interactive onboarding flow without publishing relay lists or KeyPackages yet. Requires successful explicit <code>marmot_nip46_connect</code> first; other states, foreign-owner handles, unlinked accounts, and existing local-signing accounts are rejected without mutating account state. Pass <code>flags</code> as a bitmask of <code>MARMOT_ONBOARDING_*</code> constants (<code>0</code> for defaults) and <code>NULL, 0</code> for <code>inbox_relays</code> to reuse <code>default_relays</code>. Run off UI; free the returned snapshot with <code>marmot_onboarding_snapshot_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotbegin_nip46_onboarding">Shared method and API guidance</a></p>
<h3 id="marmot_nip46_login"><code>marmot_nip46_login</code></h3>
<p>Create or reopen an external account using the verified session signer. Requires successful explicit <code>marmot_nip46_connect</code> and an already-verified <code>Ready</code> session; other states are rejected without connecting, discovering relays, or creating an account. Run off UI; free the returned summary with <code>marmot_account_summary_free</code>.
Set <code>inbox_relays</code> independently, or pass <code>NULL, 0</code> to reuse the default relays.</p>
<p>Admitted Native adoption is runtime-owned: loss of the waiter does not cancel it. Pairing is a separate bounded, caller-cancellable connect call and makes no account changes while unbound. Explicit session cancel, disconnect, or logout interrupts adoption; shutdown interrupts and settles owned work before returning. Never free handles during active calls.</p>
<p>Adoption retains its admission generation through binding and network waits. A later explicit reconnect cannot resume adoption retired by disconnect.</p>
<p>Rollback does not reset newer-generation transport state or cancel its pending requests.</p>
<p>Completed accounts rebind without opening initial setup. Failed Native adoption restores prior local callbacks, records, and activation while preserving setup readiness. Already-published KeyPackages are not retracted. Account sign-out cleanup remains explicit; legacy host login is unchanged.</p>
<h3 id="marmot_nip46_logout"><code>marmot_nip46_logout</code></h3>
<p>Attempt bounded remote logout and clear local session keys even without acknowledgement. This directly revokes a session, not the MDK account. Account signout already erases owned credentials, so a later logout reports an already logged-out session without another remote request. Run off UI; remove any optional host vault export when revoking credentials.</p>
<p>A vault deletion error leaves signing stopped and retains cleanup ownership. Retry logout or <code>marmot_nip46_remove</code> after the vault recovers; a failed deletion does not authorize a fresh pairing over the pending credential.</p>
<h3 id="marmot_nip46_new"><code>marmot_nip46_new</code></h3>
<p>Create an offline shared session from a bunker URI, pairing configuration, or exported descriptor. The client must outlive the handle. Review and approve permissions before URI access or connection; imports never silently approve grants. See the session lifecycle for configuration fields.</p>
<h3 id="marmot_nip46_register"><code>marmot_nip46_register</code></h3>
<p>Attach an explicitly approved imported descriptor to an existing account, persist its verified credentials, and activate its worker. Ordinary cold startup restores owned sessions automatically; use <code>marmot_nip46_resume</code> for their handles. A different attached session must be removed before replacement.</p>
<p>Admitted adoption follows the runtime-owned cancellation and shutdown contract of <code>marmot_nip46_login</code>; handles must remain live throughout active C calls. If no prior callback exists, a verified pairing remains attached for recovery when worker startup fails.</p>
<h3 id="marmot_nip46_state"><code>marmot_nip46_state</code></h3>
<p>Read nonblocking JSON status and any intermediate approval URL, without session keys or RPC payloads. Free with <code>marmot_string_free</code>.</p>
<h3 id="marmot_nip46_status"><code>marmot_nip46_status</code></h3>
<p>Read local typed state/error vocabulary, optional auth URL and request ID, and generation without keys or request payloads. <code>last_error</code> is valid only when <code>has_last_error</code> is true. Distinguishes cancellation from remote rejection independently of legacy status-code compatibility. Out is cleared before work; no network access.</p>
<p><a href="__MARMOT_BASE__docs/c-interface.html#nip-46-accounts">Session contract</a></p>
<h3 id="marmot_nip46_status_free"><code>marmot_nip46_status_free</code></h3>
<p>Deep-free the status record and its optional strings. NULL is a no-op. Embedded strings are owned by the record and must not be freed separately.</p>
<p><a href="__MARMOT_BASE__docs/c-interface.html#nip-46-accounts">Session contract</a></p>
<h3 id="marmot_nip46_uri"><code>marmot_nip46_uri</code></h3>
<p>Read the credential-bearing pairing link locally after permission approval. This accessor does not install a listener; use <code>marmot_nip46_pairing_offer</code> before displaying a client-initiated QR code. Never log either URI; free it with <code>marmot_string_free</code>.</p>
<h3 id="marmot_normalize_member_ref"><code>marmot_normalize_member_ref</code></h3>
<p>Normalize a member reference (hex, <code>npub</code>, <code>nostr:npub...</code>, <code>nprofile</code>, <code>nostr:nprofile...</code>, and <code>marmot://profile/...</code>). nprofile relay hints are discarded. Duplicate type-0 TLV entries keep the first key. After wrapper normalization, encoded tokens longer than 1023 UTF-8 bytes are rejected; a valid 1023-byte token still decodes when wrapped. Free with <code>marmot_member_ref_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotnormalize_member_ref">Shared method and API guidance</a></p>
<h3 id="marmot_notify_connectivity_restored"><code>marmot_notify_connectivity_restored</code></h3>
<p>Interrupt retry backoff for durable outbound work after the host has observed usable connectivity.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotnotify_connectivity_restored">Shared method and API guidance</a></p>
<h3 id="marmot_notification_settings"><code>marmot_notification_settings</code></h3>
<p>Per-account notification switches. Free with <code>marmot_notification_settings_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotnotification_settings">Shared method and API guidance</a></p>
<h3 id="marmot_npub"><code>marmot_npub</code></h3>
<p><code>npub</code> encoding of a hex account id; NULL with <code>MARMOT_STATUS_OK</code> when the input does not decode. Free with <code>marmot_string_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotnpub">Shared method and API guidance</a></p>
<h3 id="marmot_notifications_subscription_next"><code>marmot_notifications_subscription_next</code></h3>
<p>Block until the next item, the timeout, or stream close. <code>timeout_ms == 0</code> waits indefinitely. Returns <code>MARMOT_STATUS_OK</code> (out set; free with <code>marmot_notification_update_free</code>), <code>MARMOT_STATUS_TIMEOUT</code>, or <code>MARMOT_STATUS_CLOSED</code> (out NULL for both).</p>
<h3 id="marmot_notifications_subscription_set_callback"><code>marmot_notifications_subscription_set_callback</code></h3>
<p>Install a callback pump for this subscription. <code>callback</code> runs on a runtime worker thread with a borrowed item pointer (valid only during the call; do not store or free it) and a final NULL item on close. <code>callback</code> and <code>user_data</code> access must be thread-safe. Fails if a callback is already installed.</p>
<h3 id="marmot_notifications_subscription_clear_callback"><code>marmot_notifications_subscription_clear_callback</code></h3>
<p>Request cancellation of this subscription's callback pump, if any. Non-blocking: a callback already running keeps executing after this returns (see the module docs).</p>
<h3 id="marmot_notifications_subscription_free"><code>marmot_notifications_subscription_free</code></h3>
<p>Free the subscription handle. Requests callback-pump cancellation without waiting (a callback may still be running after this returns — do not free <code>user_data</code> on that basis). NULL is a no-op. Free every handle before the client that created it.</p>
<h3 id="marmot_notification_settings_free"><code>marmot_notification_settings_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_notification_update_free"><code>marmot_notification_update_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;marmot_o…&lt;/summary&gt;</p>
<h3 id="marmot_onboarding_recovery_required"><code>marmot_onboarding_recovery_required</code></h3>
<p>Retry onboarding against explicitly selected discovery relays. Query whether unreadable/exhausted checkpoints require explicit recovery.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotonboarding_recovery_required">Shared method and API guidance</a></p>
<h3 id="marmot_onboarding_snapshot"><code>marmot_onboarding_snapshot</code></h3>
<p>Read the persisted onboarding snapshot. Writes NULL with MARMOT_STATUS_OK when no checkpoint exists. Free the returned snapshot with <code>marmot_onboarding_snapshot_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotonboarding_snapshot">Shared method and API guidance</a></p>
<h3 id="marmot_onboarding_subscription_next"><code>marmot_onboarding_subscription_next</code></h3>
<p>Block until the next item, the timeout, or stream close. <code>timeout_ms == 0</code> waits indefinitely. Returns <code>MARMOT_STATUS_OK</code> (out set; free with <code>marmot_onboarding_snapshot_free</code>), <code>MARMOT_STATUS_TIMEOUT</code>, or <code>MARMOT_STATUS_CLOSED</code> (out NULL for both).</p>
<h3 id="marmot_onboarding_subscription_set_callback"><code>marmot_onboarding_subscription_set_callback</code></h3>
<p>Install a callback pump for this subscription. <code>callback</code> runs on a runtime worker thread with a borrowed item pointer (valid only during the call; do not store or free it) and a final NULL item on close. <code>callback</code> and <code>user_data</code> access must be thread-safe. Fails if a callback is already installed.</p>
<h3 id="marmot_onboarding_subscription_clear_callback"><code>marmot_onboarding_subscription_clear_callback</code></h3>
<p>Request cancellation of this subscription's callback pump, if any. Non-blocking: a callback already running keeps executing after this returns (see the module docs).</p>
<h3 id="marmot_onboarding_subscription_free"><code>marmot_onboarding_subscription_free</code></h3>
<p>Free the subscription handle. Requests callback-pump cancellation without waiting (a callback may still be running after this returns — do not free <code>user_data</code> on that basis). NULL is a no-op. Free every handle before the client that created it.</p>
<h3 id="marmot_onboarding_subscription_snapshot"><code>marmot_onboarding_subscription_snapshot</code></h3>
<p>Return the initial snapshot. Free with marmot_onboarding_snapshot_free.</p>
<h3 id="marmot_open_attachment_handoff"><code>marmot_open_attachment_handoff</code></h3>
<p>Blocking handoff copy that holds the calling thread until the copy finishes: call it off the UI thread. Writes NULL with <code>MARMOT_STATUS_OK</code> when the attachment is not held locally, and <code>MARMOT_STATUS_STORAGE_FULL</code> when the disk cannot hold the copy beyond the reserve. Inputs are borrowed for the call; the control may be queried or cancelled from another thread. Free the record with <code>marmot_attachment_handoff_free</code>. See the <a href="__MARMOT_BASE__docs/native-api.html#marmotopen_attachment_handoff">shared contract</a>.</p>
<h3 id="marmot_open_presented_chat_list"><code>marmot_open_presented_chat_list</code></h3>
<p>Open a complete chat list with both invalidation sources already attached. Take the initial snapshot once, then call next. Free with marmot_presented_chat_list_subscription_free. # Safety Client and string must be valid; out_sub must be writable.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotopen_presented_chat_list">Shared method and API guidance</a></p>
<h3 id="marmot_open_chat_list_window"><code>marmot_open_chat_list_window</code></h3>
<p>Open one account/view. A NULL initial_rows uses 50; otherwise requires 1–100. View is a MarmotChatListView discriminant. Take snapshot once, then receive replacements. # Safety client/string must be valid; initial_rows must be NULL or readable, out_sub writable.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotopen_chat_list_window">Shared method and API guidance</a></p>
<h3 id="marmot_open_chat_list_query_window"><code>marmot_open_chat_list_query_window</code></h3>
<p><code>marmot_open_chat_list_window</code> narrowed by a filter. <code>query-&gt;view</code> is a MarmotChatListView discriminant; <code>query-&gt;filter[0..filter_len]</code> is the node list (NULL only with zero length, meaning no filter). Each <code>MarmotChatListFilterNode</code> sets <code>kind</code> and only that kind's fields: <code>children</code> for <code>All</code>/<code>Any</code>, exactly one child for <code>Not</code>, <code>condition</code> for <code>Condition</code>, <code>group_ids</code> for <code>GroupIds</code>, <code>text</code> for <code>Text</code> and <code>MessageText</code>. Node 0 is the root and every other node is the child of exactly one earlier node. A <code>Text</code> node matches chats whose title, group name, description or direct-chat peer profile name contains <code>text</code>, trimmed and lowercased, as a literal substring; a NULL <code>text</code> returns <code>MARMOT_STATUS_NULL_POINTER</code>. While any chat in the view still has presentation pending, a query with a <code>Text</code> node returns <code>MARMOT_STATUS_CHAT_PRESENTATION_NOT_READY</code> (an open window delivers it and retries), never part of the set. A <code>MessageText</code> node matches chats with a visible message containing <code>text</code> by the same rule; a window refuses it with <code>MARMOT_STATUS_INVALID_CHAT_LIST_QUERY</code> (<code>MARMOT_CHAT_LIST_QUERY_ERROR_MESSAGE_TEXT_IN_WINDOW</code>) before any read. Shape or bound violations (8 levels, 64 nodes, 500 group IDs, 1024 bytes of text) return <code>MARMOT_STATUS_INVALID_CHAT_LIST_QUERY</code>; an out-of-range discriminant or a <code>Not</code> without exactly one child returns <code>MARMOT_STATUS_INVALID_ARGUMENT</code>. The query and its arrays are borrowed for the call. Free with <code>marmot_chat_list_window_subscription_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotopen_chat_list_query_window">Shared method and API guidance</a></p>
<h3 id="marmot_chat_list_query_ids"><code>marmot_chat_list_query_ids</code></h3>
<p>Select all for a filtered query: every chat ID it matches, in display order; <code>len</code> is the count. Same readiness rules as <code>marmot_chat_list_ids</code> and the same query rules as <code>marmot_open_chat_list_query_window</code>, except that it accepts a <code>MessageText</code> node; such a query returns <code>MARMOT_STATUS_CHAT_PRESENTATION_NOT_READY</code> while retained deletions and edits are still being backfilled. Free with <code>marmot_string_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotchat_list_query_ids">Shared method and API guidance</a></p>
<h3 id="marmot_revalidate_chat_list_query_ids"><code>marmot_revalidate_chat_list_query_ids</code></h3>
<p>The subset of a host selection that still matches a filtered query, in the caller's order with duplicates dropped; never adds chats. Inputs are borrowed. Free the result with <code>marmot_string_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotrevalidate_chat_list_query_ids">Shared method and API guidance</a></p>
<h3 id="marmot_open_conversation_window"><code>marmot_open_conversation_window</code></h3>
<p>Open one account/group. mode is a MarmotConversationOpenMode discriminant. Message mode requires message_id_hex; other modes require NULL. initial_rows NULL uses 50. Zero timeout uses 30 seconds; opening timeout abandons the opening. No mark-read occurs. # Safety client/strings must be valid; optional pointers readable or NULL, out_sub writable.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotopen_conversation_window">Shared method and API guidance</a></p>
<h3 id="marmot_onboarding_snapshot_free"><code>marmot_onboarding_snapshot_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;marmot_p…&lt;/summary&gt;</p>
<h3 id="marmot_peer_pq_key_alerts"><code>marmot_peer_pq_key_alerts</code></h3>
<p>List the peer key alerts on this device, the earliest first; blocks on the account worker without network I/O. Each <code>MarmotPeerPqKeyAlert</code> names a peer account seen with a post-quantum key outside those this device pinned for it (every key seen on first contact, and each confirmed since), or with none while pinned. <code>source</code> is a <code>MarmotPeerPqKeyAlertSource</code> discriminant carried as <code>uint32_t</code>: <code>MARMOT_PEER_PQ_KEY_ALERT_SOURCE_KEY_PACKAGE</code> (not used to invite), <code>MARMOT_PEER_PQ_KEY_ALERT_SOURCE_WELCOME</code> (<code>marmot_accept_group_invite</code> fails with <code>MARMOT_STATUS_PEER_PQ_KEY_UNCONFIRMED</code> until confirmed) or <code>MARMOT_PEER_PQ_KEY_ALERT_SOURCE_COMMIT</code> (another member added or replaced the leaf). Key hashes are SHA-256 in lowercase hex; <code>observed_pq_key_hash_hex</code> is NULL when no proof was carried, and <code>group_id_hex</code> and <code>has_leaf_index</code>/<code>leaf_index</code> are unset for a KeyPackage. Re-read on <code>MARMOT_EVENT_PEER_PQ_KEY_ALERTS_CHANGED</code>. Free the list with <code>marmot_peer_pq_key_alert_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotpeer_pq_key_alerts">Shared method and API guidance</a></p>
<h3 id="marmot_peer_pq_key_alert_list_free"><code>marmot_peer_pq_key_alert_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_publish_relay_lists"><code>marmot_publish_relay_lists</code></h3>
<p>Publish NIP-65 + inbox relay lists for the account. Idempotent.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotpublish_relay_lists">Shared method and API guidance</a></p>
<h3 id="marmot_publish_new_key_package"><code>marmot_publish_new_key_package</code></h3>
<p>Publish a fresh KeyPackage. Writes the accepting-relay count.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotpublish_new_key_package">Shared method and API guidance</a></p>
<h3 id="marmot_promote_admin"><code>marmot_promote_admin</code></h3>
<p>Grant admin rights to <code>member_ref</code> (npub or hex). Requires admin. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotpromote_admin">Shared method and API guidance</a></p>
<h3 id="marmot_promote_admin_detailed"><code>marmot_promote_admin_detailed</code></h3>
<p><code>marmot_promote_admin</code> plus refreshed details and management state. Free with <code>marmot_group_mutation_result_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotpromote_admin_detailed">Shared method and API guidance</a></p>
<h3 id="marmot_push_registration"><code>marmot_push_registration</code></h3>
<p>The account's current push registration; writes NULL with <code>MARMOT_STATUS_OK</code> when there is none. Free with <code>marmot_push_registration_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotpush_registration">Shared method and API guidance</a></p>
<h3 id="marmot_presented_chat_list"><code>marmot_presented_chat_list</code></h3>
<p>Complete local rows with selected title/avatar. Free with marmot_presented_chat_list_snapshot_free.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotpresented_chat_list">Shared method and API guidance</a></p>
<h3 id="marmot_presented_chat_list_row"><code>marmot_presented_chat_list_row</code></h3>
<p>Keyed complete row; missing groups return NULL. Free with marmot_presented_chat_row_free.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotpresented_chat_list_row">Shared method and API guidance</a></p>
<h3 id="marmot_pause_maintenance"><code>marmot_pause_maintenance</code></h3>
<p>Pause the account's periodic maintenance loop.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotpause_maintenance">Shared method and API guidance</a></p>
<h3 id="marmot_prewarm_group_member_key_packages"><code>marmot_prewarm_group_member_key_packages</code></h3>
<p>Check prospective members' KeyPackage readiness ahead of a group creation. The create still discovers routes and fetches KeyPackages from relays. Free with <code>marmot_member_key_package_prewarm_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotprewarm_group_member_key_packages">Shared method and API guidance</a></p>
<h3 id="marmot_prepared_group_image_status"><code>marmot_prepared_group_image_status</code></h3>
<p>Where one staged group image sits in its upload lifecycle. Free with <code>marmot_prepared_group_image_upload_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotprepared_group_image_status">Shared method and API guidance</a></p>
<h3 id="marmot_prepared_group_images"><code>marmot_prepared_group_images</code></h3>
<p>Every staged group image for the account. Free with <code>marmot_prepared_group_image_upload_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotprepared_group_images">Shared method and API guidance</a></p>
<h3 id="marmot_periodic_maintenance_policy"><code>marmot_periodic_maintenance_policy</code></h3>
<p>Whether new groups enroll in periodic maintenance.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotperiodic_maintenance_policy">Shared method and API guidance</a></p>
<h3 id="marmot_parse_markdown"><code>marmot_parse_markdown</code></h3>
<p>Parse Markdown text into the display token tree. Infallible: malformed input degrades inside the parser. Free with <code>marmot_markdown_document_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotparse_markdown">Shared method and API guidance</a></p>
<h3 id="marmot_publish_user_profile"><code>marmot_publish_user_profile</code></h3>
<p>Publish the account's kind:0 profile metadata. The returned profile is what was actually published. Free with <code>marmot_user_profile_metadata_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotpublish_user_profile">Shared method and API guidance</a></p>
<h3 id="marmot_publish_user_profile_using_account_relays"><code>marmot_publish_user_profile_using_account_relays</code></h3>
<p>Publish the account's kind:0 profile using the account's own relay lists rather than caller-supplied ones. Free with <code>marmot_user_profile_metadata_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotpublish_user_profile_using_account_relays">Shared method and API guidance</a></p>
<h3 id="marmot_propose_onboarding_recommended_relays"><code>marmot_propose_onboarding_recommended_relays</code></h3>
<p>Prepare the configured default relay proposal without publishing. <code>step</code> is a MarmotOnboardingStep discriminant; out-of-range values return MARMOT_STATUS_INVALID_ARGUMENT. Free the returned snapshot with <code>marmot_onboarding_snapshot_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotpropose_onboarding_recommended_relays">Shared method and API guidance</a></p>
<h3 id="marmot_propose_onboarding_relay_repair"><code>marmot_propose_onboarding_relay_repair</code></h3>
<p>Return an owned snapshot with a non-publishing, exact relay-repair preview in <code>proposal-&gt;relay_repair</code>. Its content, tag fields and non-NULL tag/change endpoints are JSON string literals: decode once with embedded-NUL/UTF-8-length preservation before consent or manual editing, following <a href="__MARMOT_BASE__docs/c-interface.html#onboarding-relay-repair">the C encoding contract</a>. Inspect its ordered source and proposed tags, unchanged content, typed occurrence diff, and mode before asking for approval. <code>MARMOT_ONBOARDING_RELAY_REPAIR_MODE_MANUAL_REVIEW</code> has no approval action; use a separate manual editor or explicitly labeled full reset. The borrowed <code>account_ref</code> and validated <code>step</code> must identify the current onboarding attempt; free the result with <code>marmot_onboarding_snapshot_free</code> and approve only the displayed revision (and recovery epoch where present).</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotpropose_onboarding_relay_repair">Shared method and API guidance</a></p>
<h3 id="marmot_propose_onboarding_relays"><code>marmot_propose_onboarding_relays</code></h3>
<p>Prepare a relay proposal without publishing; inbox proposals require an empty write list. <code>step</code> is a MarmotOnboardingStep discriminant; out-of-range values return MARMOT_STATUS_INVALID_ARGUMENT. Free the returned snapshot with <code>marmot_onboarding_snapshot_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotpropose_onboarding_relays">Shared method and API guidance</a></p>
<h3 id="marmot_propose_onboarding_profile"><code>marmot_propose_onboarding_profile</code></h3>
<p>Prepare profile edits without publishing; NULL fields preserve existing values and empty strings clear them. Free the returned snapshot with <code>marmot_onboarding_snapshot_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotpropose_onboarding_profile">Shared method and API guidance</a></p>
<h3 id="marmot_propose_onboarding_follows"><code>marmot_propose_onboarding_follows</code></h3>
<p>Prepare a follow-list replacement without publishing; an empty list is valid. Free the returned snapshot with <code>marmot_onboarding_snapshot_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotpropose_onboarding_follows">Shared method and API guidance</a></p>
<h3 id="marmot_group_change_not_delivered_list_free"><code>marmot_group_change_not_delivered_list_free</code></h3>
<p>Deep-free the complete list returned by <code>marmot_group_changes_not_delivered</code>, including each record's owned strings. NULL is a no-op. Do not free individual items/fields, pass a borrowed pointer, or reuse the list after this call.</p>
<h3 id="marmot_pending_welcome_delivery_list_free"><code>marmot_pending_welcome_delivery_list_free</code></h3>
<p>Deep-free the complete list returned by <code>marmot_pending_welcome_deliveries</code>, including each repair handle's owned strings. NULL is a no-op. Do not free individual items/fields, pass a borrowed pointer, or reuse the list after this call.</p>
<h3 id="marmot_invite_delivery_list_free"><code>marmot_invite_delivery_list_free</code></h3>
<p>Release a <code>MarmotInviteDeliveryList</code> returned by <code>marmot_invite_deliveries</code>, with every record's strings and device array. NULL is a no-op; never free a field on its own.</p>
<h3 id="marmot_presented_chat_list_subscription_snapshot"><code>marmot_presented_chat_list_subscription_snapshot</code></h3>
<p>Take the initial snapshot with sequence zero. A second call returns CLOSED and NULL. Free the result with marmot_presented_chat_list_update_free. # Safety sub must be live; out must be writable.</p>
<h3 id="marmot_presented_chat_list_subscription_next"><code>marmot_presented_chat_list_subscription_next</code></h3>
<p>Read a whole replacement. timeout_ms zero waits indefinitely. Timeout/closed/error leave out NULL; timeout or a storage error does not discard the pending refresh. Retry according to the typed status. Free results with marmot_presented_chat_list_update_free. # Safety sub must be live; out must be writable.</p>
<h3 id="marmot_presented_chat_list_subscription_free"><code>marmot_presented_chat_list_subscription_free</code></h3>
<p>Cancel and free a presented-list handle. NULL is a no-op. # Safety sub must be NULL or a live library-owned handle not in use by another call.</p>
<h3 id="marmot_prepared_group_image_upload_free"><code>marmot_prepared_group_image_upload_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_prepared_group_image_upload_list_free"><code>marmot_prepared_group_image_upload_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_push_registration_free"><code>marmot_push_registration_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_push_registration_share_outcome_free"><code>marmot_push_registration_share_outcome_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_push_registration_sync_result_free"><code>marmot_push_registration_sync_result_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_presented_chat_row_free"><code>marmot_presented_chat_row_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_presented_chat_list_snapshot_free"><code>marmot_presented_chat_list_snapshot_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_presented_chat_list_update_free"><code>marmot_presented_chat_list_update_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;marmot_q…&lt;/summary&gt;</p>
<h3 id="marmot_quarantined_groups"><code>marmot_quarantined_groups</code></h3>
<p>Stored groups that failed session-open hydration and were skipped. Surface them in a per-group recovery flow and offer <code>marmot_retry_hydrate_quarantined_group</code>. Free with <code>marmot_app_quarantined_group_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotquarantined_groups">Shared method and API guidance</a></p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;marmot_r…&lt;/summary&gt;</p>
<h3 id="marmot_read_attachment_asset"><code>marmot_read_attachment_asset</code></h3>
<p>Read a bounded range (1..=1048576 bytes) from a local reference. No network fallback. Rechecks source visibility/expiry on every call. Offset at/beyond EOF returns available=true and empty bytes. An obsolete or wrong-account reference is unavailable. Free the result with <code>marmot_attachment_local_bytes_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotread_attachment_asset">Shared method and API guidance</a></p>
<h3 id="marmot_release_attachment_handoff"><code>marmot_release_attachment_handoff</code></h3>
<p>Blocking release of a handoff lease: deletes its copy. An unknown or already released lease returns <code>MARMOT_STATUS_OK</code>; a malformed lease returns <code>MARMOT_STATUS_INVALID_MEDIA_REFERENCE</code>; a copy that cannot be deleted returns <code>MARMOT_STATUS_IO</code> and stays leased, so retry. See the <a href="__MARMOT_BASE__docs/native-api.html#marmotrelease_attachment_handoff">shared contract</a>.</p>
<h3 id="marmot_remove_attachments_older_than"><code>marmot_remove_attachments_older_than</code></h3>
<p>Blocking bulk removal of retained attachments received before <code>received_before</code> (Unix seconds), account-wide when <code>group_id_hex</code> is NULL, writing the count to <code>out_removed</code>. Same semantics as <code>marmot_remove_chat_attachments</code>.</p>
<h3 id="marmot_remove_chat_attachments"><code>marmot_remove_chat_attachments</code></h3>
<p>Blocking bulk removal of one chat's retained attachments, writing the count to <code>out_removed</code>. Each is a Remove (shown as removed, download-again allowed); released media-store files are deleted before the call returns. See the <a href="__MARMOT_BASE__docs/native-api.html#marmotremove_chat_attachments">shared contract</a>.</p>
<h3 id="marmot_attachment_keep_media"><code>marmot_attachment_keep_media</code></h3>
<p>Blocking read of the account's &quot;Keep media&quot; setting, written to <code>out_keep</code> as a <code>MarmotAttachmentKeepMedia</code> discriminant (<code>Forever</code> by default).</p>
<h3 id="marmot_set_attachment_keep_media"><code>marmot_set_attachment_keep_media</code></h3>
<p>Blocking: stores the setting (<code>keep</code> is a <code>MarmotAttachmentKeepMedia</code> discriminant; out of range is <code>MARMOT_STATUS_INVALID_ARGUMENT</code> before any work), then removes every retained attachment already past the new window, and drops unfinished automatic downloads past it, writing the count to <code>out_removed</code>. Removed attachments read <code>CleanedBySetting</code>. Media-store space is freed before this returns.</p>
<h3 id="marmot_request_avatar_assets"><code>marmot_request_avatar_assets</code></h3>
<p>Register up to 16 visible avatar targets without awaiting HTTP. Free the returned list with <code>marmot_avatar_asset_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotrequest_avatar_assets">Shared method and API guidance</a></p>
<h3 id="marmot_read_avatar_assets"><code>marmot_read_avatar_assets</code></h3>
<p>Read up to 16 local avatar references with a 1-byte..16-MiB aggregate byte budget. Budget-deferred entries are explicit. Free with <code>marmot_avatar_bytes_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotread_avatar_assets">Shared method and API guidance</a></p>
<h3 id="marmot_remove_account"><code>marmot_remove_account</code></h3>
<p>Remove an account and its local state from this device.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotremove_account">Shared method and API guidance</a></p>
<h3 id="marmot_rename_linked_device"><code>marmot_rename_linked_device</code></h3>
<p>Rename one of this account's devices, this one included, by its <code>slot_id_hex</code> from <code>marmot_linked_devices</code>: one roster commit in the device group that sets only that device's label (at most 64 bytes of UTF-8; empty clears it). Refused with nothing sent when device groups are unavailable for this client, for a label that is too long, without a device group, for an unknown slot, while its roster cannot be read (<code>roster_unavailable</code>), and while an earlier change of this device's is still in flight there (retry later). A rename whose commit loses a fork is made again later, unless another user edit of that device won; show the label <code>marmot_linked_devices</code> returns after <code>MARMOT_EVENT_LINKED_DEVICES_CHANGED</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotrename_linked_device">Shared method and API guidance</a></p>
<h3 id="marmot_update_linked_device_settings"><code>marmot_update_linked_device_settings</code></h3>
<p>Patch a linked device's settings on the account worker. Each <code>has_</code>/value pair is <code>uint8_t</code>: zero presence leaves that setting unchanged; nonzero presence supplies the value, with zero false and nonzero true. The call has no returned allocation. Refused with nothing sent while device groups are off (<code>roster_unsupported</code>), without a trusted device group (<code>no_device_group</code>), for an unknown slot (<code>unknown_device</code>), or while its roster cannot be read (<code>roster_unavailable</code>). Earlier lost label/settings edits recover first; retry <code>device_group_busy</code> while one remains unsettled. Refresh <code>marmot_linked_devices</code> on <code>MARMOT_EVENT_LINKED_DEVICES_CHANGED</code>. See the <a href="__MARMOT_BASE__docs/native-apps.html#linked-devices">shared settings contract</a> for history and removal limits.</p>
<h3 id="marmot_remove_linked_device"><code>marmot_remove_linked_device</code></h3>
<p>Remove another of this account's devices, by its <code>slot_id_hex</code> from <code>marmot_linked_devices</code>, from the device group and every chat, and delete its KeyPackage slot. The removal is recorded at once and carried out as the device group allows; the device shows <code>removal_pending</code> until the device group takes it. Refused with nothing recorded when device groups are unavailable for this client, without a device group, for an unknown slot, for this device (sign out instead), while its roster cannot be read (<code>roster_unavailable</code>), and for a device whose link may still fail. Re-read <code>marmot_linked_devices</code> after <code>MARMOT_EVENT_LINKED_DEVICES_CHANGED</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotremove_linked_device">Shared method and API guidance</a></p>
<h3 id="marmot_removed_device_leftover_chats"><code>marmot_removed_device_leftover_chats</code></h3>
<p>How many chats this device is in still hold a device this account no longer has, because the chat does not take a same-account removal; a chat admin can remove it. That device is one this account removed, or one its device group stopped listing, as after a failed link. Zero while device groups are off. Not evented: read it when showing the device list.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotremoved_device_leftover_chats">Shared method and API guidance</a></p>
<h3 id="marmot_chats_closed_to_linked_devices"><code>marmot_chats_closed_to_linked_devices</code></h3>
<p>List the chats this device is in that can't take any device of this account; blocks on the account worker without network I/O. Each <code>MarmotChatClosedToLinkedDevices</code> carries its <code>group_id_hex</code>, a <code>reason</code> (<code>ACCOUNT_DEVICES_OFF</code>, <code>CHAT_RELAYS</code> or <code>DEVICE_LIMIT_REACHED</code>) and the <code>activation</code> of the chat's <code>marmot_account_devices_activation</code> answer, which says what an <code>ACCOUNT_DEVICES_OFF</code> chat waits on and is <code>ALREADY_ENABLED</code> for the others. Both devices' link progress counts these as <code>closed</code>. A chat that can take this account's devices but whose requirements the new device's KeyPackages don't meet is passed over and not listed, so an empty list does not mean the new device reaches every chat. Empty while device groups are off. Not evented: read it when showing the device list. Free the list with <code>marmot_chat_closed_to_linked_devices_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotchats_closed_to_linked_devices">Shared method and API guidance</a></p>
<h3 id="marmot_chat_closed_to_linked_devices_list_free"><code>marmot_chat_closed_to_linked_devices_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_recover_onboarding"><code>marmot_recover_onboarding</code></h3>
<p>Retain opaque evidence, retire the old attempt, and return a new epoch. Requires explicit acknowledgment of latest-only evidence retention. Hosts invalidate old UI callbacks first, then explicitly begin again.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotrecover_onboarding">Shared method and API guidance</a></p>
<h3 id="marmot_refresh_account_key_packages"><code>marmot_refresh_account_key_packages</code></h3>
<p>Fetch validated relay observations, then merge a fresh local snapshot. Empty bootstrap relays remain network-enabled. Free with <code>marmot_account_key_package_inventory_entry_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotrefresh_account_key_packages">Shared method and API guidance</a></p>
<h3 id="marmot_republish_key_package"><code>marmot_republish_key_package</code></h3>
<p>Re-publish the latest cached KeyPackage when possible, otherwise publish a fresh one. Writes the accepting-relay count.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotrepublish_key_package">Shared method and API guidance</a></p>
<h3 id="marmot_retained_attachments_page_free"><code>marmot_retained_attachments_page_free</code></h3>
<p>Deep-free a retained attachments page, its rows and its borrowed cursor. NULL is a no-op.</p>
<h3 id="marmot_body_removal_page_free"><code>marmot_body_removal_page_free</code></h3>
<p>Deep-free an owned removal page, including its removal array, identity strings,
and cursor. NULL is a no-op. Embedded records and strings must not be freed
separately; copy the cursor before freeing if it will be reused or persisted.</p>
<h3 id="marmot_attachment_removals"><code>marmot_attachment_removals</code></h3>
<p>Blocking local durable body-removal query, <code>limit</code> 1..=256. Inputs are borrowed
for the call; <code>cursor</code> is a nullable string, not an opaque listing handle. NULL
captures the high water with <code>reset_required=true</code> and no removals. Follow the
<a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/ATTACHMENT-ACCESS.md#derivative-cache-removal-journal">shared reconciliation contract</a>
before saving that cursor; invalidated cursors also require reset. Historical
states do not authorize byte reads. Run off the UI thread and free the result
with <code>marmot_body_removal_page_free</code>, which owns all nested fields.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotattachment_removals">Shared method and API guidance</a></p>
<h3 id="marmot_rotate_key_package"><code>marmot_rotate_key_package</code></h3>
<p>Rotate the account's KeyPackage: mint and publish a fresh one, superseding the current slot (the sanctioned repair for an epoch-stalled group; see <code>MARMOT_EVENT_EPOCH_STALL_ESCALATED</code>). Writes the accepting-relay count. <code>marmot_publish_new_key_package</code> is the same operation under its legacy name.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotrotate_key_package">Shared method and API guidance</a></p>
<h3 id="marmot_reveal_nsec"><code>marmot_reveal_nsec</code></h3>
<p>Export the account's raw private key as <code>nsec1…</code> bech32. SENSITIVE: the reveal is audit-logged and permanently marks the account's key-security byte as handled-insecurely. Free the string with <code>marmot_string_free</code> as soon as it has been displayed.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotreveal_nsec">Shared method and API guidance</a></p>
<h3 id="marmot_remove_members"><code>marmot_remove_members</code></h3>
<p>Remove members from the group. Requires admin; preflight rejects self-removal and removing the last admin. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotremove_members">Shared method and API guidance</a></p>
<h3 id="marmot_remove_members_detailed"><code>marmot_remove_members_detailed</code></h3>
<p><code>marmot_remove_members</code> plus refreshed details and management state. Free with <code>marmot_group_mutation_result_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotremove_members_detailed">Shared method and API guidance</a></p>
<h3 id="marmot_retry_hydrate_quarantined_group"><code>marmot_retry_hydrate_quarantined_group</code></h3>
<p>Re-attempt hydration of a single quarantined group. Writes true if the group recovered and is now a live chat, false if it stays quarantined. Unknown-group status if the id is not quarantined.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotretry_hydrate_quarantined_group">Shared method and API guidance</a></p>
<h3 id="marmot_retry_group_convergence"><code>marmot_retry_group_convergence</code></h3>
<p>Re-drive delivery/convergence for the group (e.g. a stuck pending own message) without minting duplicates. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotretry_group_convergence">Shared method and API guidance</a></p>
<h3 id="marmot_react_to_message"><code>marmot_react_to_message</code></h3>
<p>React to a message with <code>emoji</code>. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotreact_to_message">Shared method and API guidance</a></p>
<h3 id="marmot_react_with_media"><code>marmot_react_with_media</code></h3>
<p>React with a custom emoji image: uploaded <code>attachments</code> become <code>imeta</code> tags on the kind-7 and <code>tags</code> name them (NIP-30 <code>emoji</code>). Preserve each reference's local <code>source_epoch_identity</code>; missing provenance or a changed upload branch requires a fresh upload. <code>imeta</code> rows in <code>tags</code> are rejected. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotreact_with_media">Shared method and API guidance</a></p>
<h3 id="marmot_reply_to_message"><code>marmot_reply_to_message</code></h3>
<p>Reply to a message. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotreply_to_message">Shared method and API guidance</a></p>
<h3 id="marmot_relay_telemetry_settings"><code>marmot_relay_telemetry_settings</code></h3>
<p>Current relay-telemetry export settings. Free with <code>marmot_relay_telemetry_settings_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotrelay_telemetry_settings">Shared method and API guidance</a></p>
<h3 id="marmot_refresh_profile"><code>marmot_refresh_profile</code></h3>
<p>Refresh the cached profile for an account id from <code>relays</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotrefresh_profile">Shared method and API guidance</a></p>
<h3 id="marmot_refresh_profiles"><code>marmot_refresh_profiles</code></h3>
<p>Batch-refresh up to 100 profiles using MDK-selected relays for <code>account_ref</code> and return one cached identity projection row per input in order. Free with <code>marmot_cached_identity_projection_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotrefresh_profiles">Shared method and API guidance</a></p>
<h3 id="marmot_refresh_user_relay_lists"><code>marmot_refresh_user_relay_lists</code></h3>
<p>Fetch an account's published relay lists from <code>relays</code>, updating the cache. Free with <code>marmot_account_relay_lists_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotrefresh_user_relay_lists">Shared method and API guidance</a></p>
<h3 id="marmot_reset_incomplete_account_setup"><code>marmot_reset_incomplete_account_setup</code></h3>
<p>Discard the local state of an account whose setup never completed. <code>acknowledge_possible_key_package_orphan</code> confirms the caller accepts that a published KeyPackage may be left orphaned.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotreset_incomplete_account_setup">Shared method and API guidance</a></p>
<h3 id="marmot_resume_maintenance"><code>marmot_resume_maintenance</code></h3>
<p>Resume the account's periodic maintenance loop.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotresume_maintenance">Shared method and API guidance</a></p>
<h3 id="marmot_run_due_maintenance"><code>marmot_run_due_maintenance</code></h3>
<p>Run every maintenance obligation that is due now. Free with <code>marmot_maintenance_run_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotrun_due_maintenance">Shared method and API guidance</a></p>
<h3 id="marmot_random_profile_pseudonym"><code>marmot_random_profile_pseudonym</code></h3>
<p>Random cosmetic display name from the shared wordlists. Free with <code>marmot_string_free</code>. This does not create an account or generate a signing key.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotrandom_profile_pseudonym">Shared method and API guidance</a></p>
<h3 id="marmot_relay_health"><code>marmot_relay_health</code></h3>
<p>Aggregate relay-pool health. Free with <code>marmot_relay_health_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotrelay_health">Shared method and API guidance</a></p>
<h3 id="marmot_replace_encrypted_media_blob_endpoints"><code>marmot_replace_encrypted_media_blob_endpoints</code></h3>
<p>Replace the group's encrypted-media default blob endpoints as a full component update. Requires admin. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotreplace_encrypted_media_blob_endpoints">Shared method and API guidance</a></p>
<h3 id="marmot_retired_relay_hosts"><code>marmot_retired_relay_hosts</code></h3>
<p>The centralized retired-relay denylist. These hosts must never be dialed or adopted. Free with <code>marmot_string_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotretired_relay_hosts">Shared method and API guidance</a></p>
<h3 id="marmot_record_host_performance"><code>marmot_record_host_performance</code></h3>
<p>Record how long a host-side operation took, so it joins the runtime's own timings in <code>marmot_app_performance_snapshot</code>. <code>operation</code> and <code>outcome</code> are discriminants; out-of-range values are rejected with <code>MARMOT_STATUS_INVALID_ARGUMENT</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotrecord_host_performance">Shared method and API guidance</a></p>
<h3 id="marmot_run_onboarding"><code>marmot_run_onboarding</code></h3>
<p>Resume pending checks until user input or a retry is needed. Free the returned snapshot with <code>marmot_onboarding_snapshot_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotrun_onboarding">Shared method and API guidance</a></p>
<h3 id="marmot_retry_onboarding_step"><code>marmot_retry_onboarding_step</code></h3>
<p>Retry an offered step; earlier checks invalidate downstream readiness. <code>step</code> is a MarmotOnboardingStep discriminant; out-of-range values return MARMOT_STATUS_INVALID_ARGUMENT. Free the returned snapshot with <code>marmot_onboarding_snapshot_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotretry_onboarding_step">Shared method and API guidance</a></p>
<h3 id="marmot_record_product_event"><code>marmot_record_product_event</code></h3>
<p>Forward a validated product analytics input. # Safety Client and borrowed input must be valid; output, when present, must be writable.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotrecord_product_event">Shared method and API guidance</a></p>
<h3 id="marmot_record_host_timing"><code>marmot_record_host_timing</code></h3>
<p>Record an app-defined timing through the consent-gated product exporter. Register <code>name</code> with <code>elapsed: DurationBucket</code> and <code>outcome: Enum</code> choices <code>success</code>/<code>failure</code>. Milliseconds are bucketed before recording. # Safety Client and borrowed name must be valid; out must be writable.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotrecord_host_timing">Shared method and API guidance</a></p>
<h3 id="marmot_reported_message"><code>marmot_reported_message</code></h3>
<div id="safety-client-must-be-a-live-handle-string-arguments-must-be-valid-nul-terminated-strings-nullable-ones-may-be-null-array-arguments-must-hold-their-stated-length-or-be-null-with-length-0-out-pointers-must-be-valid-3" class="mm-source-title">Safety <code>client</code> must be a live handle; string arguments must be valid NUL-terminated strings (nullable ones may be NULL); array arguments must hold their stated length (or be NULL with length 0); out-pointers must be valid.</div>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotreported_message">Shared method and API guidance</a></p>
<h3 id="marmot_report_dismissals"><code>marmot_report_dismissals</code></h3>
<div id="safety-client-must-be-a-live-handle-string-arguments-must-be-valid-nul-terminated-strings-nullable-ones-may-be-null-array-arguments-must-hold-their-stated-length-or-be-null-with-length-0-out-pointers-must-be-valid-4" class="mm-source-title">Safety <code>client</code> must be a live handle; string arguments must be valid NUL-terminated strings (nullable ones may be NULL); array arguments must hold their stated length (or be NULL with length 0); out-pointers must be valid.</div>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotreport_dismissals">Shared method and API guidance</a></p>
<h3 id="marmot_report_message"><code>marmot_report_message</code></h3>
<p>Report one group message. Reason is a MarmotReportReason discriminant. # Safety Client, strings and output pointer must be valid. Inputs are borrowed.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotreport_message">Shared method and API guidance</a></p>
<h3 id="marmot_runtime_message_received_free"><code>marmot_runtime_message_received_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_retention_sweep_report_free"><code>marmot_retention_sweep_report_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_retention_sweep_due_free"><code>marmot_retention_sweep_due_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_relay_health_free"><code>marmot_relay_health_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_relay_telemetry_settings_free"><code>marmot_relay_telemetry_settings_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_relay_endpoint_classification_free"><code>marmot_relay_endpoint_classification_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_relay_endpoint_classification_list_free"><code>marmot_relay_endpoint_classification_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_report_dismissal_page_free"><code>marmot_report_dismissal_page_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;marmot_s…&lt;/summary&gt;</p>
<h3 id="marmot_send_tagged_sticker"><code>marmot_send_tagged_sticker</code></h3>
<p>Send an authorized sticker reference with reply <code>e</code>, NIP-22 <code>E</code>/<code>K</code>/<code>P</code>, or effect tags. Rejects <code>imeta</code> and extra <code>sticker</code> rows; context is bounded to 64 tags and 16 KiB of values. Tag rows and their strings are borrowed for the blocking call; NULL/0 supplies no context. The output pointer is preflighted before any send. Free the owned summary with <code>marmot_send_summary_free</code>. The original <code>marmot_send_sticker</code> signature is unchanged.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsend_tagged_sticker">Shared method and API guidance</a></p>
<h3 id="marmot_send_sticker"><code>marmot_send_sticker</code></h3>
<p>Sends one exact sticker reference. Preflights the output pointer before any send. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsend_sticker">Shared method and API guidance</a></p>
<h3 id="marmot_sticker_asset_free"><code>marmot_sticker_asset_free</code></h3>
<p>Frees a sticker asset and its owned bytes. NULL is safe.</p>
<h3 id="marmot_sticker_free"><code>marmot_sticker_free</code></h3>
<p>Frees one embedded sticker record returned as a root. NULL is safe.</p>
<h3 id="marmot_sticker_import_result_free"><code>marmot_sticker_import_result_free</code></h3>
<p>Frees an import result, its pack, and skipped-id strings. NULL is safe.</p>
<h3 id="marmot_sticker_list_free"><code>marmot_sticker_list_free</code></h3>
<p>Frees a sticker list and every owned element. NULL is safe.</p>
<h3 id="marmot_sticker_pack"><code>marmot_sticker_pack</code></h3>
<p>Reads one cached pack by coordinate or trusted link without network I/O. Returns NULL when absent. Free with <code>marmot_sticker_pack_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsticker_pack">Shared method and API guidance</a></p>
<h3 id="marmot_sticker_pack_share_link"><code>marmot_sticker_pack_share_link</code></h3>
<p>Builds a canonical share link from local relay candidates without network I/O. This synchronous call reads storage; keep it off the UI thread. Inputs are borrowed. On success, free the owned output with <code>marmot_string_free</code>; on failure, <code>out</code> is NULL. See the shared method for hint limits, fallback behavior, and coordinate validation.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsticker_pack_share_link">Shared method and API guidance</a></p>
<h3 id="marmot_sticker_pack_free"><code>marmot_sticker_pack_free</code></h3>
<p>Frees one pack, its cover, and sticker vector. NULL is safe.</p>
<h3 id="marmot_sticker_pack_list_free"><code>marmot_sticker_pack_list_free</code></h3>
<p>Frees a pack list and every owned pack. NULL is safe.</p>
<h3 id="marmot_sticker_packs"><code>marmot_sticker_packs</code></h3>
<p>Reads the encrypted sticker projection off the UI thread. installed_only is a uint8_t flag; has_limit 0 leaves the storage default. Free with <code>marmot_sticker_pack_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsticker_packs">Shared method and API guidance</a></p>
<h3 id="marmot_sticker_ref_free"><code>marmot_sticker_ref_free</code></h3>
<p>Frees one exact sticker reference. NULL is safe.</p>
<h3 id="marmot_sticker_sync_result_free"><code>marmot_sticker_sync_result_free</code></h3>
<p>Frees a sync result. NULL is safe.</p>
<h3 id="marmot_string_free"><code>marmot_string_free</code></h3>
<p>Free a string returned by this library (<code>marmot_last_error_message</code>, string out-params). NULL is a no-op.</p>
<h3 id="marmot_sign_out_and_wipe"><code>marmot_sign_out_and_wipe</code></h3>
<p>Destructive sign-out: leave groups, delete relay KeyPackages, wipe local state. With linked devices it first asks them to take it out, which can take about 30 seconds; <code>groups_left_to_siblings</code> and <code>siblings_not_reached</code> report how that went. Queued new member leaves appear in <code>group_leave_failures</code>. Local cleanup still runs. Every stage is reported in the outcome. Free with <code>marmot_wipe_outcome_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsign_out_and_wipe">Shared method and API guidance</a></p>
<h3 id="marmot_sign_out"><code>marmot_sign_out</code></h3>
<p>Non-destructive sign-out: deactivate the account on this device, keeping local state so it can sign back in later. When <code>delete_key_packages</code> is true, this device's KeyPackage slot gets a NIP-09 deletion. Free with <code>marmot_sign_out_outcome_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsign_out">Shared method and API guidance</a></p>
<h3 id="marmot_set_onboarding_discovery_relays"><code>marmot_set_onboarding_discovery_relays</code></h3>
<div id="safety-client-must-be-a-live-handle-string-arguments-must-be-valid-nul-terminated-strings-nullable-ones-may-be-null-array-arguments-must-hold-their-stated-length-or-be-null-with-length-0-out-pointers-must-be-valid-5" class="mm-source-title">Safety <code>client</code> must be a live handle; string arguments must be valid NUL-terminated strings (nullable ones may be NULL); array arguments must hold their stated length (or be NULL with length 0); out-pointers must be valid.</div>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotset_onboarding_discovery_relays">Shared method and API guidance</a></p>
<h3 id="marmot_start_fresh"><code>marmot_start_fresh</code></h3>
<p>Start this device without the devices its first sign-in check found (&quot;No, start fresh&quot;): every sign-in from before this device is answered Not now, now and when one is listed later; blocks on the account worker. It rejects nothing and raises no compromise warning. Before the first check, once this device trusts a device group, and while device groups are off, it is refused with a device-group error.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotstart_fresh">Shared method and API guidance</a></p>
<h3 id="marmot_started_fresh"><code>marmot_started_fresh</code></h3>
<p>Write whether this device started fresh and still trusts no device group, so the app can say that only chats it is invited to from now on are here; blocks on the account worker without network I/O. Re-read after <code>marmot_start_fresh</code> and on <code>MARMOT_EVENT_LINKED_DEVICES_CHANGED</code>. Always false unless the host turns device groups on.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotstarted_fresh">Shared method and API guidance</a></p>
<h3 id="marmot_sign_in_account"><code>marmot_sign_in_account</code></h3>
<p>Re-activate a non-destructively signed-out local account. Free with <code>marmot_account_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsign_in_account">Shared method and API guidance</a></p>
<h3 id="marmot_set_account_nip65_relays"><code>marmot_set_account_nip65_relays</code></h3>
<p>Replace the account's NIP-65 relay list and publish it. Free with <code>marmot_account_relay_lists_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotset_account_nip65_relays">Shared method and API guidance</a></p>
<h3 id="marmot_set_account_inbox_relays"><code>marmot_set_account_inbox_relays</code></h3>
<p>Replace the account's inbox relay list and publish it. Free with <code>marmot_account_relay_lists_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotset_account_inbox_relays">Shared method and API guidance</a></p>
<h3 id="marmot_self_demote_admin"><code>marmot_self_demote_admin</code></h3>
<p>Step down as an admin (demote the active account). Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotself_demote_admin">Shared method and API guidance</a></p>
<h3 id="marmot_self_demote_admin_detailed"><code>marmot_self_demote_admin_detailed</code></h3>
<p><code>marmot_self_demote_admin</code> plus refreshed details and management state. Free with <code>marmot_group_mutation_result_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotself_demote_admin_detailed">Shared method and API guidance</a></p>
<h3 id="marmot_set_group_archived"><code>marmot_set_group_archived</code></h3>
<p>Flag a group archived (or restore it). Local-only projection state. Free with <code>marmot_app_group_record_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotset_group_archived">Shared method and API guidance</a></p>
<h3 id="marmot_send_text"><code>marmot_send_text</code></h3>
<p>Send a chat text message to the group. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsend_text">Shared method and API guidance</a></p>
<h3 id="marmot_send_tagged_text"><code>marmot_send_tagged_text</code></h3>
<p>Send kind-9 text with application tags (for example NIP-30 <code>emoji</code>). <code>tags</code> follows <code>marmot_send_custom_event</code> row ownership; <code>imeta</code> rows are rejected. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsend_tagged_text">Shared method and API guidance</a></p>
<h3 id="marmot_secure_delete_expired"><code>marmot_secure_delete_expired</code></h3>
<p>Securely delete this group's expired disappearing messages now. Free with <code>marmot_secure_delete_expired_result_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsecure_delete_expired">Shared method and API guidance</a></p>
<h3 id="marmot_set_local_notifications_enabled"><code>marmot_set_local_notifications_enabled</code></h3>
<p>Toggle local notifications for the account. Free with <code>marmot_notification_settings_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotset_local_notifications_enabled">Shared method and API guidance</a></p>
<h3 id="marmot_set_native_push_enabled"><code>marmot_set_native_push_enabled</code></h3>
<p>Toggle native push for the account. Free with <code>marmot_notification_settings_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotset_native_push_enabled">Shared method and API guidance</a></p>
<h3 id="marmot_set_chat_manually_unread"><code>marmot_set_chat_manually_unread</code></h3>
<p>Mark a conversation manually unread (or clear that mark); writes the refreshed row, or NULL with <code>MARMOT_STATUS_OK</code> when the group has no row. Free with <code>marmot_chat_list_row_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotset_chat_manually_unread">Shared method and API guidance</a></p>
<h3 id="marmot_set_chat_pinned"><code>marmot_set_chat_pinned</code></h3>
<p>Pin or unpin a conversation. Writes the account's full pin state. Free with <code>marmot_chat_pin_state_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotset_chat_pinned">Shared method and API guidance</a></p>
<h3 id="marmot_set_pinned_chat_order"><code>marmot_set_pinned_chat_order</code></h3>
<p>Replace the pinned-section order. <code>ordered_group_ids</code> lists every pinned group in display order. Free with <code>marmot_chat_pin_state_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotset_pinned_chat_order">Shared method and API guidance</a></p>
<h3 id="marmot_set_chat_muted"><code>marmot_set_chat_muted</code></h3>
<p>Mute a conversation. <code>has_muted_until_ms</code> plus <code>muted_until_ms</code> set a timed mute; leaving the flag unset mutes indefinitely. Free with <code>marmot_chat_notification_settings_free</code>.
Ordinary notification updates stay suppressed, while direct mentions of the receiving account reach subscriptions with <code>MarmotNotificationUpdate.is_mention</code> set; blocked senders remain suppressed. Hosts apply their own notification permission and channel settings.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotset_chat_muted">Shared method and API guidance</a></p>
<h3 id="marmot_schedule_group_self_update"><code>marmot_schedule_group_self_update</code></h3>
<p>Queue an MLS self-update commit for the group. Writes the scheduled job id; free it with <code>marmot_string_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotschedule_group_self_update">Shared method and API guidance</a></p>
<h3 id="marmot_search_cached_users"><code>marmot_search_cached_users</code></h3>
<p>Search public identities cached through any connected account. Follow flags refer to the selected account. Call off the UI thread and free with <code>marmot_user_directory_search_result_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsearch_cached_users">Shared method and API guidance</a></p>
<h3 id="marmot_sweep_expired_retention"><code>marmot_sweep_expired_retention</code></h3>
<p>Prune messages past their disappearing-message retention. <code>now_ms</code> is the caller's wall clock. Free with <code>marmot_retention_sweep_report_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsweep_expired_retention">Shared method and API guidance</a></p>
<h3 id="marmot_next_retention_sweep_due"><code>marmot_next_retention_sweep_due</code></h3>
<p>When <code>marmot_sweep_expired_retention</code> next has work to do. <code>now_ms</code> is the caller's wall clock. Sweep now when <code>due_at_ms</code> is at or before <code>now_ms</code>; stop waking when <code>has_due_at_ms</code> is false. Ask again after a sweep, a sync, sending or recording a message, a retention change, marking messages read, or a block-list change; back off when a prune fails and keep a minimum gap between wakes. Free with <code>marmot_retention_sweep_due_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotnext_retention_sweep_due">Shared method and API guidance</a></p>
<h3 id="marmot_set_relay_telemetry_settings"><code>marmot_set_relay_telemetry_settings</code></h3>
<p>Deprecated consent control: use <code>marmot_set_usage_diagnostics_consent</code>. Enable requires a combined grant; disable revokes both exporters. The telemetry interval remains configurable. Free the result with <code>marmot_relay_telemetry_settings_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotset_relay_telemetry_settings">Shared method and API guidance</a></p>
<h3 id="marmot_set_relay_telemetry_runtime_config"><code>marmot_set_relay_telemetry_runtime_config</code></h3>
<p>Set the runtime OTLP route for relay telemetry.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotset_relay_telemetry_runtime_config">Shared method and API guidance</a></p>
<h3 id="marmot_set_audit_log_settings"><code>marmot_set_audit_log_settings</code></h3>
<p>Replace the audit-log recorder settings. Free the result with <code>marmot_audit_log_settings_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotset_audit_log_settings">Shared method and API guidance</a></p>
<h3 id="marmot_set_audit_log_retention"><code>marmot_set_audit_log_retention</code></h3>
<p>Replace the local audit-log retention policy. <code>retention</code> is borrowed. The stored value, clamped to 1-30 days and at least 16 MiB per account, is returned; free it with <code>marmot_audit_log_retention_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotset_audit_log_retention">Shared method and API guidance</a></p>
<h3 id="marmot_set_audit_log_source"><code>marmot_set_audit_log_source</code></h3>
<p>Set the in-memory audit source metadata (system hardware model, platform, app version) that audit recorders opened afterwards record, from a borrowed <code>MarmotAuditLogSource</code>. Call it on every launch before opening accounts. Returns the trimmed stored copy; free it with <code>marmot_audit_log_source_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotset_audit_log_source">Shared method and API guidance</a></p>
<h3 id="marmot_send_media_attachments"><code>marmot_send_media_attachments</code></h3>
<p>Send previously uploaded attachments as one message, preserving their local <code>source_epoch_identity</code>. Missing provenance or a changed upload branch requires a fresh upload. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsend_media_attachments">Shared method and API guidance</a></p>
<h3 id="marmot_send_tagged_media"><code>marmot_send_tagged_media</code></h3>
<p>Send previously uploaded attachments as one kind-9 message that also carries application tags (for example NIP-30 <code>emoji</code> naming an attachment's locator). Preserve each upload reference's local <code>source_epoch_identity</code>; missing provenance or a changed upload branch requires a fresh upload. <code>imeta</code> rows in <code>tags</code> are rejected. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsend_tagged_media">Shared method and API guidance</a></p>
<h3 id="marmot_send_thread_message"><code>marmot_send_thread_message</code></h3>
<p>Send a NIP-22 thread message from a thread view; <code>text</code> may be empty when <code>attachments</code> is not. MDK builds the thread tags and rejects them in <code>tags</code>. A client without a thread view uses <code>marmot_reply_to_message</code>. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsend_thread_message">Shared method and API guidance</a></p>
<h3 id="marmot_send_media_reference"><code>marmot_send_media_reference</code></h3>
<p>Send one previously uploaded attachment as a message. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsend_media_reference">Shared method and API guidance</a></p>
<h3 id="marmot_storage_is_closed"><code>marmot_storage_is_closed</code></h3>
<p>Whether this client's storage has been closed (by <code>marmot_client_shutdown_and_close</code>). Writes to <code>out_closed</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotstorage_is_closed">Shared method and API guidance</a></p>
<h3 id="marmot_save_message_draft"><code>marmot_save_message_draft</code></h3>
<p>Store (or replace) the draft for a conversation. <code>attachments</code> are copied — the caller keeps ownership of every buffer. Free the result with <code>marmot_message_draft_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsave_message_draft">Shared method and API guidance</a></p>
<h3 id="marmot_stage_prepared_group_image"><code>marmot_stage_prepared_group_image</code></h3>
<p>Encrypt and stage a group image without attaching it to a group yet, so the upload can finish before the caller commits to creating one. The bytes are copied — the caller keeps ownership. Free with <code>marmot_prepared_group_image_upload_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotstage_prepared_group_image">Shared method and API guidance</a></p>
<h3 id="marmot_set_periodic_maintenance_policy"><code>marmot_set_periodic_maintenance_policy</code></h3>
<p>Set whether new groups enroll in periodic maintenance.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotset_periodic_maintenance_policy">Shared method and API guidance</a></p>
<h3 id="marmot_send_custom_event"><code>marmot_send_custom_event</code></h3>
<p>Send a custom application event into the group. <code>tags</code> is a flat array of <code>tags_len</code> tag rows, each row a <code>(char **, len)</code> pair of string values. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsend_custom_event">Shared method and API guidance</a></p>
<h3 id="marmot_create_tagged_poll"><code>marmot_create_tagged_poll</code></h3>
<p>Create a typed encrypted poll with reply <code>e</code>, NIP-22 <code>E</code>/<code>K</code>/<code>P</code>, or effect context. Generated poll tags plus supplied context must total at most 32. Rejects <code>imeta</code>, <code>option</code>, <code>polltype</code>, <code>endsAt</code>, and <code>response</code> context rows; tagged-text context bounds also apply. Options, tag rows and strings are borrowed for the blocking call; NULL/0 supplies no context. <code>has_ends_at == 0</code> omits the deadline. The output pointer is preflighted before any send. Free the owned summary with <code>marmot_send_summary_free</code>. The original <code>marmot_create_poll</code> signature is unchanged.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcreate_tagged_poll">Shared method and API guidance</a></p>
<h3 id="marmot_create_poll"><code>marmot_create_poll</code></h3>
<p><strong>Current.</strong> Create an encrypted NIP-88 group poll through the bounded typed surface.</p>
<p>Pass two through ten labels, a valid <code>MarmotPollType</code> discriminant, and use <code>has_ends_at</code> to distinguish no deadline
from the Unix-seconds <code>ends_at</code> value. Creation follows MDK's canonical conversation classification: named two-member
conversations are groups, while unnamed two-member conversations are direct. MDK assigns stable option ids. The call
blocks and <code>out</code> is released with <code>marmot_send_summary_free</code>; recompile for the added timeline poll record. See
<a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/POLLS.md">the shared poll contract</a>.</p>
<h3 id="marmot_cast_poll_vote"><code>marmot_cast_poll_vote</code></h3>
<p><strong>Current.</strong> C mirror of the typed replacement-vote API.</p>
<p>Pass the complete option-id selection from the poll projection. To clear it, use <code>marmot_withdraw_poll_vote</code>. The poll must be
valid, local to the named group, and open. MDK revalidates it against the response event's actual timestamp at send
time, and it remains votable after conversation reclassification. The call blocks and <code>out</code> is released with
<code>marmot_send_summary_free</code>. See
<a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/POLLS.md">the shared poll contract</a>.</p>
<h3 id="marmot_withdraw_poll_vote"><code>marmot_withdraw_poll_vote</code></h3>
<p>Clear this account's selection in an open poll. Pass the poll event id from the named group's timeline. The call blocks
while MDK sends the response. Inputs are borrowed, and the caller releases a returned summary with
<code>marmot_send_summary_free</code>. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/POLLS.md">the shared poll contract</a>.</p>
<h3 id="marmot_message_reactions"><code>marmot_message_reactions</code></h3>
<p>Read a complete local snapshot of effective sender/emoji participants for one message; see <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/CONVERSATION-WINDOW.md#complete-reaction-details">shared details semantics</a>. Call off the UI thread. Inputs are borrowed valid NUL-terminated strings; the required out pointer is cleared before validation. On success the caller owns the result and releases it with <code>marmot_timeline_user_reaction_list_free</code>.</p>
<h3 id="marmot_sync_sticker_packs"><code>marmot_sync_sticker_packs</code></h3>
<p>Refreshes public discovery and cached installed packs. Pending install changes are published only after a complete installed-list read; incomplete reads leave them pending. Free with <code>marmot_sticker_sync_result_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsync_sticker_packs">Shared method and API guidance</a></p>
<h3 id="marmot_timeline_user_reaction_list_free"><code>marmot_timeline_user_reaction_list_free</code></h3>
<p>Deep-free a root reaction list returned by <code>marmot_message_reactions</code>, including strings and items. NULL is a no-op; never free embedded items separately, and never use the list after freeing it.</p>
<h3 id="marmot_poll_votes"><code>marmot_poll_votes</code></h3>
<p><strong>Current.</strong> C mirror of the per-voter poll read.</p>
<p>Returns one page of each voter's effective selection by the same rules as <code>MarmotTimelineMessageRecord.poll</code>; all pages
together sum to the tally. Blocked voters stay listed; a missing, deleted, hidden, or non-poll row gives an empty page.
Votes are ordered by <code>(voted_at, voter_account_id_hex)</code>. Pass <code>has_after = 0</code> and a NULL voter for the first page, then
the last vote's <code>voted_at</code> and <code>voter_account_id_hex</code> while <code>has_more_after</code> is set. <code>limit</code> is 1..=100 because
retained votes from former members are not bounded by the current group size. The call blocks, and <code>out</code> is released
with <code>marmot_poll_vote_page_free</code>. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/POLLS.md">the shared poll contract</a>.</p>
<h3 id="marmot_poll_vote_page_free"><code>marmot_poll_vote_page_free</code></h3>
<p>Free a page returned by <code>marmot_poll_votes</code>, including its votes. NULL is a no-op.</p>
<h3 id="marmot_set_usage_diagnostics_consent"><code>marmot_set_usage_diagnostics_consent</code></h3>
<div id="safety-client-must-be-a-live-handle-string-arguments-must-be-valid-nul-terminated-strings-nullable-ones-may-be-null-array-arguments-must-hold-their-stated-length-or-be-null-with-length-0-out-pointers-must-be-valid-6" class="mm-source-title">Safety <code>client</code> must be a live handle; string arguments must be valid NUL-terminated strings (nullable ones may be NULL); array arguments must hold their stated length (or be NULL with length 0); out-pointers must be valid.</div>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotset_usage_diagnostics_consent">Shared method and API guidance</a></p>
<h3 id="marmot_set_product_analytics_runtime_config"><code>marmot_set_product_analytics_runtime_config</code></h3>
<p>Forward a validated product analytics input. # Safety Client and borrowed input must be valid; output, when present, must be writable.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotset_product_analytics_runtime_config">Shared method and API guidance</a></p>
<h3 id="marmot_set_product_analytics_activity"><code>marmot_set_product_analytics_activity</code></h3>
<p>Signal host activity. Discriminants are validated before conversion. # Safety Client must be a live handle.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotset_product_analytics_activity">Shared method and API guidance</a></p>
<h3 id="marmot_subscribe_events"><code>marmot_subscribe_events</code></h3>
<p>Subscribe to the event firehose. Free with <code>marmot_events_subscription_free</code> (before freeing the client).</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsubscribe_events">Shared method and API guidance</a></p>
<h3 id="marmot_subscribe_timeline_messages"><code>marmot_subscribe_timeline_messages</code></h3>
<p>Subscribe to live materialized timeline updates for a group (<code>group_id_hex</code> non-NULL) or the account-wide tail (NULL). <code>has_limit</code> plus <code>limit</code> cap the initial window. Free with <code>marmot_timeline_subscription_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsubscribe_timeline_messages">Shared method and API guidance</a></p>
<h3 id="marmot_subscribe_notifications"><code>marmot_subscribe_notifications</code></h3>
<p>Subscribe to notification updates. Free with <code>marmot_notifications_subscription_free</code> (before freeing the client).</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsubscribe_notifications">Shared method and API guidance</a></p>
<h3 id="marmot_subscribe_chats"><code>marmot_subscribe_chats</code></h3>
<p>Subscribe to one account's chats list. Emits whenever a group's projection changes; <code>include_archived</code> widens the filter. Free with <code>marmot_chats_subscription_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsubscribe_chats">Shared method and API guidance</a></p>
<h3 id="marmot_subscribe_chat_list"><code>marmot_subscribe_chat_list</code></h3>
<p>Subscribe to one account's durable chat-list projection. Free with <code>marmot_chat_list_subscription_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsubscribe_chat_list">Shared method and API guidance</a></p>
<h3 id="marmot_subscribe_messages"><code>marmot_subscribe_messages</code></h3>
<p>Subscribe to messages for a specific group (<code>group_id_hex</code> non-NULL) or every message across the account (NULL). <code>has_limit</code> + <code>limit</code> cap the initial snapshot to the latest N rows. <code>kinds</code> restricts the stream to those Nostr event kinds; pass NULL with length 0 for every kind. Free with <code>marmot_messages_subscription_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsubscribe_messages">Shared method and API guidance</a></p>
<h3 id="marmot_subscribe_group_state"><code>marmot_subscribe_group_state</code></h3>
<p>Subscribe to member/profile/roster changes for one group. Free with <code>marmot_group_state_subscription_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsubscribe_group_state">Shared method and API guidance</a></p>
<h3 id="marmot_search_users"><code>marmot_search_users</code></h3>
<p>Search the identity directory outward from <code>account_id_hex</code>, widening from <code>radius_start</code> to <code>radius_end</code> social hops. Results stream in through the returned handle. Free it with <code>marmot_user_search_subscription_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsearch_users">Shared method and API guidance</a></p>
<h3 id="marmot_subscribe_onboarding"><code>marmot_subscribe_onboarding</code></h3>
<p>Subscribe to durable onboarding state for an account.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsubscribe_onboarding">Shared method and API guidance</a></p>
<h3 id="marmot_subscribe_blocked_users"><code>marmot_subscribe_blocked_users</code></h3>
<p>Subscribe to an account's block list. # Safety Client, account string and output pointer must be valid.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsubscribe_blocked_users">Shared method and API guidance</a></p>
<h3 id="marmot_subscribe_attachment_transfers"><code>marmot_subscribe_attachment_transfers</code></h3>
<p>Open a bounded progress stream. First next returns the initial snapshot. # Safety Inputs must be live, targets NULL only with zero length, out writable.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsubscribe_attachment_transfers">Shared method and API guidance</a></p>
<h3 id="marmot_subscribe_account_attention"><code>marmot_subscribe_account_attention</code></h3>
<p>Open independent signed-in account summaries; requires no active chat-list handle. # Safety client must be valid; out_sub writable.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsubscribe_account_attention">Shared method and API guidance</a></p>
<h3 id="marmot_selected_message_draft"><code>marmot_selected_message_draft</code></h3>
<p>Descriptor-only draft; result owns the revision handle and must be deep-freed. # Safety client and strings valid; out writable.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotselected_message_draft">Shared method and API guidance</a></p>
<h3 id="marmot_save_message_draft_if_revision"><code>marmot_save_message_draft_if_revision</code></h3>
<p>Save only if the selected revision still matches. Attachment inputs are copied, never retained. # Safety client, account, content and revision valid; reply nullable; attachments points to len readable items (or NULL with zero len). Revision's owner stays live; out writable.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsave_message_draft_if_revision">Shared method and API guidance</a></p>
<h3 id="marmot_send_message_draft"><code>marmot_send_message_draft</code></h3>
<p>Send the exact selected revision; successful durable acceptance clears it atomically. Hosts must not independently delete the draft on delivery. Prepared media must match descriptors. # Safety client, account, revision valid; revision owner stays live; attachments readable for length, or NULL with zero length; out writable. Free result with marmot_send_summary_free.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsend_message_draft">Shared method and API guidance</a></p>
<h3 id="marmot_send_summary_free"><code>marmot_send_summary_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_sign_out_outcome_free"><code>marmot_sign_out_outcome_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_string_list_free"><code>marmot_string_list_free</code></h3>
<p>Free a string list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_secure_delete_expired_result_free"><code>marmot_secure_delete_expired_result_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_selected_message_draft_free"><code>marmot_selected_message_draft_free</code></h3>
<p>Deep-free a selected draft and its opaque revision. NULL is allowed. Only for drafts returned directly by this library. A snapshot's embedded draft is freed by <code>marmot_conversation_window_snapshot_free</code>. # Safety p must be NULL or a library-owned unfreed selected-draft root pointer, never the address of a snapshot's embedded draft.</p>
<h3 id="marmot_set_attachment_download_policy"><code>marmot_set_attachment_download_policy</code></h3>
<p>Persist policy. Disable pauses automatic work but preserves explicit transfers and cached bytes. # Safety Client, strings and policy must be live throughout this call. Inputs are borrowed.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotset_attachment_download_policy">Shared method and API guidance</a></p>
<h3 id="marmot_submit_moderation_report"><code>marmot_submit_moderation_report</code></h3>
<p>Privately report a user to the configured moderation team as a NIP-59 gift wrap of a NIP-56 report. <code>reason</code> is a <code>MarmotReportReason</code> and <code>origin</code> a <code>MarmotModerationReportOrigin</code> discriminant. Additive to <code>marmot_report_message</code>, which is unchanged. Release <code>*out</code> with <code>marmot_moderation_report_outcome_free</code>; a queued <code>AcceptedPending</code> or <code>CompletionUnknown</code> outcome is retried on catch-up and must not be resubmitted.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsubmit_moderation_report">Shared method and API guidance</a></p>
<h3 id="marmot_dismiss_device_group_move_sibling"><code>marmot_dismiss_device_group_move_sibling</code></h3>
<p>Block on the account worker to dismiss one old-sibling hint from a move view. Borrow <code>account_ref</code>, the opaque
<code>move_id</code> and <code>slot_id_hex</code>; supply a non-NULL <code>out</code>. Free the owned returned snapshot, including its nested move
strings/lists, with <code>marmot_device_link_snapshot_free</code>. This does not link or remove a device. Disabled linking or an
unknown move/sibling is refused. See <a href="__MARMOT_BASE__docs/native-apps.html#moving-this-device-to-another-device-group">shared move behavior</a>.</p>
<h3 id="marmot_reset_device_group_for_repair"><code>marmot_reset_device_group_for_repair</code></h3>
<p><strong>Current.</strong></p>
<p>Run the shared explicit local device-group reset on the account worker after user confirmation. Refused with device groups off. On success <code>out</code> owns a snapshot; release it with <code>marmot_device_link_snapshot_free</code>. Follow the <a href="__MARMOT_BASE__docs/native-apps.html#explicit-local-device-group-reset-before-fresh-pairing">shared reset, data-retention and admission contract</a>; this action neither removes remote members nor guarantees fresh admission.</p>
<h3 id="marmot_start_device_link"><code>marmot_start_device_link</code></h3>
<p>Block on the account worker to start the shared compared-code link/move flow. Supply a non-NULL <code>out</code> and free the returned owned snapshot with <code>marmot_device_link_snapshot_free</code>, including its nested move views. Re-read on <code>MARMOT_EVENT_DEVICE_LINK_CHANGED</code>; see the <a href="__MARMOT_BASE__docs/native-apps.html#moving-this-device-to-another-device-group">shared move contract</a> and method guidance below for gates and progress.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotstart_device_link">Shared method and API guidance</a></p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;marmot_t…&lt;/summary&gt;</p>
<h3 id="marmot_telemetry_install_id"><code>marmot_telemetry_install_id</code></h3>
<p>Stable anonymous install id for telemetry. Free with <code>marmot_string_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmottelemetry_install_id">Shared method and API guidance</a></p>
<h3 id="marmot_timeline_messages"><code>marmot_timeline_messages</code></h3>
<p>Materialized timeline read. Free the page with <code>marmot_timeline_page_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmottimeline_messages">Shared method and API guidance</a></p>
<h3 id="marmot_timeline_subscription_next"><code>marmot_timeline_subscription_next</code></h3>
<p>Block until the next item, the timeout, or stream close. <code>timeout_ms == 0</code> waits indefinitely. Returns <code>MARMOT_STATUS_OK</code> (out set; free with <code>marmot_timeline_page_free</code>), <code>MARMOT_STATUS_TIMEOUT</code>, or <code>MARMOT_STATUS_CLOSED</code> (out NULL for both).</p>
<h3 id="marmot_timeline_subscription_set_callback"><code>marmot_timeline_subscription_set_callback</code></h3>
<p>Install a callback pump for this subscription. <code>callback</code> runs on a runtime worker thread with a borrowed item pointer (valid only during the call; do not store or free it) and a final NULL item on close. <code>callback</code> and <code>user_data</code> access must be thread-safe. Fails if a callback is already installed.</p>
<h3 id="marmot_timeline_subscription_clear_callback"><code>marmot_timeline_subscription_clear_callback</code></h3>
<p>Request cancellation of this subscription's callback pump, if any. Non-blocking: a callback already running keeps executing after this returns (see the module docs).</p>
<h3 id="marmot_timeline_subscription_free"><code>marmot_timeline_subscription_free</code></h3>
<p>Free the subscription handle. Requests callback-pump cancellation without waiting (a callback may still be running after this returns — do not free <code>user_data</code> on that basis). NULL is a no-op. Free every handle before the client that created it.</p>
<h3 id="marmot_timeline_subscription_snapshot"><code>marmot_timeline_subscription_snapshot</code></h3>
<p>Take the initial window snapshot. Yields the page exactly once: later calls write NULL with <code>MARMOT_STATUS_OK</code>. Free the page with <code>marmot_timeline_page_free</code>.</p>
<h3 id="marmot_timeline_subscription_next_update"><code>marmot_timeline_subscription_next_update</code></h3>
<p>Block until the next raw delta (page replacement or projection update). Free with <code>marmot_timeline_subscription_update_free</code>.</p>
<h3 id="marmot_timeline_subscription_paginate_backwards"><code>marmot_timeline_subscription_paginate_backwards</code></h3>
<p>Extend the window toward older history by up to <code>count</code> messages and return the new window. Runs on the runtime off the caller's lock, so a concurrent blocking <code>next</code> on another thread is not blocked. Free with <code>marmot_timeline_page_free</code>.</p>
<h3 id="marmot_timeline_subscription_paginate_forwards"><code>marmot_timeline_subscription_paginate_forwards</code></h3>
<p>Extend the window toward the live head by up to <code>count</code> messages and return the new window. Reaching the head re-anchors the window. Free with <code>marmot_timeline_page_free</code>.</p>
<h3 id="marmot_timeline_message_record_free"><code>marmot_timeline_message_record_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_timeline_page_free"><code>marmot_timeline_page_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_timeline_subscription_update_free"><code>marmot_timeline_subscription_update_free</code></h3>
<p>Free a timeline-subscription delta returned by this library. NULL is a no-op.</p>
<h3 id="marmot_timeline_edit_history_page_free"><code>marmot_timeline_edit_history_page_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;marmot_u…&lt;/summary&gt;</p>
<h3 id="marmot_uninstall_sticker_pack"><code>marmot_uninstall_sticker_pack</code></h3>
<p>After a complete installed-list read, signs the proposed list before saving uninstall intent. A signing refusal does not queue this uninstall. Without a complete read, intent stays pending for a later <code>marmot_sync_sticker_packs</code>. Historical message references remain resolvable.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotuninstall_sticker_pack">Shared method and API guidance</a></p>
<h3 id="marmot_unrecognized_sign_in_list_free"><code>marmot_unrecognized_sign_in_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_unrecognized_sign_ins"><code>marmot_unrecognized_sign_ins</code></h3>
<p>List the sign-ins of this account that this device does not recognize, the earliest to appear first; blocks on the account worker without network I/O. Each <code>MarmotUnrecognizedSignIn</code> carries its <code>slot_id_hex</code> handle, the <code>client</code> it reports (empty when none), <code>appeared_at</code>, <code>last_seen_at</code>, <code>before_this_device</code> (ask whether the user still has it rather than whether it was them), <code>signed_in</code>, its <code>state</code>, <code>linked_by_slot_id_hex</code>, set only for <code>LinkedElsewhere</code>, <code>previously_linked_here</code>, and <code>other_pq_key</code> (its KeyPackage holds another post-quantum key than the account's, or none: lead &quot;that was me&quot; into linking it from this device). Always empty unless the host turns device groups on. Re-read on <code>MARMOT_EVENT_UNRECOGNIZED_SIGN_INS_CHANGED</code>. Free the list with <code>marmot_unrecognized_sign_in_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotunrecognized_sign_ins">Shared method and API guidance</a></p>
<h3 id="marmot_update_app_component"><code>marmot_update_app_component</code></h3>
<p>Admin-only replacement of one optional application-owned component. <code>data</code> may be NULL with <code>data_len</code> of <code>0</code>; empty bytes are stored, not removed. Ids below <code>0xf000</code>, group-required components, and a <code>data_len</code> above 4096 return <code>MARMOT_STATUS_INVALID_APP_COMPONENT</code>. Before staging, the engine rejects updates whose resulting application-owned state exceeds 32 entries or 8192 encoded bytes (including entry ids and TLS payload length prefixes). Replacements count once; empty values still occupy a slot. The value is re-encoded into the GroupContext of every later commit and into every Welcome, so keep it small. Free with <code>marmot_send_summary_free</code>.</p>
<h3 id="marmot_update_message_retention"><code>marmot_update_message_retention</code></h3>
<p>Set the per-group disappearing-message retention. <code>disappearing_message_secs</code> of <code>0</code> disables expiry. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotupdate_message_retention">Shared method and API guidance</a></p>
<h3 id="marmot_update_group_profile"><code>marmot_update_group_profile</code></h3>
<p>Update the group's name and/or description. NULL leaves a field unchanged. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotupdate_group_profile">Shared method and API guidance</a></p>
<h3 id="marmot_update_group_avatar_url"><code>marmot_update_group_avatar_url</code></h3>
<p>Set (or clear, with <code>url</code> NULL) the group's URL-based avatar. The URL is validated (https-only, no localhost/private hosts) and normalized before commit. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotupdate_group_avatar_url">Shared method and API guidance</a></p>
<h3 id="marmot_unreact_from_message"><code>marmot_unreact_from_message</code></h3>
<p>Remove all of this account's active reactions from a message. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotunreact_from_message">Shared method and API guidance</a></p>
<h3 id="marmot_unreact_matching"><code>marmot_unreact_matching</code></h3>
<p>Remove the account's active reactions matching the exact emoji. A local no-match
returns <code>MARMOT_STATUS_REACTION_NOT_FOUND</code> (132). Refresh authoritative state
before treating absence as convergence. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotunreact_from_message_matching">Shared method and API guidance</a></p>
<h3 id="marmot_user_profile"><code>marmot_user_profile</code></h3>
<p>Cached kind-0 profile for an account id; writes NULL with <code>MARMOT_STATUS_OK</code> when unknown. Free with <code>marmot_user_profile_metadata_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotuser_profile">Shared method and API guidance</a></p>
<h3 id="marmot_user_relay_lists"><code>marmot_user_relay_lists</code></h3>
<p>Cached NIP-65 and inbox relay lists for any account id; no network. Free with <code>marmot_account_relay_lists_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotuser_relay_lists">Shared method and API guidance</a></p>
<h3 id="marmot_unblock_user"><code>marmot_unblock_user</code></h3>
<p>Unblock a user and publish the updated list. Requires relay synchronization.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotunblock_user">Shared method and API guidance</a></p>
<h3 id="marmot_unfollow_user"><code>marmot_unfollow_user</code></h3>
<p>Unfollow <code>user_ref</code> and publish the updated list, keeping its other tags and content. Returns <code>MARMOT_STATUS_FOLLOW_LIST_TOO_LARGE</code>, publishing nothing, when the list has 2,048 follows or more. Free with <code>marmot_string_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotunfollow_user">Shared method and API guidance</a></p>
<h3 id="marmot_user_profile_website"><code>marmot_user_profile_website</code></h3>
<p>The <code>website</code> field of a cached kind-0 profile; writes NULL with <code>MARMOT_STATUS_OK</code> when unknown. Free with <code>marmot_string_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotuser_profile_website">Shared method and API guidance</a></p>
<h3 id="marmot_upload_prepared_group_image"><code>marmot_upload_prepared_group_image</code></h3>
<p>Upload a staged group image now, so a later group creation can consume it without waiting. Free with <code>marmot_prepared_group_image_upload_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotupload_prepared_group_image">Shared method and API guidance</a></p>
<h3 id="marmot_upload_media"><code>marmot_upload_media</code></h3>
<p>Encrypt and upload attachments (optionally sending them). Free with <code>marmot_media_upload_result_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotupload_media">Shared method and API guidance</a></p>
<h3 id="marmot_upsert_push_registration"><code>marmot_upsert_push_registration</code></h3>
<p>Register (or update) the account's native push token and share it. <code>platform</code> is a <code>MarmotPushPlatform</code> discriminant; out-of-range values are rejected with <code>MARMOT_STATUS_INVALID_ARGUMENT</code>. Free with <code>marmot_push_registration_sync_result_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotupsert_push_registration">Shared method and API guidance</a></p>
<h3 id="marmot_update_group_image"><code>marmot_update_group_image</code></h3>
<p>Encrypt <code>plaintext</code> (the raw image bytes, <code>media_type</code> e.g. <code>&quot;image/jpeg&quot;</code>), upload it to Blossom, and commit it as the group's avatar. Requires admin. The bytes are copied — the caller keeps ownership. Free with <code>marmot_send_summary_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotupdate_group_image">Shared method and API guidance</a></p>
<h3 id="marmot_upload_profile_image"><code>marmot_upload_profile_image</code></h3>
<p>Upload <code>data</code> (raw image bytes, <code>media_type</code> e.g. <code>&quot;image/jpeg&quot;</code>) to Blossom as the account's profile image. <code>blossom_server</code> overrides the default server; pass NULL to use it. The bytes are copied — the caller keeps ownership. Writes the image URL; free it with <code>marmot_string_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotupload_profile_image">Shared method and API guidance</a></p>
<h3 id="marmot_usage_diagnostics_settings"><code>marmot_usage_diagnostics_settings</code></h3>
<div id="safety-client-must-be-a-live-handle-string-arguments-must-be-valid-nul-terminated-strings-nullable-ones-may-be-null-array-arguments-must-hold-their-stated-length-or-be-null-with-length-0-out-pointers-must-be-valid-7" class="mm-source-title">Safety <code>client</code> must be a live handle; string arguments must be valid NUL-terminated strings (nullable ones may be NULL); array arguments must hold their stated length (or be NULL with length 0); out-pointers must be valid.</div>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotusage_diagnostics_settings">Shared method and API guidance</a></p>
<h3 id="marmot_usage_diagnostics_status"><code>marmot_usage_diagnostics_status</code></h3>
<div id="safety-client-must-be-a-live-handle-string-arguments-must-be-valid-nul-terminated-strings-nullable-ones-may-be-null-array-arguments-must-hold-their-stated-length-or-be-null-with-length-0-out-pointers-must-be-valid-8" class="mm-source-title">Safety <code>client</code> must be a live handle; string arguments must be valid NUL-terminated strings (nullable ones may be NULL); array arguments must hold their stated length (or be NULL with length 0); out-pointers must be valid.</div>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotusage_diagnostics_status">Shared method and API guidance</a></p>
<h3 id="marmot_user_search_subscription_next"><code>marmot_user_search_subscription_next</code></h3>
<p>Block until the next item, the timeout, or stream close. <code>timeout_ms == 0</code> waits indefinitely. Returns <code>MARMOT_STATUS_OK</code> (out set; free with <code>marmot_user_search_update_free</code>), <code>MARMOT_STATUS_TIMEOUT</code>, or <code>MARMOT_STATUS_CLOSED</code> (out NULL for both).</p>
<h3 id="marmot_user_search_subscription_set_callback"><code>marmot_user_search_subscription_set_callback</code></h3>
<p>Install a callback pump for this subscription. <code>callback</code> runs on a runtime worker thread with a borrowed item pointer (valid only during the call; do not store or free it) and a final NULL item on close. <code>callback</code> and <code>user_data</code> access must be thread-safe. Fails if a callback is already installed.</p>
<h3 id="marmot_user_search_subscription_clear_callback"><code>marmot_user_search_subscription_clear_callback</code></h3>
<p>Request cancellation of this subscription's callback pump, if any. Non-blocking: a callback already running keeps executing after this returns (see the module docs).</p>
<h3 id="marmot_user_search_subscription_free"><code>marmot_user_search_subscription_free</code></h3>
<p>Free the subscription handle. Requests callback-pump cancellation without waiting (a callback may still be running after this returns — do not free <code>user_data</code> on that basis). NULL is a no-op. Free every handle before the client that created it.</p>
<h3 id="marmot_user_profile_metadata_free"><code>marmot_user_profile_metadata_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_user_directory_search_result_list_free"><code>marmot_user_directory_search_result_list_free</code></h3>
<p>Free a list returned by this library. NULL is a no-op.</p>
<h3 id="marmot_user_search_update_free"><code>marmot_user_search_update_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_usage_diagnostics_settings_free"><code>marmot_usage_diagnostics_settings_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_usage_diagnostics_status_free"><code>marmot_usage_diagnostics_status_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;marmot_w…&lt;/summary&gt;</p>
<h3 id="marmot_wipe_outcome_free"><code>marmot_wipe_outcome_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;Host-managed automatic attachment acquisition&lt;/summary&gt;</p>
<h3 id="marmot_automatic_fetch_policy"><code>marmot_automatic_fetch_policy</code></h3>
<p>Read the account's durable <code>MarmotAutomaticFetchPolicy</code>. Free the returned record with <code>marmot_automatic_fetch_policy_free</code>.</p>
<h3 id="marmot_automatic_fetch_policy_free"><code>marmot_automatic_fetch_policy_free</code></h3>
<p>Deep-free a <code>MarmotAutomaticFetchPolicy</code> returned by <code>marmot_automatic_fetch_policy</code>. NULL is a no-op.</p>
<h3 id="marmot_set_automatic_fetch_policy"><code>marmot_set_automatic_fetch_policy</code></h3>
<p>Persist the account's durable automatic fetch policy from a borrowed <code>MarmotAutomaticFetchPolicyInput</code> (validated <code>u32</code> enum discriminants). Immediately revokes stale in-flight automatic approvals and wakes attachment and avatar workers.</p>
<h3 id="marmot_begin_network_class_update"><code>marmot_begin_network_class_update</code></h3>
<p>Revoke current runtime network approval and issue a single-use generation token. Free the returned string with <code>marmot_string_free</code>. Call before asynchronous OS network or Lockdown Mode evaluation.</p>
<h3 id="marmot_set_runtime_network_class"><code>marmot_set_runtime_network_class</code></h3>
<p>Apply a runtime-only <code>MarmotRuntimeNetworkClass</code> discriminant (<code>u32</code>) for the current, unused generation. Writes <code>false</code> to <code>out</code> when the generation is stale or already consumed. Never persisted to disk.</p>
<h3 id="marmot_trusted_fetch_senders"><code>marmot_trusted_fetch_senders</code></h3>
<p>List explicitly trusted sender public keys (lowercase 64-character hex) for this account. Free the returned list with <code>marmot_string_list_free</code>.</p>
<h3 id="marmot_set_trusted_fetch_sender"><code>marmot_set_trusted_fetch_sender</code></h3>
<p>Add (nonzero <code>trusted</code>) or remove (<code>0</code>) a sender public key in this account's explicit trusted-sender allowlist. Writes whether membership changed to <code>out</code>. Removing trust immediately revokes in-flight automatic approvals while preserving ready local files.</p>
<h3 id="marmot_clear_trusted_fetch_senders"><code>marmot_clear_trusted_fetch_senders</code></h3>
<p>Clear all explicitly trusted sender public keys for this account. Writes whether any entries were removed to <code>out</code>.</p>
<h3 id="marmot_automatic_attachment_request_free"><code>marmot_automatic_attachment_request_free</code></h3>
<p>Deep-free the returned automatic-request record and its nested status/reference. NULL is a no-op; do not free nested fields separately.</p>
<h3 id="marmot_begin_attachment_permission_update"><code>marmot_begin_attachment_permission_update</code></h3>
<p>Blocking revocation and generation issuance for HostManaged mode. Inputs are borrowed; free the returned generation with marmot_string_free. Call before asynchronous policy evaluation and keep the token with that evaluation. See the <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/ATTACHMENT-ACCESS.md#host-managed-automatic-acquisition-0104">shared permission contract</a>.</p>
<h3 id="marmot_request_automatic_attachment"><code>marmot_request_automatic_attachment</code></h3>
<p>Blocking, idempotent automatic demand for the exact source slot. Inputs are borrowed; free the returned status/result with marmot_automatic_attachment_request_free. Repeated requests preserve suppression, acquisition history and retry budgets. See the <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/ATTACHMENT-ACCESS.md#android-migration">migration contract</a>.</p>
<h3 id="marmot_set_attachment_automatic_permission"><code>marmot_set_attachment_automatic_permission</code></h3>
<p>Blocking application of runtime-only category permission. All inputs are borrowed; boolean input integers use nonzero for true. False output means the generation was stale, foreign or already consumed. Required output validation occurs before mutation. See the <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/ATTACHMENT-ACCESS.md#host-managed-automatic-acquisition-0104">shared permission contract</a>.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;Durable local sends and caller correlation&lt;/summary&gt;</p>
<h3 id="marmot_local_send_acceptance_free"><code>marmot_local_send_acceptance_free</code></h3>
<p>Deep-free a returned local acceptance, including its token and message identity.
NULL is permitted; embedded acceptances belong to their parent upload result.</p>
<h3 id="marmot_local_send_status"><code>marmot_local_send_status</code></h3>
<p>Look up a retained token's local state without relay I/O. A NULL result means no
association. While MDK holds the send (state <code>0</code> or <code>1</code>), <code>message_id_hex</code> names its
event. State <code>4</code> means a send limited to member accounts
(<code>marmot_send_custom_event_to_members_with_client_token</code>) was refused because an
unlisted account was present in the selected encryption epoch when the engine was
about to encrypt. Free a non-NULL result with <code>marmot_local_send_status_free</code>. Follow
timeline updates for subsequent delivery; see <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md">local sends</a>.</p>
<h3 id="marmot_local_send_status_free"><code>marmot_local_send_status_free</code></h3>
<p>Deep-free a local status result and its optional completion summary. NULL is permitted.</p>
<h3 id="marmot_media_upload_submission_free"><code>marmot_media_upload_submission_free</code></h3>
<p>Deep-free an upload/submission result, including references and its optional token-bound
acceptance. NULL is permitted; never free its embedded records separately.</p>
<h3 id="marmot_edit_local_message_with_client_token"><code>marmot_edit_local_message_with_client_token</code></h3>
<p>Block until MDK durably admits a revision of an original token-aware text or
reply in the same account and group. Give each submitted revision a new edit
token. This call returns local acceptance, not delivery; use
<code>marmot_local_send_status</code> for recovery and free the result with
<code>marmot_local_send_acceptance_free</code>. All string inputs are borrowed. Pair the
generated header with the matching library. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md#edits-of-a-pending-local-send-0110">pending edits</a>.</p>
<h3 id="marmot_reply_to_message_with_client_token"><code>marmot_reply_to_message_with_client_token</code></h3>
<p>Block until durable local reply acceptance, independently of relay publication.
Inputs are borrowed. Free the result with <code>marmot_local_send_acceptance_free</code> and
reconcile the optimistic bubble by timeline token. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md">local sends</a>.</p>
<h3 id="marmot_send_message_draft_with_client_token"><code>marmot_send_message_draft_with_client_token</code></h3>
<p>Atomically consume the borrowed draft revision and admit a correlated message.
Keep its revision owner alive during the call; attachment inputs are borrowed.
Free acceptance with <code>marmot_local_send_acceptance_free</code>; do not clear the composer
on delivery. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md">local sends</a>.</p>
<h3 id="marmot_send_custom_event_with_client_token"><code>marmot_send_custom_event_with_client_token</code></h3>
<p>Block until a custom application event is durably admitted under
<code>marmot_send_custom_event</code>'s rules, without waiting for relay publication. Use it for an
answer or a control sent to an agent (kind 1202): repeating the token after a restart
returns the same event and sends nothing. Free with <code>marmot_local_send_acceptance_free</code>.
See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md">local sends</a>.</p>
<h3 id="marmot_send_custom_event_to_members_with_client_token"><code>marmot_send_custom_event_to_members_with_client_token</code></h3>
<p><code>marmot_send_custom_event_with_client_token</code> limited to the listed member accounts
(<code>members</code>, <code>members_len</code>: 64-character hex account public keys, including the sending
account's). All inputs are borrowed; case, order, and duplicates in <code>members</code> are ignored,
and the normalized list is part of the request bound to <code>client_token</code>. If an unlisted
account is present in the selected encryption epoch when the engine is about to encrypt
the event, nothing is sent and <code>marmot_local_send_status</code> reports state <code>4</code>
(<code>RefusedNewMembers</code>); an account that joined and left before encryption does not cause
refusal. Free with <code>marmot_local_send_acceptance_free</code>. See
<a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md">local sends</a>.</p>
<h3 id="marmot_send_text_with_client_token"><code>marmot_send_text_with_client_token</code></h3>
<p>Block until text is durably admitted, without waiting for relay publication.
Use a unique token per logical submission; repeating its original request returns
the same identity. Free with <code>marmot_local_send_acceptance_free</code>.
See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md">local sends</a>.</p>
<h3 id="marmot_submit_tagged_media"><code>marmot_submit_tagged_media</code></h3>
<p>Admit a kind-9 message with uploaded attachments and application tags. Pass
borrowed attachment references in display order with their upload epoch
identities. Free the local receipt with <code>marmot_local_send_acceptance_free</code>.
See <a href="__MARMOT_BASE__docs/c-interface.html#local-sends">local sends</a>.</p>
<h3 id="marmot_submit_tagged_reply"><code>marmot_submit_tagged_reply</code></h3>
<p>Admit a kind-9 inline reply with application tags. MDK supplies its <code>e</code> and
<code>q</code> tags. Free the local receipt with <code>marmot_local_send_acceptance_free</code>.
See <a href="__MARMOT_BASE__docs/c-interface.html#local-sends">local sends</a>.</p>
<h3 id="marmot_submit_tagged_sticker"><code>marmot_submit_tagged_sticker</code></h3>
<p>Admit a pack sticker with context tags. The coordinate, shortcode, and hash
must identify a sticker known to this account. Free the local receipt with
<code>marmot_local_send_acceptance_free</code>. See <a href="__MARMOT_BASE__docs/c-interface.html#local-sends">local sends</a>.</p>
<h3 id="marmot_submit_tagged_text"><code>marmot_submit_tagged_text</code></h3>
<p>Admit a kind-9 text message with application tags, excluding <code>imeta</code>. Free
the local receipt with <code>marmot_local_send_acceptance_free</code>. See
<a href="__MARMOT_BASE__docs/c-interface.html#local-sends">local sends</a>.</p>
<h3 id="marmot_submit_thread_message"><code>marmot_submit_thread_message</code></h3>
<p>Admit a NIP-22 comment. Pass uploaded attachments in display order, with
their upload epoch identity. MDK builds placement and <code>imeta</code> tags. Free the
local receipt with <code>marmot_local_send_acceptance_free</code>. See
<a href="__MARMOT_BASE__docs/c-interface.html#local-sends">local sends</a>.</p>
<h3 id="marmot_upload_media_with_client_token"><code>marmot_upload_media_with_client_token</code></h3>
<p>Block for upload and optional durable message admission. Inputs are borrowed;
free the result with <code>marmot_media_upload_submission_free</code>. Uploads are not
idempotent: query token status after an unknown outcome before repeating them.
See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md">local sends</a> for epoch and cancellation semantics.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;Stateless public-event verification&lt;/summary&gt;</p>
<h3 id="marmot_verify_public_nostr_event_json"><code>marmot_verify_public_nostr_event_json</code></h3>
<p>Verify both the canonical ID and BIP-340 signature of a public Nostr event.
No client, account, or secret key is required. The borrowed UTF-8 JSON input
is not retained; the required <code>out</code> pointer is cleared before validation.
Malformed JSON or failed verification yields <code>MARMOT_STATUS_OK</code> with zero,
while null or invalid-UTF-8 arguments return a status error. The caller must
bound untrusted JSON and separately enforce author, kind, tag, relay provenance,
and MLS membership policy. Pair this header with the exact matching library.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;Audit v5 configuration, results and subscription errors&lt;/summary&gt;</p>
<h3 id="marmot_audit_delivery_status_v5"><code>marmot_audit_delivery_status_v5</code></h3>
<p>Read each account's persisted v5 OTLP delivery status: last success, last typed failure with the receiver's HTTP status when it answered (<code>has_http_status</code>), consecutive failed passes, rejected batches, whether automatic delivery is paused after a receiver block, and the last measured backlog. Local read only; it never dials. <code>last_failure</code> and <code>backlog</code> are NULL until a v5 pass records them. Free the list with <code>marmot_audit_delivery_status_v5_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotaudit_delivery_status_v5">Shared method and API guidance</a></p>
<h3 id="marmot_audit_delivery_status_v5_free"><code>marmot_audit_delivery_status_v5_free</code></h3>
<p>Free one <code>MarmotAuditDeliveryStatusV5</code> row and its nullable <code>last_failure</code> and <code>backlog</code>. Rows inside a list are released by the list free instead. NULL is a no-op.</p>
<h3 id="marmot_audit_delivery_status_v5_list_free"><code>marmot_audit_delivery_status_v5_list_free</code></h3>
<p>Free the list returned by <code>marmot_audit_delivery_status_v5</code>, including every row's strings and nested records. NULL is a no-op.</p>
<h3 id="marmot_audit_log_tracker_update_result_v5_free"><code>marmot_audit_log_tracker_update_result_v5_free</code></h3>
<p>Free the tracker result returned by <code>marmot_post_audit_log_tracker_update_v5</code>, including its nested v5 summary. NULL is a no-op.</p>
<h3 id="marmot_audit_otlp_config_v5_free"><code>marmot_audit_otlp_config_v5_free</code></h3>
<p>Free the redacted configuration returned by <code>marmot_set_audit_otlp_config_v5</code>. The returned bearer token pointer is NULL; the host remains responsible for its borrowed input strings. NULL is a no-op.</p>
<h3 id="marmot_post_audit_log_tracker_update_v5"><code>marmot_post_audit_log_tracker_update_v5</code></h3>
<p>Run one manual v5 OTLP delivery pass. Configure recording and the v5 sender separately. The optional v5 result is NULL when no sender is configured; accepted, pending, blocked, and idle counts distinguish a complete receiver acknowledgment from work that remains local. Free the result with <code>marmot_audit_log_tracker_update_result_v5_free</code>.</p>
<h3 id="marmot_set_audit_otlp_config_v5"><code>marmot_set_audit_otlp_config_v5</code></h3>
<p>Configure or disable the dedicated v5 OTLP sender in memory. To enable, supply a stable destination identity, HTTPS <code>/v1/logs</code> endpoint, and bearer token; exact loopback development endpoints require <code>allow_loopback_dev</code>. To disable, set <code>enabled</code> false. The returned copy omits the token and is freed with <code>marmot_audit_otlp_config_v5_free</code>. This does not enable audit recording or alter the legacy v4 endpoint.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;File-backed media transfers&lt;/summary&gt;</p>
<h3 id="marmot_max_file_media_ciphertext_bytes"><code>marmot_max_file_media_ciphertext_bytes</code></h3>
<p>Return the finite per-batch ciphertext implementation bound, including a 16-byte AEAD tag for each attachment. It is not a server maximum or a preview/heap limit. No allocation is returned.</p>
<h3 id="marmot_media_file_transfer_control_cancel"><code>marmot_media_file_transfer_control_cancel</code></h3>
<p>Cancel snapshot preparation, transfer or fallback. Cancellation observed before message admission starts prevents publication; admission is not interruptible once started, even before durable acceptance returns. Delivery then belongs to the local-send queue. May run concurrently with the upload; never free the control while any call on it is active.</p>
<h3 id="marmot_media_file_transfer_control_free"><code>marmot_media_file_transfer_control_free</code></h3>
<p>Release the control after upload and all query/cancel calls return. NULL is accepted. Freeing is not cancellation; use the explicit cancel method before releasing an active operation.</p>
<h3 id="marmot_media_file_transfer_control_is_cancelled"><code>marmot_media_file_transfer_control_is_cancelled</code></h3>
<p>Read cancellation into a required output (0 or 1). The output is cleared before input validation. May run concurrently with upload; the handle must remain live throughout the call.</p>
<h3 id="marmot_media_file_transfer_control_new"><code>marmot_media_file_transfer_control_new</code></h3>
<p>Create one owned control per file upload. The required output is checked and cleared before allocation. Keep it live through the blocking upload, and release it with <code>marmot_media_file_transfer_control_free</code> after all calls return; do not reuse a cancelled control.</p>
<h3 id="marmot_media_file_transfer_control_processed_bytes"><code>marmot_media_file_transfer_control_processed_bytes</code></h3>
<p>Read monotonic processed bytes into a required cleared output. It counts the copy into the encrypted media store, the digest pass and the transfer, including retries, so it can exceed the source length; this is not a percentage. Query concurrently without freeing the handle.</p>
<h3 id="marmot_upload_media_files"><code>marmot_upload_media_files</code></h3>
<p>Blocking file-backed upload using borrowed regular-file inputs, copied into the account's encrypted media store before PUT; <code>MARMOT_STATUS_STORAGE_FULL</code> when the disk cannot hold a source beyond its reserve, before anything is uploaded. Use off the UI thread and keep strings, request and source paths valid until return. Required output preflight precedes work. Ordered fallback reuses the same ciphertext and upload key without involving the account signer. Cancellation stops the transfer. A commit during the upload is handled as the shared <code>upload_media</code> guidance describes. Free the owned result with <code>marmot_media_upload_result_free</code>. See the <a href="__MARMOT_BASE__docs/native-apps.html#file-backed-media-upload">shared contract</a>.</p>
<h3 id="marmot_abandon_uploaded_media"><code>marmot_abandon_uploaded_media</code></h3>
<p>Blocking release of the staging of uploaded references the host will not admit. Inputs are borrowed and nothing is returned beyond the status. References a pending or engine-owned message owns keep their staging. <a href="__MARMOT_BASE__docs/native-api.html#marmotabandon_uploaded_media">Shared method and API guidance</a></p>
<h3 id="marmot_upload_media_files_with_client_token"><code>marmot_upload_media_files_with_client_token</code></h3>
<p>Token-aware blocking twin: upload all files, then optionally admit the resulting message when <code>send</code> is set. Keep one token for the logical submission and probe <code>marmot_local_send_status</code> after an interrupted/unknown outcome before reuploading. Input and control lifetimes match <code>marmot_upload_media_files</code>; free the result with <code>marmot_media_upload_submission_free</code>. Admission is not interruptible once started and does not certify relay delivery. There is no fixed worker-response timeout; per-endpoint network deadlines still apply.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;File-backed draft attachments&lt;/summary&gt;</p>
<h3 id="marmot_save_message_draft_inputs_if_revision"><code>marmot_save_message_draft_inputs_if_revision</code></h3>
<p>Save only if the selected revision still matches, keeping attachments the draft already holds by id, copying new inline ones and removing those named by <code>removed_id</code>. Each <code>MarmotMessageDraftAttachmentSaveInput</code> with a non-NULL <code>retained_id</code> keeps that attachment, body untouched; one with a non-NULL <code>removed_id</code> removes that attachment and its file; either way its <code>attachment</code> is ignored. One with both NULL copies <code>attachment</code> as a new inline body, replacing (and releasing the file of) an attachment the draft holds with the same id; both non-NULL is <code>MARMOT_STATUS_INVALID_ARGUMENT</code>. Every attachment the save does not name stays, after the named ones in their stored order. A retained id the draft does not hold is <code>MARMOT_STATUS_INVALID_MESSAGE_DRAFT</code>; removing one changes nothing. # Safety As <code>marmot_save_message_draft_if_revision</code>, with <code>inputs</code> pointing to <code>inputs_len</code> readable items (or NULL with zero length). Inputs are borrowed.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotsave_message_draft_inputs_if_revision">Shared method and API guidance</a></p>
<h3 id="marmot_stage_message_draft_attachment_file"><code>marmot_stage_message_draft_attachment_file</code></h3>
<p>Copy a host file into the encrypted media store and append it to the draft <code>revision</code> selects; <code>out</code> gets the new selected draft (free with <code>marmot_selected_message_draft_free</code>). The host may delete its file once this returns. Refused before copying: over the blob limit, past 64 attachments or one upload batch, a duplicate id, or a copy the disk cannot hold beyond its reserve (<code>MARMOT_STATUS_STORAGE_FULL</code>). Text saves during the copy keep it; the next save with an older revision conflicts, so reload. A draft cleared, deleted or sent during the copy discards it (<code>MARMOT_STATUS_MESSAGE_DRAFT_REVISION_CONFLICT</code>). <code>control</code> reports copied bytes and cancels; a cancelled copy leaves nothing. Blocking for the whole copy: call off the UI thread. # Safety Client, control, strings, request and revision valid until return; out writable.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotstage_message_draft_attachment_file">Shared method and API guidance</a></p>
<h3 id="marmot_read_message_draft_attachment"><code>marmot_read_message_draft_attachment</code></h3>
<p>Read 1..=1048576 bytes at <code>offset</code> from one draft attachment, inline or file-backed. <code>out_found</code> 0 means the draft holds no such attachment; 1 with zero bytes is the end. Revision conflicts return an error. Free returned bytes with <code>marmot_bytes_free</code>. Blocking local read. # Safety Client, strings and revision valid; the revision's owning draft stays live; all out pointers writable.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotread_message_draft_attachment">Shared method and API guidance</a></p>
<h3 id="marmot_open_message_draft_attachment_handoff"><code>marmot_open_message_draft_attachment_handoff</code></h3>
<p><code>marmot_open_attachment_handoff</code> for one draft attachment: a plaintext copy for an OS surface that needs a real file, released with <code>marmot_release_attachment_handoff</code>. The revision is checked once, before the copy. <code>out</code> stays NULL when the draft holds no such attachment. Free the record with <code>marmot_attachment_handoff_free</code>; that does not release the lease. Blocking for the whole copy; cancel through <code>control</code>. # Safety Client, control, strings and revision valid until return; out writable.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotopen_message_draft_attachment_handoff">Shared method and API guidance</a></p>
<h3 id="marmot_upload_message_draft_attachments"><code>marmot_upload_message_draft_attachments</code></h3>
<p><code>marmot_upload_media_files</code> for the draft attachments <code>ids</code> names (1..=64, in order), read from the draft's own copies. Upload only: pass the returned references, in order, to <code>marmot_send_message_draft</code> with the same revision. <code>blossom_server</code> (nullable) overrides the group's endpoints. Free with <code>marmot_media_upload_result_free</code>. Blocking. # Safety Client, control, strings, <code>ids</code> (<code>ids_len</code> readable strings) and revision valid until return; out writable.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotupload_message_draft_attachments">Shared method and API guidance</a></p>
<p>&lt;/details&gt;</p>
<h3 id="marmot_message_draft_revision_includes_chat_list_version"><code>marmot_message_draft_revision_includes_chat_list_version</code></h3>
<p>Compare the opaque <code>draft_version</code> from a presented chat-list row with a live captured draft revision. Returns 1 only for the same account-store/group scope at or before that captured revision; foreign and newer versions return 0. Borrow both opaque handles for the call while their owning selected draft and presented row remain live and supply a non-NULL output byte, which is reset on errors. Treat the version as private presentation correlation: never parse, log or persist it, and never use it to select a newer draft for deletion. Revision-checked draft cleanup remains authoritative. Regenerate bindings and consume the matching native binary before adopting this added row field.</p>
<p>&lt;details&gt;
&lt;summary&gt;Account attachment history&lt;/summary&gt;</p>
<h3 id="marmot_account_attachment_history_page"><code>marmot_account_attachment_history_page</code></h3>
<p>Blocking account-local candidate paging; call off the UI thread. Borrow query arrays and an optional cursor only for the call. Empty filtered pages can have a continuation; deep-free the root result once and keep its cursor/version fields borrowed. See <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/ACCOUNT-ATTACHMENT-HISTORY.md">Account attachment history</a>.</p>
<h3 id="marmot_account_attachment_history_version"><code>marmot_account_attachment_history_version</code></h3>
<p>Read a constant-work local account change token, without acquisition or decryption. The returned version is independently owned and is released by marmot_account_attachment_version_free.</p>
<h3 id="marmot_account_attachment_page_read_free"><code>marmot_account_attachment_page_read_free</code></h3>
<p>Deep-free the root page result, including entries and its opaque cursor/version fields. NULL is harmless. Do not free fields separately or free a result while a call borrows its cursor.</p>
<h3 id="marmot_account_attachment_version_change_since"><code>marmot_account_attachment_version_change_since</code></h3>
<p>Compare the current version with a retained original baseline. The output is a MarmotAttachmentHistoryChange discriminant: Unchanged, Additions or RestartRequired. Replace loaded rows after destructive changes; additions leave older seeks valid and offer a head refresh.</p>
<h3 id="marmot_account_attachment_version_clone"><code>marmot_account_attachment_version_clone</code></h3>
<p>Clone a borrowed page version into an independently owned baseline so it can outlive the page. Release the clone with marmot_account_attachment_version_free; the original remains owned by its root result.</p>
<h3 id="marmot_account_attachment_version_free"><code>marmot_account_attachment_version_free</code></h3>
<p>Release a standalone version returned by a version read or clone. NULL is harmless. Never pass a borrowed version field whose root page owns it.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;Moderation reporting&lt;/summary&gt;</p>
<h3 id="marmot_configure_moderation_reporting"><code>marmot_configure_moderation_reporting</code></h3>
<p>Install the private moderation-report destination at runtime, or clear it when <code>recipient_pubkey</code> is NULL. C hosts use this instead of a <code>MarmotClientOptions</code> field so the borrowed options layout stays unchanged. The recipient is 64-character hex or <code>npub</code>; every relay must pass the relay safety policy. One bad entry rejects the whole destination with <code>MARMOT_STATUS_INVALID_MODERATION_REPORT_CONFIG</code> and leaves reporting unconfigured.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotconfigure_moderation_reporting">Shared method and API guidance</a></p>
<h3 id="marmot_moderation_report_outcome_free"><code>marmot_moderation_report_outcome_free</code></h3>
<p>Free a value of this type returned by this library. NULL is a no-op.</p>
<h3 id="marmot_moderation_reporting_available"><code>marmot_moderation_reporting_available</code></h3>
<p>Write whether a valid moderation-report destination is installed. Hosts gate the &quot;Report to White Noise&quot; affordance on it; submitting without one fails with <code>MARMOT_STATUS_MODERATION_REPORTING_NOT_CONFIGURED</code> and publishes nothing.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotmoderation_reporting_available">Shared method and API guidance</a></p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;Native startup diagnostics&lt;/summary&gt;</p>
<h3 id="marmot_native_startup_snapshot_free"><code>marmot_native_startup_snapshot_free</code></h3>
<p>Release the owned native-startup snapshot and both record arrays returned by <code>marmot_startup_diagnostics_snapshot</code>. Passing NULL is safe. Do not free embedded records separately or retain pointers after this call.</p>
<h3 id="marmot_set_startup_diagnostics_enabled"><code>marmot_set_startup_diagnostics_enabled</code></h3>
<p>Enable or revoke the opt-in native memory capture exposed by MarmotKit. Nonzero <code>enabled</code> enables recording; normal clients leave it disabled. Disabling clears capture and fences older scopes. This changes no database, upload consent, network or cryptographic policy. The client must remain live for the call.</p>
<h3 id="marmot_startup_diagnostics_snapshot"><code>marmot_startup_diagnostics_snapshot</code></h3>
<p>Read bounded fixed phases and migration progress without database or keystore queries, before or during native startup. <code>out</code> must be writable; release the returned snapshot and its owned active/event arrays with <code>marmot_native_startup_snapshot_free</code>. Only anonymous scope tokens, timings/schema progress and fixed enums are returned. Serialization and export remain explicit host actions.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;Captured media admission&lt;/summary&gt;</p>
<h3 id="marmot_send_prepared_media_with_client_token"><code>marmot_send_prepared_media_with_client_token</code></h3>
<p>C binding for <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md#captured-ordinary-media-drafts">captured ordinary-media admission</a>. Inputs and the nullable captured revision are borrowed; free the owned result with <code>marmot_local_send_acceptance_free</code>. Use the matching generated header and native library.</p>
<h3 id="marmot_send_prepared_media_reply_with_client_token"><code>marmot_send_prepared_media_reply_with_client_token</code></h3>
<p><code>marmot_send_prepared_media_with_client_token</code> as a reply to the required <code>target_message_id</code>, under the <a href="https://github.com/marmot-protocol/mdk/blob/17ed88612429cab69d16886fd2660a4572bbfd75/crates/marmot-uniffi/LOCAL-SENDS.md#captured-ordinary-media-drafts">captured-media contract</a>. Inputs and the nullable captured revision are borrowed; free the owned result with <code>marmot_local_send_acceptance_free</code>. Use the matching generated header and native library.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;Public event previews&lt;/summary&gt;</p>
<h3 id="marmot_cached_public_event_previews"><code>marmot_cached_public_event_previews</code></h3>
<p>Blocking, network-free read of cached public event previews: one row per reference (at most 16, else <code>MARMOT_STATUS_INVALID_PUBLIC_EVENT_REFERENCES</code>) in request order, echoing each reference. <code>event_json</code> is non-NULL only for <code>Present</code>; <code>share_reference</code>, when non-NULL, is a <code>nostr:</code> URI with public relay hints to copy instead of the authored reference. Call off the UI thread and free the list with <code>marmot_public_event_preview_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcached_public_event_previews">Shared method and API guidance</a></p>
<h3 id="marmot_public_event_preview_free"><code>marmot_public_event_preview_free</code></h3>
<p>Free one <code>MarmotPublicEventPreview</code> returned by <code>marmot_resolve_public_event_preview</code>, including its strings. NULL is a no-op.</p>
<h3 id="marmot_public_event_preview_list_free"><code>marmot_public_event_preview_list_free</code></h3>
<p>Free a <code>MarmotPublicEventPreviewList</code> and every row in it. Do not free individual rows. NULL is a no-op.</p>
<h3 id="marmot_resolve_public_event_preview"><code>marmot_resolve_public_event_preview</code></h3>
<p>Blocking relay refresh of one reference when it is missing or stale, then its local state. Free with <code>marmot_public_event_preview_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotresolve_public_event_preview">Shared method and API guidance</a></p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;Nostr reference decoding&lt;/summary&gt;</p>
<p>Pure, network-free decoding of one Nostr reference token: no client, account or runtime access, so both calls are safe anywhere, including before the first client exists.</p>
<h3 id="marmot_decode_reference"><code>marmot_decode_reference</code></h3>
<p>Decode one reference token for one context and write an owned <code>MarmotDecodedReference</code> to <code>out</code>: the target plus the untrusted relay, author and kind hints that traveled with the token. <code>context</code> is a <code>MarmotReferenceContext</code> discriminant as <code>uint32_t</code> (0 Identity, 1 Event, 2 Prose) — the generated header exports the enum as <code>MARMOT_REFERENCE_CONTEXT_*</code> constants, so pass those instead of hard-coded numbers — and an out-of-range value is <code>MARMOT_STATUS_INVALID_ARGUMENT</code>; a NULL <code>reference</code> or a required out-pointer is <code>MARMOT_STATUS_NULL_POINTER</code>, both checked before any work. The token is borrowed and never retained. A bounded decode failure — empty or oversized input, a token of no accepted shape, a family the context does not accept, or a secret-key reference — is not a status error: the status stays <code>MARMOT_STATUS_OK</code>, <code>out</code> is written NULL, and <code>out_reason</code> carries the matching <code>MarmotReferenceDecodeError</code> discriminant. A bounded rejection is not a failed call: it leaves <code>marmot_last_error_message()</code> untouched, preserving the most recent failure's diagnostic, and reports only through <code>out_reason</code>. <code>out_reason</code> is written only for that case. A reference that decodes but whose target carries a U+0000 byte — which a NUL-terminated C string cannot hold unaltered — returns <code>MARMOT_STATUS_REFERENCE_UNREPRESENTABLE</code> (140), sets <code>*out</code> to NULL, and leaves <code>*out_reason</code> unchanged, instead of silently altering the identifier; the uniffi surface is unaffected. The hints cannot carry a U+0000: relay hints are WHATWG-serialized relay URLs (C0 controls percent-encode in the path, NUL hosts are refused at parse) and the author hint is lowercase hex. Failures never echo the input, and an <code>nsec</code> is never resolved on any context. Free the record with <code>marmot_decoded_reference_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#decode_reference">Shared method and API guidance</a></p>
<h3 id="marmot_decoded_reference_free"><code>marmot_decoded_reference_free</code></h3>
<p>Free a <code>MarmotDecodedReference</code> returned by <code>marmot_decode_reference</code>, deeply: the target's strings and the relay-hint list with its strings. NULL is a no-op.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;Deployment configuration&lt;/summary&gt;</p>
<p>Deployment services a host configures at construction: start from a preset, change what differs, pass it to any <code>marmot_client_new*</code> constructor, then free it.</p>
<h3 id="marmot_deployment_white_noise"><code>marmot_deployment_white_noise</code></h3>
<p>Create White Noise's deployment, the one White Noise hosts pass to every constructor. Free it with <code>marmot_deployment_free</code>; a client constructed with it keeps its own copy.</p>
<h3 id="marmot_deployment_neutral"><code>marmot_deployment_neutral</code></h3>
<p>Create a deployment with no services and the neutral keychain service <code>org.marmot-protocol.mdk</code>, then fill in what your deployment operates with the setters. Free it with <code>marmot_deployment_free</code>. Unset values fall back to nothing: with no new-group media servers new groups stay text-only, and with no group-image server group images are refused.</p>
<h3 id="marmot_deployment_free"><code>marmot_deployment_free</code></h3>
<p>Free a deployment. NULL is a no-op. Clients constructed with it are unaffected.</p>
<h3 id="marmot_deployment_set_recovery_operated_relays"><code>marmot_deployment_set_recovery_operated_relays</code></h3>
<p>Replace the relays the deployment operates. A route's history certifies once these finish a full comparison; a route with none of them requires all of its relays. Changing the set rebuilds pending recovery scopes once.</p>
<h3 id="marmot_deployment_set_discovery_indexer_relays"><code>marmot_deployment_set_discovery_indexer_relays</code></h3>
<p>Replace the public indexers that onboarding and account setup also search for an account's relay list and profile. They are never adopted as messaging relays. <code>(NULL, 0)</code> clears the list.</p>
<h3 id="marmot_deployment_set_new_group_media_endpoints"><code>marmot_deployment_set_new_group_media_endpoints</code></h3>
<p>Replace the Blossom servers signed into a new group's encrypted-media component. Each must accept opaque <code>application/octet-stream</code> blobs. Existing groups keep their signed list. With an empty list new groups carry no encrypted-media component and stay text-only.</p>
<h3 id="marmot_deployment_set_group_image_endpoint"><code>marmot_deployment_set_group_image_endpoint</code></h3>
<p>Set the Blossom server for encrypted group images, or unset it with NULL. Group state records no server, so every client sharing a group must use the same one. With no server, setting or fetching a group image is refused.</p>
<h3 id="marmot_deployment_set_profile_image_endpoint"><code>marmot_deployment_set_profile_image_endpoint</code></h3>
<p>Set the public profile-image upload server, or unset it with NULL. Peers' avatars load from the URL in their profile, never from here. With no server, a profile-image upload needs an explicit one.</p>
<h3 id="marmot_deployment_set_open_ranking"><code>marmot_deployment_set_open_ranking</code></h3>
<p>Set the Open Ranking search endpoint and the relays that hydrate its results. A NULL endpoint or no profile relay turns the tier off; personal graph search is unaffected.</p>
<h3 id="marmot_deployment_set_moderation_label_namespace"><code>marmot_deployment_set_moderation_label_namespace</code></h3>
<p>Set the NIP-32 namespace on moderation report labels, which the operator's report parser matches, or unset it with NULL. With no namespace, <code>marmot_configure_moderation_reporting</code> refuses a destination.</p>
<h3 id="marmot_deployment_set_keychain_service"><code>marmot_deployment_set_keychain_service</code></h3>
<p>Set the platform keychain service used for account secrets when no secret store is supplied. A blank name is the neutral one. Changing it for an existing install strands the secrets stored under the old name.</p>
<h3 id="marmot_deployment_set_relay_event_limits"><code>marmot_deployment_set_relay_event_limits</code></h3>
<p>Replace the largest event, in bytes of serialized event JSON, each listed relay accepts when it does not advertise it: <code>relays[i]</code> takes <code>max_event_bytes[i]</code>. MDK sends no group event or Welcome over a relay's known limit, and a send that fits none of its relays fails as <code>MARMOT_STATUS_EVENT_TOO_LARGE</code>. A blank relay or a zero limit is ignored, a relay listed twice keeps the smaller limit, and NULL with 0 clears the list.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;Backup recovery and observation&lt;/summary&gt;</p>
<h3 id="marmot_backup_history_availability"><code>marmot_backup_history_availability</code></h3>
<p>Read current-chat private availability hints. The MLS id is variable-length; <code>recovery_public_key_hex</code> is variable-length hex (2,446 hex chars for Recovery Key v2 <code>tagged_pk</code>, 64 hex chars for legacy v1 X25519 keys), with no C ABI change. No hint creates membership or proves content is downloadable. Free the returned list with <code>marmot_backup_history_availability_list_free</code>.</p>
<h3 id="marmot_backup_history_availability_list_free"><code>marmot_backup_history_availability_list_free</code></h3>
<p>Deep-free the owned availability list and its strings; NULL is allowed. Do not free its embedded elements separately.</p>
<h3 id="marmot_backup_restore_status"><code>marmot_backup_restore_status</code></h3>
<p>Read aggregate restore progress. Complete does not prove global history completeness or pointer existence. Free the returned status with <code>marmot_backup_restore_status_free</code>.</p>
<h3 id="marmot_backup_restore_status_free"><code>marmot_backup_restore_status_free</code></h3>
<p>Deep-free an owned status and its optional operation token. NULL is allowed. Do not free callback-borrowed status pointers.</p>
<h3 id="marmot_backup_restore_subscription_clear_callback"><code>marmot_backup_restore_subscription_clear_callback</code></h3>
<p>Stop future observer callbacks; an already running callback may still use user_data. This does not cancel restore or wait for that callback. Preserve user_data until all invocations finish.</p>
<h3 id="marmot_backup_restore_subscription_free"><code>marmot_backup_restore_subscription_free</code></h3>
<p>Release the observer handle before its client, with no concurrent calls using it. Restore continues until explicit cancellation, terminal completion or worker shutdown; running callbacks retain the usual lifetime obligations.</p>
<h3 id="marmot_backup_restore_subscription_next"><code>marmot_backup_restore_subscription_next</code></h3>
<p>Wait for a progress/availability revision. Zero timeout waits indefinitely; TIMEOUT or CLOSED returns no item. On OK, free the owned status with <code>marmot_backup_restore_status_free</code>. Closing observation never cancels the job.</p>
<h3 id="marmot_backup_restore_subscription_set_callback"><code>marmot_backup_restore_subscription_set_callback</code></h3>
<p>Install a progress observer. Item pointers are borrowed only during the callback and must not be freed. Keep user_data alive through any running callback; clear/free does not cancel restore or join callbacks.</p>
<h3 id="marmot_backup_restore_subscription_snapshot"><code>marmot_backup_restore_subscription_snapshot</code></h3>
<p>Take the initial status once. OK with NULL means already consumed; free a non-NULL status with <code>marmot_backup_restore_status_free</code>. Use next or callbacks for subsequent revisions.</p>
<h3 id="marmot_backup_settings"><code>marmot_backup_settings</code></h3>
<p>Read selected account backup settings, not a publication receipt. Free the result with <code>marmot_backup_settings_free</code>; re-read after submitted/concurrent setting changes.</p>
<h3 id="marmot_backup_settings_free"><code>marmot_backup_settings_free</code></h3>
<p>Deep-free an owned settings record; NULL is allowed. This changes no backup settings.</p>
<h3 id="marmot_begin_backup_restore"><code>marmot_begin_backup_restore</code></h3>
<p>Start one manual current-membership history restore with borrowed recovery words; accepts both 24-word Recovery Key v2 and legacy 12-word v1 phrases and rejects other word counts. Keep input valid until this blocking call returns, then clear host copies; MDK never retains its pointer. Free the returned status and retain its opaque account-scoped token if cancellation is needed. This never joins chats or changes the current recovery key.</p>
<h3 id="marmot_begin_recovery_words"><code>marmot_begin_recovery_words</code></h3>
<p>Generate twenty-four Recovery Key v2 setup words (<code>MLKEM768-X25519</code> / <code>HKDF-SHA384</code> / <code>ChaCha20Poly1305</code>) and two 1-based confirmation positions. Display once, never log/persist, and free output with <code>marmot_recovery_words_free</code>, which erases the returned word buffers before release. Clear host copies separately; earlier managed/FFI copies are outside that free's scope.</p>
<h3 id="marmot_cancel_backup_restore"><code>marmot_cancel_backup_restore</code></h3>
<p>Cancel only the operation named by the borrowed token. OK with false means stale, not cancellation of the current job; malformed tokens are rejected. Committed history stays. This is separate from freeing an observer.</p>
<h3 id="marmot_cancel_recovery_words"><code>marmot_cancel_recovery_words</code></h3>
<p>Forget pending setup words without changing current backups. Clear caller-owned copies separately.</p>
<h3 id="marmot_confirm_recovery_words"><code>marmot_confirm_recovery_words</code></h3>
<p>Pass the two answers in requested position order as borrowed strings. Keep the array/strings live for the call and clear host buffers afterward. Busy/error keeps the core setup available; read selected settings again after success.</p>
<h3 id="marmot_recovery_words_free"><code>marmot_recovery_words_free</code></h3>
<p>Erase the returned word buffers, then deep-free the record and confirmation positions; NULL is allowed. It does not erase host copies or earlier managed/FFI copies. This is not the pending setup cancel command.</p>
<h3 id="marmot_run_due_backup_pass"><code>marmot_run_due_backup_pass</code></h3>
<p>Block for one current/newly admitted due pass through serialized settlement and credit release, writing the two-value outcome by value to a required out pointer; no free is needed. FinishedAttempt includes failed attempts and is not pointer-publication success. NotStarted means this call joined/admitted none, including disabled device-group support. Call off the UI thread; stopping the worker/runtime from another thread ends the wait with MARMOT_STATUS_TRANSPORT_CLOSED. This does not force a backup, wait for future due work, or drain all runtime work.</p>
<h3 id="marmot_set_runtime_backup_background_conditions"><code>marmot_set_runtime_backup_background_conditions</code></h3>
<p>Report the runtime-wide current Wi-Fi and charging facts before workers exist and on changes; both are required for background admission. The latest report survives account-worker replacement and intervals with no workers, while a new runtime starts closed. This requires no account and starts no worker; eligible reports wake existing due dispatchers. An admitted pass settles after false. Manual restore remains independent. Boolean inputs are uint8_t: zero is false and nonzero is true.</p>
<h3 id="marmot_set_backup_background_conditions"><code>marmot_set_backup_background_conditions</code></h3>
<p>Compatibility wrapper for the runtime-wide platform report. It validates the existing active, signable, fully onboarded account before changing the shared facts and never starts that account worker. Prefer the account-free runtime setter; no parameter or return layout changed. Admitted passes settle after false; manual restore is independent.</p>
<h3 id="marmot_turn_off_backups"><code>marmot_turn_off_backups</code></h3>
<p>Disable future account backups without deleting stored archives or cancelling an admitted pass. Re-read selected settings to display the outcome.</p>
<h3 id="marmot_watch_backup_restore"><code>marmot_watch_backup_restore</code></h3>
<p>Create an observer for initial snapshot and later aggregate revisions. Free the handle before the client; freeing it does not cancel restore. Read snapshot once, then use next or callbacks with their usual ownership rules.</p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;Chat-list selection&lt;/summary&gt;</p>
<h3 id="marmot_chat_list_ids"><code>marmot_chat_list_ids</code></h3>
<p>Select all: every chat ID in a MarmotChatListView, in display order, beyond any open window; <code>len</code> is the count. Returns <code>MARMOT_STATUS_CHAT_PRESENTATION_NOT_READY</code>, never a partial list, while base rows are being prepared. Free with <code>marmot_string_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotchat_list_ids">Shared method and API guidance</a></p>
<h3 id="marmot_revalidate_chat_list_ids"><code>marmot_revalidate_chat_list_ids</code></h3>
<p>The subset of a host selection still in the view, in the caller's order with duplicates dropped; never adds chats. Call before a bulk action, then use the per-chat commands. The input array is borrowed. Free the result with <code>marmot_string_list_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotrevalidate_chat_list_ids">Shared method and API guidance</a></p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;NIP-51 emoji sets&lt;/summary&gt;</p>
<h3 id="marmot_emoji_set"><code>marmot_emoji_set</code></h3>
<p>Reads one stored set by coordinate or <code>naddr</code> without network I/O. Returns NULL when absent. Free with <code>marmot_emoji_set_free</code>.</p>
<h3 id="marmot_emoji_set_asset_free"><code>marmot_emoji_set_asset_free</code></h3>
<p>Frees a preview asset and its bytes. NULL is safe.</p>
<h3 id="marmot_emoji_set_cover_free"><code>marmot_emoji_set_cover_free</code></h3>
<p>Frees a cover image and its bytes. NULL is safe.</p>
<h3 id="marmot_emoji_set_free"><code>marmot_emoji_set_free</code></h3>
<p>Frees one emoji set, its entries, skips and installed state. NULL is safe.</p>
<h3 id="marmot_emoji_set_install_control_cancel"><code>marmot_emoji_set_install_control_cancel</code></h3>
<p>Cancel the install from any thread: no new download starts, those in flight are dropped, nothing is stored and <code>marmot_install_emoji_set</code> returns <code>MARMOT_STATUS_EMOJI_SET_INSTALL_CANCELLED</code>; a cancelled reinstall leaves the previous snapshot readable. Too late once the final atomic write has started. Never free the control while any call on it is active.</p>
<h3 id="marmot_emoji_set_install_control_free"><code>marmot_emoji_set_install_control_free</code></h3>
<p>Release the control after the install and all query/cancel calls return. NULL is accepted. Freeing is not cancellation.</p>
<h3 id="marmot_emoji_set_install_control_is_cancelled"><code>marmot_emoji_set_install_control_is_cancelled</code></h3>
<p>Writes 1 when cancellation was requested, by the host or by runtime shutdown or close (which cancel every running install), else 0.</p>
<h3 id="marmot_emoji_set_install_control_new"><code>marmot_emoji_set_install_control_new</code></h3>
<p>Create one control per <code>marmot_install_emoji_set</code> call; it is never reused across installs. Free with <code>marmot_emoji_set_install_control_free</code>.</p>
<h3 id="marmot_emoji_set_install_control_progress"><code>marmot_emoji_set_install_control_progress</code></h3>
<p>Writes entries finished (<code>completed_emoji</code>), entries to try (<code>total_emoji</code>, 0 until the install has read the stored version) and response bytes received (<code>transferred_bytes</code>, counted as each download finishes). A plain value: nothing to free.</p>
<h3 id="marmot_emoji_set_install_result_free"><code>marmot_emoji_set_install_result_free</code></h3>
<p>Frees an install result, its set and skips. NULL is safe.</p>
<h3 id="marmot_emoji_set_list_free"><code>marmot_emoji_set_list_free</code></h3>
<p>Frees an emoji set list and every set in it. NULL is safe.</p>
<h3 id="marmot_emoji_set_sync_result_free"><code>marmot_emoji_set_sync_result_free</code></h3>
<p>Frees an emoji set sync result. NULL is safe.</p>
<h3 id="marmot_emoji_sets"><code>marmot_emoji_sets</code></h3>
<p>Reads stored emoji sets; the read runs off the embedded runtime's workers while this call blocks. <code>installed_only</code> returns installed snapshots in install order. <code>search</code> may be NULL. No network I/O. Free with <code>marmot_emoji_set_list_free</code>.</p>
<h3 id="marmot_fetch_emoji_set"><code>marmot_fetch_emoji_set</code></h3>
<p>Fetches one set from a pasted coordinate or <code>naddr</code>, trying up to 8 relay hints and then the account relays. Text only. Free with <code>marmot_emoji_set_free</code>.</p>
<h3 id="marmot_fetch_emoji_set_asset"><code>marmot_fetch_emoji_set_asset</code></h3>
<p>Downloads and validates one emoji for a preview; nothing is stored. Reveals the user's IP address to the image host: call only after the user opens the set, with the shown version's <code>event_id_hex</code> (<code>MARMOT_STATUS_EMOJI_SET_CHANGED</code> otherwise, before any download). Free with <code>marmot_emoji_set_asset_free</code>.</p>
<h3 id="marmot_fetch_emoji_set_cover"><code>marmot_fetch_emoji_set_cover</code></h3>
<p>Downloads and validates a stored set's cover image (<code>image_url</code>) under the emoji image limits; nothing is stored. Reveals the user's IP address to its host: call only after the user opens the set, with the shown version's <code>event_id_hex</code> (<code>MARMOT_STATUS_EMOJI_SET_CHANGED</code> otherwise, before any download). A set without a cover is <code>MARMOT_STATUS_EMOJI_SET_NOT_FOUND</code>. Free with <code>marmot_emoji_set_cover_free</code>.</p>
<h3 id="marmot_install_emoji_set"><code>marmot_install_emoji_set</code></h3>
<p>Snapshots the stored set version, downloads and validates each emoji once, and stores the bytes and SHA-256. Skipped entries are listed, not fatal. Reinstalling the installed version keeps each verified image whose refresh fails or does not fit; that entry stays installed and is not listed as skipped. Reveals the user's IP address to the set's image hosts: call only after the user taps Install. <code>expected_event_id_hex</code> is the version the user was shown: another stored version is <code>MARMOT_STATUS_EMOJI_SET_CHANGED</code> (detail names the current id) and nothing stored is <code>MARMOT_STATUS_EMOJI_SET_NOT_FOUND</code>, both before any download. <code>control</code> (from <code>marmot_emoji_set_install_control_new</code>) reports progress and cancels; a cancelled install, or one stopped by runtime shutdown or close, is <code>MARMOT_STATUS_EMOJI_SET_INSTALL_CANCELLED</code> and stores nothing. Free with <code>marmot_emoji_set_install_result_free</code>.</p>
<h3 id="marmot_installed_custom_emoji"><code>marmot_installed_custom_emoji</code></h3>
<p>Every installed emoji for a picker, with no URL; shortcode collisions are flagged, not resolved. No network I/O. Free with <code>marmot_installed_custom_emoji_list_free</code>.</p>
<h3 id="marmot_installed_custom_emoji_asset_free"><code>marmot_installed_custom_emoji_asset_free</code></h3>
<p>Frees an installed emoji asset and its bytes. NULL is safe.</p>
<h3 id="marmot_installed_custom_emoji_free"><code>marmot_installed_custom_emoji_free</code></h3>
<p>Frees one installed emoji record. NULL is safe.</p>
<h3 id="marmot_installed_custom_emoji_list_free"><code>marmot_installed_custom_emoji_list_free</code></h3>
<p>Frees an installed emoji list. NULL is safe.</p>
<h3 id="marmot_read_installed_custom_emoji"><code>marmot_read_installed_custom_emoji</code></h3>
<p>Reads an installed emoji's stored bytes, checked against their SHA-256. No network I/O. Send them only as an encrypted attachment. Free with <code>marmot_installed_custom_emoji_asset_free</code>.</p>
<h3 id="marmot_sync_emoji_sets"><code>marmot_sync_emoji_sets</code></h3>
<p>Fetches up to 60 of the newest kind-30030 sets from the account's relays. Text only: never fetches an image. Free with <code>marmot_emoji_set_sync_result_free</code>.</p>
<h3 id="marmot_uninstall_emoji_set"><code>marmot_uninstall_emoji_set</code></h3>
<p>Removes an installed snapshot and its stored bytes; writes whether it was installed. No network I/O.</p>
<h3 id="marmot_user_emoji_list"><code>marmot_user_emoji_list</code></h3>
<p>Reads the account's kind-10030 emoji list and the sets it points to, for suggestions. Text only; MDK never publishes or edits kind 10030. Free with <code>marmot_user_emoji_list_free</code>.</p>
<h3 id="marmot_user_emoji_list_free"><code>marmot_user_emoji_list_free</code></h3>
<p>Frees a user emoji list, its sets and missing coordinates. NULL is safe.</p>
<p>&lt;/details&gt;</p>
<h2 id="account-relay-health">Account relay health</h2>
<h3 id="marmot_account_relay_health"><code>marmot_account_relay_health</code></h3>
<p>Write the account's relay health from its cached lists, the dial policy and this process's inbox checks: <code>rows</code>
(<code>roles</code>, <code>state</code>, <code>fault</code> read only when <code>has_fault</code>, <code>liveness</code>, <code>checked_at_unix</code> read only when
<code>has_checked_at_unix</code>, <code>checking</code>), <code>warnings</code> about invitations sent through the published inbox list, ordered from the most severe, <code>highest_severity</code> read only when
<code>has_highest_severity</code>, <code>inbox_list</code> and <code>falls_back_to_defaults</code>. A local read that never dials; the call blocks the
calling thread. Re-read on <code>MARMOT_EVENT_RELAY_HEALTH_CHANGED</code>. Keep a default case over the warning kind, fault,
action, role and state enums. Free the result with <code>marmot_account_relay_health_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotaccount_relay_health">Shared method and API guidance</a></p>
<h3 id="marmot_account_relay_health_free"><code>marmot_account_relay_health_free</code></h3>
<p>Deep-free a record returned by <code>marmot_account_relay_health</code>, including its rows, warnings, URLs, role and action arrays. NULL is a no-op.</p>
<h3 id="marmot_check_account_relays"><code>marmot_check_account_relays</code></h3>
<p>Ask the account's worker to check whether its inbox relays serve the account's inbox, then write the account's relay
health as it reads after the check. Each row gains <code>checked_at_unix</code> (read only when <code>has_checked_at_unix</code>) and
<code>checking</code>. The call blocks the calling thread for up to about 15 seconds, so keep it off the UI thread. While a check
of the account runs it returns <code>MARMOT_STATUS_RELAY_CHECK_RUNNING</code> at once; without a running account worker it fails
and dials nothing. A relay the policy refuses is never dialed; a check no relay answered changes nothing. Free the
result with <code>marmot_account_relay_health_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcheck_account_relays">Shared method and API guidance</a></p>
<h2 id="relay-liveness">Relay liveness</h2>
<h3 id="marmot_account_relay_liveness"><code>marmot_account_relay_liveness</code></h3>
<p>Read an account's configured relay states without dialing. <code>out</code> receives an owned list on success;
release it with <code>marmot_relay_liveness_list_free</code>. Unknown entries and optional attempt/error fields follow the
<a href="__MARMOT_BASE__docs/native-apps.html#relay-liveness">shared relay contract</a>. Inputs are borrowed.</p>
<h3 id="marmot_reconnect_relay"><code>marmot_reconnect_relay</code></h3>
<p>Dispatch through the running account worker; once handled, the dial wait is capped at five seconds.
Normal dial safety applies. The returned owned record may still report <code>Connecting</code>; free it with
<code>marmot_relay_liveness_free</code> and use the subscription for later outcomes. Inputs remain borrowed.</p>
<h3 id="marmot_relay_liveness_free"><code>marmot_relay_liveness_free</code></h3>
<p>Deep-free a record returned by <code>marmot_reconnect_relay</code>, including its URL and optional error string.
NULL is a no-op. Never free a record embedded in a list or borrowed by a callback separately.</p>
<h3 id="marmot_relay_liveness_list_free"><code>marmot_relay_liveness_list_free</code></h3>
<p>Deep-free a snapshot list and all its nested records and strings. NULL is a no-op.
Use only for owned getter, snapshot, or blocking-next results, never callback payloads.</p>
<h3 id="marmot_relay_liveness_subscription_clear_callback"><code>marmot_relay_liveness_subscription_clear_callback</code></h3>
<p>Request cancellation of the installed callback pump without closing the observer. The call does not wait for an
executing callback and does not guarantee a terminal callback. Keep <code>user_data</code> live until callbacks are quiescent.</p>
<h3 id="marmot_relay_liveness_subscription_cancel"><code>marmot_relay_liveness_subscription_cancel</code></h3>
<p>Close only this observer; pending and future reads return <code>MARMOT_STATUS_CLOSED</code>. The account's connections
remain unchanged. Free the handle separately after all concurrent calls have ended.</p>
<h3 id="marmot_relay_liveness_subscription_free"><code>marmot_relay_liveness_subscription_free</code></h3>
<p>Free the observer handle before freeing its client. NULL is a no-op. No calls may still be using the handle.
Callback cancellation does not wait for an already executing callback; its context must remain valid.</p>
<h3 id="marmot_relay_liveness_subscription_next"><code>marmot_relay_liveness_subscription_next</code></h3>
<p>Block for the next complete replacement list. Zero timeout waits indefinitely; a positive timeout is milliseconds.
Success returns an owned list to free with <code>marmot_relay_liveness_list_free</code>. Timeout, close, and mapped read errors
leave <code>out</code> NULL. A timed-out call consumes no update. Do not mix blocking reads with an installed callback.</p>
<h3 id="marmot_relay_liveness_subscription_set_callback"><code>marmot_relay_liveness_subscription_set_callback</code></h3>
<p>Install one callback pump instead of blocking reads. <code>MARMOT_STATUS_OK</code> accompanies a borrowed list valid only
during the callback; the pump deep-frees it afterward. Terminal NULL carries <code>MARMOT_STATUS_CLOSED</code> or a mapped
read-error status. Callbacks run on runtime workers. <code>user_data</code> must outlive every executing callback.</p>
<h3 id="marmot_relay_liveness_subscription_snapshot"><code>marmot_relay_liveness_subscription_snapshot</code></h3>
<p>Take the initial owned snapshot once; subsequent calls return owned empty lists. Free each result with
<code>marmot_relay_liveness_list_free</code>. Reading the initial snapshot does not consume a later update.</p>
<h3 id="marmot_subscribe_relay_liveness"><code>marmot_subscribe_relay_liveness</code></h3>
<p>Create an account-scoped relay observer. Take its initial snapshot, then use blocking <code>next</code> or install a callback
for complete replacement lists. Intermediate states may coalesce. Close the watch when it is no longer needed,
then free its handle before freeing the client. Client and account inputs remain borrowed.</p>
<h2 id="group-member-result-ownership">Group member result ownership</h2>
<h3 id="marmot_detailed_creation_free"><code>marmot_detailed_creation_free</code></h3>
<p>Free a detailed creation result, its optional created-group row, and all member outcomes. NULL is a no-op. Nested fields are borrowed from this root; do not free them separately.</p>
<h3 id="marmot_group_creation_free"><code>marmot_group_creation_free</code></h3>
<p>Free a creation result, its optional group id, and all member outcomes. Call this for successful all-unavailable results too. NULL is a no-op; nested fields must not be freed separately.</p>
<h3 id="marmot_group_invite_free"><code>marmot_group_invite_free</code></h3>
<p>Free a detailed invitation result, including its nested invitation, details, and management state. NULL is a no-op. Do not free the embedded invitation or any nested fields separately.</p>
<h3 id="marmot_invite_members_free"><code>marmot_invite_members_free</code></h3>
<p>Free an invitation result, its optional send summary, and all member outcomes. Call this even when <code>summary</code> is NULL. NULL is a no-op; nested fields must not be freed separately.</p>
<h3 id="marmot_invite_members_with_plan_free"><code>marmot_invite_members_with_plan_free</code></h3>
<p>Free a <code>MarmotInviteMembersWithPlanResult</code> returned by <code>marmot_invite_members_with_plan</code>, including its nested <code>invite</code> outcome and optional <code>plan</code>. Call this even when <code>invite.summary</code> or <code>plan</code> is NULL. NULL is a no-op; nested fields must not be freed separately.</p>
<p>&lt;details&gt;
&lt;summary&gt;Direct-follow availability&lt;/summary&gt;</p>
<h3 id="marmot_cancel_follow_availability"><code>marmot_cancel_follow_availability</code></h3>
<p>Cancel only the operation identified by the status <code>operation_id</code>. Writes <code>false</code> when that operation already finished or a newer one replaced it; committed per-target results remain readable. The call blocks the calling thread.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotcancel_follow_availability">Shared method and API guidance</a></p>
<h3 id="marmot_follow_availability_page"><code>marmot_follow_availability_page</code></h3>
<p>Read the selected account's direct follows from its encrypted cache without networking. Pass <code>next_cursor</code> as <code>after</code> for the next page; <code>limit</code> clamps to 1 through 100. <code>ready</code> describes a usable KeyPackage, not which app the account installed. Keep the blocking read off the UI thread and free the returned page.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotfollow_availability_page">Shared method and API guidance</a></p>
<h3 id="marmot_follow_availability_page_free"><code>marmot_follow_availability_page_free</code></h3>
<p>Free one availability page, including every embedded row and optional string. NULL is a no-op. Do not free embedded fields separately.</p>
<h3 id="marmot_follow_availability_refresh_status_free"><code>marmot_follow_availability_refresh_status_free</code></h3>
<p>Free one refresh status record. NULL is a no-op.</p>
<h3 id="marmot_follow_availability_status"><code>marmot_follow_availability_status</code></h3>
<p>Read current or last refresh progress without starting another refresh. Use its <code>operation_id</code> for operation-matched cancellation. Keep the blocking read off the UI thread and free the returned status.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotfollow_availability_status">Shared method and API guidance</a></p>
<h3 id="marmot_refresh_follow_availability"><code>marmot_refresh_follow_availability</code></h3>
<p>Refresh at most 100 direct follows with bounded relay work and persist each completed target. Page committed results while the call runs; concurrent callers share one refresh. The call blocks the calling thread. Free the returned status.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotrefresh_follow_availability">Shared method and API guidance</a></p>
<p>&lt;/details&gt;</p>
<p>&lt;details&gt;
&lt;summary&gt;Push v2 server KEM configuration&lt;/summary&gt;</p>
<h3 id="marmot_push_server_kem_config"><code>marmot_push_server_kem_config</code></h3>
<p>Read the stored <code>marmot-push-v2</code> authenticated server KEM configuration for <code>server_pubkey_hex</code>; writes NULL with <code>MARMOT_STATUS_OK</code> when unset. Free with <code>marmot_push_server_kem_config_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotpush_server_kem_config">Shared method and API guidance</a></p>
<h3 id="marmot_set_push_server_kem_public_key"><code>marmot_set_push_server_kem_public_key</code></h3>
<p>Persist or rotate an authenticated <code>1,216</code>-byte <code>MLKEM768-X25519</code> (<code>0x647a</code>) server KEM public key for <code>server_pubkey_hex</code> and retry pending push shares. Fails closed on invalid server public keys or malformed KEM lengths. Free with <code>marmot_push_server_kem_config_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotset_push_server_kem_public_key">Shared method and API guidance</a></p>
<h3 id="marmot_upsert_push_registration_v2"><code>marmot_upsert_push_registration_v2</code></h3>
<p>Register (or update) the account's native push token with an optional authenticated <code>marmot-push-v2</code> server KEM public key (<code>MLKEM768-X25519</code>, <code>1,216</code> bytes) and share it. Pass <code>server_kem_pk == NULL</code> with <code>server_kem_pk_len == 0</code> when omitting an inline KEM key. <code>platform</code> is a <code>MarmotPushPlatform</code> discriminant; out-of-range values are rejected with <code>MARMOT_STATUS_INVALID_ARGUMENT</code>. Free with <code>marmot_push_registration_sync_result_free</code>.</p>
<p><a href="__MARMOT_BASE__docs/native-api.html#marmotupsert_push_registration_v2">Shared method and API guidance</a></p>
<h3 id="marmot_push_server_kem_config_free"><code>marmot_push_server_kem_config_free</code></h3>
<p>Free a <code>MarmotPushServerKemConfig</code> value returned by this library, including its borrowed copy strings and <code>server_kem_pk</code> byte buffer. NULL is a no-op.</p>
<p>&lt;/details&gt;</p>
`,u={__name:"c-api.html",setup(h){return(l,o)=>{const a=i("DocumentationPage");return d(),r("div",null,[o[0]||(o[0]=t("h1",{id:"c-api",tabindex:"-1"},[t("a",{class:"header-anchor",href:"#c-api"},[t("span",null,"C API")])],-1)),n(a,{document:{repo:e(s),version:e(c),sourceUrl:e(_),html:e(m)}},null,8,["document"])])}}},f=JSON.parse('{"path":"/docs/c-api.html","title":"C API","lang":"en-US","frontmatter":{"title":"C API","description":"Look up Marmot’s C functions and types, including calling conventions, return values, and ownership requirements.","pageClass":"mm-docs","editLink":false,"sidebarDepth":0,"head":[["link",{"rel":"canonical","href":"https://marmot.build/docs/c-api.html"}],["link",{"rel":"describedby","href":"https://marmot.build/llms.txt"}],["meta",{"property":"og:type","content":"website"}],["meta",{"property":"og:site_name","content":"Marmot"}],["meta",{"property":"og:title","content":"C API | Marmot"}],["meta",{"property":"og:description","content":"Look up Marmot’s C functions and types, including calling conventions, return values, and ownership requirements."}],["meta",{"property":"og:url","content":"https://marmot.build/docs/c-api.html"}],["meta",{"property":"og:image","content":"https://marmot.build/images/share.png"}],["meta",{"property":"og:image:width","content":"1200"}],["meta",{"property":"og:image:height","content":"630"}],["meta",{"property":"og:image:alt","content":"Marmot wordmark and illustration"}],["meta",{"name":"twitter:card","content":"summary_large_image"}],["link",{"rel":"alternate","type":"text/markdown","href":"https://marmot.build/docs/c-api.md"}]]},"git":{"contributors":[{"name":"Vladimir Krstic","username":"","email":"hello@vladimir.design","commits":1},{"name":"erskingardner","username":"erskingardner","email":"202880+erskingardner@users.noreply.github.com","commits":1,"url":"https://github.com/erskingardner"}],"changelog":[{"hash":"0330b27fbdf24e99917ca75283be54594a9152e3","time":1794986838000,"email":"202880+erskingardner@users.noreply.github.com","author":"Jeff Gardner","message":"Add Marmot analytics and search discovery metadata"},{"hash":"c888f0667b4e8801123658fa88f21a9a1ee5c7b5","time":1794346037000,"email":"hello@vladimir.design","author":"Vladimir Krstic","message":"Refresh Marmot website and sync ecosystem content"}]},"filePathRelative":"docs/c-api.md"}');export{u as comp,f as data};
