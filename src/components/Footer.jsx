
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faYoutube,
  faLinkedin,
  faGithub,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faCamera } from "@fortawesome/free-solid-svg-icons";
import data from "../data/posts.json";

export default function Footer() {
  const { name, tagline, description, social } = data.siteInfo;
  const categories = data.categories;

  return (
    <footer className="bg-ink-950 px-6 pt-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 pb-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="mb-4 inline-flex items-center gap-3 text-base font-extrabold text-white">
            <span className="h-px w-6 bg-ember-500" />
            ابقى على اطلاع
          </h3>

          <p className="mb-4 text-sm text-white/50">
            اشترك للحصول على أحدث المقالات والتحديثات.
          </p>

          <input
            type="email"
            placeholder="أدخل بريدك الإلكتروني"
            className="mb-3 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-ember-500/40"
          />

          <button className="w-full rounded-lg bg-ember-500 py-2.5 text-sm font-bold text-white transition hover:bg-ember-600">
            اشترك
          </button>
        </div>

        <div>
          <h3 className="mb-4 inline-flex items-center gap-3 text-base font-extrabold text-white">
            <span className="h-px w-6 bg-ember-500" />
            التصنيفات
          </h3>

          <ul className="space-y-3">
            {categories.map((cat) => (
              <li key={cat.name}>
                <Link
                  to="/blog"
                  className="text-sm text-white/50 transition hover:text-ember-500"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 inline-flex items-center gap-3 text-base font-extrabold text-white">
            <span className="h-px w-6 bg-ember-500" />
            استكشف
          </h3>

          <ul className="space-y-3">
            <li>
              <Link
                to="/"
                className="text-sm text-white/50 transition hover:text-ember-500"
              >
                الرئيسية
              </Link>
            </li>

            <li>
              <Link
                to="/blog"
                className="text-sm text-white/50 transition hover:text-ember-500"
              >
                المدونة
              </Link>
            </li>

            <li>
              <Link
                to="/about"
                className="text-sm text-white/50 transition hover:text-ember-500"
              >
                من نحن
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <div className="mb-4 flex items-center justify-start gap-3 sm:justify-end">
            <span className="text-lg font-extrabold text-white">{name}</span>

            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ember-500 text-white">
              <FontAwesomeIcon icon={faCamera} />
            </span>
          </div>

          <p className="mb-5 text-sm leading-relaxed text-white/50 sm:text-right">
            {description}
          </p>

          <div className="flex items-center gap-3 sm:justify-end">
            <a
              href={social.twitter}
              aria-label="إكس"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-white/60 transition hover:bg-white/10 hover:text-white"
            >
              <FontAwesomeIcon icon={faXTwitter} />
            </a>

            <a
              href={social.github}
              aria-label="جيت هاب"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-white/60 transition hover:bg-white/10 hover:text-white"
            >
              <FontAwesomeIcon icon={faGithub} />
            </a>

            <a
              href={social.linkedin}
              aria-label="لينكدإن"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-white/60 transition hover:bg-white/10 hover:text-white"
            >
              <FontAwesomeIcon icon={faLinkedin} />
            </a>

            <a
              href={social.youtube}
              aria-label="يوتيوب"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-white/60 transition hover:bg-white/10 hover:text-white"
            >
              <FontAwesomeIcon icon={faYoutube} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 text-sm text-white/40">
          <span>
            © 2026 {name}. جميع الحقوق محفوظة. صنع بكل{" "}
            <span className="text-ember-500">♥</span>
          </span>

          <div className="flex items-center gap-5">
            <a href="#" className="transition hover:text-white">
              سياسة الخصوصية
            </a>

            <a href="#" className="transition hover:text-white">
              شروط الخدمة
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
