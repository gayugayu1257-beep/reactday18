import { useEffect, useState } from "react";
import api from "../api/axios";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/users")
      .then(res => setUsers(res.data))
      .catch(() => setError("Failed to load users ❌"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="loading">Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="user-list">
      <h2>User List</h2>
      {users.map(u => (
        <div className="user-item" key={u.id}>{u.name}</div>
      ))}
    </div>
  );
}

export default UserList;
