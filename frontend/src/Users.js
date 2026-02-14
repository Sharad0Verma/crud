
import { useEffect, useState } from "react";
import axios from "axios";

function Users() {
  const [users, setUsers] = useState([]);

  // Data fetch when page loads
  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    axios.get("http://localhost:5000/users")
      .then(res => setUsers(res.data))
      .catch(err => console.log(err));
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/users");
      setUsers(res.data);
    } catch (error) {
      console.log("Error fetching users:", error);
    }
  };

  // Delete user
  const deleteUser = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/delete/${id}`);
      fetchUsers(); // refresh list after delete
    } catch (error) {
      console.log("Error deleting user:", error);
    }
  };

  return (
    <div>
      <h2>Users List</h2>

      {users.length === 0 ? (
        <p>No users found</p>
      ) : (
        users.map((user) => (
          <div key={user._id}>
            <p>
              {user.name} - {user.email}
              <button onClick={() => deleteUser(user._id)}>
                Delete
              </button>
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default Users;
