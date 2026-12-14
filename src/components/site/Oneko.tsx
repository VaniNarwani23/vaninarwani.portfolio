import { useEffect } from "react";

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
      raf = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("pointerdown", onMove);
      observer.disconnect();
      darkQuery.removeEventListener("change", applyCoat);
      el?.remove();
    };
  }, []);

  return null;
}
