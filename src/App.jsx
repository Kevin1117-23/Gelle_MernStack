import StudentComponent from './components/StudentComponent.jsx';
import SubjectComponent from './components/SubjectComponets.jsx';

function App() {
  return ( 
    <div>
      <StudentComponent name="Kevin Rei Gelle" age={20} section="3-1" studentnumber={202403343} course="Information Technology" />
      <SubjectComponent subjectname="Methods of Research" subjectcode="DCIT60A" subjectdescription="Reseach Methodologies" />
      <SubjectComponent subjectname="Application Development and Emerging Technologies" subjectcode="DCIT26" subjectdescription="App Development" />
      <span>-----------------------------</span>
      <StudentComponent name="Jesreal Sayrus Dominance" age={17} section="3-1" studentnumber={202400437} course="Information Technology" />
      <SubjectComponent subjectname="Methods of Research" subjectcode="DCIT60A" subjectdescription="Reseach Methodologies" />
      <SubjectComponent subjectname="Application Development and Emerging Technologies" subjectcode="DCIT26" subjectdescription="App Development" />
      <span>-----------------------------</span>
      <StudentComponent name="Anacta Junior daw" age={29} section="3-1" studentnumber={202400752} course="Information Technology" />
      <SubjectComponent subjectname="Methods of Research" subjectcode="DCIT60A" subjectdescription="Reseach Methodologies" />
      <SubjectComponent subjectname="Application Development and Emerging Technologies" subjectcode="DCIT26" subjectdescription="App Development" />
      <span>-----------------------------</span>
    </div>
  ) 
}
export default App;