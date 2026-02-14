import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  //  submit function
  const handleSubmit = async (e) => {
    e.preventDefault();

    // validation
    if (!name || !email) {
      alert("All fields are required");
      return;
    }

    try {
      // send data to backend
      await axios.post("http://localhost:5000/add", {
        name,
        email
      });

      // Reset form
      setName("");
      setEmail("");

      // Redirect to Users page
      navigate("/users");
    } catch (error) {
      console.log("Error saving user:", error);
    }
  };

  return (
    <div>
      <h2>Add User</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          placeholder="Enter name"
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />

        <input
          type="email"
          value={email}
          placeholder="Enter email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />

        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default AddUser;
