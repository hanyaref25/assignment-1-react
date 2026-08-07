import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function StatCard({ icon, value, label }) {
  return (
    <div className="flex flex-1 flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-7 text-center">
      <FontAwesomeIcon
        icon={icon}
        className="text-ember-500 text-xl"
      />

      <span className="text-2xl font-extrabold text-white">
        {value}
      </span>

      <span className="text-sm text-white/50">
        {label}
      </span>
    </div>
  );
}