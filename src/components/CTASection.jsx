import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

export default function CTASection() {
  return (
    <section className="bg-gradient-to-l from-amber-500 via-amber-500 to-amber-600 px-6 py-20 text-center">
      <h2 className="mb-4 text-3xl font-extrabold text-white sm:text-4xl">
        لديك أسئلة؟ دعنا نتحدث!
      </h2>

      <p className="mx-auto mb-8 max-w-2xl text-white/90">
        نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو تريد فقط إلقاء
        التحية، لا تتردد في التواصل.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/blog"
          className="rounded-full border border-white/40 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
        >
          تصفح المقالات
        </Link>

        <a
          href="mailto:hello@adasah.com"
          className="flex items-center gap-2 rounded-full bg-ink-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-ink-900"
        >
          تواصل معنا
          <FontAwesomeIcon icon={faEnvelope} />
        </a>
      </div>
    </section>
  );
}