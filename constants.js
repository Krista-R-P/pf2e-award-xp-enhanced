/**
 * Module id follows the Foundry package folder name so the same
 * source works as pf2e-award-xp-dev locally and pf2e-award-xp in releases.
 */
const pathParts = new URL(import.meta.url).pathname.split("/modules/");
export const MODULE_ID = decodeURIComponent(pathParts[1]?.split("/")[0] ?? "pf2e-award-xp-dev");

/** @param {string} relativePath Path under the module root */
export function modulePath(relativePath) {
	return `modules/${MODULE_ID}/${relativePath}`;
}
