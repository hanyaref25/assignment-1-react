
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import data from "../data/posts.json";
import PostCard from "../components/PostCard";

export default function LatestPosts() {
  const latest = data.posts.slice(0, 3);

  return (
    <section>
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-extrabold text-white">
            أحدث المقالات
          </h2>

          <p className="mt-3 text-white/50">
            آخر ما نشرناه من نصائح وتقنيات في عالم التصوير
          </p>
        </div>

        <Link
          to="/blog"
          className="hidden items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/5 sm:flex"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
          كل المقالات
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {latest.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      <Link
        to="/blog"
        className="mt-8 flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/5 sm:hidden"
      >
        <FontAwesomeIcon icon={faArrowLeft} />
        كل المقالات
      </Link>
    </section>
  );
}