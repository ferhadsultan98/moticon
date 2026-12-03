/**
 * Browser side of the visual check (see scripts/visual-check.mjs).
 *
 * Plays every React icon and its Lottie file side by side on a fake clock, one
 * 60 fps frame at a time, draws both to a canvas and measures how much of the
 * ink differs. The clock (clock.js) replaces performance.now and
 * requestAnimationFrame before Motion loads, so the React icon is sampled at
 * exact times.
 */
import { createRef } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import * as Icons from "@moticon/react";
import lottie from "lottie-web";

const FRAME = 1000 / 60;
const SIZE = 96;
const yieldToBrowser = () =>
  new Promise((resolve) => {
    const channel = new MessageChannel();
    channel.port1.onmessage = () => resolve();
    channel.port2.postMessage(0);
  });

const canvas = document.createElement("canvas");
canvas.width = canvas.height = SIZE;
const ctx = canvas.getContext("2d", { willReadFrequently: true });

function svgString(svg) {
  const copy = svg.cloneNode(true);
  copy.setAttribute("width", SIZE);
  copy.setAttribute("height", SIZE);
  copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  copy.removeAttribute("style");
  return new XMLSerializer().serializeToString(copy);
}

async function alpha(svg) {
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
  const img = new Image();
  img.src = url;
  await img.decode();
  ctx.clearRect(0, 0, SIZE, SIZE);
  ctx.drawImage(img, 0, 0, SIZE, SIZE);
  URL.revokeObjectURL(url);
  const rgba = ctx.getImageData(0, 0, SIZE, SIZE).data;
  const out = new Uint8Array(SIZE * SIZE);
  for (let i = 0; i < out.length; i++) out[i] = rgba[i * 4 + 3];
  return out;
}

const ink = (a) => a.reduce((sum, v) => sum + v, 0);

/** Share of ink that differs, against the ink drawn (at least a third of the icon at rest). */
function difference(a, b, restInk) {
  let changed = 0;
  let drawn = 0;
  for (let i = 0; i < a.length; i++) {
    changed += Math.abs(a[i] - b[i]);
    drawn += Math.max(a[i], b[i]);
  }
  drawn = Math.max(drawn, restInk / 3);
  return drawn ? changed / drawn : 0;
}

async function checkBatch(names, data) {
  const host = document.getElementById("react");
  const root = createRoot(host);
  const refs = Object.fromEntries(names.map((n) => [n, createRef()]));
  const boxes = Object.fromEntries(names.map((n) => [n, createRef()]));
  flushSync(() =>
    root.render(
      names.map((n) => {
        const Icon = Icons[n];
        return (
          <span key={n} ref={boxes[n]}>
            <Icon ref={refs[n]} size={24} color="#000" trigger="none" />
          </span>
        );
      })
    )
  );
  for (let i = 0; i < 5; i++) {
    window.__clock.step(FRAME);
    await yieldToBrowser();
  }

  const players = {};
  for (const n of names) {
    const box = document.createElement("div");
    box.style.cssText = "width:24px;height:24px";
    document.getElementById("lottie").appendChild(box);
    players[n] = lottie.loadAnimation({ container: box, renderer: "svg", loop: false, autoplay: false, animationData: data[n] });
  }

  // Lottie frame f is the React icon's frame f - 1 (frame 0 of the file is the rest pose).
  // A pose icon is released on the frame the file's "out" marker starts.
  const info = Object.fromEntries(
    names.map((n) => {
      const marker = data[n].markers.find((m) => m.cm === "in");
      return [n, { op: data[n].op, releaseAt: marker ? marker.tm + marker.dr : null }];
    })
  );
  const last = Math.max(...names.map((n) => info[n].op));
  const frames = Object.fromEntries(names.map((n) => [n, {}]));
  const grab = (f) => {
    for (const n of names) if (f < info[n].op) frames[n][f] = svgString(boxes[n].current.querySelector("svg"));
  };
  grab(-1);
  for (const n of names) refs[n].current.start();
  for (let f = 0; f < last; f++) {
    for (const n of names) if (info[n].releaseAt === f) refs[n].current.stop();
    if (f > 0) window.__clock.step(FRAME);
    await yieldToBrowser();
    grab(f);
  }

  const results = [];
  for (const n of names) {
    const restInk = ink(await alpha(frames[n][-1]));
    let max = 0;
    let worst = 0;
    let sum = 0;
    let count = 0;
    for (let f = 0; f < info[n].op; f++) {
      // Frame 1 is the motion's first instant, which the React icon never draws. The same goes
      // for the first instant of "out": Motion reads the current value before it moves back, so
      // the React icon holds its pose one frame longer, then catches up.
      if (f === 1 || f === info[n].releaseAt + 1 || !frames[n][f - 1]) continue;
      players[n].goToAndStop(f, true);
      const d = difference(await alpha(frames[n][f - 1]), await alpha(svgString(players[n].renderer.svgElement)), restInk);
      sum += d;
      count++;
      if (d > max) {
        max = d;
        worst = f;
      }
    }
    results.push({ name: n, frames: info[n].op, max: +max.toFixed(4), worstFrame: worst, mean: +(sum / count).toFixed(4) });
    players[n].destroy();
  }
  root.unmount();
  document.getElementById("lottie").innerHTML = "";
  return results;
}

window.runVisualCheck = async function (only = []) {
  const data = await (await fetch("lottie.json")).json();
  const names = Object.keys(data).filter((n) => Icons[n]?.motion && (!only.length || only.includes(n)));
  // Each pose icon runs alone: releasing one icon shifts when Motion starts the
  // others' way back, which would show up as a difference that isn't there.
  const pose = names.filter((n) => data[n].markers[0].cm === "in");
  const once = names.filter((n) => data[n].markers[0].cm !== "in");
  const batches = pose.map((n) => [n]);
  for (let i = 0; i < once.length; i += 12) batches.push(once.slice(i, i + 12));
  const results = [];
  for (const batch of batches) if (batch.length) results.push(...(await checkBatch(batch, data)));
  return results.sort((a, b) => b.max - a.max);
};
