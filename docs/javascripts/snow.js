// Snow that falls through the whole page, behind it, and a bank at the end that
// grows where flakes land. From December to February. The mouse is the wind. Not
// for readers whose system asks for less motion.
(() => {
  const month = new Date().getMonth();
  if (month > 1 && month < 11) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  const layer = (name) => {
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.className = name;
    return canvas;
  };
  // Everything is in px of the page. The canvas is a piece of it, a bit larger
  // than the window, and scrolls along with it.
  const AROUND = 250;
  const sky = layer("snow");
  const ctx = sky.getContext("2d");
  // The title bar covers the page: the flakes that pass it are drawn in there too
  const bar = layer("snow-bar");
  const barCtx = bar.getContext("2d");
  let width = 0, skyHeight = 0, pageHeight = 0, barHeight = 0;
  let flakes = [];
  let last, frame;

  const BANK = 64, STEP = 8; // the bank's canvas is this high, a column of it this wide
  const bank = layer("snow-bank");
  const bankCtx = bank.getContext("2d");
  let depth = []; // of every column
  let bankChanged = true;

  const REACH = 170, STRONGEST = 900; // of the wind, in px and px a second
  const wind = { x: 0, y: 0, dx: 0, dy: 0, time: 0 };

  const FADE = 500; // px it takes a flake to melt

  const between = (from, to) => from + Math.random() * (to - from);

  // They all start above the page, wherever the reader is, and fall through it
  const flake = () => ({
    x: Math.random() * width,
    y: -5,
    size: between(1, 3.2),
    sway: between(0, Math.PI * 2),
    opacity: between(0.35, 0.85),
    dx: 0,
    dy: 0,
    // half of them melt on their way down, and are gone here
    melts: Math.random() < 0.5 ? between(Math.min(FADE, pageHeight), pageHeight) : Infinity,
  });
  const speed = (size) => 25 + size * 20; // px a second
  let due = 0; // flakes

  const drift = (x) => 27 + 7 * Math.sin(x / 170) + 4 * Math.sin(x / 67 + 2) + 2 * Math.sin(x / 29 + 1);

  // A flake makes a low heap, not a needle, and there is room for the footer
  const land = (x) => {
    const middle = Math.round(x / STEP);
    for (let i = -4; i <= 4; i++) {
      const column = middle + i;
      if (depth[column] < BANK - 8) depth[column] += 0.5 * Math.cos((i / 5) * (Math.PI / 2));
    }
    bankChanged = true;
  };

  const drawBank = (dark) => {
    bankChanged = false;
    const snow = bankCtx.createLinearGradient(0, 0, 0, BANK);
    snow.addColorStop(0, "#ffffff");
    snow.addColorStop(1, dark ? "#b9cbe0" : "#c3d8e9");
    bankCtx.clearRect(0, 0, width, BANK);
    bankCtx.fillStyle = snow;
    bankCtx.beginPath();
    bankCtx.moveTo(0, BANK);
    depth.forEach((d, i) => bankCtx.lineTo(i * STEP, BANK - d));
    bankCtx.lineTo(width, BANK);
    bankCtx.fill();
  };

  const setSize = (canvas, context, w, h) => {
    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = w * scale;
    canvas.height = h * scale;
    context.setTransform(scale, 0, 0, scale, 0, 0);
  };

  // The window was resized, another page was opened, a picture was loaded
  const measure = () => {
    const newWidth = document.documentElement.clientWidth;
    const newPage = document.body.offsetHeight;
    const newSky = Math.min(innerHeight + 2 * AROUND, newPage);
    if (newWidth !== width || newSky !== skyHeight) {
      skyHeight = newSky;
      setSize(sky, ctx, newWidth, skyHeight);
      sky.style.height = `${skyHeight}px`;
    }
    const newBar = bar.parentElement?.offsetHeight ?? 0;
    if (newWidth !== width || newBar !== barHeight) {
      barHeight = newBar;
      setSize(bar, barCtx, newWidth, barHeight);
      bar.style.height = `${barHeight}px`;
    }
    if (newWidth !== width) {
      setSize(bank, bankCtx, newWidth, BANK);
      const columns = Math.ceil(newWidth / STEP) + 1;
      depth.length = Math.min(depth.length, columns);
      while (depth.length < columns) depth.push(drift(depth.length * STEP));
      bankChanged = true;
    }
    if (newWidth !== width || newPage !== pageHeight) {
      width = newWidth;
      pageHeight = newPage;
      flakes = flakes.filter((f) => f.y < pageHeight);
    }
  };

  const dot = (context, x, y, size, opacity) => {
    context.globalAlpha = opacity;
    context.beginPath();
    context.arc(x, y, size, 0, Math.PI * 2);
    context.fill();
  };

  const draw = (now) => {
    const seconds = Math.min((now - (last ?? now)) / 1000, 0.1);
    last = now;
    // instant navigation brings a new footer
    if (!bank.isConnected) document.querySelector(".md-footer-meta")?.append(bank);
    if (!bar.isConnected) document.querySelector(".md-header")?.append(bar);
    measure();

    const dark = document.body.dataset.mdColorScheme === "slate";
    if (bank.dataset.dark !== String(dark)) {
      bank.dataset.dark = dark;
      bankChanged = true;
    }
    if (bankChanged) drawBank(dark);

    const top = Math.max(0, Math.min(scrollY - AROUND, pageHeight - skyHeight));
    sky.style.top = `${top}px`;
    ctx.clearRect(0, 0, width, skyHeight);
    barCtx.clearRect(0, 0, width, barHeight);
    // white does not show on the light theme, except on the home page's banner
    const colour = dark ? "#ffffff" : "#8fb3d1";
    barCtx.fillStyle = colour;
    const banner = document.querySelector(".oc-home > .oc-landing-hero")?.getBoundingClientRect();

    const text = document.querySelector(".md-content__inner")?.getBoundingClientRect();
    const calm = Math.exp(-seconds * 1.6); // of a flake, in the air
    const gust = 1 - Math.exp(-seconds * 9);
    const windY = wind.y + scrollY;
    // one for every 24000 square px, however fast they fall
    due += (width * speed(2.1) * seconds) / 24000;
    for (; due >= 1; due--) flakes.push(flake());
    flakes = flakes.filter((f) => {
      const near = 1 - Math.hypot(f.x - wind.x, f.y - windY) / REACH;
      if (near > 0) {
        // small ones are carried further
        const push = Math.min((near * gust * 1.6) / f.size, 1);
        f.dx += (wind.dx - f.dx) * push;
        f.dy += (wind.dy - f.dy) * push;
      }
      f.dx *= calm;
      f.dy *= calm;
      f.x += f.dx * seconds;
      f.y += (speed(f.size) + f.dy) * seconds;
      f.sway += seconds * 0.8;
      // out at one side, in at the other
      if (f.x < -20) f.x = width + 20;
      else if (f.x > width + 20) f.x = -20;

      const x = f.x + Math.sin(f.sway) * 12;
      if (f.y > pageHeight - (depth[Math.round(x / STEP)] ?? 0)) {
        land(x);
        return false;
      }
      if (f.y > f.melts) return false;
      const y = f.y - top;
      if (y < -4 || y > skyHeight + 4) return true;
      // fainter behind what is being read
      const inWindow = f.y - scrollY;
      const reading = text && x > text.left && x < text.right && inWindow > text.top && inWindow < text.bottom;
      const opacity = f.opacity * Math.min((f.melts - f.y) / FADE, 1);
      const onBanner = banner && inWindow > banner.top && inWindow < banner.bottom;
      ctx.fillStyle = onBanner ? "#ffffff" : colour;
      dot(ctx, x, y, f.size, opacity * (reading ? 0.55 : 1));
      if (inWindow > -4 && inWindow < barHeight + 4) dot(barCtx, x, inWindow, f.size, opacity);
      return true;
    });
    // it dies down when the mouse stops
    wind.dx *= Math.exp(-seconds * 7);
    wind.dy *= Math.exp(-seconds * 7);
    frame = requestAnimationFrame(draw);
  };

  const start = () => {
    cancelAnimationFrame(frame);
    last = undefined;
    if (still.matches) {
      sky.remove();
      bank.remove();
      bar.remove();
    } else {
      // beside <body>, which instant navigation replaces
      document.documentElement.append(sky);
      frame = requestAnimationFrame(draw);
    }
  };

  addEventListener("pointermove", (event) => {
    const seconds = (event.timeStamp - wind.time) / 1000;
    if (seconds > 0 && seconds < 0.1) {
      const limit = (speed) => Math.max(-STRONGEST, Math.min(STRONGEST, speed));
      wind.dx = limit((event.clientX - wind.x) / seconds);
      wind.dy = limit((event.clientY - wind.y) / seconds);
    }
    wind.x = event.clientX;
    wind.y = event.clientY;
    wind.time = event.timeStamp;
  }, { passive: true });
  still.addEventListener("change", start);
  start();
})();
