import {useParams, Link} from "react-router-dom";
import students from "../data/students.json";

export default function StudentsDetails() {
  const {id} = useParams();
  const student = students.find(
    (student) => student.id === parseInt(id)
  );

  return (
    <div>
      <h1>Student Details</h1>
      <div>
        <h2>{student.name}</h2>
        <p><strong>Student Number:</strong>{" "} {student.studentNumber} </p>
        <p><strong>Course:</strong> {student.course}</p>
        <p><strong>Year:</strong> {student.year}</p>
        <p><strong>Email:</strong> {student.email}</p>
        <p><strong>Age:</strong> {student.age}</p>
        <Link to="/students"> Back to Students </Link>
      </div>
    </div>
  );
};


