import { useState, useEffect } from "react";
import { fetchPaginatedUsersLogic, removeUser } from "../UserLogic";

export default function useUsers(locationState) {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const limit = 6;

  useEffect(() => {
    setLoading(true);
    fetchPaginatedUsersLogic(limit, page).then((data) => {
      if (locationState?.newUser) {
        setUsers((prev) => [locationState.newUser, ...data.users]);
      } else {
        setUsers(data.users || []);
      }
      setLoading(false);
    });
  }, [page, locationState]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    await removeUser(id);
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  return {
    users,
    page,
    setPage,
    loading,
    handleDelete,
  };
}
