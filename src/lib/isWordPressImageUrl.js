const wordpressImageHosts = new Set([
  "cms.pfst.hr",
  "projekti.pfst.hr",
  "smartpilot-be.pfst.hr",
]);

export function isWordPressImageUrl(src) {
  try {
    return wordpressImageHosts.has(new URL(src).hostname);
  } catch {
    return false;
  }
}
