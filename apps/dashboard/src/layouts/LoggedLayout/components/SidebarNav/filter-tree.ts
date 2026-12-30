type Node<TreeNode> = {
  label: string;
  children?: TreeNode[];
};

function normalize(text: string) {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();
}

function filterNodes<TreeNode extends Node<TreeNode>>(
  nodes: TreeNode[],
  query: string,
): TreeNode[] {
  return nodes.flatMap((node) => {
    if (normalize(node.label).includes(query)) return [node];

    const children = filterNodes(node.children ?? [], query);

    return children.length > 0 ? [{ ...node, children }] : [];
  });
}

export function filterTree<TreeNode extends Node<TreeNode>>(nodes: TreeNode[], query: string) {
  const normalizedQuery = normalize(query);

  return normalizedQuery ? filterNodes(nodes, normalizedQuery) : nodes;
}
