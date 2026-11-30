// The home page's own script, loaded after site.js (it uses site.js's $, $$, tween, reduceMotion and header).
// It runs one thing: "Prepare a case in four clicks", a working miniature with a fictional sample case.
// No tracking, nothing sent anywhere: the sample case lives only in the page.
{
  // The time given back uses Sparki's own estimate per task (a trained paralegal's minutes, less the seconds a person
  // spends reviewing Sparki's work), the same estimates as the product's Performance page. For the sample case it
  // comes to about 6.6 hours: 8 documents read, 1 problem written up, 319 form answers drafted, 2 USCIS forms filled.
  const EST = { doc: 8 - 20 / 60, find: 6 - 30 / 60, answer: 1 - 5 / 60, form: 20 - 120 / 60 };
  const demo = $("#taste");
  const pile = $("#pile");
  const target = $("#target");
  const pctEl = $("#pct");
  const meter = $("#meter");
  const statusEl = $("#status");
  let S = { pct: 0, min: 0, t0: 0, started: false };
  let timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, reduceMotion ? Math.min(ms, 60) : ms));
  const status = (t) => (statusEl.textContent = t);
  const elapsed = () => (performance.now() - S.t0) / 1000;
  const setPct = (v) => {
    const from = S.pct;
    S.pct = v;
    meter.style.width = `${v}%`;
    tween(from, v, 1200, (x) => (pctEl.textContent = Math.round(x)));
  };
  const addMinutes = (m) => (S.min += m);
  const count = (el, to, ms = 400) => tween(Number(el.textContent) || 0, to, ms, (x) => (el.textContent = Math.round(x)));

  // Show one step's pane. Someone working by keyboard is taken along: when the button they pressed leaves with its
  // pane, focus goes to the next pane's button, or to the miniature itself while Sparki is working.
  const show = (name) => {
    const hadFocus = demo.contains(document.activeElement);
    $$(".pane", demo).forEach((p) => p.classList.toggle("on", p.dataset.pane === name));
    if (hadFocus) {
      const next = $(".pane.on .hot:not(:disabled)", demo) || (name === "drop" ? pile : demo);
      next.focus({ preventScroll: true });
    }
    const top = demo.getBoundingClientRect().top;
    if (window.innerWidth < 760 && top < 0) {
      window.scrollTo({ top: top + window.scrollY - header.offsetHeight - 10, behavior: reduceMotion ? "auto" : "smooth" });
    }
  };
  // Before a pressed button leaves the screen, keep the keyboard's place: focus rests on the miniature itself.
  const hold = () => {
    if (demo.contains(document.activeElement)) demo.focus({ preventScroll: true });
  };
  const stepTo = (n) =>
    $$("#steps li").forEach((li, i) => {
      li.classList.toggle("on", i === n);
      li.classList.toggle("done", i < n);
      if (i === n) li.setAttribute("aria-current", "step");
      else li.removeAttribute("aria-current");
    });
  const srcSwitch = (which) => {
    $$(".src[data-src]", demo).forEach((b) => {
      b.classList.toggle("on", b.dataset.src === which);
      b.setAttribute("aria-pressed", String(b.dataset.src === which));
    });
    $("#sheetDiv").hidden = which !== "div";
    $("#sheetMar").hidden = which !== "mar";
    $("#docName").textContent = which === "div" ? "Divorce judgment" : "Marriage certificate";
    $("#docPage").textContent = which === "div" ? "page 2 of 2" : "page 1 of 1";
  };
  const type = (el, text, ms) => {
    if (reduceMotion) return void (el.textContent = text);
    let i = 0;
    const per = Math.max(14, ms / text.length);
    const tick = () => {
      i += 1;
      el.textContent = text.slice(0, i);
      if (i < text.length) timers.push(setTimeout(tick, per));
    };
    tick();
  };

  const reset = () => {
    timers.forEach(clearTimeout);
    timers = [];
    S = { pct: 0, min: 0, t0: 0, started: false };
    meter.style.width = "0%";
    pctEl.textContent = "0";
    pile.classList.remove("gone", "drag");
    pile.style.transform = "";
    target.classList.remove("over");
    $$(".rr", demo).forEach((r) => r.classList.remove("in", "done"));
    $("#rsum").classList.remove("in");
    $("#need").classList.remove("resolved", "asking");
    $("#reply").classList.add("hide");
    $('[data-act="send"]', demo).hidden = false;
    srcSwitch("div");
    $$(".fr", demo).forEach((r) => {
      r.classList.remove("f");
      $(".v", r).textContent = "";
    });
    $("#c130").textContent = "0";
    $("#c485").textContent = "0";
    $("#ready").classList.remove("in");
    const fill = $("#fillBtn");
    fill.classList.remove("quiet");
    fill.disabled = false;
    fill.textContent = "Fill USCIS forms";
    $$(".sh", demo).forEach((s) => s.classList.remove("in"));
    $$("#plist li").forEach((l) => l.classList.remove("in"));
    $("#pbadges").classList.remove("in");
    $("#pkgGo").classList.remove("gone");
    $("#pkgwrap").classList.remove("built");
    $("#doneO").classList.remove("on");
    show("drop");
    stepTo(0);
    status("Waiting for the client's documents");
  };

  // Step 1: the files go into the case, dragged or clicked.
  const drop = () => {
    if (S.started) return;
    hold();
    S.started = true;
    S.t0 = performance.now();
    const a = pile.getBoundingClientRect();
    const b = target.getBoundingClientRect();
    const now = new DOMMatrixReadOnly(getComputedStyle(pile).transform);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2) + now.m41;
    const dy = b.top + b.height / 2 - (a.top + a.height / 2) + now.m42;
    pile.classList.remove("drag");
    pile.style.transform = `translate(${dx.toFixed(0)}px, ${dy.toFixed(0)}px) scale(0.35)`;
    pile.classList.add("gone");
    status("Reading 8 documents");
    later(() => {
      show("read");
      const rows = $$(".rr", demo);
      rows.forEach((r, i) => {
        later(() => r.classList.add("in"), 80 + i * 150);
        later(() => {
          r.classList.add("done");
          addMinutes(EST.doc);
          setPct(Math.round((68 * (i + 1)) / rows.length));
        }, 80 + i * 150 + 420);
      });
      const end = 80 + rows.length * 150 + 560;
      later(() => {
        $("#rsum").classList.add("in");
        addMinutes(EST.find);
        status("1 needs you");
      }, end);
      later(() => {
        show("review");
        stepTo(1);
      }, end + 1500);
    }, 480);
  };
  let grab = null;
  const overTarget = () => {
    const a = pile.getBoundingClientRect();
    const b = target.getBoundingClientRect();
    const x = a.left + a.width / 2;
    const y = a.top + a.height / 2;
    return x > b.left - 24 && x < b.right + 24 && y > b.top - 24 && y < b.bottom + 24;
  };
  pile.addEventListener("pointerdown", (e) => {
    if (S.started) return;
    grab = { x: e.clientX, y: e.clientY, moved: false };
    pile.setPointerCapture(e.pointerId);
    pile.classList.add("drag");
  });
  pile.addEventListener("pointermove", (e) => {
    if (!grab) return;
    const dx = e.clientX - grab.x;
    const dy = e.clientY - grab.y;
    if (Math.hypot(dx, dy) > 6) grab.moved = true;
    pile.style.transform = `translate(${dx}px, ${dy}px) rotate(${(dx * 0.015).toFixed(2)}deg)`;
    target.classList.toggle("over", overTarget());
  });
  const release = () => {
    if (!grab) return;
    const go = overTarget() || !grab.moved;
    grab = null;
    target.classList.remove("over");
    if (go) return drop();
    pile.classList.remove("drag");
    pile.style.transform = "";
  };
  pile.addEventListener("pointerup", release);
  pile.addEventListener("pointercancel", release);
  pile.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    drop();
  });

  // Step 2: the one thing that needs the attorney.
  const resolve = (text) => {
    hold();
    const need = $("#need");
    need.classList.remove("asking");
    need.classList.add("resolved");
    $("#recText").textContent = text;
    setPct(86);
    status("Nothing open. Forms next");
    later(() => {
      show("forms");
      stepTo(2);
      status("Ready to fill the forms");
    }, 1500);
  };
  const send = () => {
    hold();
    $('[data-act="send"]', demo).hidden = true;
    status("Sent to Mariana");
    later(() => {
      $("#reply").classList.remove("hide");
      // The decree she sends is not added to the estimate: the page's one figure is for the sample's 8 documents.
      status("Mariana replied · file checked");
    }, 1000);
    later(() => resolve("Settled by the final decree (p.3) · confirmed by you · just now"), 2300);
  };

  // Step 3: the forms.
  const fill = () => {
    hold();
    const b = $("#fillBtn");
    b.classList.add("quiet");
    b.disabled = true;
    b.textContent = "Forms filled";
    status("Drafting the I-130 and I-485");
    const left = $$("#f130 .fr");
    const right = $$("#f485 .fr");
    left
      .flatMap((r, i) => [r, right[i]])
      .filter(Boolean)
      .forEach((r, i) =>
        later(() => {
          type($(".v", r), $(".v", r).dataset.v, 260);
          r.classList.add("f");
        }, 120 + i * 140),
      );
    count($("#c130"), 160, 1700);
    count($("#c485"), 159, 1700);
    addMinutes(319 * EST.answer);
    setPct(100);
    later(() => {
      addMinutes(2 * EST.form);
      $("#ready").classList.add("in");
      status("Ready for your review and signature");
    }, 1900);
    later(() => {
      show("package");
      stepTo(3);
      status("Package next");
    }, 3800);
  };

  // Step 4: the package, then the result: your time beside Sparki's estimate of a paralegal's.
  const build = () => {
    hold();
    $("#pkgGo").classList.add("gone");
    $("#pkgwrap").classList.add("built");
    status("Assembling in USCIS's order");
    const sheets = $$(".sh", demo);
    const items = $$("#plist li");
    sheets.forEach((s, i) =>
      later(() => {
        s.classList.add("in");
        items[i].classList.add("in");
      }, 150 + i * 230),
    );
    later(() => {
      $("#pbadges").classList.add("in");
      status("Package ready to sign");
    }, 150 + sheets.length * 230 + 200);
    later(() => {
      const s = Math.max(1, Math.round(elapsed()));
      $("#doneT").textContent = s < 60 ? `${s} seconds` : `${Math.floor(s / 60)} min ${s % 60} s`;
      $("#doneH").textContent = (S.min / 60).toFixed(1);
      $("#doneO").classList.add("on");
      $$("#steps li").forEach((l) => {
        l.classList.remove("on");
        l.classList.add("done");
        l.removeAttribute("aria-current");
      });
      $("#doneO .btn").focus({ preventScroll: true });
    }, 150 + sheets.length * 230 + 1400);
  };

  $("#try").addEventListener("click", (event) => {
    const b = event.target.closest("[data-act],[data-src]");
    if (!b) return;
    if (b.dataset.src) return srcSwitch(b.dataset.src);
    const act = b.dataset.act;
    if (act === "drop") drop();
    else if (act === "ok") resolve("Confirmed as reviewed by you · just now");
    else if (act === "ask") {
      $("#need").classList.add("asking");
      status("Message drafted in Spanish");
      $('[data-act="send"]', demo).focus({ preventScroll: true });
    } else if (act === "send") send();
    else if (act === "fill") fill();
    else if (act === "build") build();
    else if (act === "again") reset();
  });
  reset();
}
