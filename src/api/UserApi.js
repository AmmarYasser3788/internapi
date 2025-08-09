//Get ALL USERS 
export const getAllUsers = async () => {
    try {
        const res = await fetch(`https://fakestoreapi.in/api/users`)
        if (!res.ok) { throw new Error("failed to fetch all users") }
        const data = await res.json()
        return data
    }
    catch (error) {
        console.log("getAllUsers error:", error)
        return [];
    }
}


// Get a single user
export const getSingleUser = async (id) => {
    try {
      const res = await fetch(`https://fakestoreapi.in/api/users/${id}`);
      if (!res.ok) {
        throw new Error("Failed to get a single user");
      }
      const data = await res.json();
      return data; // expected: { id, name, email, ... }
    } catch (error) {
      console.error("getSingleUser error:", error);
      return null; // return null to indicate failure (not [])
    }
  };
  

// Get a limited users
export const getLimiteedUsers = async (limit) => {
    try {
        const res = await fetch(`https://fakestoreapi.in/api/users?limit=${limit}`)
        if (!res.ok) { throw new Error("failed to get limited users") }
        const data = await res.json()
        return data
    }
    catch (error) {
        console.log("getLimiteedUsers error:", error)
        return [];
    }

}


export const fetchPaginatedUsers = async (page) => {
    try {
        const res = await fetch(`https://fakestoreapi.in/api/users?page=${page}`);
        if (!res.ok) throw new Error("Failed to fetch paginated users");
        const data = await res.json()
        return data
    } catch (error) {
        console.error("fetchPaginatedUsers error:", error);
        return [];
    }
};

// Add a user
export const addUser = async (userData) => {
    try {
        const res = await fetch(`https://fakestoreapi.in/api/users`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        });
        if (!res.ok) throw new Error("Failed to add user");
        const data = await res.json()
        return data
    } catch (error) {
        console.error("addUser error:", error);
        return null;
    }
};
export const updateUser = async (id, updatedData) => {
    try {
      // Adjust payload shape if needed
      const payload = {
        // Spread all or selected fields as required
        ...updatedData,
      };
  
      const res = await fetch(`https://fakestoreapi.in/api/users/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
  
      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Failed to update user: ${res.status} ${errorText}`);
      }
  
      const data = await res.json();
      return data;
    } catch (error) {
      console.error("updateUser error:", error);
      return null;
    }
  };

// Delete a user
export const deleteUser = async (id) => {
    try {
        const res = await fetch(`https://fakestoreapi.in/api/users/${id}`, {
            method: "DELETE"
        });
        if (!res.ok) throw new Error("Failed to delete user");
        return await res.json();
    } catch (error) {
        console.error("deleteUser error:", error);
        return null;
    }
};

// Get paginated users
export const getPaginatedUsers = async (limit = 6, page = 1) => {
    try {
      const res = await fetch(`https://fakestoreapi.in/api/users?limit=${limit}&page=${page}`);
      if (!res.ok) throw new Error("Failed to fetch paginated users");
      const data = await res.json();
      return data;
    } catch (error) {
      console.error("Error fetching paginated users:", error);
      return [];
    }
  };
  