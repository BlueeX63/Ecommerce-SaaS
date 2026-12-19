"use client";

import { useEffect, useState } from "react";
import { clientStoreKey } from "@/lib/storefront/slug";

export type ProductReview = {
  id: string;
  rating: number;
  title: string | null;
  comment: string | null;
  date: string;
  authorName: string;
};

/** Real, merchant-approved reviews for a product, fetched from `GET /api/v1/reviews`. */
export function useProductReviews(productId: string | undefined) {
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!productId) {
      setReviews([]);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    const key = clientStoreKey();
    const qs = key ? `&slug=${encodeURIComponent(key)}` : "";
    fetch(`/api/v1/reviews?productId=${encodeURIComponent(productId)}${qs}`)
      .then((res) => (res.ok ? res.json() : { data: [] }))
      .then((json) => {
        if (cancelled) return;
        const data = Array.isArray(json?.data) ? json.data : [];
        setReviews(
          data.map((r: any) => ({
            id: r.review_id,
            rating: r.rating,
            title: r.title ?? null,
            comment: r.comment ?? null,
            date: r.created_date,
            authorName: r.customers?.first_name ? `${r.customers.first_name}` : "Verified Buyer",
          })),
        );
      })
      .catch(() => {
        if (!cancelled) setReviews([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [productId]);

  return { reviews, loading };
}
