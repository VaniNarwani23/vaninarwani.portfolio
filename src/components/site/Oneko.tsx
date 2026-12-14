import { useEffect } from "react";

import meowSound from "@/assets/kitten-meow-tap.mp3.asset.json";
import { ONEKO_SPRITE } from "@/data/oneko-sprite";

// The pixel cat that follows the cursor. Based on oneko.js: https://github.com/adryd325/oneko.js
type Frame = readonly [number, number];

const SPRITES: Record<string, readonly Frame[]> = {
  idle: [[-3, -3]],
  alert: [[-7, -3]],
  scratchSelf: [
    [-5, 0],
    [-6, 0],
    [-7, 0],
  ],
  // facing the screen with both front paws up
  paws: [
    [-7, -1],
    [-6, -2],
  ],
  tired: [[-3, -2]],
  sleeping: [
    [-2, 0],
    [-2, -1],
  ],
  N: [
    [-1, -2],
    [-1, -3],
  ],
  NE: [
    [0, -2],
    [0, -3],
  ],
  E: [
    [-3, 0],
    [-3, -1],
  ],
  SE: [
    [-5, -1],
    [-5, -2],
  ],
  S: [
    [-6, -3],
    [-7, -2],
  ],
  SW: [
    [-5, -3],
    [-6, -1],
  ],
  W: [
    [-4, -2],
    [-4, -3],
  ],
  NW: [
    [-1, 0],
    [-1, -1],
  ],
};

const NEKO_SPEED = 10;

const PAW_SVG =
  '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="#fff" stroke="#2a2a2a" stroke-width="1.1" aria-hidden="true"><ellipse cx="12" cy="16.5" rx="5.6" ry="4.6"/><ellipse cx="4.6" cy="10.6" rx="2.3" ry="3"/><ellipse cx="9.2" cy="6" rx="2.3" ry="3.1"/><ellipse cx="14.8" cy="6" rx="2.3" ry="3.1"/><ellipse cx="19.4" cy="10.6" rx="2.3" ry="3"/></svg>';

const HEART_SVG =
  '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="#e8517a" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 2.8 4.5 6.4 4.5c2.2 0 3.9 1.2 5.6 3.3 1.7-2.1 3.4-3.3 5.6-3.3 3.6 0 5.5 3.7 4 7.2C19.5 16.4 12 21 12 21z"/></svg>';

// Two little paws with a small heart between them, popping up above the cat and floating away.
function pawHeart(x: number, y: number) {
  const width = 62;
  const height = 26;
  const box = document.createElement("div");
  box.className = "neko-heart";
  box.setAttribute("aria-hidden", "true");
  const left = Math.min(Math.max(8, x - width / 2), window.innerWidth - width - 8);
  const top = Math.max(8, y - height - 30);
  Object.assign(box.style, {
    position: "fixed",
    left: `${left}px`,
    top: `${top}px`,
    width: `${width}px`,
    height: `${height}px`,
    pointerEvents: "none",
    zIndex: "2147483646",
  });
  const parts = [
    { kind: "paw", svg: PAW_SVG, size: 20, left: 0, top: 6, tilt: -18, delay: 0 },
    { kind: "paw", svg: PAW_SVG, size: 20, left: 42, top: 6, tilt: 18, delay: 0 },
    { kind: "heart", svg: HEART_SVG, size: 13, left: 24.5, top: 2, tilt: 0, delay: 180 },
  ];
  for (const part of parts) {
    const el = document.createElement("span");
    el.dataset["part"] = part.kind;
    Object.assign(el.style, {
      position: "absolute",
      width: `${part.size}px`,
      height: `${part.size}px`,
      left: `${part.left}px`,
      top: `${part.top}px`,
    });
    el.innerHTML = part.svg;
    box.appendChild(el);
    el.animate(
      [
        { transform: `rotate(${part.tilt}deg) scale(0)`, opacity: 0 },
        { transform: `rotate(${part.tilt}deg) scale(1.25)`, opacity: 1, offset: 0.7 },
        { transform: `rotate(${part.tilt}deg) scale(1)`, opacity: 1 },
      ],
      { duration: 320, delay: part.delay, fill: "both", easing: "ease-out" },
    );
  }
  document.body.appendChild(box);
  const fade = box.animate(
    [
      { transform: "translateY(0)", opacity: 1 },
      { transform: "translateY(-22px)", opacity: 0 },
    ],
    { duration: 700, delay: 1500, fill: "forwards", easing: "ease-in" },
  );
  fade.onfinish = () => box.remove();
}

