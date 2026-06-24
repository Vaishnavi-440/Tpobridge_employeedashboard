import { useMemo, useState } from "react";
import {
  Search,
  Send,
  Sparkles,
  Building2,
  MapPin,
  Calendar,
  Users,
  Briefcase,
  Clock,
  CheckCircle2,
  XCircle,
  CalendarClock,
  Filter,
  ArrowUpRight,
  Mail,
  Phone,
  GraduationCap,
  TrendingUp,
  Inbox,
  ChevronRight,
} from "lucide-react";

type Status = "pending" | "scheduled" | "declined" | "accepted";

type Request = {
  id: string;
  college: string;
  short: string;
  location: string;
  status: Status;
  sentOn: string;
  role: string;
  batch: string;
  students: number;
  ctc: string;
  driveDate?: string;
  contact: { name: string; email: string; phone: string };
  note?: string;
  brandColor: string;
};

const REQUESTS: Request[] = [];

const TABS: { id: "all" | Status; label: string }[] = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending" },
  { id: "scheduled", label: "Scheduled" },
  { id: "accepted", label: "Accepted" },
  { id: "declined", label: "Declined" },
];

const STATUS_META: Record<Status, { label: string; dot: string; chip: string; icon: typeof Clock }> = {
  pending: {
    label: "Pending",
    dot: "bg-amber-400",
    chip: "bg-amber-50 text-amber-700 border-amber-200",
    icon: Clock,
  },
  scheduled: {
    label: "Scheduled",
    dot: "bg-sky-400",
    chip: "bg-sky-50 text-sky-700 border-sky-200",
    icon: CalendarClock,
  },
  accepted: {
    label: "Accepted",
    dot: "bg-emerald-400",
    chip: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: CheckCircle2,
  },
  declined: {
    label: "Declined",
    dot: "bg-rose-400",
    chip: "bg-rose-50 text-rose-700 border-rose-200",
    icon: XCircle,
  },
};

