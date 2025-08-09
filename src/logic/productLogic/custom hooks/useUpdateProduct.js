import { useState, useEffect } from "react";
import { fetchSingleProductLogic, updateProductLogic } from "../ProductLogic";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function useUpdateProduct(id) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    image: "",
    category: "",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProduct() {
      try {
        const data = await fetchSingleProductLogic(id);
        if (!data) throw new Error("Product not found");

        setFormData({
          title: data.title || "",
          price: data.price || "",
          description: data.description || "",
          image: data.image || "",
          category: data.category || "",
        });
      } catch (error) {
        console.error(" Error loading product:", error);
        toast.error("Failed to load product details.");
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const loadingToast = toast.loading("Updating product...");
    try {
      await updateProductLogic(id, formData);
      toast.success(" Product updated successfully!", { id: loadingToast });
      navigate("/");
    } catch (error) {
      console.error(" Error updating product:", error);
      toast.error("Failed to update product.", { id: loadingToast });
    }
  };

  return {
    formData,
    loading,
    handleChange,
    handleSubmit,
  };
}
