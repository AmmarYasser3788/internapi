import {
  getAllProducts,
  getOneProduct,
  getLimitedProducts,
  getAllCategories,
  getProductsOfCategory,
  addProduct,
  updateProduct,
  deleteProduct
} from "../../api/ProductApi";

// Fetch all products
export const fetchAllProductsLogic = async () => {
  return await getAllProducts();
};

// Fetch single product by ID
export const fetchSingleProductLogic = async (id) => {
  return await getOneProduct(id);
};

// Fetch limited products
export const fetchLimitedProductsLogic = async (limit) => {
  return await getLimitedProducts(limit);
};

// Fetch all categories
export const fetchAllCategoriesLogic = async () => {
  return await getAllCategories();
};

// Fetch products of category
export const fetchProductsOfCategoryLogic = async (category) => {
  try {
      const data = await getProductsOfCategory(category);
      return data.products || [];
  } catch (error) {
      console.error("Logic error fetching products by category:", error);
      return [];
  }
};

// Add product
export const addProductLogic = async (productData) => {
  return await addProduct(productData);
};

// Update product
export const updateProductLogic = async (id, newData) => {
  return await updateProduct(id, newData);
};

// Delete product
export const deleteProductLogic = async (id) => {
  try {
      await deleteProduct(id);
      return await getAllProducts();
  } catch (error) {
      console.error("Error in deleteProductLogic:", error);
      return [];
  }
};

// Fetch paginated products
export const fetchPaginatedProductsLogic = async (page = 1, limit = 6) => {
  try {
      const res = await fetch(`https://fakestoreapi.in/api/products?page=${page}&limit=${limit}`);
      if (!res.ok) throw new Error("Failed to fetch paginated products");
      const data = await res.json();
      return data.products || [];
  } catch (error) {
      console.error("Error fetching paginated products:", error);
      return [];
  }
};

