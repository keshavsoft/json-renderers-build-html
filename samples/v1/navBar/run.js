import items from "./items.json" with { type: "json" };
import renderHtml from "../../../src/index.js";

const html = renderHtml({
    mainKey: "menu",
    subKey: "bs5Responsive",
    raka: { items },
    showLog: false
});

console.log("=== Compiled HTML5 String (menu.bs5Responsive) ===");
console.log(html);
console.log("=== Global Registered ===");
console.log(typeof globalThis.ks?.jsonRenderers?.build?.html?.render);
