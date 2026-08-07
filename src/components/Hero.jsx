
import {
  FontAwesomeIcon,
} from "@fortawesome/react-fontawesome";
import {
  faCircleInfo,
  faArrowLeft,
  faPen,
  faFolderOpen,
  faUsers,
  faNewspaper,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import StatCard from "./StatCard";

export default function Hero() {
  return (
    <section>
      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 pb-20 pt-16 text-center">
        <span className="mb-8 inline-flex items-center gap-2 rounded-full border border-ember-500/30 bg-ember-500/10 px-4 py-2 text-sm font-semibold text-ember-400">
          <span className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
            <span className="h-1.5 w-1.5 rounded-full bg-ember-500/50" />
          </span>
          مرحباً بك في عدسة
        </span>

        <h1 className="text-5xl font-extrabold leading-[1.15] text-white sm:text-6xl md:text-7xl">
          اكتشف <span className="text-ember-500">فن</span>
          <br />
          التصوير الفوتوغرافي
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/50">
          انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button className="flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/5">
            <FontAwesomeIcon icon={faCircleInfo} />
            اعرف المزيد
          </button>

          <Link
            to="/blog"
            className="flex items-center gap-2 rounded-full bg-ember-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-ember-500/25 transition hover:bg-ember-600"
          >
            <FontAwesomeIcon icon={faArrowLeft} />
            استكشف المقالات
          </Link>
        </div>

        <div className="mt-14 grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
          <StatCard icon={faPen} value="6" label="كاتب" />
          <StatCard icon={faFolderOpen} value="4" label="تصنيفات" />
          <StatCard icon={faUsers} value="10ألف+" label="قارئ" />
          <StatCard icon={faNewspaper} value="+50" label="مقالة" />
        </div>
      </div>
    </section>
  );
}
