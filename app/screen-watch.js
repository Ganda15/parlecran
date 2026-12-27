// Watches the shared screen on this computer, about ten times a second, and
// says when something changed and when it stopped changing. It compares small
// gray copies in memory. No picture is kept, written or sent.
const grid = { width: 320, height: 180 };
const nowhere = { x0: 0, y0: 0, x1: 0, y1: 0 };

class ScreenWatch {
  constructor({
    // How different a cell must be, from 0 to 255.
    tolerance = 8,
    // From this share of the screen on, a change counts at once.
    large = 0.004,
    // A text cursor changes a cell or three. That doesn't keep a page moving.
    stir = 12,
    quiet = 150,
    // A smaller change has to stay for longer than a text cursor's blink.
    hold = 700,
    longest = 1000,
  } = {}) {
    this.size = grid.width * grid.height;
    Object.assign(this, { tolerance, quiet, hold, longest, stir });
    this.large = large * this.size;
    this.covered = this.uncovered = nowhere;
    this.uncoveredUntil = -Infinity;
  }
  // The assistant's own bar, as shares of the screen: left, top, width, height.
  // Its old place still shows it for a moment after it moved.
  cover(mask, now) {
    const usable =
      Array.isArray(mask) && mask.length === 4 && mask.every(Number.isFinite);
    const [x, y, w, h] = usable ? mask : [0, 0, 0, 0];
    // One more cell on each side, because the edges are blended.
    const next =
      w > 0 && h > 0
        ? {
            x0: Math.floor(x * grid.width) - 1,
            y0: Math.floor(y * grid.height) - 1,
            x1: Math.ceil((x + w) * grid.width) + 1,
            y1: Math.ceil((y + h) * grid.height) + 1,
          }
        : nowhere;
    const { x0, y0, x1, y1 } = this.covered;
    if (next.x0 === x0 && next.y0 === y0 && next.x1 === x1 && next.y1 === y1)
      return;
    this.uncovered = this.covered;
    this.uncoveredUntil = now + 400;
    this.covered = next;
  }
  // Takes one gray copy. Returns null, or what just happened:
  // “began”    a large change was seen
  // “settled”  it stopped, so this is the picture to look at
  // “moving”   it still goes on, as a video does
  // “small”    something tiny changed and stayed, like a tick
  look(gray, now) {
    if (gray?.length !== this.size) return null;
    if (!this.last) {
      this.last = Uint8Array.from(gray);
      this.told = Uint8Array.from(gray);
      this.since = new Float64Array(this.size).fill(now);
      this.stirred = -Infinity;
      return null;
    }
    const { last, told, since, tolerance, covered } = this;
    const leaving = now < this.uncoveredUntil ? this.uncovered : nowhere;
    const inside = (box, x, y) =>
      x >= box.x0 && x < box.x1 && y >= box.y0 && y < box.y1;
    let moved = 0,
      different = 0,
      held = 0;
    for (let y = 0, i = 0; y < grid.height; y++)
      for (let x = 0; x < grid.width; x++, i++) {
        if (inside(covered, x, y) || inside(leaving, x, y)) {
          last[i] = told[i] = gray[i];
          since[i] = now;
          continue;
        }
        if (Math.abs(gray[i] - last[i]) > tolerance) {
          last[i] = gray[i];
          since[i] = now;
          moved++;
        }
        if (Math.abs(last[i] - told[i]) > tolerance) {
          different++;
          if (now - since[i] >= this.hold) held++;
        }
      }
    if (moved >= this.stir) this.stirred = now;
    const still = now - this.stirred >= this.quiet;
    if (this.began === undefined) {
      if (different >= this.large) {
        this.began = now;
        return this.event("began", now, different);
      }
      return held ? this.tell("small", now, different) : null;
    }
    if (still) return this.tell("settled", now, different);
    if (now - this.began >= this.longest) {
      const event = this.tell("moving", now, different);
      // The same movement goes on. Don't say again that it began.
      this.began = now;
      return event;
    }
    return null;
  }
  event(kind, now, different) {
    return {
      kind,
      ms: this.began === undefined ? 0 : now - this.began,
      changed: different / this.size,
    };
  }
  tell(kind, now, different) {
    const event = this.event(kind, now, different);
    this.told.set(this.last);
    this.began = undefined;
    return event;
  }
}

// Reads a playing video of the screen until the returned function is called.
function watchVideo(video, report, { every = 100, watch } = {}) {
  watch ??= new ScreenWatch();
  const canvas = document.createElement("canvas");
  canvas.width = grid.width;
  canvas.height = grid.height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  // Without this a thin line can fall between two sampled pixels.
  context.imageSmoothingQuality = "medium";
  const gray = new Uint8Array(grid.width * grid.height);
  const timer = setInterval(() => {
    if (!video.videoWidth) return;
    context.drawImage(video, 0, 0, grid.width, grid.height);
    const { data } = context.getImageData(0, 0, grid.width, grid.height);
    for (let i = 0, p = 0; i < gray.length; i++, p += 4)
      gray[i] = (data[p] * 77 + data[p + 1] * 150 + data[p + 2] * 29) >> 8;
    const event = watch.look(gray, performance.now());
    if (event) report(event);
  }, every);
  return {
    cover: (mask) => watch.cover(mask, performance.now()),
    stop: () => clearInterval(timer),
  };
}
if (typeof module !== "undefined")
  module.exports = { ScreenWatch, watchVideo, grid };
