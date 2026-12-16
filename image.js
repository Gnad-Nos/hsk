// Thu nhỏ ảnh ngay trên máy rồi chuyển sang JPEG: gửi nhanh hơn, ảnh nặng vẫn lọt giới hạn. square = cắt vuông phần giữa.
export async function toJpeg(file, max, square = false) {
  const bmp = await createImageBitmap(file), side = Math.min(bmp.width, bmp.height);
  const [w, h] = square ? [side, side] : [bmp.width, bmp.height], scale = Math.min(1, max / Math.max(w, h));
  const c = Object.assign(document.createElement("canvas"), { width: Math.max(1, Math.round(w * scale)), height: Math.max(1, Math.round(h * scale)) });
  const g = c.getContext("2d");
  g.fillStyle = "#fff"; // nền trong suốt sẽ thành đen nếu không tô trắng
  g.fillRect(0, 0, c.width, c.height);
  g.imageSmoothingQuality = "high";
  g.drawImage(bmp, (bmp.width - w) / 2, (bmp.height - h) / 2, w, h, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", .85);
}