// Cat coat: golden & white in dark mode, black & white in light mode.
function coat(img: HTMLImageElement, fur: number, darkCoat: boolean): string | null {
  const canvas = document.createElement("canvas");
  const W = (canvas.width = img.width);
  const H = (canvas.height = img.height);
  const g = canvas.getContext("2d");
  if (!g) return null;
  g.drawImage(img, 0, 0);
  const data = g.getImageData(0, 0, W, H);
  const p = data.data;
  const o = p.slice();
  const set = (i: number, hex: number) => {
    p[i] = hex >> 16;
    p[i + 1] = (hex >> 8) & 255;
    p[i + 2] = hex & 255;
  };
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      if (!o[i + 3]) continue;
      const cx = x % 32;
      const cy = y % 32;
      const belly = darkCoat
        ? !(
            (cy <= 9 && (cx < 14 || cx > 17)) ||
            (cx >= 21 && cy >= 18) ||
            (cx <= 8 && cy >= 22 && cy <= 26)
          )
        : cy >= 22 || (cx >= 12 && cx <= 19 && cy >= 13);
      // erase the pixel "Z"s drawn above the sleeping cat: only the floating "z z" shows
      const tileY = y >> 5;
      const sleepZ =
        x >> 5 === 2 &&
        ((tileY === 0 &&
          ((cy <= 13 && cx <= 22) || (cy === 14 && (cx <= 13 || (cx >= 18 && cx <= 20))))) ||
          (tileY === 1 && cy <= 11));
      if (sleepZ) {
        p[i + 3] = 0;
        continue;
      }
      if ((o[i] ?? 0) > 128) {
        if (x >> 5 === 3 && y >> 5 === 2 && cx >= 14 && cx <= 17 && cy >= 12 && cy <= 15) {
          set(i, 0xf2849c);
        } else if (!belly) {
          set(i, fur);
        }
      }
    }
  }
  g.putImageData(data, 0, 0);
  return `url("${canvas.toDataURL()}")`;
}

