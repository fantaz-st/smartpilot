export default function safeParseBlocks(blocks) {
  if (Array.isArray(blocks)) return blocks;
  if (typeof blocks !== "string") return [];

  try {
    const parsed = JSON.parse(blocks);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
