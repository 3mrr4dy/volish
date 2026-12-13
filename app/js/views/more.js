/* views/more.js — You (#/more): the fifth dock stop's real page, at every
   width. It is the learner's own drawer: who they are (level, country,
   streak), the numbers that matter today, and every place the margin does
   not hold — Plan, Explore, App and VOLISH. The rail projects the same
   list (core/nav.js VS.NAV); this page adds the identity and the stats.
   English only; the two Arabic homes are the Library word card and the
   lookup page (D-019). */
(function () {
  "use strict";
  const { html, icon } = VS;

  /* The page adds identity and numbers; the places themselves come from
     the one ledger (core/nav.js), grouped by each item's youGroup. */
  const GROUPS = ["Plan", "Explore", "App", "VOLISH"]
    .map((title) => [title, VS.NAV.filter((n) => n.youGroup === title).map((n) => n.id)])
    .filter(([, ids]) => ids.length);

  function rowMarkup(item) {
    const count = VS.navCount(item);
    return html`
      <a class="you-row" data-nav-id="${item.id}" href="${VS.navHref(item)}" aria-label="${VS.navAriaLabel(item)}"${item.external ? VS.raw(' target="_blank" rel="noopener"') : ""}>
        <span class="you-tile" aria-hidden="true">${icon(item.icon)}</span>
        <span class="you-row-label">${item.label}</span>
        ${count ? html`<span class="you-row-count" aria-hidden="true">${count}</span>` : ""}
        <span class="you-row-go" aria-hidden="true">${icon(item.external ? "external" : "chevron-right", "icon-sm")}</span>
      </a>`;
  }

  function statMarkup(value, label) {
    return html`<div class="you-stat"><p class="you-stat-value">${value}</p><p class="you-stat-label">${label}</p></div>`;
  }

  VS.views.more = {
    title: () => "You",

    render() {
      const add = VS.navItem("add");
      const totals = VS.store.totals();
      const level = (VS.myLevel && VS.myLevel()) || "";
      const d = VS.myDialect ? VS.myDialect() : null;
      const info = d && VS.countryInfo ? VS.countryInfo(d[0]) : null;
      const country = info ? info.name : "";
      const streak = totals.streak || 0;
      const meta = [level ? "Level " + level : "", country].filter(Boolean).join(" · ") || "Your profile";
      return html`
        <div class="page you-page view-enter">
          <header class="you-head">
            <div class="you-id">
              <span class="you-avatar" aria-hidden="true">${level || icon("user")}</span>
              <div class="you-id-copy">
                <h1>You</h1>
                <div class="you-meta-row">
                  <p class="you-meta">${meta}</p>
                  <button type="button" class="you-edit" data-action="open-profile" aria-haspopup="dialog" aria-expanded="false" aria-controls="profile">Change</button>
                </div>
              </div>
            </div>
            <a class="btn btn-primary you-add" href="${VS.navHref(add)}">${icon(add.icon, "icon-sm")}<span>${add.label}</span></a>
          </header>

          <section class="you-summary" aria-label="Your study at a glance">
            ${statMarkup(totals.words, "words")}
            ${statMarkup(totals.due, "due today")}
            ${statMarkup(streak, "day streak")}
          </section>

          <div class="you-groups">
            ${GROUPS.map(([title, ids]) => {
              const gid = "you-g-" + title.toLowerCase();
              return html`
                <section class="you-group" aria-labelledby="${gid}">
                  <h2 class="you-group-title" id="${gid}">${title}</h2>
                  <div class="you-card">${ids.map((id) => rowMarkup(VS.navItem(id)))}</div>
                </section>`;
            })}
          </div>

          <p class="you-privacy">Your words stay on this device.</p>
        </div>`;
    },
  };
})();
