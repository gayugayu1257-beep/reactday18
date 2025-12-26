import { useEffect, useState } from "react";
import api from "../api/axios";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // GET
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch {
      setError("API Error ❌");
    } finally {
      setLoading(false);
    }
  };

  // POST
  const addUser = async () => {
    await api.post("/users", {
      name: "New User",
      email: "new@gmail.com",
    });
    alert("User Added (Dummy API)");
  };

  // PUT
  const updateUser = async (id) => {
    await api.put(`/users/${id}`, {
      name: "Updated Name",
    });
    alert("User Updated (Dummy API)");
  };

  // DELETE
  const deleteUser = async (id) => {
    await api.delete(`/users/${id}`);
    alert("User Deleted (Dummy API)");
  };

  if (loading) return <h3>Loading...</h3>;
  if (error) return <h3>{error}</h3>;

  return (
    <div>
      <h2>User List</h2>

      <button onClick={addUser}>Add User</button>

      {users.slice(0, 5).map((u) => (
        <div key={u.id}>
          <p>{u.name}</p>
          <button onClick={() => updateUser(u.id)}>Update</button>
          <button onClick={() => deleteUser(u.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default Users;
