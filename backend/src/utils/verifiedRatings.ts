import { ReviewModel } from "../models/Review.model";
import { TrekModel } from "../models/Trek.model";

type TrekLike = { _id?: unknown; toObject?: () => Record<string, unknown> };

const average = (ratings: number[]) =>
  ratings.length ? Math.round((ratings.reduce((sum, r) => sum + r, 0) / ratings.length) * 10) / 10 : 0;

/**
 * Public trek data shows ratings only when reviews back them: approved reviews,
 * or else reviews written on the trek itself. A trek with neither reports 0.
 */
export async function withVerifiedRatings<T extends TrekLike>(treks: T[]) {
  const plain = treks.map(
    (trek) => (trek.toObject ? trek.toObject() : { ...trek }) as Record<string, unknown>,
  );
  const ids = plain.map((trek) => trek._id);
  const [approved, embedded] = await Promise.all([
    ReviewModel.find({ trek: { $in: ids }, status: "approved", deletedAt: null })
      .select("trek rating")
      .lean(),
    TrekModel.find({ _id: { $in: ids }, "reviews.0": { $exists: true } })
      .select("reviews.rating")
      .lean(),
  ]);

  return plain.map((trek) => {
    const id = String(trek._id);
    let ratings = approved.filter((r) => String(r.trek) === id).map((r) => r.rating);
    if (!ratings.length) {
      ratings = embedded.find((t) => String(t._id) === id)?.reviews?.map((r) => r.rating) ?? [];
    }
    return { ...trek, rating: average(ratings), reviewCount: ratings.length };
  });
}
