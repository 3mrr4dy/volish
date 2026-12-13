/* views/home.js — Home, the daily page at #/.
   ------------------------------------------------------------------
   Home answers one question — what do I do now? — and then gets out
   of the way. It is not a dashboard of widgets: it is today's page.

     · a masthead: the date, a greeting, the streak
     · the day's action, written as a sentence and carried by one large
       blue tile, with the day's stages underneath
     · the daily goal: a dial on cream paper, a bar slip on phones
     · three ways to keep going
     · the week and mastery in one report strip
     · the three newest words as index cards
     · the roadmap and the backup nudge, when they apply

   English only. The two Arabic homes are the Library word card and the
   lookup page (D-019). Home keeps the same behaviour it always had:
   the daily-reminder dialog that Settings opens, the backup dismissal,
   and a redraw when auto-fill lands a word.
   ------------------------------------------------------------------ */
(function () {
  "use strict";
  const { html, icon } = VS;

  const PRACTICE = {
    quiz: { icon: "quiz", name: "Quiz", cta: "Start quiz" },
    spell: { icon: "spell", name: "Spell", cta: "Start spelling" },
    match: { icon: "match", name: "Match", cta: "Start matching" },
    write: { icon: "pen", name: "Use it", cta: "Write a sentence" },
    speak: { icon: "mic", name: "Speak", cta: "Start speaking" },
  };

  const minutes = (n) => Math.max(1, Math.round((n * 20) / 60));
  const est = (n) => "about " + VS.plural(minutes(n), "minute");

  /* An empty shelf: two blank index cards and one blue plus. */
  const EMPTY = VS.raw(`<svg class="home-empty-art" viewBox="0 0 180 124" aria-hidden="true" focusable="false">
    <rect x="46" y="30" width="104" height="78" rx="6" fill="var(--paper-card)" stroke="var(--line-strong)" stroke-width="1.5"/>
    <rect x="28" y="14" width="104" height="78" rx="6" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.5"/>
    <path d="M44 34h56M44 46h68M44 58h40" stroke="var(--line)" stroke-width="2" stroke-linecap="round"/>
    <rect x="42" y="41" width="44" height="10" rx="2" fill="var(--mark)"/>
    <path d="M44 46h38" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/>
    <circle cx="140" cy="92" r="21" fill="var(--brand-fill)"/>
    <path d="M129 92h22M140 81v22" stroke="var(--on-brand)" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`);

  /* ── What is open today ───────────────────────────────────────── */
  function plan() {
    const t = VS.store.totals();
    const news = VS.store.newWords();
    const newLeft = news.length;
    const remaining = VS.newLeftToday();
    const learnDone = remaining === 0 || (newLeft === 0 && t.newToday > 0);
    const steps = [
      { key: "recall", icon: "review", name: "Recall", href: "#/recall",
        done: !t.due && t.started > 0, open: t.due > 0, count: t.due },
    ];
    if (newLeft > 0 || t.newToday > 0) steps.push({
      key: "learn", icon: "cards-new", name: "Learn", href: "#/new/cards",
      done: learnDone, open: newLeft > 0 && remaining > 0,
      count: learnDone ? 0 : Math.min(remaining, newLeft),
    });
    VS.todaySteps().forEach((mode) => steps.push({
      key: mode, icon: PRACTICE[mode].icon, name: PRACTICE[mode].name,
      cta: PRACTICE[mode].cta, href: "#/today/" + mode,
      done: t.learnedToday.length > 0 && VS.store.doneToday(mode),
      open: t.learnedToday.length > 0, count: 0,
    }));
    return {
      t, steps,
      next: steps.find((s) => s.open && !s.done),
      learned: t.learnedToday.length,
      newLeft,
    };
  }

  /* ── The sentence ─────────────────────────────────────────────── */
  function copy(p) {
    const n = p.next;
    if (!VS.allWords().length) return {
      kicker: "A fresh start",
      markup: html`<span class="home-phrase">Your first word</span> <span class="home-phrase">starts here.</span>`,
      line: "Start with one word — English or Arabic. It waits until you're ready.",
    };
    if (!n) {
      const next = VS.store.nextReview();
      return {
        kicker: "All caught up",
        markup: html`<span class="home-phrase"><mark class="mark">Done</mark></span> <span class="home-phrase">for today.</span>`,
        line: next
          ? "Next recall: " + VS.plural(next.count, "word") + " " + VS.ui.whenText(next.date) + "."
          : "Nothing is waiting. Add a word, or get ahead below.",
      };
    }
    if (n.key === "recall") {
      const noun = VS.plural(n.count, "word");
      return {
        kicker: "Up next",
        markup: html`<span class="home-phrase"><mark class="mark">${noun}</mark></span> <span class="home-phrase">${n.count === 1 ? "is" : "are"} due.</span>`,
        line: "Pull them from memory, one at a time. Then check.",
      };
    }
    if (n.key === "learn") {
      const noun = VS.plural(n.count, "new word");
      return {
        kicker: "Up next",
        markup: html`<span class="home-phrase"><mark class="mark">${noun}</mark></span> <span class="home-phrase">${n.count === 1 ? "is" : "are"} waiting.</span>`,
        line: "Meet each one once: meaning, example, sound.",
      };
    }
    return {
      kicker: "Up next",
      markup: html`<span class="home-phrase"><mark class="mark">Today's words</mark></span> <span class="home-phrase">are ready</span> <span class="home-phrase">to practise.</span>`,
      line: "Quiz, spell or match — a new way in makes them stick.",
    };
  }

  function action(p) {
    const n = p.next;
    if (n) {
      if (n.key === "recall") return {
        href: "#/recall", label: "Start recall", icon: "review",
        sub: VS.plural(n.count, "word") + " · " + est(n.count),
      };
      if (n.key === "learn") return {
        href: "#/new/cards", label: "Learn new words", icon: "cards-new",
        sub: VS.plural(n.count, "new word") + " · " + est(n.count),
      };
      if (PRACTICE[n.key]) return {
        href: "#/today/" + n.key, label: PRACTICE[n.key].cta, icon: PRACTICE[n.key].icon,
        sub: "Today's words · a few minutes",
      };
    }
    if (!VS.allWords().length) return {
      href: "#/add", label: "Add your first word", icon: "plus",
      sub: "English or Arabic · start your library",
    };
    const quick = VS.store.quickWords(10).length;
    if (quick) return {
      href: "#/quick", label: "Do a 5-minute review", icon: "bolt",
      sub: VS.plural(quick, "word") + " to keep warm",
    };
    return {
      href: "#/library", label: "Open your library", icon: "cards",
      sub: "All quiet for now",
    };
  }

  function actionTile(act) {
    const inner = html`
      <span class="home-cta-ico" aria-hidden="true">${icon(act.icon)}</span>
      <span class="home-cta-copy">
        <span class="home-cta-label">${act.label}</span>
        <span class="home-cta-sub">${act.sub}</span>
      </span>
      <span class="home-cta-go" aria-hidden="true">${icon("arrow-right")}</span>`;
    return html`<a class="home-cta" href="${act.href}">${inner}</a>`;
  }

  /* ── The day's stages: a map, not three more doors ────────────── */
  function stageMap(p) {
    if (!VS.allWords().length) return "";
    const remaining = VS.newLeftToday();
    const practice = p.steps.filter((s) => s.key !== "recall" && s.key !== "learn");
    const practiceDone = practice.length > 0 && practice.every((s) => s.done);
    const stages = [{
      label: "Recall",
      done: !p.t.due && p.t.started > 0,
      now: p.next ? p.next.key === "recall" : false,
    }];
    if (p.newLeft > 0 || p.t.newToday > 0) stages.push({
      label: "Learn",
      done: !p.next || (p.next.key !== "learn" && (p.newLeft === 0 || remaining === 0)),
      now: p.next ? p.next.key === "learn" : false,
    });
    stages.push({
      label: "Practise",
      done: practiceDone && !p.next,
      now: p.next ? p.next.key !== "recall" && p.next.key !== "learn" : false,
    });
    return html`
      <ol class="home-plan" aria-label="Today's plan">
        ${stages.map((s, i) => html`
          <li class="${s.done ? "is-done" : s.now ? "is-now" : ""}" ${s.now ? VS.raw('aria-current="step"') : ""}>
            <span class="home-plan-node" aria-hidden="true">${s.done ? icon("check", "icon-sm") : i + 1}</span>
            <span class="home-plan-label">${s.label}</span>
          </li>`)}
      </ol>`;
  }

  /* ── The goal dial ────────────────────────────────────────────── */
  let prevGoalReached = null, prevStreak = null;
  let homeGoalJustDone = false;

  function goal(t, celOn) {
    const target = VS.store.settings().dailyGoal || 0;
    if (!target) return { markup: "" };
    const done = (t.today.answered || 0) + (t.today.met || 0);
    const reached = done >= target;
    const justDone = ((prevGoalReached !== null && !prevGoalReached && reached) && celOn) || homeGoalJustDone;
    prevGoalReached = reached;
    const pct = Math.min(100, Math.round((done / target) * 100));
    const shown = Math.min(done, target);
    const angle = (-90 + pct * 3.6) * Math.PI / 180;
    const bx = (60 + 44 * Math.cos(angle)).toFixed(2);
    const by = (60 + 44 * Math.sin(angle)).toFixed(2);
    const cls = `${reached ? "is-done" : ""} ${justDone ? "is-just-done" : ""}`.trim();
    const markup = html`
      <aside class="home-goal ${cls}" aria-labelledby="homeGoalLabel">
        <div class="home-goal-figure">
          <div class="home-goal-disc">
            <svg class="home-dial" viewBox="0 0 120 120" role="progressbar"
                 aria-label="Daily goal: ${shown} of ${target} answers and new words met today"
                 aria-valuemin="0" aria-valuemax="${target}" aria-valuenow="${shown}">
              <circle class="home-dial-ticks" cx="60" cy="60" r="55"></circle>
              <circle class="home-dial-track" cx="60" cy="60" r="44"></circle>
              <circle class="home-dial-fill" cx="60" cy="60" r="44" pathLength="100"
                      transform="rotate(-90 60 60)" style="stroke-dashoffset:${100 - pct}"></circle>
              ${pct > 0 ? html`<circle class="home-dial-bead" cx="${bx}" cy="${by}" r="4.5"></circle>` : ""}
            </svg>
            <span class="home-dial-center">
              <span class="home-dial-num"><b>${shown}</b><span>/ ${target}</span></span>
              <span class="home-dial-word">${reached ? "goal met" : "today"}</span>
            </span>
          </div>
        </div>
        <p class="home-goal-cap">
          <span class="home-goal-head">
            <span class="home-goal-label" id="homeGoalLabel">Daily goal</span>
            <span class="home-goal-value" aria-hidden="true">${shown} / ${target}</span>
          </span>
          <span class="home-goal-unit">${reached ? "Goal met — well done." : Math.max(0, target - done) + " to go today"}</span>
          <span class="home-goal-bar" aria-hidden="true"><i style="--w:${pct}%"></i></span>
        </p>
      </aside>`;
    homeGoalJustDone = false;
    return { markup };
  }

  /* ── The study reminder (Settings opens this too) ─────────────── */
  const reminderAt = () => {
    const h = new Date().getHours();
    return h < 7 ? 20 : h >= 23 ? 21 : h + 1;
  };
  const DAYS = [["SA", "Sat"], ["SU", "Sun"], ["MO", "Mon"], ["TU", "Tue"], ["WE", "Wed"], ["TH", "Thu"], ["FR", "Fri"]];
  const JS_DAY = { SU: 0, MO: 1, TU: 2, WE: 3, TH: 4, FR: 5, SA: 6 };
  const pad = (x) => String(x).padStart(2, "0");
  const rem = { time: "", days: null };
  const timeText = (t) => {
    const [h, m] = t.split(":").map(Number);
    return (h % 12 || 12) + (m ? ":" + pad(m) : "") + (h < 12 ? " AM" : " PM");
  };
  const daysText = (days) => days.length === 7 ? "every day"
    : DAYS.filter(([d]) => days.includes(d)).map(([, l]) => l).join(" · ");

  function reminderMarkup() {
    const presets = [["Every day", DAYS.map(([d]) => d)], ["Sun – Thu", ["SU", "MO", "TU", "WE", "TH"]], ["Mon – Fri", ["MO", "TU", "WE", "TH", "FR"]]];
    const same = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
    return html`
      <div class="sheet-head"><h2 id="reminderTitle">Study reminder</h2>
        <button class="icon-btn" type="button" data-action="close-reminder" aria-label="Close">${icon("x")}</button></div>
      <div class="sheet-body remind-body">
        <p class="hint">Your calendar reminds you — on the days and at the time you choose. Change it any time.</p>
        <label class="remind-time"><span>Time</span>
          <input type="time" id="remindTime" value="${rem.time}" step="300"></label>
        <fieldset class="remind-days">
          <legend>Days</legend>
          <div class="remind-presets">${presets.map(([l, d]) => html`<button type="button" class="chip" data-action="remind-preset" data-days="${d.join(",")}" aria-pressed="${same(rem.days, d)}">${l}</button>`)}</div>
          <div class="remind-week">${DAYS.map(([d, l]) => html`<button type="button" data-action="remind-day" data-day="${d}" aria-pressed="${rem.days.includes(d)}">${l}</button>`)}</div>
        </fieldset>
        <p class="remind-sum" aria-live="polite">${rem.days.length
          ? html`${icon("clock", "icon-sm")}<span><b>${timeText(rem.time)}</b>, ${daysText(rem.days)}</span>`
          : "Pick at least one day."}</p>
        <button class="btn btn-primary" type="button" data-action="remind-add" ${rem.days.length ? "" : VS.raw("disabled")}>${icon("plus", "icon-sm")} Add to my calendar</button>
        <span class="hint">A small file opens in your calendar app — one tap there adds it.</span>
      </div>`;
  }
  const drawReminder = () => {
    const dlg = document.getElementById("reminder");
    if (!dlg) return;
    dlg.innerHTML = String(reminderMarkup());
    VS.$("#remindTime", dlg).addEventListener("change", (e) => { if (e.target.value) { rem.time = e.target.value; drawSum(); } });
  };
  const drawSum = () => {
    const dlg = document.getElementById("reminder");
    const tmp = document.createElement("div");
    tmp.innerHTML = String(reminderMarkup());
    dlg.querySelector(".remind-sum").innerHTML = tmp.querySelector(".remind-sum").innerHTML;
  };

  VS.actions["daily-reminder"] = () => {
    const st = VS.store.settings();
    rem.time = st.reminderTime || pad(reminderAt()) + ":00";
    rem.days = Array.isArray(st.reminderDays) && st.reminderDays.length ? st.reminderDays.slice() : DAYS.map(([d]) => d);
    const settings = document.getElementById("settings");
    if (settings && settings.open) settings.close();
    let dlg = document.getElementById("reminder");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "reminder";
      dlg.className = "sheet";
      dlg.setAttribute("aria-labelledby", "reminderTitle");
      document.body.appendChild(dlg);
    }
    drawReminder();
    dlg.showModal();
  };
  VS.actions["close-reminder"] = () => document.getElementById("reminder").close();
  VS.actions["remind-day"] = (el) => {
    const d = el.dataset.day;
    rem.days = rem.days.includes(d) ? rem.days.filter((x) => x !== d) : rem.days.concat(d);
    keepTime(); drawReminder();
  };
  VS.actions["remind-preset"] = (el) => { rem.days = el.dataset.days.split(","); keepTime(); drawReminder(); };
  const keepTime = () => { const t = VS.$("#remindTime"); if (t && t.value) rem.time = t.value; };

  VS.actions["remind-add"] = () => {
    keepTime();
    if (!rem.days.length || !rem.time) return;
    const [h, m] = rem.time.split(":").map(Number);
    const d = new Date();
    for (let i = 0; i < 8; i++) {
      const c = new Date(); c.setDate(c.getDate() + i); c.setHours(h, m, 0, 0);
      if (c > new Date() && rem.days.some((x) => JS_DAY[x] === c.getDay())) { d.setTime(c.getTime()); break; }
    }
    const day = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
    const now = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
    const url = location.origin + location.pathname;
    const byday = DAYS.map(([x]) => x).filter((x) => rem.days.includes(x)).join(",");
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//VOLISH//Study reminder//EN", "BEGIN:VEVENT",
      "UID:vocabstudy-reminder-" + now + "@vocabstudy", "DTSTAMP:" + now,
      "DTSTART:" + day + "T" + pad(h) + pad(m) + "00", "DURATION:PT10M", "RRULE:FREQ=WEEKLY;WKST=SA;BYDAY=" + byday,
      "SUMMARY:VOLISH — recall your words",
      "DESCRIPTION:A few minutes today keeps them for good. Open VOLISH: " + url,
      "URL:" + url,
      "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:Time for VOLISH", "TRIGGER:PT0M", "END:VALARM",
      "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "volish-reminder.ics";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    VS.store.setSetting("reminderTime", rem.time);
    VS.store.setSetting("reminderDays", rem.days.slice());
    VS.store.setReminder(timeText(rem.time) + ", " + daysText(rem.days));
    document.getElementById("reminder").close();
    VS.toast("Open the file to add the reminder to your calendar.");
    VS.app.render();
  };

  /* ── Ways to keep going ───────────────────────────────────────── */
  function tools(p) {
    const newCount = Math.min(VS.newLeftToday(), p.newLeft);
    const quickN = VS.store.quickWords(10).length;
    const trickyN = VS.store.trickyWords().length;
    return html`
      <section class="home-tools" aria-labelledby="homeToolsTitle">
        <header class="home-sec-head">
          <h2 id="homeToolsTitle">Keep going</h2>
        </header>
        <div class="home-tools-grid">
          <a class="home-tool" href="#/new/cards" data-shortcut="new">
            <span class="home-tool-top">
              <span class="home-tool-ico" aria-hidden="true">${icon("cards-new")}</span>
              <span class="home-tool-go" aria-hidden="true">${icon("arrow-right", "icon-sm")}</span>
            </span>
            <span class="home-tool-name">New words</span>
            <span class="home-tool-note">${newCount ? newCount + " ready to learn" : "None today"}</span>
          </a>
          <a class="home-tool" href="#/quick" data-shortcut="quick">
            <span class="home-tool-top">
              <span class="home-tool-ico" aria-hidden="true">${icon("bolt")}</span>
              <span class="home-tool-go" aria-hidden="true">${icon("arrow-right", "icon-sm")}</span>
            </span>
            <span class="home-tool-name">Quick 5</span>
            <span class="home-tool-note">${quickN ? VS.plural(quickN, "word") + " to review" : "Nothing yet"}</span>
          </a>
          <a class="home-tool" href="#/tricky/quiz" data-shortcut="tricky">
            <span class="home-tool-top">
              <span class="home-tool-ico" aria-hidden="true">${icon("swap")}</span>
              <span class="home-tool-go" aria-hidden="true">${icon("arrow-right", "icon-sm")}</span>
            </span>
            <span class="home-tool-name">Mix-ups</span>
            <span class="home-tool-note">${trickyN ? VS.plural(trickyN, "word") + " to fix" : "All clear"}</span>
          </a>
        </div>
      </section>`;
  }

  function secHead(id, title, href, label) {
    return html`
      <header class="home-sec-head">
        <h2 id="${id}">${title}</h2>
        ${href ? html`<a class="home-card-link" href="${href}">${label}${icon("arrow-right", "icon-sm")}</a>` : ""}
      </header>`;
  }

  /* ── The week and mastery, in one report strip ────────────────── */
  function weekReport() {
    const week = VS.week.summary();
    const s = VS.store.statsFor(VS.allWords());
    const pm = s.total ? Math.round((s.mastered / s.total) * 100) : 0;
    const pl = s.total ? Math.round((s.learning / s.total) * 100) : 0;
    const max = Math.max(20, ...week.days.map((d) => (d.row ? d.row.answered : 0)));
    return html`
      <section class="home-week" aria-labelledby="homeWeekTitle">
        ${secHead("homeWeekTitle", "Your week", "#/progress", "Full progress")}
        <div class="home-week-card">
          <div class="home-week-grid">
            <div class="home-week-figure">
              <p class="home-week-number"><b>${week.answers}</b><span>${week.answers === 1 ? "answer" : "answers"}</span></p>
              <p class="home-week-meta">${week.answers
                ? VS.plural(week.studied, "day") + " studied this week"
                : "Study today and the week starts to fill."}</p>
            </div>
            <ol class="home-week-days" aria-label="Answers each day this week">
              ${week.days.map((d) => {
                const n = d.row ? d.row.answered : 0;
                const dayDate = new Date(d.date + "T12:00:00");
                const short = dayDate.toLocaleDateString("en-GB", { weekday: "short" }).slice(0, 2);
                const long = dayDate.toLocaleDateString("en-GB", { weekday: "long" });
                const h = n ? Math.max(8, Math.round((n / max) * 100)) : 0;
                return html`
                  <li class="${d.today ? "is-today" : ""} ${d.future ? "is-future" : ""}">
                    <span class="home-week-plot" aria-hidden="true"><i style="--h:${h}%"></i></span>
                    <small aria-hidden="true">${short}</small>
                    <span class="sr-only">${long}: ${VS.plural(n, "answer")}${d.today ? ", today" : ""}</span>
                  </li>`;
              })}
            </ol>
            <div class="home-mastery">
              <p class="home-mastery-head"><span>Mastery</span><b>${s.mastered} of ${s.total}</b></p>
              <span class="home-mastery-track" role="progressbar"
                    aria-label="Mastery: ${s.mastered} of ${s.total} words mastered"
                    aria-valuemin="0" aria-valuemax="${Math.max(1, s.total)}" aria-valuenow="${s.mastered}">
                <i class="is-mastered" style="--w:${pm}%"></i>
                <i class="is-learning" style="--w:${pl}%"></i>
              </span>
              <p class="home-mastery-counts">
                <span><i class="is-mastered" aria-hidden="true"></i>${s.mastered} mastered</span>
                <span><i class="is-learning" aria-hidden="true"></i>${s.learning} learning</span>
                <span><i class="is-new" aria-hidden="true"></i>${s.new} new</span>
              </p>
            </div>
          </div>
        </div>
      </section>`;
  }

  /* ── The three newest words, as index cards ───────────────────── */
  function recent() {
    const all = VS.allWords();
    if (!all.length) return html`
      <section class="home-recent-sec" aria-labelledby="homeRecentTitle">
        ${secHead("homeRecentTitle", "Recently added", "#/library", "Open library")}
        <div class="home-recent-empty">
          <span class="home-recent-art" aria-hidden="true">${EMPTY}</span>
          <div class="home-recent-empty-copy">
            <p>No words yet. The first one is the hardest — and it's one line away.</p>
            <a class="btn" href="#/library">Open library</a>
          </div>
        </div>
      </section>`;
    const newest = all.slice()
      .sort((a, b) => (a.added < b.added ? -1 : a.added > b.added ? 1 : 0))
      .slice(-3).reverse();
    return html`
      <section class="home-recent-sec" aria-labelledby="homeRecentTitle">
        ${secHead("homeRecentTitle", "Recently added", "#/library", "Open library")}
        <div class="home-words">
          ${newest.map((w) => {
            const s = VS.store.status(w.id);
            const label = s === "mastered" ? "Mastered" : s === "learning" ? "Learning" : "New";
            const sense = VS.ui.shortDef(w.definition || "") || VS.ui.senseOf(w);
            return html`
              <article class="home-word-card" data-status="${s}">
                <button class="home-word-open" type="button" data-action="word-open" data-id="${w.id}">
                  <span class="home-word-card-word" lang="en">${VS.cap(w.word)}</span>
                  ${sense ? html`<span class="home-word-card-sense" title="${sense}">${sense}</span>` : ""}
                  ${w.example ? html`<span class="home-word-card-ex" dir="auto">${w.example}</span>` : ""}
                </button>
                <div class="home-word-card-foot">
                  <span class="home-word-card-meta" data-s="${s}">
                    <i aria-hidden="true"></i>${label}${w.added ? html` · ${VS.ui.dateText(w.added)}` : ""}
                  </span>
                  ${VS.ui.speakButton(w.word, `Hear “${w.word}”`)}
                </div>
              </article>`;
          })}
        </div>
      </section>`;
  }

  /* ── The roadmap, only when one is active ─────────────────────── */
  function roadmap() {
    if (!VS.paths || !VS.store || typeof VS.store._state !== "function" ||
        typeof VS.paths.byId !== "function" || typeof VS.paths.summary !== "function") return "";
    let progress = null;
    try { progress = VS.store._state().pathProgress; } catch (e) { return ""; }
    if (!progress || !progress.roadmapId) return "";
    const rm = VS.paths.byId(progress.roadmapId);
    if (!rm) return "";
    const s = VS.paths.summary(progress, VS.paths.todayKey());
    const pct = s.totalDays > 0 ? Math.min(1, s.doneDays / s.totalDays) : 0;
    const now = Math.min(s.doneDays, s.totalDays);
    const vmax = s.totalDays > 0 ? s.totalDays : 1;
    const finish = s.finishKey && typeof VS.paths.formatKey === "function"
      ? VS.paths.formatKey(s.finishKey) : "";
    return html`
      <section class="home-strip home-roadmap" aria-labelledby="homeRoadmapTitle">
        <span class="home-strip-ico" aria-hidden="true">${icon("book-open")}</span>
        <div class="home-strip-copy">
          <p class="home-strip-kicker">Roadmap</p>
          <h2 id="homeRoadmapTitle">${rm.title}</h2>
          <p class="home-strip-meta">Day ${s.dayNumber} of ${s.totalDays} · ${VS.plural(s.streak, "day")} streak${finish ? " · finish around " + finish : ""}</p>
          <div class="home-strip-bar">
            <div class="progress" role="progressbar" aria-label="Roadmap progress: ${now} of ${vmax} days done"
                 aria-valuemin="0" aria-valuemax="${vmax}" aria-valuenow="${now}"><i style="--value:${pct}"></i></div>
          </div>
        </div>
        <a class="btn btn-tonal home-strip-btn" href="#/today">Continue</a>
      </section>`;
  }

  function backup() {
    const started = VS.store.totals().started;
    if (started < 20) return "";
    const last = VS.store.lastBackup();
    const days = last ? Math.round((new Date(VS.todayKey()) - new Date(last)) / 864e5) : Infinity;
    if (days < 7) return "";
    const ignored = VS.store.backupNudgeIgnored();
    const sinceIgnored = ignored ? Math.round((new Date(VS.todayKey()) - new Date(ignored)) / 864e5) : Infinity;
    if (sinceIgnored < 7) return "";
    return html`
      <section class="home-strip home-backup" aria-labelledby="homeBackupTitle">
        <span class="home-strip-ico" aria-hidden="true">${icon("download")}</span>
        <div class="home-strip-copy">
          <p class="home-strip-kicker">Backup</p>
          <h2 id="homeBackupTitle">Keep your words safe</h2>
          <p class="home-strip-meta">${VS.plural(started, "word")} · ${last ? VS.plural(days, "day") + " ago" : "never backed up"}</p>
        </div>
        <a class="btn home-backup-btn" href="#/backup">Back up</a>
        <button class="icon-btn home-backup-x" type="button" data-action="backup-ignore" aria-label="Hide backup reminder for a week">${icon("x", "icon-sm")}</button>
      </section>`;
  }

  VS.actions["backup-ignore"] = () => {
    VS.store.ignoreBackupNudge();
    VS.toast("Hidden for a week. We'll remind you again next week.");
    VS.app.render();
  };

  /* ── Small facts ──────────────────────────────────────────────── */
  const greeting = () => {
    const h = new Date().getHours();
    return h < 5 ? "Good evening" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
  };
  const dateText = () => new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

  VS.views.home = {
    title: () => "Home",

    render() {
      const p = plan();
      const c = copy(p);
      const act = action(p);
      const celOn = !VS.celebrate || VS.celebrate.enabled() !== false;
      const ch = VS.celebrate?.claimHome?.() || null;
      homeGoalJustDone = !!(ch && ch.goalJustDone);
      const streak = p.t.streak || 0;
      const streakFresh = prevStreak !== null && streak > prevStreak;
      prevStreak = streak;
      const g = goal(p.t, celOn);
      let cheer = "";
      if (ch && ch.streakHit >= 7) {
        const hit = ch.streakHit;
        cheer = hit === 7 ? "7 days in a row — a habit now, not a day's enthusiasm."
          : hit === 30 ? "30 days in your bank. Your words feel it."
          : hit === 100 ? "100 days in a row — this is who you are as a learner now."
          : hit === 365 ? "A full year: 365 days in your bank."
          : hit === 60 ? `${hit} days in a row — your memory has a rhythm now.`
          : `${hit} days in a row.`;
      }
      const hasWords = VS.allWords().length > 0;
      const roadmapHtml = roadmap();
      const backupHtml = backup();
      return html`
        <div class="page home-page view-enter">
          <div class="home-intro">
            <header class="home-head">
              <a class="brand home-brand" href="${VS.homeHref}" aria-label="VOLISH — home">${VS.brandMark}<span class="brand-text"><span class="brand-name">VOLISH</span></span></a>
              <div class="home-head-row">
                <div class="home-head-copy">
                  <p class="home-hello">${greeting()}.</p>
                  <p class="home-date"><time datetime="${VS.todayKey()}">${dateText()}</time></p>
                </div>
                ${streak ? html`
                  <span class="home-streak ${streakFresh ? "is-fresh" : ""}" aria-label="Streak: ${VS.plural(streak, "day")}">
                    <span class="home-streak-ico" aria-hidden="true">${icon("flame")}</span>
                    <span class="home-streak-copy"><b>${streak}</b><span>${streak === 1 ? "day" : "days"}<br>streak</span></span>
                  </span>` : ""}
              </div>
            </header>

            <div class="home-hero ${g.markup ? "" : "no-goal"}">
              <div class="home-hero-copy">
                <p class="home-kicker"><span class="home-kicker-dot" aria-hidden="true"></span>${c.kicker}</p>
                <h1 id="home-title" tabindex="-1">${c.markup}</h1>
                <p class="home-hero-line">${c.line}</p>
                ${actionTile(act)}
                ${cheer ? html`
                  <p class="home-cheer" role="status">${icon("flame", "icon-sm")}<span>${cheer}</span></p>` : ""}
              </div>
              ${g.markup}
              ${stageMap(p)}
            </div>
          </div>

          ${hasWords ? tools(p) : ""}
          ${hasWords ? weekReport() : ""}
          ${recent()}
          ${(roadmapHtml || backupHtml) ? html`
            <div class="home-bottom">${roadmapHtml}${backupHtml}</div>` : ""}
        </div>`;
    },

    mount(root) {},

    leave() {},
  };

  // A word just filled in by auto-fill: redraw the recent cards.
  VS.autofill.onFill(() => { if (VS.app.current() === "home") VS.app.render(); });
})();
