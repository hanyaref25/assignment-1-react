
import { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faBars,
  faTableCells,
} from "@fortawesome/free-solid-svg-icons";
import data from "../data/posts.json";
import CategoryFilter from "../components/CategoryFilter";
import PostCard from "../components/PostCard";
import { toArabicIndicDigits } from "../utils/formatDate";

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [query, setQuery] = useState("");

  const filteredPosts = useMemo(() => {
    return data.posts.filter((post) => {
      const matchesCategory =
        activeCategory === "الكل" || post.category === activeCategory;

      const matchesQuery =
        post.title.includes(query) || post.excerpt.includes(query);

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <CategoryFilter
        categories={data.categories}
        active={activeCategory}
        onChange={setActiveCategory}
      />

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="relative">
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/30"
          />

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث في المقالات..."
            className="w-64 rounded-full border border-white/10 bg-white/5 py-2.5 pr-11 pl-4 text-sm text-white placeholder:text-white/30 outline-none focus:border-ember-500/40"
          />
        </div>
      </div>

      <div className="mb-6 flex items-center justify-between border-b border-white/5 pb-4">
        <span className="text-sm text-white/50">
          عرض {toArabicIndicDigits(filteredPosts.length)} مقالات
        </span>

        <div className="flex items-center gap-2">
          <button
            aria-label="عرض قائمة"
            className="rounded-lg p-2 text-white/50 transition hover:bg-white/5 hover:text-white"
          >
            <FontAwesomeIcon icon={faBars} />
          </button>

          <button
            aria-label="عرض شبكي"
            className="rounded-lg bg-ember-500 p-2 text-white"
          >
            <FontAwesomeIcon icon={faTableCells} />
          </button>
        </div>
      </div>

      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p className="py-20 text-center text-white/40">
          لا توجد مقالات تطابق بحثك.
        </p>
      )}
    </main>
  );
}