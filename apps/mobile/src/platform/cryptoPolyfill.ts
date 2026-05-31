// Side-effect import: installs a CSPRNG at globalThis.crypto.getRandomValues,
// which @noble (and thus all Phantom crypto) requires on React Native. Import
// this once, as early as possible, before any crypto use.
import "react-native-get-random-values";
