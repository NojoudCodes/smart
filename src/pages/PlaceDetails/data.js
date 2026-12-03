import places from "../../data/places.json";
import reviews from "../../data/reviews.json";

export const CATEGORY_LABEL = { مطاعم: "مطعم", كافيهات: "مقهى", مولات: "مول" };

const reviewsByPlace = new Map();
for (const r of reviews) {
  const key = String(r.placeId);
  const list = reviewsByPlace.get(key);
  if (list) list.push(r);
  else reviewsByPlace.set(key, [r]);
}

export const getPlace = (id) => places.find((p) => String(p.id) === String(id));
export const getReviews = (placeId) =>
  reviewsByPlace.get(String(placeId)) ?? [];
