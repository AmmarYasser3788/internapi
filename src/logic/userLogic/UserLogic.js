import {
  getAllUsers,
  addUser,
  updateUser,
  deleteUser,
  getSingleUser,
  getPaginatedUsers,
} from "../../api/UserApi.js";

export const fetchAllUsers = async () => {
  try {
    const users = await getAllUsers();
    return users;
  } catch (error) {
    console.error("fetchAllUsers error:", error);
    return [];
  }
};

export const fetchSingleUserLogic = async (id) => {
  try {
    const user = await getSingleUser(id);
    return user;
  } catch (error) {
    console.error("fetchSingleUserLogic error:", error);
    return null;
  }
};

export const updateUserLogic = async (id, updatedData) => {
  try {
    const updated = await updateUser(id, updatedData);
    return updated;
  } catch (error) {
    console.error("updateUserLogic error:", error);
    return null;
  }
};

export const createUser = async (data) => {
  try {
    const added = await addUser(data);
    return added;
  } catch (error) {
    console.error("createUser error:", error);
    return null;
  }
};

export const removeUser = async (id) => {
  try {
    const deleted = await deleteUser(id);
    return deleted;
  } catch (error) {
    console.error("removeUser error:", error);
    return null;
  }
};

export const fetchPaginatedUsersLogic = async (limit = 6, page = 1) => {
  try {
    const data = await getPaginatedUsers(limit, page);
    return data;
  } catch (error) {
    console.error("fetchPaginatedUsersLogic error:", error);
    return [];
  }
};
