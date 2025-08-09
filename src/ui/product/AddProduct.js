import { Link, useLocation } from "react-router-dom";
import useProducts from "../../logic/productLogic/custom hooks/useProducts";

export default function Products() {
  const location = useLocation();
  const {
    products,
    page,
    setPage,
    loading,
    categories,
    selectedCategory,
    setSelectedCategory,
    handleDelete,
  } = useProducts(location.state);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        🛒 All Products Page {page}
      </h2>

      {/* Filter & Add */}
      <div className="flex justify-between items-center mb-6">
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Filter by Category:
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border p-2 rounded w-full sm:w-64"
          >
            <option value="">All</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <Link
          to="/products/new"
          className="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600"
        >
          ➕ Add Product
        </Link>
      </div>

      {loading ? (
        <p className="text-gray-700 text-center">Loading products...</p>
      ) : products.length === 0 ? (
        <p className="text-red-600 text-center">No products found.</p>
      ) : (
        <>
          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white shadow-md rounded-lg p-4 border hover:shadow-lg transition"
              >
                <Link to={`/products/${product.id}`}>
                  <h3 className="text-lg font-semibold mb-2">{product.title}</h3>
                </Link>
                <p className="text-gray-700 text-sm line-clamp-3 mb-2">
                  {product.description}
                </p>
                <p className="text-green-600 font-bold mb-4">${product.price}</p>
                <Link
                  to={`/products/update/${product.id}`}
                  className="bg-yellow-500 px-3 py-1 rounded text-white"
                >
                  Edit
                </Link>

                <div className="flex justify-between mt-2">
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {!selectedCategory && (
            <>
              <div className="flex justify-center mt-6 space-x-4">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 disabled:opacity-50"
                >
                  ◀ Prev
                </button>
                <button
                  onClick={() => setPage((p) => p + 1)}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
                >
                  Next ▶
                </button>
              </div>
              <p className="text-lg font-bold mb-4 text-gray-800 text-center">
                Page {page}
              </p>
            </>
          )}
        </>
      )}
    </div>
  );
}
