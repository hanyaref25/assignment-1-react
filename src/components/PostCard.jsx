
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClock,
  faChevronLeft,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { formatArabicDate } from "../utils/formatDate";

export default function PostCard({ post }) {
  return (
    <article className="overflow-hidden rounded-3xl border border-white/10 bg-ink-900 transition hover:-translate-y-1 hover:border-ember-500/30">
      <Link
        to={`/blog/${post.slug}`}
        className="relative block h-52 w-full overflow-hidden"
      >
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
          loading="lazy"
        />

        <span className="absolute right-4 top-4 rounded-full bg-ember-500 px-3 py-1 text-xs font-bold text-white">
          {post.category}
        </span>
      </Link>

      <div className="p-5">
        <div className="mb-3 flex items-center gap-2 text-xs text-white/40">
          <span>{formatArabicDate(post.date)}</span>

          <span className="h-1 w-1 rounded-full bg-white/30" />

          <FontAwesomeIcon icon={faClock} />

          <span>{post.readTime}</span>
        </div>

        <Link to={`/blog/${post.slug}`}>
          <h3 className="mb-2 line-clamp-2 text-lg font-extrabold leading-snug text-ember-500 hover:text-ember-400">
            {post.title}
          </h3>
        </Link>

        <p className="mb-5 line-clamp-2 text-sm leading-relaxed text-white/50">
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between border-t border-white/5 pt-4">
          <div className="flex items-center gap-3">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="h-9 w-9 rounded-full object-cover"
              loading="lazy"
            />

            <div>
              <p className="text-sm font-bold text-white">
                {post.author.name}
              </p>

              <p className="text-xs text-white/40">
                {post.author.role}
              </p>
            </div>
          </div>

          <Link
            to={`/blog/${post.slug}`}
            aria-label="اقرأ المقال"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ember-500/20 bg-ember-500/10 text-ember-500 transition hover:bg-ember-500/20"
          >
            <FontAwesomeIcon icon={faChevronLeft} />
          </Link>
        </div>
      </div>
    </article>
  );
}