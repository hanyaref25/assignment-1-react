
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRotate,
  faHandshake,
  faBolt,
  faBullseye,
} from "@fortawesome/free-solid-svg-icons";

const values = [
  {
    icon: faRotate,
    title: "دائماً محدث",
    subtitle: "أحدث الاتجاهات وأفضل الممارسات",
  },
  {
    icon: faHandshake,
    title: "المجتمع",
    subtitle: "تعلم مع آلاف المصورين",
  },
  {
    icon: faBolt,
    title: "تركيز عملي",
    subtitle: "أمثلة واقعية يمكنك تطبيقها اليوم",
  },
  {
    icon: faBullseye,
    title: "الجودة أولاً",
    subtitle: "محتوى مدروس ومكتوب بخبرة",
  },
];

export default function Values() {
  return (
    <section className="px-6 py-20 text-center">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-3 text-3xl font-extrabold text-white">
          قيمنا
        </h2>

        <p className="mx-auto mb-12 max-w-xl text-white/50">
          المبادئ التي توجه كل ما نقوم بإنشائه
        </p>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div
              key={value.title}
              className="rounded-2xl border border-white/10 bg-ink-900 px-6 py-10"
            >
              <FontAwesomeIcon
                icon={value.icon}
                className="mb-5 text-3xl text-ember-500"
              />

              <h3 className="mb-2 text-lg font-extrabold text-white">
                {value.title}
              </h3>

              <p className="text-sm text-white/45">
                {value.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}