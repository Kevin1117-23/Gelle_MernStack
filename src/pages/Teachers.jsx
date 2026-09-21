import teachers from "../data/teachers.json";
import Teacher from "../components/Teacher.jsx";

export default function Teacherslist({teacher}) {
  return (
    <div>
      <h1>Teachers List</h1>
      {teachers.map((teacher) => (
        <Teacher key={teacher.id} teacher={teachers} />
      ))}
    </div>
  );
}
