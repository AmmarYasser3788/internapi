import { Link, useLocation } from "react-router-dom";
import useUsers from "../../logic/userLogic/custom-hooks/useUsers";

export default function Users() {
  const location = useLocation();

  const { users, page, setPage, loading, handleDelete } = useUsers(location.state);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-indigo-800">👤 All Users Page {page}</h2>

      <div className="flex justify-between items-center mb-6">
        <Link
          to="/users/new"
          className="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600"
        >
          ➕ Add User
        </Link>
      </div>

      {loading ? (
        <p className="text-gray-700 text-center">Loading users...</p>
      ) : users.length === 0 ? (
        <p className="text-red-600 text-center">No users found.</p>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {users.map((user) => (
              <div
                key={user.id}
                className="bg-white p-5 rounded shadow hover:shadow-md transition"
              >
                <Link to={`/users/${user.id}`}>
                  <h3 className="text-lg font-semibold mb-1 hover:underline text-indigo-600">
                    {user.username}
                  </h3>
                </Link>
                <p className="text-sm text-gray-600 mb-1">📧 {user.email}</p>
                <p className="text-sm text-gray-600 mb-1">📱 {user.phone}</p>
                <p className="text-sm text-gray-600">🏠 {user.address.city}</p>
                <Link
                  to={`/users/update/${user.id}`}
                  className="inline-block bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
                >
                  Edit
                </Link>

                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => handleDelete(user.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-6 space-x-4">
            <button
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              disabled={page === 1}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 disabled:opacity-50"
            >
              ◀ Prev
            </button>
            <button
              onClick={() => setPage((prev) => prev + 1)}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
            >
              Next ▶
            </button>
          </div>

          <p className="text-lg font-bold mb-4 text-gray-800 text-center w-fit mx-auto">
            Page {page}
          </p>
        </>
      )}
    </div>
  );
}
