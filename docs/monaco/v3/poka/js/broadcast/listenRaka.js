/**
 * Listens on BroadcastChannel("json-renderers-build-html-v3") for progressive STEP_HTML messages from Raka.
 */
const listenRaka = (onMessage, channelName = "json-renderers-build-html-v3") => {
    const channel = new BroadcastChannel(channelName);

    channel.addEventListener("message", (event) => {
        const msg = event.data;
        if (msg?.type === "STEP_HTML" && typeof onMessage === "function") {
            onMessage(msg);
        }
    });

    return channel;
};

export default listenRaka;
