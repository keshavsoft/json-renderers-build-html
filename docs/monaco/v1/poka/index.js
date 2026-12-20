import initialData from "./data/data.json" with { type: "json" };
import columns from "./data/columns.json" with { type: "json" };

window.ks.jsonRenderers.build.simple.render({
    type: "form.simple", raka: columns,
    targetHtmlId: "resultDivId",
})