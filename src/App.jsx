import StudentComponent from './components/StudentComponent.jsx';

function App() {
  return ( 
    <div>
      <StudentComponent name="Kevin Rei Gelle" age={20} section="3-1" studentnumber={202403343} course="Information Technology" />
      <span>-----------------------------</span>
      <StudentComponent name="Jesreal Sayrus Dominance" age={17} section="3-1" studentnumber={202400437} course="Information Technology" />
      <span>-----------------------------</span>
      <StudentComponent name="Anacta Junior daw" age={29} section="3-1" studentnumber={202400752} course="Information Technology" />
      <span>-----------------------------</span>
    </div>
  ) 
}
export default App;