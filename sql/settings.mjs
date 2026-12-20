/**
 *
 *	@Project: @cldmv/digby-ext-public-driver-route53
 *	@Filename: sql/settings.mjs
 *	@Date: 2026-10-31T21:59:09-07:00 (1793509149)
 *	@Author: Nate Corcoran <CLDMV>
 *	@Email: <Shinrai@users.noreply.github.com>
 *	-----
 *	@Last modified by: Nate Corcoran <CLDMV> (Shinrai@users.noreply.github.com)
 *	@Last modified time: 2026-12-20T15:09:15-08:00 (1797808155)
 *	-----
 *	@Copyright: Copyright (c) 2013-2026 Catalyzed Motivation Inc. All rights reserved.
 *
 */

/**
 * Settings schema for @cldmv/digby-ext-public-driver-route53. The canonical declaration of every
 * user-controllable + cross-extension-readable setting this extension
 * exposes. Read by the slothlet leaves at src/api/route53/settings/*.mjs
 * (which wrap protectedGet/Set/List) and by the host's settings UI.
 *
 * Access policies per key:
 *   omitted / "public"   — any caller reads + writes (default)
 *   "readable"           — any caller reads, only the owner writes
 *   "private"            — only the owner reads + writes
 *   { read, write }      — per-axis booleans or allowlists
 *
 * Defaults live HERE — not as DB rows. A never-set setting returns its
 * declared default at read time. Resetting deletes the row; next read
 * returns the default again.
 *
 * Mirror each entry into manifest.contributes.settings (the VIEW leaf,
 * src/view/route53/route53.mjs) for back-compat with the legacy
 * settings-pages UI until it switches to reading from the slothlet leaves.
 */

export const settings = {
	// Example — replace with your own settings.
	//
	// theme: {
	// 	type: "enum",
	// 	values: ["light", "dark", "auto"],
	// 	default: "auto",
	// 	label:       { i18nKey: "route53.settings.theme.label" },
	// 	description: { i18nKey: "route53.settings.theme.description" },
	// 	category: "appearance"
	// }
};
