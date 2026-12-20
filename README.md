# json-renderers-build-html

Zero-DOM sibling of `json-renderers-build-simple`:

```text
json-renderers-run-instructions (recipe + data -> JSON spec)
        │
        ▼
json-to-html-zero (JSON spec -> static HTML5 string)
```

## Usage

```js
import renderHtml from "json-renderers-build-html";

const html = renderHtml({
    mainKey: "menu",
    subKey: "bs5Responsive",
    raka: { items }
});
```

Also registers `globalThis.ks.jsonRenderers.build.html = { meta, render }`.

## Run Sample

```bash
npm run sample:navbar
```

*(Uses local `file:` dependencies for testing — swap to npm semver versions before publishing.)*
# json-renderers-build-html
