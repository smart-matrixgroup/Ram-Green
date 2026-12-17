// Google reviews for Ram Green Solar.
//
// Fill in these two values to connect the real Google Business profile:
//   PLACE_ID: find it at https://developers.google.com/maps/documentation/places/web-service/place-id
//             (search "Ram Green Solar", copy the id that starts with "ChIJ...").
//   API_KEY:  a Google Maps Platform key with "Places API (New)" turned on.
//             Restrict it to the website address (HTTP referrer) in Google Cloud.
// Until both are set, the site keeps its sample reviews and the buttons open a Google search.
export const GOOGLE = {
  PLACE_ID: "",
  API_KEY: "",
  NAME: "Ram Green Energy Trincomalee",
};

const q = encodeURIComponent(GOOGLE.NAME);

// Opens Google's "rate and review" box for the business.
export const writeReviewUrl = () =>
  GOOGLE.PLACE_ID
    ? `https://search.google.com/local/writereview?placeid=${GOOGLE.PLACE_ID}`
    : `https://www.google.com/maps/search/?api=1&query=${q}`;

// Opens the business on Google Maps, where all reviews are listed.
export const allReviewsUrl = () =>
  GOOGLE.PLACE_ID
    ? `https://www.google.com/maps/search/?api=1&query=${q}&query_place_id=${GOOGLE.PLACE_ID}`
    : `https://www.google.com/maps/search/?api=1&query=${q}`;

const CACHE = "rg-google-reviews";

// Fetches rating, review count and up to 5 latest reviews. Returns null if not set up or on error.
export async function fetchGoogleReviews() {
  if (!GOOGLE.PLACE_ID || !GOOGLE.API_KEY) return null;
  try {
    const hit = JSON.parse(sessionStorage.getItem(CACHE) || "null");
    if (hit && Date.now() - hit.t < 30 * 60 * 1000) return hit.d;
  } catch { /* ignore */ }
  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${GOOGLE.PLACE_ID}?languageCode=en`, {
      headers: {
        "X-Goog-Api-Key": GOOGLE.API_KEY,
        "X-Goog-FieldMask": "rating,userRatingCount,reviews,googleMapsUri",
      },
    });
    if (!res.ok) return null;
    const d = await res.json();
    try { sessionStorage.setItem(CACHE, JSON.stringify({ t: Date.now(), d })); } catch { /* ignore */ }
    return d;
  } catch {
    return null;
  }
}

const initials = (name = "") =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("") || "G";

const esc = (s = "") => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Points every review button at Google, then swaps in live reviews when they load.
export async function connectGoogleReviews() {
  document.querySelectorAll("[data-g-write]").forEach((a) => {
    a.href = writeReviewUrl(); a.target = "_blank"; a.rel = "noopener";
  });
  document.querySelectorAll("[data-g-all]").forEach((a) => {
    a.href = allReviewsUrl(); a.target = "_blank"; a.rel = "noopener";
  });

  const d = await fetchGoogleReviews();
  if (!d) return;
  if (d.googleMapsUri) document.querySelectorAll("[data-g-all]").forEach((a) => { a.href = d.googleMapsUri; });

  const rating = typeof d.rating === "number" ? d.rating.toFixed(1) : null;
  const count = d.userRatingCount || 0;
  if (rating) {
    const head = document.getElementById("revHeading");
    if (head) head.textContent = `${rating} out of 5 from ${count.toLocaleString("en-US")} Google reviews`;
    document.querySelectorAll("[data-g-rating]").forEach((el) => { el.textContent = rating; });
  }

  const list = (d.reviews || []).filter((r) => (r.text?.text || r.originalText?.text));
  if (!list.length) return;
  const cards = document.querySelectorAll("#revStage .rev");
  cards.forEach((card, i) => {
    const r = list[i % list.length];
    const who = r.authorAttribution || {};
    const text = (r.text?.text || r.originalText?.text).trim();
    const short = text.length > 190 ? text.slice(0, 187).trimEnd() + "…" : text;
    const stars = Math.round(r.rating || 5);
    card.querySelector(".stars").textContent = "★".repeat(stars) + "☆".repeat(5 - stars);
    card.querySelector(".stars").setAttribute("aria-label", `${stars} stars`);
    card.querySelector("p").textContent = `“${short}”`;
    const av = who.photoUri
      ? `<img class="av" src="${esc(who.photoUri)}" alt="" referrerpolicy="no-referrer">`
      : `<span class="av">${esc(initials(who.displayName))}</span>`;
    const name = who.uri
      ? `<a href="${esc(who.uri)}" target="_blank" rel="noopener">${esc(who.displayName || "Google user")}</a>`
      : esc(who.displayName || "Google user");
    card.querySelector("footer").innerHTML =
      `${av}<div><strong>${name}</strong><span>${esc(r.relativePublishTimeDescription || "")} on Google</span></div>`;
  });
}
