import { Leader } from "@/data/leadership";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part.replace(/\./g, ""))
    .filter((part) => part.length > 0)
    .slice(-2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function LeaderCard({ leader }: { leader: Leader }) {
  return (
    <div className="rounded-2xl border border-brand-100 bg-surface p-6 shadow-sm shadow-brand-900/5 transition-colors sm:p-8">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-600 text-lg font-semibold text-cream">
          {initials(leader.name)}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-brand-700">{leader.name}</h3>
          <p className="text-sm font-medium text-gold-600">{leader.role}</p>
        </div>
      </div>
      <div className="mt-5 space-y-4 border-t border-brand-50 pt-5">
        {leader.bio.map((paragraph, i) => (
          <p key={i} className="text-[15px] leading-relaxed text-muted">
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}
