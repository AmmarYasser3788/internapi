import { useState, useEffect } from "react";

import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { deleteProductLogic, fetchAllCategoriesLogic, fetchPaginatedProductsLogic, fetchProductsOfCategoryLogic } from "../ProductLogic";

export default function useProduct(limit = 6) {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const location = useLocation();

  // Load all categories once
  useEffect(() => {
    const loadCategories = async () => {
      const data = await fetchAllCategoriesLogic();
      setCategories(data);
    };
    loadCategories();
  }, []);

  // Load products (filtered or paginated)
  useEffect(() => {
    setLoading(true);

    if (selectedCategory && selectedCategory.trim() !== "") {
      fetchProductsOfCategoryLogic(selectedCategory).then((data) => {
        setProducts(data || []);
        setLoading(false);
      });
    } else {
      fetchPaginatedProductsLogic(page, limit).then((data) => {
        if (location.state?.newProduct) {
          setProducts((prev) => [location.state.newProduct, ...data]);
        } else {
          setProducts(data);
        }
        setLoading(false);
      });
    }
  }, [page, location.state, selectedCategory, limit]);

  // Delete product handler
  const handleDelete = async (id) => {
    try {
      await deleteProductLogic(id);
      setProducts((prev) => prev.filter((product) => product.id !== id));
      toast.success(" Product deleted successfully");
    } catch (error) {
      toast.error("Failed to delete product");
    }
  };

  return {
    products,
    setProducts,
    page,
    setPage,
    loading,
    categories,
    selectedCategory,
    setSelectedCategory,
    handleDelete,
  };
}
