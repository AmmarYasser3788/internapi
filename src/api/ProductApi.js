//Data All Products
export const getAllProducts = async () => {
    try {
      const res = await fetch("https://fakestoreapi.in/api/products");
      if (!res.ok) throw new Error("Failed to fetch products");
      const data = await res.json();
      return data.products; //  Only return the array
    } catch (error) {
      console.error("Error fetching all products:", error);
      return [];
    }
  };
  


//Data of one Product
export const getOneProduct = async (id) => {
    try {
        const res = await fetch(`https://fakestoreapi.in/api/products/${id}`)
        if (!res.ok) { throw new Error("Failed to fetch The product") }
        const data = await res.json()
        return data;
    }
    catch (error) {
        console.error("Error fetching all products:", error);
        return null;
    }
}


//Data of limit Products
export const getLimitedProducts = async (limit) => {
    try {
        const res = await fetch(`https://fakestoreapi.in/api/products?limit=${limit}`)
        if (!res.ok) { throw new Error("failed to fetch the products limit") }
        const data = await res.json()
        return data
    }
    catch (error) {
        console.error("Error fetching all products:", error);
        return [];
    }
}
// Data of All categories
export const getAllCategories = async () => {
    try {
        const res = await fetch(`https://fakestoreapi.in/api/products/category`);
        if (!res.ok) {
            throw new Error("Failed to fetch categories");
        }

        const data = await res.json();

        // Access the "categories" array from the API response
        return Array.isArray(data.categories) ? data.categories : [];
    }
    catch (error) {
        console.error("Error fetching all categories:", error);
        return [];
    }
}

export const getProductsOfCategory = async (category) => {
    try {
        const res = await fetch(`https://fakestoreapi.in/api/products/category?type=${category}`);
        if (!res.ok) throw new Error("Failed to fetch the products of category");
        const data = await res.json();
        return data;
    } catch (error) {
        console.error("Error fetching product of category:", error);
        return [];
    }
};

//Add product with dynamic 
export const addProduct = async (productData) => {
    try {
        const res = await fetch(`https://fakestoreapi.in/api/products`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(productData)
        }
        )
        if (!res.ok) { throw new Error("failed to add product") }
        const data = await res.json()
        return data
    }
    catch (error) {
        console.log("failed to add product", error)
    }
}

//Update Product Data with dynamic 
export const updateProduct = async (id, updatedData) => {
    try {
        const res = await fetch(`https://fakestoreapi.in/api/products/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData),
        })
        if (!res.ok) { throw new Error("failed to update the product") }
        const data = await res.json()
        return data;
    }
    catch (error) {
        console.log("Update product error :", error)
        return null;

    }
}


//DELETE product with dynamic 
export const deleteProduct = async (id) => {
    try {
      const res = await fetch(`https://fakestoreapi.in/api/products/${id}`, {
        method: 'DELETE'
      });
      if (!res.ok) throw new Error("Failed to delete product");
      const data = await res.json(); //  Must have await here
      return data;
    } catch (error) {
      console.error(" Error deleting product:", error);
      return null;
    }
  };