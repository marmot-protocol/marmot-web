import{c as n,b as t,d as s,u as e,r,o as i}from"./app-D_AYFAek.js";const c="marmot-ts",l="0.10.0",p="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/getting-started.md",m=`<div id="getting-started" class="mm-source-title">Getting Started</div>
<p>This page walks through a complete Marmot flow with <code>MarmotClient</code>: set up a client, publish a key package, create a group, invite someone, exchange messages and join a group from an invite. For the terms used here, see <a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/guide/concepts.md">Concepts</a>.</p>
<h2 id="install">Install</h2>
<pre><code class="language-bash">npm install @internet-privacy/marmot-ts applesauce-core
</code></pre>
<pre><code class="language-bash">pnpm add @internet-privacy/marmot-ts applesauce-core
</code></pre>
<pre><code class="language-bash">yarn add @internet-privacy/marmot-ts applesauce-core
</code></pre>
<p>The examples import Nostr types from <code>applesauce-core</code>. marmot-ts depends on it already, but strict package managers such as pnpm only let your app import packages it lists itself, so add it alongside marmot-ts (use the same major version marmot-ts depends on).</p>
<h2 id="create-a-database">Create a database</h2>
<p>The client persists MLS group state, message history, key package private material and invites in a database you provide: one account database plus one database per group. The in-memory database is fine for trying things out:</p>
<pre><code class="language-typescript">import { memoryDatabase } from &quot;@internet-privacy/marmot-ts&quot;;

const database = memoryDatabase();
</code></pre>
<p>Production apps use a durable adapter such as <code>indexedDBDatabase()</code> from <code>@internet-privacy/marmot-ts/databases/indexeddb</code> or <code>sqliteDatabase()</code> from <code>@internet-privacy/marmot-ts/databases/sqlite</code>. See <a href="__MARMOT_BASE__docs/typescript-storage.html">Storage</a>.</p>
<h2 id="connect-to-relays">Connect to relays</h2>
<p>marmot-ts does not ship a relay client. You implement <code>NostrNetworkInterface</code> on top of the Nostr library you already use. Here <code>myPool</code> stands in for that library:</p>
<pre><code class="language-typescript">import { getInboxRelays } from &quot;@internet-privacy/marmot-ts&quot;;
import type { NostrNetworkInterface } from &quot;@internet-privacy/marmot-ts/client&quot;;

// Relays used to look up other users' relay lists
const lookupRelays = [&quot;wss://purplepag.es&quot;, &quot;wss://relay.example.com&quot;];

const network: NostrNetworkInterface = {
  // Resolve to { [relayUrl]: { from, ok, message? } }
  publish: (relays, event) =&gt; myPool.publish(relays, event),
  // Resolve a one-shot query to an array of events
  request: (relays, filters) =&gt; myPool.request(relays, filters),
  // Return a live subscription: { subscribe(observer) =&gt; { unsubscribe() } }
  subscription: (relays, filters) =&gt; myPool.subscription(relays, filters),
  // Where a user receives Welcomes (their newest kind 10050 list)
  async getUserInboxRelays(pubkey) {
    const lists = await myPool.request(lookupRelays, [
      { kinds: [10050], authors: [pubkey] },
    ]);
    const newest = lists.sort((a, b) =&gt; b.created_at - a.created_at)[0];
    return newest ? getInboxRelays(newest) : [];
  },
};
</code></pre>
<p>See <a href="__MARMOT_BASE__docs/typescript-network.html">Network</a> for complete Applesauce and nostr-tools adapters.</p>
<h2 id="create-the-client">Create the client</h2>
<p>The signer must support <code>signEvent</code> and <code>nip44</code> encryption (used to seal and open gift-wrapped invites). Each install also needs a <code>clientId</code>: 32 random bytes as lowercase hex, generated once, persisted and reused. It is the <code>d</code> slot of your key package event.</p>
<pre><code class="language-typescript">import { MarmotClient } from &quot;@internet-privacy/marmot-ts&quot;;

const toHex = (bytes: Uint8Array) =&gt;
  Array.from(bytes, (b) =&gt; b.toString(16).padStart(2, &quot;0&quot;)).join(&quot;&quot;);

let clientId = await settings.get(&quot;marmotClientId&quot;);
if (!clientId) {
  clientId = toHex(crypto.getRandomValues(new Uint8Array(32)));
  await settings.set(&quot;marmotClientId&quot;, clientId);
}

const client = new MarmotClient({
  signer, // applesauce EventSigner with nip44 support
  network,
  database,
  clientId,
});

const myPubkey = await client.signer.getPublicKey();
</code></pre>
<p><strong>warning</strong></p>
<p>Never derive <code>clientId</code> from a device name or identity key, and don't regenerate it on each start. The client rejects anything other than 64 lowercase hex characters.</p>
<h2 id="publish-relay-lists-and-a-key-package">Publish relay lists and a key package</h2>
<p>Peers fetch your key packages from your NIP-65 (kind 10002) <strong>write</strong> relays and deliver invites to your kind 10050 inbox relays. Publish both lists, then make sure an unused key package is published:</p>
<pre><code class="language-typescript">import {
  createInboxRelayListEvent,
  createNip65RelayListEvent,
} from &quot;@internet-privacy/marmot-ts&quot;;

const outboxRelays = [&quot;wss://relay.example.com&quot;];
const inboxRelays = [&quot;wss://inbox.example.com&quot;];

const nip65 = await client.signer.signEvent(
  createNip65RelayListEvent({ pubkey: myPubkey, relays: outboxRelays }),
);
const inbox = await client.signer.signEvent(
  createInboxRelayListEvent({ pubkey: myPubkey, relays: inboxRelays }),
);
await client.network.publish([...outboxRelays, ...lookupRelays], nip65);
await client.network.publish([...outboxRelays, ...lookupRelays], inbox);

// Idempotent: only publishes when no unused, current key package exists
await client.keyPackages.ensurePublished({
  relays: outboxRelays,
  client: &quot;my-chat-app&quot;,
});
</code></pre>
<h2 id="create-a-group">Create a group</h2>
<pre><code class="language-typescript">const group = await client.groups.create(&quot;Engineering Team&quot;, {
  description: &quot;Secure team communications&quot;,
  relays: [&quot;wss://relay.example.com&quot;],
});
</code></pre>
<p>You are the group's admin. A group created without invitees exists only locally until you invite someone or send a message.</p>
<h2 id="invite-a-member">Invite a member</h2>
<p>Fetch the invitee's key packages from their NIP-65 write relays, keep one this group can accept, and invite with it. After relays accept the commit, the client gift-wraps a Welcome to the invitee's inbox relays.</p>
<pre><code class="language-typescript">import { getNip65Relays } from &quot;@internet-privacy/marmot-ts&quot;;

const memberPubkey = &quot;&lt;64-char hex pubkey&gt;&quot;;

const [relayList] = (
  await client.network.request(lookupRelays, [
    { kinds: [10002], authors: [memberPubkey] },
  ])
).sort((a, b) =&gt; b.created_at - a.created_at);
const keyPackageRelays = relayList ? getNip65Relays(relayList, &quot;write&quot;) : [];

const candidates = await client.network.request(keyPackageRelays, [
  { kinds: [30443], authors: [memberPubkey] },
]);
const keyPackageEvent = candidates
  .sort((a, b) =&gt; b.created_at - a.created_at)
  .find((event) =&gt; group.evaluateKeyPackage(event).eligible);

if (keyPackageEvent) await client.groups.invite(group.id, keyPackageEvent);
</code></pre>
<p>See <a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/groups.md">Groups</a> for founding invitees, removals and other membership changes.</p>
<h2 id="send-a-message">Send a message</h2>
<pre><code class="language-typescript">import {
  createApplicationMessageIntent,
  createChatRumor,
} from &quot;@internet-privacy/marmot-ts/client&quot;;

const rumor = createChatRumor({ pubkey: myPubkey, content: &quot;Hello team!&quot; });
await client.groups.send(group.id, createApplicationMessageIntent(rumor));
</code></pre>
<h2 id="receive-messages">Receive messages</h2>
<p><code>connectAll()</code> makes every loaded group live: it backfills and subscribes each one, including groups created or joined later. To keep only some groups live, use <code>connect()</code> and <code>disconnect()</code> per group instead (<a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/groups.md#keep-groups-live">Groups</a>). Decrypted messages arrive as <code>applicationMessage</code> events:</p>
<pre><code class="language-typescript">import { deserializeApplicationData } from &quot;@internet-privacy/marmot-ts&quot;;

group.on(&quot;applicationMessage&quot;, (data) =&gt; {
  const message = deserializeApplicationData(data);
  console.log(\`\${message.pubkey}: \${message.content}\`);
});

// Start once at app startup; call client.groups.disconnectAll() on shutdown
client.groups.connectAll();
</code></pre>
<p>See <a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/messages.md">Messages</a> for custom message kinds and ingest results.</p>
<h2 id="join-a-group">Join a group</h2>
<p>Listen for gift-wrapped invites on your inbox relays and join from the decrypted Welcome. After joining, rotate your leaf key with <code>selfUpdate()</code> and replace the consumed key package so others can still invite you.</p>
<pre><code class="language-typescript">const inviteSync = await client.invites.listen(inboxRelays);

for await (const invites of client.watchInvites()) {
  for (const { invite, joinable } of invites) {
    if (!joinable) continue; // we no longer hold the key package it targets

    const preview = await client.previewWelcome(invite);
    console.log(\`Invited to \${preview.group?.name ?? &quot;a group&quot;}\`);

    const { group, replacementKeyPackage } = await client.joinGroupFromWelcome({
      welcomeRumor: invite,
    });
    await client.invites.markAsRead(invite.id);

    // Post-join: rotate leaf key material for forward secrecy
    await group.selfUpdate();

    // Joining replaces the consumed key package; publish one if that failed
    if (!replacementKeyPackage)
      await client.keyPackages.ensurePublished({ relays: outboxRelays });
  }
}
</code></pre>
<p>A real app should show the preview and let the user accept or decline rather than joining every invite automatically. See <a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/invites.md">Invites</a>.</p>
<h2 id="next-steps">Next steps</h2>
<ul>
<li><a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/guide/concepts.md">Concepts</a>: terms, module layering and event kinds</li>
<li><a href="__MARMOT_BASE__docs/typescript-storage.html">Storage</a> and <a href="__MARMOT_BASE__docs/typescript-network.html">Network</a>: production setup</li>
<li><a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/key-packages.md">Key packages</a>: publishing, rotating and purging</li>
<li><a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/groups.md">Groups</a>: membership, metadata and lifecycle</li>
<li><a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/invites.md">Invites</a>: previewing and joining</li>
<li><a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/messages.md">Messages</a>: sending, receiving and custom transports</li>
<li><a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/history.md">History</a>, <a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/media.md">Media</a> and <a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/group-images.md">Group images</a></li>
<li><a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/ui-frameworks.md">UI frameworks</a>: React, Svelte, Solid, Vue and vanilla JS</li>
<li><a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/best-practices.md">Production checklist</a></li>
<li><a href="https://marmot-protocol.github.io/marmot-ts/reference/index.html">API reference</a></li>
</ul>
`,h={__name:"typescript.html",setup(d){return(u,a)=>{const o=r("DocumentationPage");return i(),n("div",null,[a[0]||(a[0]=t("h1",{id:"typescript-quickstart",tabindex:"-1"},[t("a",{class:"header-anchor",href:"#typescript-quickstart"},[t("span",null,"TypeScript quickstart")])],-1)),s(o,{document:{repo:e(c),version:e(l),sourceUrl:e(p),html:e(m)}},null,8,["document"])])}}},y=JSON.parse('{"path":"/docs/typescript.html","title":"TypeScript quickstart","lang":"en-US","frontmatter":{"title":"TypeScript quickstart","description":"Install the Marmot TypeScript SDK, connect a client to Nostr, and start sending end-to-end encrypted group messages.","pageClass":"mm-docs","editLink":false,"sidebarDepth":0,"head":[["link",{"rel":"canonical","href":"https://marmot.build/docs/typescript.html"}],["link",{"rel":"describedby","href":"https://marmot.build/llms.txt"}],["meta",{"property":"og:type","content":"website"}],["meta",{"property":"og:site_name","content":"Marmot"}],["meta",{"property":"og:title","content":"TypeScript quickstart | Marmot"}],["meta",{"property":"og:description","content":"Install the Marmot TypeScript SDK, connect a client to Nostr, and start sending end-to-end encrypted group messages."}],["meta",{"property":"og:url","content":"https://marmot.build/docs/typescript.html"}],["meta",{"property":"og:image","content":"https://marmot.build/images/share.png"}],["meta",{"property":"og:image:width","content":"1200"}],["meta",{"property":"og:image:height","content":"630"}],["meta",{"property":"og:image:alt","content":"Marmot wordmark and illustration"}],["meta",{"name":"twitter:card","content":"summary_large_image"}],["link",{"rel":"alternate","type":"text/markdown","href":"https://marmot.build/docs/typescript.md"}]]},"git":{"contributors":[{"name":"Vladimir Krstic","username":"","email":"hello@vladimir.design","commits":1},{"name":"erskingardner","username":"erskingardner","email":"202880+erskingardner@users.noreply.github.com","commits":1,"url":"https://github.com/erskingardner"}],"changelog":[{"hash":"0330b27fbdf24e99917ca75283be54594a9152e3","time":1794986838000,"email":"202880+erskingardner@users.noreply.github.com","author":"Jeff Gardner","message":"Add Marmot analytics and search discovery metadata"},{"hash":"c888f0667b4e8801123658fa88f21a9a1ee5c7b5","time":1794346037000,"email":"hello@vladimir.design","author":"Vladimir Krstic","message":"Refresh Marmot website and sync ecosystem content"}]},"filePathRelative":"docs/typescript.md"}');export{h as comp,y as data};
