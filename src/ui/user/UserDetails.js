import { useParams, Link } from "react-router-dom";
import useUserDetails from "../../logic/userLogic/custom-hooks/useUserDetails";

export default function UserDetails() {
  const { id } = useParams();
  const { user, loading } = useUserDetails(id);

  if (loading) {
    return <p className="text-center text-gray-600 mt-10">Loading user...</p>;
  }

  if (!user) {
    return (
      <div className="text-center text-red-500 mt-10">User not found.</div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <Link
        to="/users"
        className="inline-block mb-6 text-indigo-600 hover:underline text-sm"
      >
        ← Back to Users
      </Link>

      <div className="bg-white p-6 rounded-lg shadow space-y-4">
        <h1 className="text-2xl font-bold text-gray-900">
          {user.name.firstname} {user.name.lastname}
        </h1>
        <p className="text-gray-700">📧 {user.email}</p>
        <p className="text-gray-700">📱 {user.phone}</p>
        <p className="text-gray-700">🧑 Username: {user.username}</p>
        <p className="text-gray-700">
          🏠 Address: {user.address.city}, {user.address.street},{" "}
          {user.address.zipcode}
        </p>
      </div>
    </div>
  );
}
