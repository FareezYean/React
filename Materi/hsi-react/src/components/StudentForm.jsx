import { useState } from "react";

const INITIAL_FORM = {
  fullName: "",
  grade: "",
  email: "",
  language: "",
  motivation: "",
};

function StudentForm() {
  const [form, setForm] = useState(INITIAL_FORM);

  function handleSubmit(event) {
    event.preventDefault() // cegah tidak di submit / reload page
    // trim() -> hapus spasi kosong di awal dan akhir string
    if (!form.fullName.trim()) {
      alert("Name wajb di lengkapi!");
      return;
    }

    alert(`Halo bro, ${form.fullName}!`);
  }

  return (
    <section className="student-form" aria-labelledby="student-form-title">
        <header className="student-form__header">
            <div>
            <p className="student-form__eyebrow">React Journey · BAB 5</p>
            <h1 id="student-form-title">Student Registration Form</h1>
            </div>
            <span className="student-form__live"><span aria-hidden="true" /> Live</span>
        </header>

        <div className="student-form__content">
            {/* ... taroh form disini... */}
            <form onSubmit={handleSubmit} className="student-form__fields">
                {/* Fullname */}
                <div className="student-form__field">
                    <label htmlFor="fullName">Nama Lengkap</label>
                    <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(event) =>
                        setForm({ ...form, fullName: event.target.value })
                        }
                        placeholder="Enter your name"
                    />
                </div>
                {/* Grade */}
                <div className="student-form__field">
                    <label htmlFor="grade">Kelas</label>
                    <select id="grade" name="grade" value={form.grade} onChange={(event) =>
                    setForm({ ...form, grade: event.target.value })}>
                        <option value="">— Pilih kelas —</option>
                        <option value="X">X</option>
                        <option value="XI">XI</option>
                        <option value="XII">XII</option>
                    </select>
                </div>                
                {/* Email */}
                <div className="student-form__field">
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(event) =>
                        setForm({ ...form, email: event.target.value })
                        }
                        placeholder="Enter your email"
                    />
                </div>
                {/* Language */}
                <div className="student-form__field">
                    <label htmlFor="language">Bahasa</label>
                    <select id="language" name="language" value={form.language} onChange={(event) =>
                    setForm({ ...form, language: event.target.value })}>
                        <option value="">— Pilih bahasa —</option>
                        <option value="JavaScript">JavaScript</option>
                        <option value="Python">Python</option>
                        <option value="PHP">PHP</option>
                        <option value="Dart">Dart</option>
                        <option value="Go">Go</option>
                    </select>
                </div>
                {/* Motivation */}
                <div className="student-form__field">
                    <label htmlFor="motivation">Motivasi Belajar</label>
                    <textarea
                        id="motivation"
                        type="text"
                        value={form.motivation}
                        onChange={(event) =>
                        setForm({ ...form, motivation: event.target.value })
                        }
                        placeholder="Enter your motivation"
                    />
                </div>
                {/* Action Buttons */}
                <div className="student-form__actions">
                    <button className="student-form__button student-form__button--primary" type="submit">
                        ✓ Submit
                    </button>
                    <button className="student-form__button student-form__button--secondary"
                        type="button">
                        ↺ Reset
                    </button>
                </div>
            </form>
        </div>
    </section>
  );
}

export default StudentForm;