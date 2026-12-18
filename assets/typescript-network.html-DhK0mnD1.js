import{c as n,b as t,d as s,u as e,r as a,o as i}from"./app-D_AYFAek.js";const l="marmot-ts",c="0.10.0",p="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/network.md",d=`<div id="network-interface" class="mm-source-title">Network interface</div>
<p>Marmot never opens relay connections itself. You give <code>MarmotClient</code> a <code>NostrNetworkInterface</code> adapter over your relay library, and every manager and group uses it to publish, fetch and subscribe.</p>
<h2 id="the-contract">The contract</h2>
<pre><code class="language-typescript">import type {
  NostrNetworkInterface,
  BackfillOptions,
  BackfillResult,
  PublishResponse,
  Subscribable,
} from &quot;@internet-privacy/marmot-ts/client&quot;;

interface NostrNetworkInterface {
  publish(
    relays: string[],
    event: NostrEvent,
  ): Promise&lt;Record&lt;string, PublishResponse&gt;&gt;;
  request(relays: string[], filters: Filter | Filter[]): Promise&lt;NostrEvent[]&gt;;
  backfill?(
    relays: string[],
    filter: Filter,
    options?: BackfillOptions,
  ): Promise&lt;BackfillResult&gt;;
  subscription(
    relays: string[],
    filters: Filter | Filter[],
  ): Subscribable&lt;NostrEvent&gt;;
  getUserInboxRelays(pubkey: string): Promise&lt;string[]&gt;;
}
</code></pre>
<p><code>NostrEvent</code> and <code>Filter</code> are applesauce's types; nostr-tools' <code>Event</code> and <code>Filter</code> are structurally compatible. <code>Subscribable</code> is anything with <code>subscribe(observer)</code> returning <code>{ unsubscribe() }</code>, so RxJS observables fit directly.</p>
<p>The rules that matter:</p>
<ul>
<li><strong><code>publish</code></strong> returns one <code>PublishResponse</code> (<code>{ from, ok, message? }</code>) per relay, keyed by relay URL. Report failures as <code>ok: false</code> rather than throwing. Set <code>uncertain: true</code> when a transport error means the relay might still have accepted the event.</li>
<li><strong><code>request</code></strong> is a one-shot query that resolves after EOSE. <strong>Reject</strong> when the relay errors, closes the request or times out. Group backfill treats a resolved empty array as &quot;this relay has nothing more&quot; and moves its cursor past that window. If you swallow errors and return <code>[]</code>, history is silently skipped.</li>
<li><strong><code>backfill</code></strong> optionally owns exhaustive history retrieval. Use negentropy, pagination or another strategy, and report completeness for each relay. When absent, Marmot retains its paginated <code>request</code> fallback.</li>
<li><strong><code>subscription</code></strong> emits one event per <code>next</code> for as long as the caller stays subscribed. It carries live group traffic (kind 445) and incoming invites (kind 1059). Error or complete it when the relay closes it: a live group then backfills and resubscribes after a few seconds.</li>
<li><strong><code>getUserInboxRelays</code></strong> returns the relays from the user's kind 10050 inbox list, which is where Welcomes are delivered. If it <strong>throws</strong>, the client falls back to the group's relays. If it <strong>returns <code>[]</code></strong>, Welcome delivery to that user fails. Return <code>[]</code> only when you know the user has no inbox list, and throw when the lookup itself failed.</li>
</ul>
<p><strong>A relay ack is not delivery</strong></p>
<p><code>ok: true</code> means a relay accepted the event, not that the recipient received it. An invite sent to fallback relays is only received if the recipient also listens there. Check <code>group.snapshot.pendingWelcomes</code> for invites that are still undelivered (see <a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/groups.md">Groups</a>).</p>
<h2 id="wire-up-applesauce-v7">Wire up Applesauce (v7)</h2>
<p><code>applesauce-relay</code>'s <code>RelayPool</code> covers most of the contract. The main work is converting its responses:</p>
<pre><code class="language-typescript">import { RelayPool } from &quot;applesauce-relay&quot;;
import { lastValueFrom, toArray } from &quot;rxjs&quot;;
import { getInboxRelays } from &quot;@internet-privacy/marmot-ts&quot;;
import type {
  NostrNetworkInterface,
  PublishResponse,
} from &quot;@internet-privacy/marmot-ts/client&quot;;

const pool = new RelayPool();
const LOOKUP_RELAYS = [&quot;wss://purplepag.es&quot;, &quot;wss://relay.damus.io&quot;];

export const network: NostrNetworkInterface = {
  async publish(relays, event) {
    const responses = await pool.publish(relays, event);
    const out: Record&lt;string, PublishResponse&gt; = {};
    for (const { from, ok, message } of responses)
      out[from] = { from, ok, message };
    return out;
  },

  // Errors propagate, so a failed relay rejects instead of returning [].
  request(relays, filters) {
    return lastValueFrom(pool.request(relays, filters).pipe(toArray()));
  },

  subscription(relays, filters) {
    return pool.subscription(relays, filters);
  },

  async getUserInboxRelays(pubkey) {
    const events = await lastValueFrom(
      pool
        .request(LOOKUP_RELAYS, { kinds: [10050], authors: [pubkey] })
        .pipe(toArray()),
    );
    const latest = events.sort((a, b) =&gt; b.created_at - a.created_at)[0];
    return latest ? getInboxRelays(latest) : [];
  },
};
</code></pre>
<p>For relays that require NIP-42 authentication, pass an <code>onAuthRequired</code> handler as the options argument to <code>publish</code>, <code>request</code> and <code>subscription</code>. The handler should call <code>relay.authenticate(signer)</code>. AUTH is only signed after a relay refuses an operation with <code>auth-required</code>, and signing it reveals the account's pubkey to that relay.</p>
<p>The <a href="https://github.com/marmot-protocol/marmot-ts/blob/master/tui/src/helpers/relay-pool.ts">terminal chat app's adapter</a> is a complete reference: it adds sync-loader backfill, per-relay publish handling, AUTH, default relays and shutdown. When the app shuts down, unsubscribe your live subscriptions and close the pool.</p>
<h2 id="exhaustive-backfill">Exhaustive backfill</h2>
<p>Implement <code>backfill</code> to replace Marmot's pagination without changing its validation, MLS ingestion or durable cursor handling:</p>
<pre><code class="language-typescript">interface BackfillOptions {
  signal?: AbortSignal;
}

interface BackfillResult {
  events: NostrEvent[];
  relays: RelayBackfillResult[];
}

type RelayBackfillResult = {
  relay: string;
  eventIds: string[];
} &amp; (
  | { status: &quot;complete&quot; }
  | { status: &quot;incomplete&quot;; reason?: string }
  | { status: &quot;failed&quot;; error?: unknown }
  | { status: &quot;skipped&quot;; reason?: string }
);
</code></pre>
<ul>
<li>Return an outcome for every requested relay, using the exact requested URL. <code>eventIds</code> identifies returned events retrieved from, or confirmed present on, that relay.</li>
<li>Report <code>complete</code> only after exhausting the filter's range. A timeout, skipped relay, truncated timestamp boundary or ended stream is not proof of completeness. Partial failures should preserve events retrieved successfully.</li>
<li>Include relevant cached events used during reconciliation: being in your cache does not mean Marmot durably ingested them. Deduplicate only verified copies so an invalid event cannot hide a genuine copy.</li>
<li>Stop underlying requests and reject on abort. Treat <code>filter.limit</code> as a page-size hint, not a total history cap.</li>
</ul>
<p>Marmot currently calls this once per relay with that relay's <code>since</code> range, merges the results, verifies and ingests the backlog, then advances safe cursors for completed relays. Missing provenance or out-of-range responses do not advance cursors. Incomplete relays are retried on later connects. Authentication, page sizes, concurrency and retry policy belong to the adapter; <code>backfillPageSize</code> and <code>backfillMaxPages</code> configure only the legacy fallback. <code>fetchPagedBackfill</code> is also exported from the client entrypoint for adapters that want to reuse that implementation; it returns its richer pagination-specific result rather than <code>BackfillResult</code>.</p>
<p>The example's <a href="https://github.com/marmot-protocol/marmot-ts/blob/master/tui/src/helpers/sync-backfill.ts">sync adapter</a> uses Applesauce's <code>createSyncLoader</code>: NIP-77 when supported, paginated requests otherwise. It reads per-relay terminal states instead of treating <code>status.done</code> as success. Fresh stores per relay/run prevent cached-but-uningested events from disappearing on retry; these stores are temporary ciphertext inventories, separate from the UI's discovery store.</p>
<p>Applesauce's current request fallback steps past the oldest timestamp of each page and can miss other events in that second. The example therefore reports <code>incomplete</code> if a request page is full or the relay's cap is unknown, even when the loader reports completion. Retrieved events are still ingested, but the cursor stays put. Successful NIP-77 runs and short request pages under a known cap can establish completeness.</p>
<p>Reconciliation still honors the requested <code>since</code> boundary. This change preserves Marmot's cursor-and-overlap policy; unlike MDK's route-local retention-window reconciliation, it does not introduce a separate full-history repair policy for older, backdated events (see MDK's <code>docs/marmot-architecture/relay-delivery-telemetry.md</code>, “Backfill and reconciliation”).</p>
<h2 id="wire-up-nostr-tools">Wire up nostr-tools</h2>
<pre><code class="language-typescript">import { SimplePool } from &quot;nostr-tools/pool&quot;;
import { getInboxRelays } from &quot;@internet-privacy/marmot-ts&quot;;
import type {
  NostrNetworkInterface,
  PublishResponse,
} from &quot;@internet-privacy/marmot-ts/client&quot;;

const pool = new SimplePool();
const LOOKUP_RELAYS = [&quot;wss://purplepag.es&quot;, &quot;wss://relay.damus.io&quot;];

export const network: NostrNetworkInterface = {
  async publish(relays, event) {
    const settled = await Promise.allSettled(pool.publish(relays, event));
    const out: Record&lt;string, PublishResponse&gt; = {};
    settled.forEach((result, i) =&gt; {
      const from = relays[i];
      // SimplePool resolves connection errors as &quot;connection failure: ...&quot;
      const message =
        result.status === &quot;fulfilled&quot; ? result.value : String(result.reason);
      const ok =
        result.status === &quot;fulfilled&quot; &amp;&amp;
        !message.startsWith(&quot;connection failure:&quot;);
      out[from] = { from, ok, message: message || undefined };
    });
    return out;
  },

  async request(relays, filters) {
    const list = Array.isArray(filters) ? filters : [filters];
    const results = await Promise.all(
      list.map((f) =&gt; pool.querySync(relays, f)),
    );
    const byId = new Map(results.flat().map((e) =&gt; [e.id, e]));
    return [...byId.values()];
  },

  subscription(relays, filters) {
    const list = Array.isArray(filters) ? filters : [filters];
    return {
      subscribe(observer) {
        const subs = list.map((f) =&gt;
          pool.subscribe(relays, f, {
            onevent: (event) =&gt; observer.next?.(event),
          }),
        );
        return { unsubscribe: () =&gt; subs.forEach((s) =&gt; s.close()) };
      },
    };
  },

  async getUserInboxRelays(pubkey) {
    const event = await pool.get(LOOKUP_RELAYS, {
      kinds: [10050],
      authors: [pubkey],
    });
    return event ? getInboxRelays(event) : [];
  },
};
</code></pre>
<p><code>querySync</code> resolves on EOSE or timeout and does not report relay errors. If complete history matters to you, use a request path that can reject.</p>
<h2 id="next-steps">Next steps</h2>
<ul>
<li><a href="__MARMOT_BASE__docs/typescript-storage.html">Storage</a>: the other adapter <code>MarmotClient</code> needs</li>
<li><a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/messages.md">Messages</a>: <code>connect()</code> and <code>connectAll()</code> use backfill and subscriptions to keep live groups in sync</li>
<li><a href="https://github.com/marmot-protocol/marmot-ts/blob/000879ef66cef102af6c689d3e93ad31bcb06350/docs/client/key-packages.md">Key packages</a>: NIP-65 write relays and kind 10050 inbox relay helpers</li>
</ul>
`,y={__name:"typescript-network.html",setup(u){return(m,r)=>{const o=a("DocumentationPage");return i(),n("div",null,[r[0]||(r[0]=t("h1",{id:"typescript-networking",tabindex:"-1"},[t("a",{class:"header-anchor",href:"#typescript-networking"},[t("span",null,"TypeScript networking")])],-1)),s(o,{document:{repo:e(l),version:e(c),sourceUrl:e(p),html:e(d)}},null,8,["document"])])}}},g=JSON.parse('{"path":"/docs/typescript-network.html","title":"TypeScript networking","lang":"en-US","frontmatter":{"title":"TypeScript networking","description":"Connect Marmot TypeScript clients to Nostr relays and configure the transport for sending and receiving group events.","pageClass":"mm-docs","editLink":false,"sidebarDepth":0,"head":[["link",{"rel":"canonical","href":"https://marmot.build/docs/typescript-network.html"}],["link",{"rel":"describedby","href":"https://marmot.build/llms.txt"}],["meta",{"property":"og:type","content":"website"}],["meta",{"property":"og:site_name","content":"Marmot"}],["meta",{"property":"og:title","content":"TypeScript networking | Marmot"}],["meta",{"property":"og:description","content":"Connect Marmot TypeScript clients to Nostr relays and configure the transport for sending and receiving group events."}],["meta",{"property":"og:url","content":"https://marmot.build/docs/typescript-network.html"}],["meta",{"property":"og:image","content":"https://marmot.build/images/share.png"}],["meta",{"property":"og:image:width","content":"1200"}],["meta",{"property":"og:image:height","content":"630"}],["meta",{"property":"og:image:alt","content":"Marmot wordmark and illustration"}],["meta",{"name":"twitter:card","content":"summary_large_image"}],["link",{"rel":"alternate","type":"text/markdown","href":"https://marmot.build/docs/typescript-network.md"}]]},"git":{"contributors":[{"name":"Vladimir Krstic","username":"","email":"hello@vladimir.design","commits":1},{"name":"erskingardner","username":"erskingardner","email":"202880+erskingardner@users.noreply.github.com","commits":1,"url":"https://github.com/erskingardner"}],"changelog":[{"hash":"0330b27fbdf24e99917ca75283be54594a9152e3","time":1794986838000,"email":"202880+erskingardner@users.noreply.github.com","author":"Jeff Gardner","message":"Add Marmot analytics and search discovery metadata"},{"hash":"c888f0667b4e8801123658fa88f21a9a1ee5c7b5","time":1794346037000,"email":"hello@vladimir.design","author":"Vladimir Krstic","message":"Refresh Marmot website and sync ecosystem content"}]},"filePathRelative":"docs/typescript-network.md"}');export{y as comp,g as data};
