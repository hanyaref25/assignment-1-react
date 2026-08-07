
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLinkedin,
  faGithub,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import data from "../data/posts.json";

function getUniqueAuthors(posts, limit) {
  const seen = new Set();
  const authors = [];

  for (const post of posts) {
    if (!seen.has(post.author.name)) {
      seen.add(post.author.name);
      authors.push(post.author);
    }

    if (authors.length === limit) break;
  }

  return authors;
}

export default function TeamSection() {
  const authors = getUniqueAuthors(data.posts, Infinity);
  const social = data.siteInfo.social;

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-7xl text-center">
        <h2 className="mb-3 text-3xl font-extrabold text-white">
          تعرف على كتابنا
        </h2>

        <p className="mx-auto mb-12 max-w-xl text-white/50">
          فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.
        </p>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {authors.map((author) => (
            <div
              key={author.name}
              className="rounded-2xl border border-white/10 bg-ink-900 px-6 py-8 transition hover:border-ember-500/50"
            >
              <div className="relative mx-auto mb-4 h-20 w-20">
                <img
                  src={author.avatar}
                  alt={author.name}
                  className="h-20 w-20 rounded-full object-cover"
                  loading="lazy"
                />

                <span className="absolute bottom-0 right-0 flex h-6 w-6 items-center justify-center rounded-full bg-ember-500 text-white ring-4 ring-ink-900">
                  <FontAwesomeIcon icon={faCircleCheck} />
                </span>
              </div>

              <h3 className="mb-1 text-lg font-extrabold text-white">
                {author.name}
              </h3>

              <p className="mb-4 text-sm font-semibold text-ember-500">
                {author.role}
              </p>

              <div className="flex items-center justify-center gap-3">
                <a
                  href={social.linkedin}
                  aria-label="لينكدإن"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-white/60 transition hover:bg-white/10 hover:text-white"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </a>

                <a
                  href={social.github}
                  aria-label="جيت هاب"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-white/60 transition hover:bg-white/10 hover:text-white"
                >
                  <FontAwesomeIcon icon={faGithub} />
                </a>

                <a
                  href={social.twitter}
                  aria-label="إكس"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-white/60 transition hover:bg-white/10 hover:text-white"
                >
                  <FontAwesomeIcon icon={faXTwitter} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}