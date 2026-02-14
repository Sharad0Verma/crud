// front end code using javascript in this app.js

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AddUser from "./AddUser";
import Users from "./Users";
import "./style.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AddUser />} />
        <Route path="/users" element={<Users />} />
      </Routes>
    </Router>
  );
}

export default App;
