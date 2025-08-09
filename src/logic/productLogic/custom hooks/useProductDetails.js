import { useState, useEffect } from "react";
import { fetchSingleProductLogic } from "../ProductLogic";

export default function useProductDetails(productId) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchSingleProductLogic(productId)
      .then((data) => {
        setProduct(data.product || null);
      })
      .finally(() => setLoading(false));
  }, [productId]);

  return { product, loading };
}
