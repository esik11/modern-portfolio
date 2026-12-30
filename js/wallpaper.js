/* Pixel wallpaper: a volcano over the bay at dusk */
{
  const c = document.querySelector("#wall").getContext("2d"),
    R = (f, x, y, w, h) => {
      c.fillStyle = f;
      c.fillRect(x, y, w, h);
    };
  const sky = ["#2a2b63", "#3f3a7d", "#64498f", "#8f5a97", "#bd6b91", "#e28483", "#f5a57a", "#fcc983"];
  sky.forEach((s, i) => {
    R(s, 0, i * 11, 240, 11);
    if (i)
      for (let x = 0; x < 240; x += 2) {
        R(s, x, i * 11 - 1, 1, 1);
        R(s, x + 1, i * 11 - 3, x % 4 ? 1 : 0, 1);
      }
  });
  for (let i = 0; i < 34; i++) R("#fff3d0", (i * 67) % 240, (i * 23) % 30, 1, 1);
  c.fillStyle = "#ffe9b0";
  for (let y = -15; y <= 15; y++) {
    const w = Math.round(Math.sqrt(225 - y * y));
    c.fillRect(207 - w, 60 + y, w * 2, 1);
  }
  for (let y = 0; y < 56; y++) {
    const w = Math.round(5 + y * 0.55 + y * y * 0.02);
    R(y < 9 ? "#8c6aa0" : "#5b4a86", 160 - w, 32 + y, w * 2, 1);
    R("#46397099", 160 + Math.round(y * 0.2), 32 + y, w - Math.round(y * 0.2), 1);
  }
  for (let x = 0; x < 240; x++) {
    const h = 8 + Math.round(4 * Math.sin(x / 19) + 3 * Math.sin(x / 7));
    R("#33305f", x, 88 - h, 1, h);
  }
  ["#c77a86", "#9a6390", "#6f5190", "#4c4685", "#353a74", "#282f62"].forEach((s, i) => R(s, 0, 88 + i * 8, 240, 8));
  for (let y = 0; y < 40; y += 2) {
    const w = 20 - (y % 6) * 2;
    R("#ffdf9f", 207 - w / 2 + (y % 4), 89 + y, w * (1 - y / 60), 1);
  }
  for (let i = 0; i < 70; i++) R("#ffffff30", (i * 53) % 240, 90 + ((i * 17) % 44), 4 + (i % 6), 1);
}
