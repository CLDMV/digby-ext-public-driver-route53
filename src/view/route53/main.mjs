/**
 *
 *	@Project: @cldmv/digby-ext-public-driver-route53
 *	@Filename: src/view/route53/main.mjs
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

/*
 * The main view's render leaf — composed at ext.<app>.route53.main.render.
 *
 * THE HOUSE IDIOM: `ctx.ui.*` primitives for every CONTROL (check rummage
 * docs/ui-primitives.md before hand-rolling one), and lit-html tagged templates
 * (re-exported by @cldmv/rummage/browser) for the STRUCTURE between them.
 * `ctx.ext.invoke` reaches this extension's node commands; `self.*` reaches
 * sibling leaves — inside this call's extent only; capture for anything stored.
 */

import { html, render as litRender } from "@cldmv/rummage/browser";

/**
 * @param {HTMLElement} host — the shell-provided mount element
 * @param {object} ctx — the scoped renderer context
 */
export function render(host, ctx) {
	litRender(
		html`
			<div class="route53-view">
				${ctx.ui.emptyState({
					icon: "🧩",
					title: { i18n: { key: "route53.displayName" } },
					body: "Scaffolded view — build me."
				})}
			</div>
		`,
		host
	);
}
