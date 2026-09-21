import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>Student Card</h2>

      <div>
        <Link to="/">Home</Link> <br></br>
        <Link to="/students">Students</Link><br></br>
        <Link to="/Teacher">Teachers</Link><br></br><br></br>
        <Link to="/AddStudent">Add Student</Link><br></br>
        <Link to="/AddTeacher">Add Teacher</Link>
      </div>
    </nav>
  );
};