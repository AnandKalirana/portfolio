/* Scroll behaviour for the manuscript: scroll-craft engine wiring, day-to-night ramp,
   scroll spy, copy buttons and the certificate viewer. Returns a cleanup function. */

type Engine = { mount: (root: ParentNode) => { destroy: () => void } };

export function startMotion(): () => void {
  const engine = (window as unknown as { ScrollCraft?: Engine }).ScrollCraft;
  if (!engine) return () => {};

  const d = document;
  const root = d.documentElement;
  const cleanups: Array<() => void> = [];
  const on = <T extends EventTarget>(t: T, ev: string, fn: EventListenerOrEventListenerObject, opt?: AddEventListenerOptions | boolean) => {
    t.addEventListener(ev, fn, opt);
    cleanups.push(() => t.removeEventListener(ev, fn, opt));
  };
  const clamp = (x: number, a: number, b: number) => (x < a ? a : x > b ? b : x);

  root.classList.add("js");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sysDark = matchMedia("(prefers-color-scheme: dark)");

  /* ---- day to night: the lamp comes on as the last chapter arrives ---- */
  let mode: "auto" | "light" | "dark" = "auto";
  let ramp = 0;
  let shown = -1;
  let tween = 0;
  let tweening = false;
  try {
    const sm = localStorage.getItem("ms-theme");
    if (sm === "light" || sm === "dark") mode = sm;
  } catch {}
  const baseNight = () => (mode === "dark" ? 1 : mode === "light" ? 0 : sysDark.matches ? 1 : 0);
  const target = () => {
    const b = baseNight();
    return mode === "auto" && b === 0 && !reduce ? Math.max(b, ramp) : b;
  };
  const apply = (n: number) => {
    if (Math.abs(n - shown) < 0.002) return;
    shown = n;
    root.style.setProperty("--night", n.toFixed(3));
    root.style.colorScheme = n > 0.5 ? "dark" : "light";
    const dark = n > 0.5;
    d.querySelectorAll("[data-theme-toggle]").forEach((b) => b.setAttribute("aria-pressed", String(dark)));
    d.querySelectorAll("[data-theme-label]").forEach((l) => (l.textContent = dark ? "Daylight" : "After hours"));
  };
  const sync = () => {
    if (!tweening) apply(target());
  };
  const go = (to: number) => {
    const from = shown < 0 ? 0 : shown;
    const t0 = performance.now();
    const dur = reduce ? 1 : 520;
    cancelAnimationFrame(tween);
    tweening = true;
    const step = (t: number) => {
      const k = clamp((t - t0) / dur, 0, 1);
      apply(from + (to - from) * (k * k * (3 - 2 * k)));
      if (k < 1) tween = requestAnimationFrame(step);
      else {
        tweening = false;
        sync();
      }
    };
    step(t0);
  };
  d.querySelectorAll("[data-theme-toggle]").forEach((b) =>
    on(b, "click", () => {
      mode = shown > 0.5 ? "light" : "dark";
      try {
        localStorage.setItem("ms-theme", mode);
      } catch {}
      go(mode === "dark" ? 1 : 0);
    }),
  );
  on(sysDark, "change", sync);
  cleanups.push(() => cancelAnimationFrame(tween));
  const contact = d.getElementById("contact")!;
  const nightRamp = () => {
    const top = contact.getBoundingClientRect().top;
    ramp = clamp((innerHeight * 0.95 - top) / (innerHeight * 0.55), 0, 1);
    sync();
  };
  apply(target());

  /* ---- scroll engine: sideways rail and pinned prologue on roomy screens only ---- */
  const hero = d.getElementById("prologue")!;
  const proj = d.getElementById("projects")!;
  const panRail = proj.querySelector<HTMLElement>(".pan-rail")!;
  const panSpan = proj.getAttribute("data-pan-span") || "4.4";
  let api: { destroy: () => void } | null = null;
  let wasDesk: boolean | null = null;
  const resetAct = (el: HTMLElement) => {
    el.style.removeProperty("height");
    el.classList.remove("sc-act--pinned");
    const st = el.querySelector<HTMLElement>("[data-sc-stage]");
    if (st) {
      st.classList.remove("sc-stage");
      st.style.cssText = "";
    }
  };
  const setup = () => {
    const desk = innerWidth >= 1100 && innerHeight >= 720;
    if (api && desk === wasDesk) return;
    if (api) {
      api.destroy();
      [hero, proj].forEach(resetAct);
      panRail.style.transform = "";
      panRail.removeAttribute("data-sc-pan");
    }
    wasDesk = desk;
    root.classList.toggle("pan-on", desk);
    hero.setAttribute("data-sc-act", desk ? "pin" : "flow");
    hero.setAttribute("data-sc-span", "1.7");
    proj.setAttribute("data-sc-act", desk ? "pan" : "flow");
    proj.setAttribute("data-sc-span", panSpan);
    if (desk) panRail.setAttribute("data-sc-pan", "0.04");
    api = engine.mount(d);
  };
  setup();
  let rt = 0;
  on(window, "resize", () => {
    clearTimeout(rt);
    rt = window.setTimeout(setup, 200);
  });
  cleanups.push(() => {
    clearTimeout(rt);
    if (api) {
      api.destroy();
      [hero, proj].forEach(resetAct);
      panRail.style.transform = "";
      root.classList.remove("pan-on");
    }
  });

  /* ---- scroll spy + night ramp (one rAF) ---- */
  const secs = ["prologue", "about", "projects", "experience", "skills", "contact"].map((id) => d.getElementById(id)!);
  const links = Array.from(d.querySelectorAll<HTMLElement>("[data-s]"));
  const spy = () => {
    const y = innerHeight * 0.4;
    let cur = "prologue";
    secs.forEach((s) => {
      if (s.getBoundingClientRect().top <= y) cur = s.id;
    });
    links.forEach((a) => {
      const isOn = a.getAttribute("data-s") === cur;
      a.classList.toggle("on", isOn);
      if (isOn) {
        a.setAttribute("aria-current", "true");
        const c = a.closest<HTMLElement>(".chips");
        if (c && a.offsetParent) c.scrollTo({ left: a.offsetLeft - 16, behavior: reduce ? "auto" : "smooth" });
      } else a.removeAttribute("aria-current");
    });
  };
  let tick = false;
  on(
    window,
    "scroll",
    () => {
      if (tick) return;
      tick = true;
      requestAnimationFrame(() => {
        spy();
        nightRamp();
        tick = false;
      });
    },
    { passive: true },
  );
  spy();
  nightRamp();

  /* ---- stamps ---- */
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.35 },
  );
  d.querySelectorAll(".flow,.ticket").forEach((n) => io.observe(n));
  cleanups.push(() => io.disconnect());

  /* ---- certificate viewer ---- */
  const lb = d.getElementById("lb") as HTMLDialogElement | null;
  const lbi = d.getElementById("lbi") as HTMLImageElement | null;
  if (lb && lbi) {
    d.querySelectorAll<HTMLElement>("[data-cert]").forEach((b) =>
      on(b, "click", () => {
        const im = b.querySelector("img")!;
        lbi.src = im.currentSrc || im.src;
        lbi.alt = im.alt;
        if (lb.showModal) lb.showModal();
        else lb.setAttribute("open", "");
      }),
    );
    const closeLb = () => (lb.close ? lb.close() : lb.removeAttribute("open"));
    const x = d.getElementById("lbx");
    if (x) on(x, "click", closeLb);
    on(lb, "click", (e) => {
      if (e.target === lb) closeLb();
    });
  }

  /* ---- copy ---- */
  const toast = d.getElementById("toast");
  let tt = 0;
  const say = (m: string) => {
    if (!toast) return;
    toast.textContent = m;
    clearTimeout(tt);
    tt = window.setTimeout(() => (toast.textContent = ""), 2200);
  };
  d.querySelectorAll<HTMLElement>("[data-copy]").forEach((b) =>
    on(b, "click", () => {
      const v = b.getAttribute("data-copy") || "";
      const fb = () => {
        const r = d.createRange();
        const a = b.previousElementSibling;
        if (a) {
          r.selectNodeContents(a);
          const s = getSelection();
          s?.removeAllRanges();
          s?.addRange(r);
        }
        say("Select and copy: " + v);
      };
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(v).then(() => say("Copied " + v), fb);
      else fb();
    }),
  );

  return () => cleanups.forEach((f) => f());
}
