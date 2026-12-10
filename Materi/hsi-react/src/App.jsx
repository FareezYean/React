import { Link, Route, Routes } from "react-router";
import heroImg from "./assets/hero.png";
import viteLogo from "./assets/vite.svg";
import hsiLogo from "./assets/hsi-logo.jpg";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDirectory from "./pages/StudentDirectory";
import "./App.css";

function ClassHome() {
  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={hsiLogo} className="framework" alt="HSI BS logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Assalamu'alaikum! 👋</h1>
          <h2>Welcome to HSI-BS React Class</h2>
          <p>My first React application.</p>
        </div>
        {/* call StudentList component */}
        <StudentList />
        <StudentForm />
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

function StudentPage() {
  return (
    <>
      <h1>Direktori Murid</h1>
      <p>Daftar murid di HSI-BS React Class</p>
    </>
  );
}

function NotFoundPage() {
  return (
    <>
      <h1>404 — Halaman tidak ditemukan</h1>
      <Link to="/">Kembali ke Beranda</Link>
    </>
  );
}

export default function App() {
  return (
    <>
      {/* menu navigasi utama */}
      <nav className="flex justify-center gap-5 p-4">
        <Link to="/">Beranda</Link>
        <Link to="/students">Direktori Murid</Link>
      </nav>
      {/* DAFTARKAN ROUTING DISINI */}
      <Routes>
        <Route path="/" element={<ClassHome />} />
        <Route path="/students" element={<StudentDirectory />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
