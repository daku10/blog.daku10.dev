import type { Element, Root } from "hast";

/**
 * Wraps each table in `<div class="table-scroll">`, so that a table wider
 * than the article scrolls by itself instead of widening the page.
 */
export function rehypeTableScroll() {
  return (tree: Root) => {
    wrapTables(tree);
  };
}

function wrapTables(node: Root | Element) {
  for (let index = 0; index < node.children.length; index++) {
    const child = node.children[index];
    if (child?.type !== "element") {
      continue;
    }
    if (child.tagName === "table") {
      node.children[index] = {
        type: "element",
        tagName: "div",
        properties: { className: ["table-scroll"] },
        children: [child],
      };
    } else {
      wrapTables(child);
    }
  }
}
