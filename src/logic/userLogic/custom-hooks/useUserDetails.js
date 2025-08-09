import { useState, useEffect } from "react";
import { fetchSingleUserLogic } from "../UserLogic";

export default function useUserDetails(id) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSingleUserLogic(id).then((res) => {
      if (res && res.user) {
        setUser(res.user);
      } else {
        setUser(res);
      }
      setLoading(false);
    });
  }, [id]);

  return { user, loading };
}
