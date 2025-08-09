import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function useAddUser() {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    city: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newUser = {
      id: Date.now(),
      email: formData.email,
      phone: formData.phone,
      name: {
        firstname: formData.firstname,
        lastname: formData.lastname,
      },
      address: {
        city: formData.city,
        street: "Fake St",
        zipcode: "00000",
      },
    };

    navigate("/users", { state: { newUser } });
  };

  return {
    formData,
    handleChange,
    handleSubmit,
  };
}