export function Oneko() {
  useEffect(() => {
    const root = document.documentElement;
    const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let el: HTMLDivElement | null = null;
    let raf = 0;
    let gold: string | null = null;
    let black: string | null = null;

    const applyCoat = () => {
      if (!gold || !black) return;
      const theme = root.getAttribute("data-theme");
      const url = (theme ? theme === "dark" : darkQuery.matches) ? gold : black;
      root.style.setProperty("--neko", url);
      if (el) el.style.backgroundImage = url;
    };

    const img = new Image();
    img.onload = () => {
      gold = coat(img, 0xf2ad3d, false);
      black = coat(img, 0x2f2f37, true);
      applyCoat();
    };
    img.src = ONEKO_SPRITE;

    const observer = new MutationObserver(applyCoat);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    darkQuery.addEventListener("change", applyCoat);

    let posX = 32;
    let posY = 32;
    let mouseX = 0;
    let mouseY = 0;
    let frameCount = 0;
    let idleTime = 0;
    let last = 0;
    let loveFrames = 0;
    // the kitten meow the owner supplied, loaded the first time the cat is tapped
    let meow: HTMLAudioElement | null = null;
    const playMeow = () => {
      if (!meow) {
        meow = new Audio(meowSound.url);
        meow.volume = 0.7;
      }
      meow.currentTime = 0;
      void meow.play().catch(() => {});
    };

    // tapping the cat itself: it lifts its paws to the screen and shows two paws with a small heart
    const onTap = (e: PointerEvent) => {
      if (Math.abs(e.clientX - posX) > 28 || Math.abs(e.clientY - posY) > 28) return;
      if (loveFrames > 0) return;
      loveFrames = 24;
      pawHeart(posX, posY);
      playMeow();
    };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    if (!reduced) {
      const neko = document.createElement("div");
      el = neko;
      neko.id = "oneko";
      neko.setAttribute("aria-hidden", "true");
      Object.assign(neko.style, {
        width: "32px",
        height: "32px",
        position: "fixed",
        pointerEvents: "none",
        imageRendering: "pixelated",
        left: `${posX - 16}px`,
        top: `${posY - 16}px`,
        zIndex: "2147483647",
        backgroundImage: `url(${ONEKO_SPRITE})`,
      });
      document.body.appendChild(neko);
      applyCoat();

      const setSprite = (name: string, frame: number) => {
        const set = SPRITES[name];
        const sprite = set?.[frame % set.length];
        if (!sprite) return;
        neko.style.backgroundPosition = `${sprite[0] * 32}px ${sprite[1] * 32}px`;
      };

      // cursor still: sit, scratch, yawn, then sleep until it moves away
      const idle = () => {
        idleTime += 1;
        if (idleTime > 14 && idleTime <= 23) setSprite("scratchSelf", idleTime);
        else if (idleTime > 32 && idleTime <= 48) setSprite("tired", 0);
        else if (idleTime > 48) {
          neko.classList.add("zz");
          setSprite("sleeping", Math.floor(idleTime / 5));
        } else setSprite("idle", 0);
      };

      const frame = () => {
        frameCount += 1;
        if (loveFrames > 0) {
          neko.classList.remove("zz");
          setSprite("paws", Math.floor(loveFrames / 2));
          loveFrames -= 1;
          idleTime = 0;
          return;
        }
        const diffX = posX - mouseX;
        const diffY = posY - mouseY;
        const distance = Math.sqrt(diffX ** 2 + diffY ** 2);

        if (distance < NEKO_SPEED || distance < 48) {
          idle();
          return;
        }
        neko.classList.remove("zz");

        if (idleTime > 1) {
          setSprite("alert", 0);
          // count down after being alerted before moving
          idleTime = Math.min(idleTime, 7);
          idleTime -= 1;
          return;
        }

        let direction = diffY / distance > 0.5 ? "N" : "";
        direction += diffY / distance < -0.5 ? "S" : "";
        direction += diffX / distance > 0.5 ? "W" : "";
        direction += diffX / distance < -0.5 ? "E" : "";
        setSprite(direction, frameCount);

        posX -= (diffX / distance) * NEKO_SPEED;
        posY -= (diffY / distance) * NEKO_SPEED;
        posX = Math.min(Math.max(16, posX), window.innerWidth - 16);
        posY = Math.min(Math.max(16, posY), window.innerHeight - 16);
        neko.style.left = `${posX - 16}px`;
        neko.style.top = `${posY - 16}px`;
      };

      const tick = (ts: number) => {
        if (!last) last = ts;
        if (ts - last > 100) {
          last = ts;
          frame();
        }
        raf = window.requestAnimationFrame(tick);
      };

      document.addEventListener("mousemove", onMove);
      document.addEventListener("pointerdown", onMove);
      document.addEventListener("pointerdown", onTap);
      raf = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("pointerdown", onMove);
      observer.disconnect();
      darkQuery.removeEventListener("change", applyCoat);
      document.removeEventListener("pointerdown", onTap);
      document.querySelectorAll(".neko-heart").forEach((n) => n.remove());
      el?.remove();
      meow?.pause();
    };
  }, []);

  return null;
}
