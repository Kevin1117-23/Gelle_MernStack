import teachers from "../data/teachers.json";

export default function Teacher({teacher}) {
  return (
    <div>
      <h2>{teacher.name}</h2>
      <p>Specialization: {teacher.Specialization}</p>
    </div>
  );
}