# json-renderers-build-html

Headless, zero-DOM sibling of [`json-renderers-build-simple`](https://github.com/keshavsoft/json-renderers-build-simple) — runs the exact same declarative component recipes and compiles them into **static HTML5 strings** with zero DOM intervention.

## Links

- **npm:** https://www.npmjs.com/package/json-renderers-build-html
- **GitHub:** https://github.com/keshavsoft/json-renderers-build-html
- **GitHub Pages (Docs):** https://keshavsoft.github.io/json-renderers-build-html/
- **Issues:** https://github.com/keshavsoft/json-renderers-build-html/issues
- **Architecture Story Hub:** https://keshavsoft.github.io/json-renderers-docs/

---

## Where It Fits in the Ecosystem

```text
json-renderers-run-instructions (recipe + data → pure JSON spec)
        │
   ┌────┴────────────────────────────────┐
   ▼                                     ▼
json-renderers-build-simple        json-renderers-build-html
(@keshavsoft/json-to-dom)          (json-to-html-zero)
Live browser DOM at runtime        Static HTML5 string (Node or browser)
```

Every recipe already defined in `declarative-definitions` (`menu.bs5Responsive`, `table.simple`, etc.) works in **both** pipelines with zero duplicate templates or instructions.

### Dependencies

| Package | Role | Links |
|---|---|---|
| **`json-renderers-run-instructions`** | Resolves recipe (`declarative-definitions`), clones base (`declarative-spec-base`), runs steps | [GitHub](https://github.com/keshavsoft/json-renderers-run-instructions) · [npm](https://www.npmjs.com/package/json-renderers-run-instructions) |
| **`json-to-html-zero`** | Zero-dependency JSON AST → HTML5 string compiler | [GitHub](https://github.com/keshavsoft/json-to-html-zero) · [npm](https://www.npmjs.com/package/json-to-html-zero) |

---

## Installation

```bash
npm install json-renderers-build-html
```

## Usage (Node.js / ES Modules)

```js
import renderHtml from "json-renderers-build-html";

const html = renderHtml({
    mainKey: "menu",
    subKey: "bs5Responsive",
    raka: {
        items: [
            { id: "nav-items", href: "#items", label: "Item Name", class: "bi bi-table fs-4 d-block mx-auto mb-1" },
            { id: "nav-category", href: "#category", label: "Category", class: "bi bi-file-bar-graph fs-4 d-block mx-auto mb-1" }
        ]
    }
});

console.log(html);
```

## Global Registration (`window.ks`)

Importing `json-renderers-build-html` automatically registers:

```js
globalThis.ks.jsonRenderers.build.html = {
    meta: { version: "1.1.2", name: "json-renderers-build-html" },
    render
};
```

Mirroring `window.ks.jsonRenderers.build.simple` for the DOM path.

## Run Included Sample

```bash
npm run sample:navbar
```

Outputs the complete responsive Bootstrap 5 `<header><nav>...</nav></header>` HTML5 string compiled from `menu.bs5Responsive`.

---

## License

MIT © [KeshavSoft](https://github.com/keshavsoft)
