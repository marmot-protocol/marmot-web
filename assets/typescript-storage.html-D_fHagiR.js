import{c as r,b as t,d as s,u as e,r as n,o as d}from"./app-D_AYFAek.js";const i="marmot-ts",c="0.10.0",l="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/storage.md",p=`<div id="storage" class="mm-source-title">Storage</div>
<p><code>MarmotClient</code> persists everything through one <code>database</code> option: an <strong>account database</strong> plus <strong>one database per group</strong>. Each is a small set of typed tables with named, index-backed queries, so a real database (IndexedDB, SQLite) does the indexing instead of the library scanning keys in memory.</p>
<pre><code class="language-typescript">import { MarmotClient } from &quot;@internet-privacy/marmot-ts&quot;;
import { indexedDBDatabase } from &quot;@internet-privacy/marmot-ts/databases/indexeddb&quot;;

const client = new MarmotClient({
  signer,
  network,
  database: indexedDBDatabase({ prefix: \`marmot:\${pubkey}\` }),
});
</code></pre>
<h2 id="what-lives-where">What lives where</h2>
<table class="mm-responsive-table" role="table">
<thead role="rowgroup">
<tr role="row">
<th scope="col" role="columnheader">Database</th>
<th scope="col" role="columnheader">Tables</th>
<th scope="col" role="columnheader">Holds</th>
</tr>
</thead>
<tbody role="rowgroup">
<tr role="row">
<td data-label="Database" role="cell">Account</td>
<td data-label="Tables" role="cell"><code>keyPackages</code>, <code>invites</code>, <code>groups</code>, <code>intents</code></td>
<td data-label="Holds" role="cell">Your key packages (<strong>including private keys</strong>), received invites and seen gift wraps, the list of groups, and in-progress operations that span databases</td>
</tr>
<tr role="row">
<td data-label="Database" role="cell">Group (one per group)</td>
<td data-label="Tables" role="cell"><code>group</code>, <code>history</code>, <code>disbandCandidates</code>, <code>publication</code>, <code>wrappers</code>, <code>effects</code>, <code>backfill</code>, <code>messages</code>, <code>deliveries</code></td>
<td data-label="Holds" role="cell">The group's MLS state and lifecycle records; its <a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/fork-history.md">fork-history tree</a> as one <code>history</code> row per state, whose node fields (<code>history.nodes()</code>) all load when the group opens and whose MLS material (<code>history.get()</code>) is read on demand; disband commits under review; a commit awaiting publication; processed transport events; decrypted messages, and how each message was delivered (epoch, state, transport event)</td>
</tr>
</tbody>
</table>
<p>Destroying or leaving a group drops its whole database. Values contain MLS secrets and private keys: protect storage the way you would protect a signing key.</p>
<h2 id="built-in-adapters">Built-in adapters</h2>
<table class="mm-responsive-table" role="table">
<thead role="rowgroup">
<tr role="row">
<th scope="col" role="columnheader">Adapter</th>
<th scope="col" role="columnheader">Import</th>
<th scope="col" role="columnheader">Use for</th>
</tr>
</thead>
<tbody role="rowgroup">
<tr role="row">
<td data-label="Adapter" role="cell"><code>memoryDatabase()</code></td>
<td data-label="Import" role="cell"><code>@internet-privacy/marmot-ts</code></td>
<td data-label="Use for" role="cell">Tests, demos and throwaway sessions. Everything is lost on exit.</td>
</tr>
<tr role="row">
<td data-label="Adapter" role="cell"><code>indexedDBDatabase(options?)</code></td>
<td data-label="Import" role="cell"><code>@internet-privacy/marmot-ts/databases/indexeddb</code></td>
<td data-label="Use for" role="cell">Browsers and workers: one IndexedDB database per group</td>
</tr>
<tr role="row">
<td data-label="Adapter" role="cell"><code>sqliteDatabase(connection)</code></td>
<td data-label="Import" role="cell"><code>@internet-privacy/marmot-ts/databases/sqlite</code></td>
<td data-label="Use for" role="cell">Node, Bun, Deno, React Native: any SQLite driver</td>
</tr>
</tbody>
</table>
<p>Each adapter is its own entry point, so an app bundles only the one it imports.</p>
<h3 id="indexeddb">IndexedDB</h3>
<pre><code class="language-typescript">const database = indexedDBDatabase({ prefix: \`marmot:\${pubkey}\` });
</code></pre>
<p>The account lives in <code>&lt;prefix&gt;:account</code> and each group in <code>&lt;prefix&gt;:group:&lt;groupId&gt;</code>. Use one prefix per account.</p>
<h3 id="sqlite">SQLite</h3>
<p><code>sqliteDatabase</code> takes any object with an <code>execute(sql, params)</code> method that returns result rows as plain objects. For example with <code>bun:sqlite</code>:</p>
<pre><code class="language-typescript">import { Database } from &quot;bun:sqlite&quot;;
import { sqliteDatabase } from &quot;@internet-privacy/marmot-ts/databases/sqlite&quot;;

const db = new Database(&quot;marmot.sqlite&quot;);
db.exec(&quot;PRAGMA journal_mode = WAL&quot;);
const database = sqliteDatabase({
  execute: (sql, params = []) =&gt; db.query(sql).all(...(params as any[])),
});
</code></pre>
<p>All groups share the connection; each group's rows carry its id, and indexes cover message time, kind, author and tags. Give each account its own file (or a distinct <code>tablePrefix</code>) and dedicate the connection to the adapter.</p>
<h2 id="querying-messages">Querying messages</h2>
<p>Messages are rows in the group's <code>messages</code> table, indexed by <code>kind</code>, <code>pubkey</code>, <code>createdAt</code> and single-letter tags. <code>group.store</code> reads them through applesauce (see <a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/history.md">Message store</a>), and you can query the table directly with any Nostr filter: NIP-01 fields and <code>#</code> tags, NIP-91 <code>&amp;</code> tags (every value required) and NIP-50 <code>search</code> (a case-insensitive substring of the content). Results are newest first and truncated to <code>limit</code>:</p>
<pre><code class="language-typescript">const db = group.database;
const replies = await db.messages.query({
  kinds: [9],
  &quot;#e&quot;: [parentId],
  limit: 50,
});
const deliveries = await db.deliveries.byRumor(replies[0].id);
</code></pre>
<p>Each <code>deliveries</code> row records how a message arrived: the epoch it decrypted at and the fork-history state it belongs to. When a fork switch abandons the branch it arrived on, its delivery and (if it was the last one) the message are removed in the same transaction. Group message expiration also limits visibility; <code>messages.query()</code> excludes expired rows before applying its limit.</p>
<h2 id="inspecting-tables">Inspecting tables</h2>
<p>Built-in adapters provide optional <code>all()</code> methods on every table and
<code>database.groups.list()</code> to discover stored group databases, including groups
absent from the account registry. Custom adapters may omit these diagnostic
capabilities; check for them before calling. An unsupported enumeration is not
an empty table.</p>
<pre><code class="language-typescript">const database = client.database;
if (database.groups.list) {
  for (const id of await database.groups.list()) {
    const group = await database.groups.open(id);
    try {
      if (group.wrappers.all) {
        console.log(await group.wrappers.all());
      }
    } finally {
      await group.close();
    }
  }
}
</code></pre>
<p><code>all()</code> returns independent row copies in primary-key order, unlike the
time-ordered <code>messages.query()</code>. These reads load entire tables and can expose
private keys and plaintext. Protect inspection output accordingly. Reads of
different tables are not an atomic whole-database snapshot.</p>
<p><code>groups.list()</code> does not create databases and may omit empty ones. When it is
unavailable, account group records and pending intents can identify known groups,
but cannot discover unregistered storage. The demos app's <strong>Inspect database</strong>
modal uses only this public API.</p>
<h2 id="transactions">Transactions</h2>
<p>Every change the client makes to a group — new MLS state, fork-history nodes, the processed transport event, new or retracted messages — commits in <strong>one group transaction</strong>. After a crash either all of it is durable or none of it is, so a message is never shown without the state that produced it, and an event is never applied twice.</p>
<p>Operations that touch both the account and a group database (creating, joining and destroying a group) write an <code>intents</code> row first and are finished or undone the next time the client starts.</p>
<h2 id="encryption-at-rest">Encryption at rest</h2>
<p>The adapters store values as given. Encrypt at the storage layer when the threat model requires it: SQLCipher or an encrypted file system for SQLite, an encrypted volume or a wrapper around IndexedDB in the browser. Index columns (message kinds, authors, timestamps and tags; epochs; invite states) must stay readable by the database to be indexed.</p>
<p>Group databases also keep <code>mediaSecrets</code> (the encrypted-media exporter secret of each state a stored attachment was sent in, overwritten and deleted with the last message that needs it) and <code>mediaSecretRefs</code>. Downloaded files are not in the database: they live in the separate <a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/media.md#cache-downloaded-media">media cache</a> (<code>mediaCache</code>), which holds decrypted files and should be protected like the database, or wrapped with <code>encryptedMediaCache</code>.</p>
<p>The SQLite adapter turns on <code>PRAGMA secure_delete</code>, so deleted rows, including expired messages and retired media secrets, are overwritten on disk.</p>
<h2 id="write-your-own-adapter">Write your own adapter</h2>
<p>Implement <code>MarmotDatabase</code> from <code>@internet-privacy/marmot-ts</code>:</p>
<pre><code class="language-typescript">interface MarmotDatabase {
  account: MarmotAccountDatabase;
  groups: {
    open(groupId: string): Promise&lt;MarmotGroupDatabase&gt;;
    drop(groupId: string): Promise&lt;void&gt;;
  };
}
</code></pre>
<p>Requirements:</p>
<ul>
<li><code>transaction(fn)</code> is <strong>all-or-nothing</strong> across every table and resolves only once durable. Reads inside <code>fn</code> see its own writes.</li>
<li><code>fn</code> only awaits the transaction's own methods: the library prepares every value before the transaction opens, which keeps IndexedDB transactions alive.</li>
<li>Reads outside a transaction see committed data.</li>
<li>Index the columns each query names: <code>wrappers.deleteBelow</code> by <code>epoch</code>, <code>messages.query</code> by time, kind, author and tags, <code>deliveries.byRumor</code> / <code>countByRumor</code> by <code>rumorId</code>, <code>deliveries.withEvidence</code> (rows that still hold <code>evidence</code>), and <code>invites.byState</code> / <code>byRumor</code>.</li>
<li><code>messages.query(filter)</code> answers one Nostr filter. <code>compileMessageFilter</code> and <code>matchesMessage</code> (from <code>@internet-privacy/marmot-ts/client</code>) define the matching rules, <code>indexTags</code> the tag keys to index, and <code>selectMessages</code> answers a filter over rows you have loaded, for clauses your store cannot index.</li>
<li>For group message expiration, persist optional <code>expiresAt</code> values as exact Unix seconds. Implement <code>due(now)</code> and <code>nextExpiry()</code> on the message and delivery tables, including their transaction views. Compare deadlines numerically: the decimal string <code>&quot;100&quot;</code> expires after <code>&quot;99&quot;</code>. A deadline equal to <code>now</code> is already due.</li>
<li>Persist <code>messageRetention</code> with the same transaction as the accepted rumor. Its entry records the original deadline (or <code>null</code> for no timer) without storing the body, so redelivery of the same rumor ID cannot extend or reverse expiry.</li>
<li><code>deliveries.withWitness()</code> returns ciphertext-only rows retained for fork resolution after their plaintext expires. Exclude those rows from <code>countByRumor()</code>; they do not support displaying the message. Use transaction <code>allForCleanup()</code> when removing all messages or deliveries, including hidden rows.</li>
<li>Store <code>mediaSecrets</code> and <code>mediaSecretRefs</code> rows and the group record's <code>mediaSecretsRetiredThroughEpoch</code> and <code>mediaSecretsBackfilled</code> fields as given; the client uses them to keep each attachment's key for exactly as long as its message.</li>
<li><code>history.nodes()</code> returns only each row's node fields, so a group opens without reading MLS snapshots. If your store cannot read part of a record, keep the node fields and the MLS material apart (the IndexedDB adapter uses two object stores), write and delete both halves together, and throw from <code>history.get</code> if only one half is found.</li>
<li>Store <code>Uint8Array</code> fields byte for byte. They are always top-level row fields (MLS states, messages and key packages), so each can have its own binary column; nested objects (Nostr events, tag lists, small lifecycle records) never contain bytes and can be stored as plain JSON.</li>
<li>One <code>MarmotDatabase</code> holds one account. Run only one <code>MarmotClient</code> at a time over it.</li>
</ul>
<p>The IndexedDB and SQLite adapters in <code>src/databases</code> are complete reference implementations, and both pass the same conformance suite as the in-memory database.</p>
<h2 id="upgrading-from-v09">Upgrading from v0.9</h2>
<p><code>migrateV09Database()</code> from <code>@internet-privacy/marmot-ts/databases/migrate-v0.9</code> copies the v0.9 key-value stores into any <code>MarmotDatabase</code>. See <a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/migrating-from-v0.9.md">Migrating from v0.9</a>.</p>
<h2 id="next-steps">Next steps</h2>
<ul>
<li><a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/history.md">History</a>: reading decrypted messages</li>
<li><a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/multi-account.md">Multi-account</a>: isolated storage for each account</li>
<li><a href="__MARMOT_BASE__docs/typescript-network.html">Network</a>: the other adapter <code>MarmotClient</code> needs</li>
</ul>
`,g={__name:"typescript-storage.html",setup(m){return(h,o)=>{const a=n("DocumentationPage");return d(),r("div",null,[o[0]||(o[0]=t("h1",{id:"typescript-storage",tabindex:"-1"},[t("a",{class:"header-anchor",href:"#typescript-storage"},[t("span",null,"TypeScript storage")])],-1)),s(a,{document:{repo:e(i),version:e(c),sourceUrl:e(l),html:e(p)}},null,8,["document"])])}}},b=JSON.parse('{"path":"/docs/typescript-storage.html","title":"TypeScript storage","lang":"en-US","frontmatter":{"title":"TypeScript storage","description":"Choose and configure Marmot TypeScript storage for browser or server applications, including how to plug in custom storage.","pageClass":"mm-docs","editLink":false,"sidebarDepth":0,"head":[["link",{"rel":"canonical","href":"https://marmot.build/docs/typescript-storage.html"}],["link",{"rel":"describedby","href":"https://marmot.build/llms.txt"}],["meta",{"property":"og:type","content":"website"}],["meta",{"property":"og:site_name","content":"Marmot"}],["meta",{"property":"og:title","content":"TypeScript storage | Marmot"}],["meta",{"property":"og:description","content":"Choose and configure Marmot TypeScript storage for browser or server applications, including how to plug in custom storage."}],["meta",{"property":"og:url","content":"https://marmot.build/docs/typescript-storage.html"}],["meta",{"property":"og:image","content":"https://marmot.build/images/share.png"}],["meta",{"property":"og:image:width","content":"1200"}],["meta",{"property":"og:image:height","content":"630"}],["meta",{"property":"og:image:alt","content":"Marmot wordmark and illustration"}],["meta",{"name":"twitter:card","content":"summary_large_image"}],["link",{"rel":"alternate","type":"text/markdown","href":"https://marmot.build/docs/typescript-storage.md"}]]},"git":{"contributors":[{"name":"Vladimir Krstic","username":"","email":"hello@vladimir.design","commits":1},{"name":"erskingardner","username":"erskingardner","email":"202880+erskingardner@users.noreply.github.com","commits":1,"url":"https://github.com/erskingardner"}],"changelog":[{"hash":"0330b27fbdf24e99917ca75283be54594a9152e3","time":1794986838000,"email":"202880+erskingardner@users.noreply.github.com","author":"Jeff Gardner","message":"Add Marmot analytics and search discovery metadata"},{"hash":"c888f0667b4e8801123658fa88f21a9a1ee5c7b5","time":1794346037000,"email":"hello@vladimir.design","author":"Vladimir Krstic","message":"Refresh Marmot website and sync ecosystem content"}]},"filePathRelative":"docs/typescript-storage.md"}');export{g as comp,b as data};
