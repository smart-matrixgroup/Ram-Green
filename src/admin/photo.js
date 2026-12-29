// Makes any photo from a phone or camera small enough for the website (longest side 1200px, banner photos 2000px).
export async function preparePhoto(file, name, max = 1200) {
  let img;
  try { img = await createImageBitmap(file); } catch { throw new Error("This file is not a photo the website can use. Choose a JPG, PNG or WebP photo."); }
  const k = Math.min(1, max / Math.max(img.width, img.height));
  const c = document.createElement("canvas");
  c.width = Math.round(img.width * k);
  c.height = Math.round(img.height * k);
  const g = c.getContext("2d");
  g.fillStyle = "#fff"; // see-through logos and cut-outs get a white background
  g.fillRect(0, 0, c.width, c.height);
  g.drawImage(img, 0, 0, c.width, c.height);
  let url = c.toDataURL("image/webp", 0.82);
  if (!url.startsWith("data:image/webp")) url = c.toDataURL("image/jpeg", 0.84); // older Safari
  const slug = (name || "photo").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "photo";
  return { path: `/assets/uploads/${slug}-${Date.now().toString(36)}.${url.startsWith("data:image/webp") ? "webp" : "jpg"}`, url };
}
