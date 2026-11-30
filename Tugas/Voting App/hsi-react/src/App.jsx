
import { useEffect, useState } from "react";
import heroImg from "./assets/hero.png";
import StudentCard from "./components/Studentcard";
import StudentVoting from "./components/StudentVoting";
import students from "./data/studentData";
import viteLogo from "./assets/vite.svg";
import malioboro from "./assets/malioboro.jpg";
import "./App.css";

function StudentList() {
  return (
    <div className="student-list">
      {students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
        />
      ))}
    </div>
  );
}


function App() {
  const [theme, setTheme] = useState(() => (
    localStorage.getItem("adul-theme") === "dark" ? "dark" : "light"
  ));

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("adul-theme", theme);
  }, [theme]);

  return (
    <main className="app">
      <nav className="navbar">
        <a href="#" className="brand">
          rafif<span>.</span>
        </a>

        <span className="nav-caption">MY LITTLE SPACE ON THE WEB</span>

        <span className="nav-status">
          <span></span> ONLINE
        </span>

        <button
          className="theme-toggle"
          type="button"
          onClick={() => setTheme((currentTheme) => (
            currentTheme === "light" ? "dark" : "light"
          ))}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          aria-pressed={theme === "dark"}
        >
          <span className="theme-toggle-icon" aria-hidden="true">
            {theme === "light" ? "☾" : "☀"}
          </span>
          <span>{theme === "light" ? "Dark mode" : "Light mode"}</span>
        </button>
      </nav>

      <section className="hero-section">
        <div className="hero-text">
          <span className="hero-label">WELCOME TO MY WEBSITE ✳</span>

          <h1>
            HALLO,
            <br />
            I'M <span>RAFIF!</span>
          </h1>

          <p>
            Just a student who loves technology,
            enjoys learning new things, and turns
            random ideas into something interesting.
          </p>

          <a href="#profile" className="hero-button">
            Get to know me <span>↗</span>
          </a>
        </div>

        <div className="hero-visual">
          <div className="visual-card visual-yellow">
            <span>✳</span>
            <p>CREATIVE<br />MINDSET</p>
          </div>

          <div className="visual-card visual-blue">
            <img src={malioboro} alt="Malioboro" />
          </div>

          <div className="visual-main">
            <img src={heroImg} alt="Hero illustration" />
          </div>

          <div className="visual-card visual-coral">
            <img src={viteLogo} alt="Vite logo" />
            <span>BUILD<br />SOMETHING!</span>
          </div>

          <div className="visual-caption">FIGURING THINGS OUT, ONE DAY AT A TIME.</div>
        </div>
      </section>

      <section className="profile-section" id="profile">
        <div className="section-heading">
          <div>
            <span className="section-label">OUR STUDENTS</span>
            <h2>Curious minds, <span>bright ideas.</span></h2>
          </div>

          <span className="section-number">01 / STUDENTS</span>
        </div>

        <StudentList />
      </section>

      <StudentVoting />

      <footer className="app-footer">
        <span>MADE WITH REACT & A LITTLE CURIOSITY.</span>
        <span>© 2026 FAREEZ YEAN.</span>
      </footer>
    </main>
  );
}

export default App;
