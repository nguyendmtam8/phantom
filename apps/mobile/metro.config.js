// Expo Metro config. The shared protocol/crypto core is now vendored into
// `src/shared/*` (aliased `@shared/*`), so Metro no longer needs to reach the
// repo root — the app is self-contained and uploadable to EAS as-is.
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// The vendored shared core uses TypeScript Node16-style `./foo.js` specifiers
// that point at `.ts` sources. Rewrite those to the `.ts` sibling for Metro.
const upstreamResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  const resolve = upstreamResolveRequest || context.resolveRequest;
  if (/^\.\.?\//.test(moduleName) && moduleName.endsWith(".js")) {
    try {
      return resolve(context, moduleName.replace(/\.js$/, ".ts"), platform);
    } catch {
      // fall through to the normal resolution below
    }
  }
  return resolve(context, moduleName, platform);
};

module.exports = config;
