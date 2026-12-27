const fs = require("node:fs");
const { Resvg } = require("@resvg/resvg-js");
for (const [source, target, width] of [
  ["assets/icon.svg", "assets/tray.png", 36],
  ["assets/icon.svg", "assets/icon.png", 1024],
]) {
  const svg = new Resvg(fs.readFileSync(source), {
    fitTo: { mode: "width", value: width },
    font: { defaultFontFamily: "Arial" },
  });
  fs.writeFileSync(target, svg.render().asPng());
}
// A Mac icon is a list of pictures, each with a name for its size.
const sizes = { ic07: 128, ic08: 256, ic09: 512, ic10: 1024 };
const parts = Object.entries(sizes).map(([name, value]) => {
  const png = new Resvg(fs.readFileSync("assets/icon.svg"), {
    fitTo: { mode: "width", value },
  })
    .render()
    .asPng();
  const head = Buffer.alloc(8);
  head.write(name);
  head.writeUInt32BE(png.length + 8, 4);
  return Buffer.concat([head, png]);
});
const head = Buffer.alloc(8);
head.write("icns");
head.writeUInt32BE(8 + parts.reduce((sum, { length }) => sum + length, 0), 4);
fs.writeFileSync("assets/icon.icns", Buffer.concat([head, ...parts]));
