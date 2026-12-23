export default {
  // Every demo is a small page of its own. Let browsers keep the font, or they fetch it again for each one.
  headers: () => [{ source: '/schibsted-grotesk.woff2', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] }],
};
