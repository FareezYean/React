import StudentList from "./components/StudentList";
import StudentVoting from "./components/StudentVoting";
import "./App.css";

function App() {
  return (
    <div>
      <div>
        <h1>Assalamu'alaikum! 👋</h1>
        <h2>Welcome to HSI-BS React Class</h2>
        <p>My first React application.</p>
      </div>

      <StudentList />

      <StudentVoting />
    </div>
  );
}

export default App;