export default function HiringRequestsPage() {
  const [tab, setTab] = useState<"all" | Status>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return REQUESTS.filter((r) => {
      const okTab = tab === "all" ? true : r.status === tab;
      const q = query.trim().toLowerCase();
      const okQ =
        !q ||
        r.college.toLowerCase().includes(q) ||
        r.role.toLowerCase().includes(q) ||
        r.location.toLowerCase().includes(q);
      return okTab && okQ;
    });
  }, [tab, query]);

  const counts = useMemo(() => {
    const c = { all: REQUESTS.length, pending: 0, scheduled: 0, accepted: 0, declined: 0 } as Record<string, number>;
    REQUESTS.forEach((r) => (c[r.status] += 1));
    return c;
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/40 to-fuchsia-50/30">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-700 to-fuchsia-600" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-fuchsia-400/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 right-0 w-[28rem] h-[28rem] bg-blue-400/30 rounded-full blur-3xl" />
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "radial-gradient(white 1px, transparent 1px)", backgroundSize: "22px 22px" }} />

        <div className="relative px-6 lg:px-10 py-14">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur text-white text-[11px] font-bold tracking-[0.18em] border border-white/20">
                <Sparkles className="w-3.5 h-3.5" /> HIRING REQUESTS
              </span>
              <h1 className="mt-4 text-4xl lg:text-5xl font-black text-white leading-[1.05] tracking-tight">
                Every campus conversation, <span className="text-fuchsia-200">in one inbox.</span>
              </h1>
              <p className="mt-4 text-blue-100 text-base lg:text-lg max-w-xl">
                Track and manage your recruitment initiatives with partner colleges — from the first ping to the final offer.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  suppressHydrationWarning
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-blue-700 font-semibold shadow-lg shadow-blue-900/30 hover:shadow-xl hover:-translate-y-0.5 transition"
                >
                  Discover colleges <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* KPI strip */}
            <div className="grid grid-cols-2 gap-3 lg:w-[420px]">
              <KpiTile icon={Inbox} label="Total sent" value={counts.all.toString()} accent="from-white/20 to-white/5" />
              <KpiTile icon={Clock} label="Pending" value={counts.pending.toString()} accent="from-amber-300/30 to-white/5" />
              <KpiTile icon={CalendarClock} label="Scheduled" value={counts.scheduled.toString()} accent="from-sky-300/30 to-white/5" />
              <KpiTile icon={CheckCircle2} label="Accepted" value={counts.accepted.toString()} accent="from-emerald-300/30 to-white/5" />
            </div>
          </div>
        </div>
      </section>

      {/* CONTROLS */}
      <section className="px-6 lg:px-10 -mt-8 relative z-10">
        <div className="bg-white rounded-2xl border border-blue-100 shadow-xl shadow-blue-900/5 p-4 flex flex-col lg:flex-row lg:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              suppressHydrationWarning
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by college, role, or location…"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-200 outline-none text-sm text-slate-800 placeholder:text-slate-400"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {TABS.map((t) => {
              const active = tab === t.id;
              const count = counts[t.id];
              return (
                <button
                  key={t.id}
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setTab(t.id)}
                  className={
                    "inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold tracking-wide uppercase transition " +
                    (active
                      ? "bg-gradient-to-r from-blue-600 via-fuchsia-600 to-blue-700 text-white shadow-md shadow-blue-500/30"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-700")
                  }
                >
                  {t.label}
                  <span
                    className={
                      "px-1.5 py-0.5 rounded-md text-[10px] " +
                      (active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500")
                    }
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* LIST */}
      <section className="px-6 lg:px-10 py-8">
        {filtered.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
            {filtered.map((r) => (
              <RequestCard key={r.id} request={r} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function KpiTile({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: typeof Inbox;
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br ${accent} backdrop-blur p-4`}>
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wider text-white/80">{label}</span>
        <Icon className="w-4 h-4 text-white/80" />
      </div>
      <div className="mt-2 text-3xl font-black text-white tabular-nums">{value}</div>
    </div>
  );
}

function RequestCard({ request }: { request: Request }) {
  const meta = STATUS_META[request.status];
  const Icon = meta.icon;

  return (
    <article className="group relative bg-white rounded-2xl border border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 transition overflow-hidden">
      {/* gradient top bar */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${request.brandColor}`} />

      <div className="p-5">
        <div className="flex items-start gap-4">
          {/* avatar */}
          <div
            className={`shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br ${request.brandColor} flex items-center justify-center text-white font-black text-sm shadow-md shadow-blue-900/10`}
          >
            {request.short}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-base font-bold text-slate-900 truncate">{request.college}</h3>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{request.location}</span>
                </div>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${meta.chip}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${meta.dot}`} />
                {meta.label}
              </span>
            </div>

            <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
              <Briefcase className="w-3.5 h-3.5 text-blue-500" />
              <span className="font-semibold text-slate-700">{request.role}</span>
              <span className="text-slate-300">•</span>
              <span>Sent {request.sentOn}</span>
            </div>
          </div>
        </div>

        {/* details grid */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          <Stat icon={GraduationCap} label="Batch" value={request.batch} />
          <Stat icon={Users} label="Students" value={request.students.toString()} />
          <Stat icon={TrendingUp} label="CTC" value={request.ctc} />
        </div>

        {request.driveDate && (
          <div className="mt-3 flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-blue-50 to-fuchsia-50 border border-blue-100 text-xs">
            <Calendar className="w-3.5 h-3.5 text-blue-600" />
            <span className="text-slate-600">Drive on</span>
            <span className="font-bold text-blue-800">{request.driveDate}</span>
          </div>
        )}

        {request.note && (
          <p className="mt-3 text-xs text-slate-500 italic line-clamp-2">“{request.note}”</p>
        )}

        {/* footer */}
        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-xs font-semibold text-slate-800 truncate">{request.contact.name}</div>
            <div className="text-[11px] text-slate-500 truncate">{request.contact.email}</div>
          </div>
          <div className="flex items-center gap-1.5">
            <IconBtn label="Email" icon={Mail} href={`mailto:${request.contact.email}`} />
            <IconBtn label="Call" icon={Phone} href={`tel:${request.contact.phone}`} />
            <button
              type="button"
              suppressHydrationWarning
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gradient-to-r from-blue-600 via-fuchsia-600 to-blue-700 text-white text-xs font-semibold shadow-md shadow-blue-500/30 hover:shadow-lg hover:-translate-y-0.5 transition"
            >
              View <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function Stat({ icon: Icon, label, value }: { icon: typeof Users; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2.5">
      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
        <Icon className="w-3 h-3" /> {label}
      </div>
      <div className="mt-0.5 text-sm font-bold text-slate-900 tabular-nums">{value}</div>
    </div>
  );
}

function IconBtn({ icon: Icon, label, href }: { icon: typeof Mail; label: string; href: string }) {
  return (
    <a
      href={href}
      title={label}
      className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:text-blue-700 hover:border-blue-300 hover:bg-blue-50 transition"
    >
      <Icon className="w-4 h-4" />
    </a>
  );
}

function EmptyState() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 px-6 py-20 text-center">
      <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-100 to-fuchsia-100 flex items-center justify-center">
        <Send className="w-7 h-7 text-blue-600" />
      </div>
      <h3 className="mt-5 text-lg font-bold text-slate-900">No requests in this view</h3>
      <p className="mt-1 text-sm text-slate-500">Try a different filter or start a new hiring conversation.</p>
      <button
        type="button"
        suppressHydrationWarning
        className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-fuchsia-600 to-blue-700 text-white font-semibold shadow-md shadow-blue-500/30 hover:shadow-lg hover:-translate-y-0.5 transition"
      >
        <Building2 className="w-4 h-4" /> Discover colleges
      </button>
    </div>
  );
}