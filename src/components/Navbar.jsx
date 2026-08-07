
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass, faCamera } from "@fortawesome/free-solid-svg-icons";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-ink-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ember-500 text-white">
            <FontAwesomeIcon icon={faCamera} />
          </span>

          <div>
            <h1 className="text-lg font-extrabold text-white">عدسة</h1>
            <p className="text-xs text-white/50">
              عالم التصوير الفوتوغرافي
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `rounded-full px-5 py-2 text-sm font-bold transition ${
                isActive
                  ? "bg-ember-500 text-white shadow-lg shadow-ember-500/20"
                  : "text-white/70 hover:text-white"
              }`
            }
            end
          >
            الرئيسية
          </NavLink>

          <NavLink
            to="/blog"
            className={({ isActive }) =>
              `rounded-full px-5 py-2 text-sm font-bold transition ${
                isActive
                  ? "bg-ember-500 text-white shadow-lg shadow-ember-500/20"
                  : "text-white/70 hover:text-white"
              }`
            }
          >
            المدونة
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `rounded-full px-5 py-2 text-sm font-bold transition ${
                isActive
                  ? "bg-ember-500 text-white shadow-lg shadow-ember-500/20"
                  : "text-white/70 hover:text-white"
              }`
            }
          >
            من نحن
          </NavLink>

          <button
            className="rounded-full p-2 text-white/70 transition hover:text-white"
            aria-label="بحث"
          >
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </button>
        </nav>

        
        <Link
          to="/blog"
          className="rounded-full bg-ember-500 px-5 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-ember-500/20 transition hover:bg-ember-600"
        >
          ابدأ القراءة
        </Link>
      </div>
    </header>
  );
}