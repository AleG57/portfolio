/**
 * "Magic lamp" page transition: the page below the top bar is sucked into a button,
 * then the next page pours back out of a button.
 * The page is copied into thin horizontal strips; each strip is squeezed along a funnel
 * that leads to the button, and slides up into it.
 */

const ACTIVE_CLASS = "genie-active";
const NAV_SELECTOR = "nav[data-genie-nav]";
const STRIP_HEIGHT = 16;
const OUT_MS = 480;
const IN_MS = 560;

/** Fired on window when a transition has finished and the real page is visible again. */
export const GENIE_END_EVENT = "genie:end";

interface Target {
  x: number;
  y: number;
  width: number;
}

interface Overlay {
  el: HTMLElement;
  strips: HTMLElement[];
  width: number;
  height: number;
}

let busy = false;

export const genieActive = () => document.documentElement.classList.contains(ACTIVE_CLASS);

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * t);
const easeIn = (t: number) => t * t;

type Matrix = number[];

const adjugate = (m: Matrix): Matrix => [
  m[4] * m[8] - m[5] * m[7], m[2] * m[7] - m[1] * m[8], m[1] * m[5] - m[2] * m[4],
  m[5] * m[6] - m[3] * m[8], m[0] * m[8] - m[2] * m[6], m[2] * m[3] - m[0] * m[5],
  m[3] * m[7] - m[4] * m[6], m[1] * m[6] - m[0] * m[7], m[0] * m[4] - m[1] * m[3],
];

const multiply = (a: Matrix, b: Matrix): Matrix => {
  const c: Matrix = [];
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++) c[3 * i + j] = a[3 * i] * b[j] + a[3 * i + 1] * b[3 + j] + a[3 * i + 2] * b[6 + j];
  return c;
};

const basisToPoints = (p: number[]): Matrix => {
  const m = [p[0], p[2], p[4], p[1], p[3], p[5], 1, 1, 1];
  const a = adjugate(m);
  const v = [0, 1, 2].map((i) => a[3 * i] * p[6] + a[3 * i + 1] * p[7] + a[3 * i + 2]);
  return multiply(m, [v[0], 0, 0, 0, v[1], 0, 0, 0, v[2]]);
};

/** CSS transform that maps a w x h box onto four corners (top left, top right, bottom left, bottom right). */
function quadTransform(w: number, h: number, corners: number[]): string {
  const t = multiply(basisToPoints(corners), adjugate(basisToPoints([0, 0, w, 0, 0, h, w, h])));
  const k = t.map((value) => value / t[8]);
  return `matrix3d(${[k[0], k[3], 0, k[6], k[1], k[4], 0, k[7], 0, 0, 1, 0, k[2], k[5], 0, 1].join(",")})`;
}

const nextFrames = (count: number) =>
  new Promise<void>((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      resolve();
    };
    const step = (left: number) => (left <= 0 ? finish() : requestAnimationFrame(() => step(left - 1)));
    step(count);
    // Frames stop in a hidden tab: never leave the page waiting.
    setTimeout(finish, 250);
  });

const targetOfElement = (el: Element): Target => {
  const rect = el.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, width: rect.width };
};

/** The visible button with this key, else the menu button (small screens), else the fallback. */
function findTarget(key: string, fallback: Target): Target {
  const candidates = [
    ...Array.from(document.querySelectorAll(`[data-genie-key="${key}"]`)),
    ...Array.from(document.querySelectorAll("[data-genie-menu]")),
  ];
  const el = candidates.find((candidate) => candidate.getClientRects().length > 0);
  return el ? targetOfElement(el) : fallback;
}

const pageRoot = () => document.querySelector<HTMLElement>(NAV_SELECTOR)?.parentElement ?? null;

/** Empties the parts of the copy that sit above or below the screen, keeping their height. */
function prune(original: Element, copy: Element, depth: number, viewportHeight: number) {
  for (let i = 0; i < original.children.length; i++) {
    const source = original.children[i];
    const target = copy.children[i] as HTMLElement | undefined;
    if (!target || source.matches(NAV_SELECTOR)) continue;
    const rect = source.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) continue;
    if (rect.bottom < -80 || rect.top > viewportHeight + 80) {
      target.replaceChildren();
      target.style.boxSizing = "border-box";
      target.style.height = `${rect.height}px`;
      target.style.minHeight = `${rect.height}px`;
    } else if (depth > 0) {
      prune(source, target, depth - 1, viewportHeight);
    }
  }
}

