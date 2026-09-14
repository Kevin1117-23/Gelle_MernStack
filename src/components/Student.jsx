import { Link } from "react-router-dom";

export default function Student({ student }) {
  return (
    <div className="border p-10 m-3">
      <h2>{student.name}</h2>
        <p> <strong>Student Number:</strong> {student.studentNumber} </p>
        <p> <strong>Course:</strong> {student.course} </p>
        <p> <strong>Year:</strong> {student.year} </p>
      <Link to={`/students/${student.id}`}> View Student Details </Link>
    </div>
  );
};