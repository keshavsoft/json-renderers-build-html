/**
 * Listens on BroadcastChannel("json-renderers-build-html") for incoming BUILD_HTML messages from Raka.
 */
const listenRaka = (onMessage, channelName = "json-renderers-build-html") => {
    const channel = new BroadcastChannel(channelName);

    channel.addEventListener("message", (event) => {
        const msg = event.data;
        if (msg?.type === "BUILD_HTML" && typeof onMessage === "function") {
            onMessage(msg);
        }
    });

    return channel;
};

export default listenRaka;
