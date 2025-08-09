import React from "react";
import { useParams } from "react-router-dom";
import useUpdateUser from "../../logic/userLogic/custom-hooks/useUpdateUser";

export default function UpdateUser() {
  const { id } = useParams();
  const {
    formData,
    loading,
    handleChange,
    handleNameChange,
    handleSubmit,
  } = useUpdateUser(id);

  if (loading) return <p className="text-center mt-6">Loading...</p>;

  return (
    <div className="max-w-lg mx-auto mt-6 p-4 border rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Update User</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="firstname"
          value={formData.name.firstname}
          onChange={handleNameChange}
          placeholder="First Name"
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="text"
          name="lastname"
          value={formData.name.lastname}
          onChange={handleNameChange}
          placeholder="Last Name"
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Phone Number"
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          placeholder="Username"
          className="w-full border p-2 rounded"
          required
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Update User
        </button>
      </form>
    </div>
  );
}
