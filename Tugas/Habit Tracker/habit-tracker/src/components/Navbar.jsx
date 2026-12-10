import { NavLink } from "react-router";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/explore", label: "Explore", end: false },
  { to: "/manage", label: "Kelola", end: false },
  { to: "/about", label: "About", end: false },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <NavLink to="/" end className="text-lg font-bold text-slate-900">
          HabitFlow
        </NavLink>

        <nav aria-label="Navigasi utama">
          <ul className="flex flex-wrap items-center gap-1.5 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-1.5 font-medium transition ${
                      isActive
                        ? "bg-slate-900 text-white"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}