import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import UsersList from "./pages/UserList";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        {/* TODO3: เพิ่ม Route ไป Home ตรงนี้ */}
        {/* path "/" แสดงหน้า Home และต้องส่ง name ตาม HomeProps */}
        <Route path="/" element={<Home name="Alice" />} />
        {/* TODO4: เพิ่ม Route ไป UsersList ตรงนี้ */}
        {/* path "/users" แสดงหน้ารายชื่อ user */}
        <Route path="/users" element={<UsersList />} />
      </Routes>
    </Router>
  );
}

export default App;
