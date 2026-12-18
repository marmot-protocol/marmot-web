import{c as s,b as t,d as n,u as e,r,o as i}from"./app-D_AYFAek.js";const d="marmot-agents",m="0.1.0",c="https://github.com/marmot-protocol/marmot-agents/blob/f4ab65bd1e533b2e50ca43751fda0ed3236be283/docs/using.md",l=`<div id="using-your-agent" class="mm-source-title">Using your agent</div>
<p>How to work with an agent from White Noise once it is installed (<a href="https://github.com/marmot-protocol/marmot-agents/blob/f4ab65bd1e533b2e50ca43751fda0ed3236be283/README.md#installing-an-agent">how to install one</a>).
This page describes what is built; the decisions it links to say why.</p>
<h2 id="who-may-use-it">Who may use it</h2>
<ul>
<li>Only you, its owner, may give it work and approve what it does, until you change its settings
(<a href="https://github.com/marmot-protocol/marmot-agents/blob/f4ab65bd1e533b2e50ca43751fda0ed3236be283/docs/decisions.md#d-010-the-owner-sets-who-may-prompt-and-who-may-approve">D-010</a>).</li>
<li>Each chat's session item says who there may prompt it and who may approve
(<a href="https://github.com/marmot-protocol/marmot-agents/blob/f4ab65bd1e533b2e50ca43751fda0ed3236be283/docs/decisions.md#d-176-the-session-item-says-who-in-the-chat-may-prompt-and-who-may-approve">D-176</a>).</li>
<li>On a first install it sends you a short welcome, once, in your two-person chat with it
(<a href="https://github.com/marmot-protocol/marmot-agents/blob/f4ab65bd1e533b2e50ca43751fda0ed3236be283/docs/decisions.md#d-192-the-agent-welcomes-its-owner-once-in-their-two-person-chat">D-192</a>).</li>
</ul>
<h2 id="talking-to-it">Talking to it</h2>
<ul>
<li><strong>In your two-person chat,</strong> every message is for it.</li>
<li><strong>In a group,</strong> mention it, or reply to one of its messages
(<a href="https://github.com/marmot-protocol/marmot-agents/blob/f4ab65bd1e533b2e50ca43751fda0ed3236be283/docs/decisions.md#d-075-in-a-group-the-agent-answers-when-mentioned-or-replied-to-in-a-direct-chat-always">D-075</a>).</li>
<li><strong>Approvals and questions</strong> appear in the chat with their choices. Tap one to answer. An answer from someone
without the right is refused, with the reason.</li>
<li><strong>To stop it,</strong> tap <strong>Stop</strong> while it works. <strong>New session</strong>, in its session controls, starts over with an
empty context. A message that starts with a slash goes to the harness as typed
(<a href="https://github.com/marmot-protocol/marmot-agents/blob/f4ab65bd1e533b2e50ca43751fda0ed3236be283/docs/decisions.md#d-031-a-slash-command-is-a-message-for-the-harness">D-031</a>).</li>
</ul>
<h2 id="what-each-chat-sees">What each chat sees</h2>
<p>Your two-person chat with it sees everything: its reasoning, tools, plans and notices. A group sees only its
replies, its turns, its questions and its errors. To send a group everything too, list the group's id under
<code>full_activity</code> in its settings, or set <code>full_activity = &quot;all&quot;</code>
(<a href="https://github.com/marmot-protocol/marmot-agents/blob/f4ab65bd1e533b2e50ca43751fda0ed3236be283/docs/decisions.md#d-136-for-the-pilot-the-agents-full-activity-goes-only-to-the-owners-two-person-chat-unless-the-owner-lists-the-group">D-136</a>).
To find a group's id, stop the agent and run <code>marmot-agent groups</code> on its settings file. Hermes may also send its
tool steps as messages, which every chat it is in sees.</p>
<h2 id="files-and-folders">Files and folders</h2>
<ul>
<li><strong>It sends files</strong> as encrypted attachments, only from the folders its settings allow (<code>files_from</code>), by
default the chat's folder
(<a href="https://github.com/marmot-protocol/marmot-agents/blob/f4ab65bd1e533b2e50ca43751fda0ed3236be283/docs/decisions.md#d-090-an-agent-sends-a-file-as-an-encrypted-attachment-from-an-allowed-folder">D-090</a>).
It never sends one from its own account folder, which holds its keys, unless you allow it
(<code>send_files_from_agent_home = true</code>)
(<a href="https://github.com/marmot-protocol/marmot-agents/blob/f4ab65bd1e533b2e50ca43751fda0ed3236be283/docs/decisions.md#d-099-files-from-the-agents-own-home-are-refused-by-default-and-the-owner-may-allow-them">D-099</a>).</li>
<li><strong>Files you send it</strong> do not reach the harness yet
(<a href="https://github.com/marmot-protocol/marmot-agents/blob/f4ab65bd1e533b2e50ca43751fda0ed3236be283/docs/decisions.md#d-083-the-core-passes-no-files-to-a-harness-yet">D-083</a>).</li>
<li><strong>Each chat has a folder.</strong> Codex, Claude Code, OpenCode, Cursor, Antigravity, Goose and Pi work in the folder
given at install. Someone who may approve can move a chat to another folder from its session settings; that
starts a new session there. The <code>folders</code> setting lists where chats may go: <code>~</code> allows any folder in your
home, <code>/</code> anywhere. Hermes and OpenClaw keep their own workspace
(<a href="https://github.com/marmot-protocol/marmot-agents/blob/f4ab65bd1e533b2e50ca43751fda0ed3236be283/docs/decisions.md#d-101-a-chat-can-move-a-coding-harness-to-another-folder">D-101</a>,
<a href="https://github.com/marmot-protocol/marmot-agents/blob/f4ab65bd1e533b2e50ca43751fda0ed3236be283/docs/decisions.md#d-104-how-a-chats-folder-works-as-built">D-104</a>).</li>
</ul>
<h2 id="its-settings">Its settings</h2>
<p>They are in <code>~/.local/share/marmot-agent/agents/&lt;name&gt;/settings.toml</code> (under <code>$XDG_DATA_HOME</code> instead of
<code>~/.local/share</code> when that is set). Restart its service after an edit.</p>
<ul>
<li><code>prompt</code> and <code>approve</code>: who besides you may prompt it or approve, as <code>{ people = [&quot;&lt;hex&gt;&quot;] }</code> or <code>&quot;everyone&quot;</code>.</li>
<li><code>invite</code>: who besides you may add it to a group.</li>
<li><code>label = &quot;laptop&quot;</code>: a name for this install, shown in each chat's session item; <code>show_owner = true</code> names you
there, by key
(<a href="https://github.com/marmot-protocol/marmot-agents/blob/f4ab65bd1e533b2e50ca43751fda0ed3236be283/docs/decisions.md#d-175-an-agent-sends-its-session-item-when-it-joins-a-chat-and-an-agents-messages-are-not-prompts">D-175</a>).</li>
<li><code>full_activity</code>, <code>files_from</code>, <code>folders</code>: as above.</li>
</ul>
<p>What each setting means is written in <code>crates/marmot-agent/src/config.rs</code>.</p>
<h2 id="updating-and-removing-it">Updating and removing it</h2>
<ul>
<li><strong>Update</strong> by running its install script again, from a newer checkout. It keeps the settings and identity,
and puts the old version back if the new one fails to start
(<a href="https://github.com/marmot-protocol/marmot-agents/blob/f4ab65bd1e533b2e50ca43751fda0ed3236be283/docs/decisions.md#d-134-an-upgrade-of-the-core-and-its-support-files-is-put-back-on-failure-and-finished-by-a-re-run-after-a-kill">D-134</a>).</li>
<li><strong>Remove</strong> the service with <code>~/.local/share/marmot-agent/lib/install/&lt;harness&gt;.sh --uninstall --name &lt;name&gt;</code>.
The agent's folder, with its settings and identity, is kept.</li>
</ul>
`,b={__name:"agents.html",setup(h){return(g,o)=>{const a=r("DocumentationPage");return i(),s("div",null,[o[0]||(o[0]=t("h1",{id:"bots-and-agents",tabindex:"-1"},[t("a",{class:"header-anchor",href:"#bots-and-agents"},[t("span",null,"Bots and agents")])],-1)),n(a,{document:{repo:e(d),version:e(m),sourceUrl:e(c),html:e(l)}},null,8,["document"])])}}},u=JSON.parse('{"path":"/docs/agents.html","title":"Bots and agents","lang":"en-US","frontmatter":{"title":"Bots and agents","description":"Use Marmot Agents from White Noise and manage who can prompt an agent or approve its actions.","pageClass":"mm-docs","editLink":false,"sidebarDepth":0,"head":[["link",{"rel":"canonical","href":"https://marmot.build/docs/agents.html"}],["link",{"rel":"describedby","href":"https://marmot.build/llms.txt"}],["meta",{"property":"og:type","content":"website"}],["meta",{"property":"og:site_name","content":"Marmot"}],["meta",{"property":"og:title","content":"Bots and agents | Marmot"}],["meta",{"property":"og:description","content":"Use Marmot Agents from White Noise and manage who can prompt an agent or approve its actions."}],["meta",{"property":"og:url","content":"https://marmot.build/docs/agents.html"}],["meta",{"property":"og:image","content":"https://marmot.build/images/share.png"}],["meta",{"property":"og:image:width","content":"1200"}],["meta",{"property":"og:image:height","content":"630"}],["meta",{"property":"og:image:alt","content":"Marmot wordmark and illustration"}],["meta",{"name":"twitter:card","content":"summary_large_image"}],["link",{"rel":"alternate","type":"text/markdown","href":"https://marmot.build/docs/agents.md"}]]},"git":{"contributors":[{"name":"Vladimir Krstic","username":"","email":"hello@vladimir.design","commits":1},{"name":"erskingardner","username":"erskingardner","email":"202880+erskingardner@users.noreply.github.com","commits":1,"url":"https://github.com/erskingardner"},{"name":"Datawav","username":"Datawav","email":"222291538+Datawav@users.noreply.github.com","commits":1,"url":"https://github.com/Datawav"}],"changelog":[{"hash":"d4ae670bb780044840f9bf38492ab31c9c1d1e12","time":1797637147000,"email":"222291538+Datawav@users.noreply.github.com","author":"Datawav","message":"Add the Awesome Marmot project map (#4)"},{"hash":"0330b27fbdf24e99917ca75283be54594a9152e3","time":1794986838000,"email":"202880+erskingardner@users.noreply.github.com","author":"Jeff Gardner","message":"Add Marmot analytics and search discovery metadata"},{"hash":"c888f0667b4e8801123658fa88f21a9a1ee5c7b5","time":1794346037000,"email":"hello@vladimir.design","author":"Vladimir Krstic","message":"Refresh Marmot website and sync ecosystem content"}]},"filePathRelative":"docs/agents.md"}');export{b as comp,u as data};
