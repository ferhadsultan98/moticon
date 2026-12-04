// The plugin's main thread: opens the panel and turns the SVG it sends into a vector layer.
figma.showUI(__html__, { width: 380, height: 560, themeColors: true });

function place(node) {
  const center = figma.viewport.center;
  node.x = Math.round(center.x - node.width / 2);
  node.y = Math.round(center.y - node.height / 2);
}

figma.ui.onmessage = (msg) => {
  if (!msg || msg.type !== "insert") return;
  const nodes = [];
  msg.items.forEach((item, i) => {
    const node = figma.createNodeFromSvg(item.svg);
    // The SVG already carries the chosen width and height.
    node.name = item.name;
    place(node);
    node.x += i * (item.size + 16);
    figma.currentPage.appendChild(node);
    nodes.push(node);
  });
  figma.currentPage.selection = nodes;
  figma.notify(nodes.length === 1 ? `Added ${nodes[0].name}` : `Added ${nodes.length} icons`);
};
