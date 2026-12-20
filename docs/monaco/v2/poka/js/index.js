const channel = new BroadcastChannel("json-renderers-build-html");

const titleEl = document.getElementById("pokaTitleId");
const statusEl = document.getElementById("pokaStatusId");
const linesEl = document.getElementById("pokaLinesId");
const copyBtn = document.getElementById("copyHtmlBtnId");

function start() {
    window.require(["vs/editor/editor.main"], () => {
        const editor = window.monaco.editor.create(document.getElementById("htmlEditorId"), {
            value: "<!-- Select a definition in Raka and click 'Build HTML ↗' -->\n",
            language: "html",
            automaticLayout: true,
            minimap: { enabled: false },
            readOnly: true
        });

        const showOutput = (msg) => {
            const label = msg.mainKey && msg.subKey ? `${msg.mainKey} - ${msg.subKey}` : "definition";
            let html = msg.html || "";

            if (!html && window.ks?.jsonRenderers?.build?.html?.render && msg.mainKey && msg.subKey) {
                try {
                    html = window.ks.jsonRenderers.build.html.render({
                        mainKey: msg.mainKey,
                        subKey: msg.subKey,
                        raka: {}
                    });
                } catch (err) {
                    html = `<!-- Error compiling ${label}: ${err.message} -->\n`;
                }
            }

            if (!html) {
                html = `<!-- Definition received: ${label} -->\n<!-- Waiting for window.ks.jsonRenderers.build.html (publish dist/min.js to GitHub Pages) -->\n<pre>\n${JSON.stringify(msg.definition || {}, null, 2)}\n</pre>\n`;
            }

            editor.setValue(html);
            if (titleEl) titleEl.textContent = label;
            if (statusEl) statusEl.textContent = `Received from Raka at ${msg.time || new Date().toLocaleTimeString()}`;
            if (linesEl) linesEl.textContent = `${html.split("\n").length} lines · html`;
        };

        channel.addEventListener("message", (event) => {
            if (event.data?.type === "BUILD_HTML") {
                showOutput(event.data);
            }
        });

        copyBtn?.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(editor.getValue());
                if (statusEl) statusEl.textContent = "Copied HTML to clipboard";
            } catch {
                if (statusEl) statusEl.textContent = "Copy failed";
            }
        });
    });
}

start();