function buildOverlay(root: HTMLElement): Overlay {
  const width = document.documentElement.clientWidth;
  const height = window.innerHeight;
  const rect = root.getBoundingClientRect();

  const proto = root.cloneNode(true) as HTMLElement;

  // Remember sideways scroll positions, which a copy does not keep.
  const sources = root.querySelectorAll<HTMLElement>("*");
  const copies = proto.querySelectorAll<HTMLElement>("*");
  sources.forEach((source, i) => {
    if (source.scrollLeft) copies[i]?.setAttribute("data-genie-scroll", String(source.scrollLeft));
  });

  prune(root, proto, 3, height);
  proto.querySelector(NAV_SELECTOR)?.remove();
  proto.querySelectorAll<HTMLElement>("*").forEach((el) => {
    el.removeAttribute("id");
    // Parts that are still waiting to fade in are shown in their final place.
    if (el.style.opacity !== "" && parseFloat(el.style.opacity) < 1) {
      el.style.opacity = "1";
      el.style.transform = "none";
    }
  });
  Object.assign(proto.style, {
    position: "absolute",
    left: `${rect.left}px`,
    width: `${rect.width}px`,
    height: `${rect.height}px`,
    margin: "0",
  });

  const el = document.createElement("div");
  el.className = "genie-overlay";
  el.setAttribute("aria-hidden", "true");
  el.setAttribute("inert", "");

  const strips: HTMLElement[] = [];
  const count = Math.ceil(height / STRIP_HEIGHT);
  for (let i = 0; i < count; i++) {
    const strip = document.createElement("div");
    strip.className = "genie-strip";
    strip.style.width = `${width}px`;
    // One extra pixel hides the seams between strips.
    strip.style.height = `${STRIP_HEIGHT + 1}px`;
    const copy = proto.cloneNode(true) as HTMLElement;
    copy.style.top = `${rect.top - i * STRIP_HEIGHT}px`;
    strip.appendChild(copy);
    el.appendChild(strip);
    strips.push(strip);
  }
  document.body.appendChild(el);
  el.querySelectorAll<HTMLElement>("[data-genie-scroll]").forEach((scrolled) => {
    scrolled.scrollLeft = Number(scrolled.getAttribute("data-genie-scroll"));
  });

  return { el, strips, width, height };
}

/** Draws the page at a point of the effect: 0 is the whole page, 1 is fully inside the button. */
function draw(overlay: Overlay, target: Target, progress: number) {
  const { width, height, strips, el } = overlay;
  const bend = easeInOut(clamp(progress / 0.5)); // the funnel forms
  const slide = easeIn(clamp((progress - 0.12) / 0.88)); // the page slides up into it

  const mouthY = clamp(target.y / height) * height;
  const span = Math.max(height - mouthY, 1);
  const mouthLeft = target.x - target.width / 2;
  const mouthRight = target.x + target.width / 2;

  // Left and right edge of the funnel at a height on screen.
  const edges = (y: number): [number, number] => {
    const pull = bend * (1 - easeInOut(clamp((y - mouthY) / span)));
    return [mouthLeft * pull, width + (mouthRight - width) * pull];
  };

  const top = mouthY * bend;
  const offset = slide * (height - mouthY + STRIP_HEIGHT);

  strips.forEach((strip, i) => {
    const y = i * STRIP_HEIGHT - offset;
    if (y + STRIP_HEIGHT <= top) {
      strip.style.visibility = "hidden";
      return;
    }
    // Each strip is bent into a trapezoid, so the sides and the content follow the curve smoothly.
    const bottom = y + STRIP_HEIGHT + 1;
    const [topLeft, topRight] = edges(y);
    const [bottomLeft, bottomRight] = edges(bottom);
    strip.style.visibility = "visible";
    strip.style.transform = quadTransform(width, STRIP_HEIGHT + 1, [
      topLeft, y,
      Math.max(topRight, topLeft + 1), y,
      bottomLeft, bottom,
      Math.max(bottomRight, bottomLeft + 1), bottom,
    ]);
  });

  // Nothing shows above the mouth of the funnel.
  el.style.clipPath = `inset(${top.toFixed(1)}px 0 0 0)`;
  el.style.opacity = String(1 - 0.5 * clamp((progress - 0.88) / 0.12));
}

function play(overlay: Overlay, target: Target, from: number, to: number, duration: number) {
  return new Promise<void>((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      resolve();
    };
    const start = performance.now();
    const tick = () => {
      if (done) return;
      const t = clamp((performance.now() - start) / duration);
      draw(overlay, target, from + (to - from) * t);
      if (t < 1) requestAnimationFrame(tick);
      else finish();
    };
    draw(overlay, target, from);
    requestAnimationFrame(tick);
    // Frames stop in a hidden tab: never leave the page hidden.
    setTimeout(finish, duration + 400);
  });
}

interface TransitionOptions {
  /** Button the current page is sucked into. */
  into: Element;
  /** Key (data-genie-key) of the button the next page pours out of. */
  outOf: string;
  /** Changes the page, e.g. navigates. */
  go: () => void;
  /** Runs once the next page is in place, before it is shown, e.g. to set the scroll position. */
  settle?: () => void;
}

export async function genieTransition({ into, outOf, go, settle }: TransitionOptions) {
  if (busy) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    go();
    await nextFrames(2);
    settle?.();
    return;
  }

  busy = true;
  const html = document.documentElement;
  const intoTarget = targetOfElement(into);
  let overlay: Overlay | null = null;

  try {
    const current = pageRoot();
    if (current) overlay = buildOverlay(current);
    html.classList.add(ACTIVE_CLASS);
    if (overlay) {
      await play(overlay, intoTarget, 0, 1, OUT_MS);
      overlay.el.remove();
      overlay = null;
    }

    go();
    await nextFrames(3);
    settle?.();

    const next = pageRoot();
    if (next) {
      overlay = buildOverlay(next);
      await play(overlay, findTarget(outOf, intoTarget), 1, 0, IN_MS);
    }
  } finally {
    overlay?.el.remove();
    html.classList.remove(ACTIVE_CLASS);
    busy = false;
    window.dispatchEvent(new Event(GENIE_END_EVENT));
  }
}
