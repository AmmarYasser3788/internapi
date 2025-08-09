import { useState, useEffect } from "react";
import { fetchSingleUserLogic, updateUserLogic } from "../UserLogic";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function useUpdateUser(id) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: {
      firstname: "",
      lastname: "",
    },
    email: "",
    phone: "",
    username: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      try {
        const data = await fetchSingleUserLogic(id);
        if (!data) throw new Error("User not found");

        setFormData({
          name: {
            firstname: data.name?.firstname || "",
            lastname: data.name?.lastname || "",
          },
          email: data.email || "",
          phone: data.phone || "",
          username: data.username || "",
        });
      } catch (error) {
        console.error("Error loading user:", error);
        toast.error("Failed to load user details.");
      } finally {
        setLoading(false);
      }
    }
    loadUser();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNameChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      name: {
        ...prev.name,
        [name]: value,
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const loadingToast = toast.loading("Updating user...");
    try {
      await updateUserLogic(id, formData);
      toast.success("User updated successfully!", { id: loadingToast });
      navigate("/users");
    } catch (error) {
      console.error("Error updating user:", error);
      toast.error("Failed to update user.", { id: loadingToast });
    }
  };

  return {
    formData,
    loading,
    handleChange,
    handleNameChange,
    handleSubmit,
  };
}
