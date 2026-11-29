// Read this example; you do not need to write or run TypeScript.
// Read meetsOpaqueCard as a yes/no question: does the card intercept this path?
// Pause before the two results and decide which ray can still reach the screen.
// In everyday language: a blocked ray stops at the card; a clear ray reaches the screen.
// The symbol ! means 'not': !ray.meetsOpaqueCard means the ray does NOT hit the card.
// This qualitative model follows ONE direct light path in uniform air.
type Ray = { meetsOpaqueCard: boolean };

const reachesScreen = (ray: Ray): boolean => !ray.meetsOpaqueCard;

const clearRay: Ray = { meetsOpaqueCard: false };
const blockedRay: Ray = { meetsOpaqueCard: true };

const clearResult = reachesScreen(clearRay);   // true: the ray reaches the screen
const blockedResult = reachesScreen(blockedRay); // false: the card intercepts it

// This is not a complete simulation of the projected shadow.
// The shaded screen area also depends on the lamp, card and screen positions.