// Runs in the test window. It changes its own color 20 times and measures how
// long the shared screen takes to show it to each of the two methods.
async function measure(count = 20) {
  const pause = (ms) => new Promise((done) => setTimeout(done, ms));
  const stream = await navigator.mediaDevices.getDisplayMedia({ video: true });
  const video = document.createElement("video");
  video.srcObject = stream;
  await video.play();
  await pause(1500);
  let shown;
  const watcher = [],
    settled = [],
    everySecond = [];
  let waiting = {};
  const seen = (name, list) => {
    if (!waiting[name]) return;
    waiting[name] = false;
    list.push(performance.now() - shown);
  };
  const watching = watchVideo(video, ({ kind }) => {
    if (kind === "began") seen("began", watcher);
    if (kind === "settled") seen("settled", settled);
  });
  // The way Opensky 0.9.18 looks between requests: one picture a second.
  const canvas = document.createElement("canvas");
  const picture = () =>
    drawScreen(canvas, video, {
      x: 0,
      y: 0,
      width: video.videoWidth,
      height: video.videoHeight,
    });
  let before = picture();
  const timer = setInterval(() => {
    const now = picture();
    if (now !== before) seen("second", everySecond);
    before = now;
  }, 1000);
  await pause(500);
  for (let i = 0; i < count; i++) {
    waiting = { began: true, settled: true, second: true };
    shown = performance.now();
    document.body.style.background = i % 2 ? "#ffffff" : "#203040";
    // A different wait each time, so the once-a-second look isn't in step.
    await pause(1130 + ((i * 370) % 700));
  }
  clearInterval(timer);
  watching.stop();
  const size = [video.videoWidth, video.videoHeight];
  // What one look costs, without the wait in between.
  const watch = new ScreenWatch();
  const gray = new Uint8Array(grid.width * grid.height);
  const small = document.createElement("canvas");
  small.width = grid.width;
  small.height = grid.height;
  const context = small.getContext("2d", { willReadFrequently: true });
  context.imageSmoothingQuality = "medium";
  const start = performance.now();
  for (let n = 0; n < 50; n++) {
    context.drawImage(video, 0, 0, grid.width, grid.height);
    const { data } = context.getImageData(0, 0, grid.width, grid.height);
    for (let i = 0, p = 0; i < gray.length; i++, p += 4) gray[i] = data[p];
    watch.look(gray, n * 100);
  }
  const cost = (performance.now() - start) / 50;
  stream.getTracks().forEach((t) => t.stop());
  return { count, size, watcher, settled, everySecond, cost };
}
