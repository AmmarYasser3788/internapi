import { useParams, Link } from "react-router-dom";
import useProductDetails from "../../logic/productLogic/custom hooks/useProductDetails";

export default function ProductDetails() {
  const { id } = useParams();
  const { product, loading } = useProductDetails(id);

  if (loading) {
    return <p className="text-center text-gray-600 mt-10">Loading product...</p>;
  }

  if (!product) {
    return (
      <div className="text-center text-red-500 mt-10">
        Product not found.
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Link
        to="/"
        className="inline-block mb-6 text-indigo-600 hover:underline text-sm"
      >
        ← Back to Products
      </Link>

      <div className="bg-white p-6 rounded-lg shadow flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="w-64 h-64 object-contain"
          />
        </div>

        <div className="w-full md:w-1/2 space-y-4">
          <h1 className="text-2xl font-bold text-gray-900">{product.title}</h1>
          <p className="text-gray-700">{product.description}</p>
          <p className="text-green-600 font-semibold text-xl">
            💰 ${product.price}
          </p>
          <p className="text-sm text-gray-500">📦 Category: {product.category}</p>
        </div>
      </div>
    </div>
  );
}
