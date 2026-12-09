/** Link to a page of the efficiently Design System Figma library. */
export const figmaSpec = (nodeId: string) => `https://www.figma.com/design/YgpJGfmvmgaCQTvgkOYha9/efficiently-Design-System?node-id=${nodeId}`;
export const specLine = (figmaName: string, nodeId: string, extra = '') =>
  `Figma: Components → ${figmaName}.${extra ? ' ' + extra : ''} [Open the spec in Figma](${figmaSpec(nodeId)}).`;
