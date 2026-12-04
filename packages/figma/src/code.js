// The plugin's main thread: opens the panel and turns the SVG it sends into
// vector layers, on click (at the center of the view) or by drag and drop.
figma.showUI(__html__, { width: 380, height: 600, themeColors: true });

const RECENT_KEY = "moticon-recent";

async function remember(names) {
  const recent = (await figma.clientStorage.getAsync(RECENT_KEY)) || [];
  const next = [...names, ...recent.filter((n) => !names.includes(n))].slice(0, 16);
  await figma.clientStorage.setAsync(RECENT_KEY, next);
  figma.ui.postMessage({ type: "recent", names: next });
}

function build(item, asComponent) {
  let node = figma.createNodeFromSvg(item.svg);
  // The SVG already carries the chosen width and height.
  node.name = item.name;
  if (asComponent) node = figma.createComponentFromNode(node);
  return node;
}

figma.ui.onmessage = async (msg) => {
  if (!msg) return;
  if (msg.type === "get-recent") {
    figma.ui.postMessage({ type: "recent", names: (await figma.clientStorage.getAsync(RECENT_KEY)) || [] });
    return;
  }
  if (msg.type !== "insert") return;
  const center = figma.viewport.center;
  const nodes = msg.items.map((item, i) => {
    const node = build(item, msg.asComponent);
    node.x = Math.round(center.x - node.width / 2 + i * (node.width + 16));
    node.y = Math.round(center.y - node.height / 2);
    figma.currentPage.appendChild(node);
    return node;
  });
  figma.currentPage.selection = nodes;
  figma.notify(nodes.length === 1 ? `Added ${nodes[0].name}` : `Added ${nodes.length} icons`);
  await remember(msg.items.map((i) => i.name));
};

// Dragged from the panel onto the canvas or into a frame.
figma.on("drop", (event) => {
  const data = event.dropMetadata;
  if (!data || !data.svg) return true;
  const node = build(data, data.asComponent);
  const parent = event.node && "appendChild" in event.node ? event.node : figma.currentPage;
  parent.appendChild(node);
  node.x = Math.round(event.x - node.width / 2);
  node.y = Math.round(event.y - node.height / 2);
  figma.currentPage.selection = [node];
  remember([data.name]);
  return false;
});
