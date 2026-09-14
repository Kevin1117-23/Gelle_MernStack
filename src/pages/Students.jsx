import students from "../data/students.json";
import Student from "../components/Student.jsx";

export default function Students() {
  return (
    <div>
      <h1>Students</h1>
      <div>
        {students.map((student) => (
          <Student student={student}/>
        ))}
      </div>
    </div>
  );
};


