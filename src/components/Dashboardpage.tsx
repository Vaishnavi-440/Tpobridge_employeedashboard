

import { useMemo, useState } from "react";
import {
  TrendingUp, Zap, Inbox, CheckCircle2, Target,
  Briefcase, MessageSquare, Building2, Users,
  ChevronRight, Plus, Eye, Clock, Award, MapPin, Star,
  XCircle, RefreshCw, X,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell,
} from "recharts";

// ─── Types (mirrors CampusDashboard.tsx — no cross-imports needed) ─────────────

type Page =
  | "campus-drive" | "drive-responses" | "dashboard"
  | "job-post"     | "job-responses"   | "outbound"
  | "profiles"     | "hiring-requests" | "launch-success";

type ResponseStatus = "Pending" | "Shortlisted" | "Confirmed" | "Rejected" | "Withdrawn";

type DriveStage =
  | "All Statuses"    | "New"               | "Email Sent"
  | "TPO Confirmed"   | "Drive Date Locked" | "Drive Completed"
  | "Offers Made";

interface CollegeResponse {
  id: string;
  college: string;
  location: string;
  tpoName: string;
  studentsCount: number;
  eligibleCount: number;
  respondedOn: string;
  status: ResponseStatus;
  driveStage: Exclude<DriveStage, "All Statuses">;
  rating: number;
  naac: string;
  avgPackage: string;
}

// ─── Mock Data ─────────────────────────────────────────────────────────────────

const MOCK_DRIVES = [
  { id: "d1", name: "Software Engineer Drive – 2026", role: "Software Engineer", date: "25 Jun 2026", mode: "On-campus" },
  { id: "d2", name: "Data Analyst Hiring – 2026",     role: "Data Analyst",      date: "10 Jul 2026", mode: "Virtual"   },
  { id: "d3", name: "Product Manager Campus Drive",   role: "Product Manager",   date: "5 Aug 2026",  mode: "Hybrid"    },
];

const MOCK_RESPONSES: CollegeResponse[] = [
  { id: "r1",  college: "IIT Bombay",         location: "Mumbai, MH",     tpoName: "Dr. Ramesh Iyer",   studentsCount: 340, eligibleCount: 210, respondedOn: "12 Jun 2026", status: "Confirmed",   driveStage: "Drive Date Locked", rating: 5, naac: "A++", avgPackage: "₹18 LPA"  },
  { id: "r2",  college: "NIT Trichy",          location: "Trichy, TN",     tpoName: "Prof. Sunita Rao",  studentsCount: 280, eligibleCount: 185, respondedOn: "13 Jun 2026", status: "Shortlisted", driveStage: "TPO Confirmed",     rating: 5, naac: "A+",  avgPackage: "₹12 LPA"  },
  { id: "r3",  college: "BITS Pilani",         location: "Pilani, RJ",     tpoName: "Mr. Anil Kumar",    studentsCount: 310, eligibleCount: 240, respondedOn: "14 Jun 2026", status: "Shortlisted", driveStage: "TPO Confirmed",     rating: 5, naac: "A+",  avgPackage: "₹14 LPA"  },
  { id: "r4",  college: "VIT Vellore",         location: "Vellore, TN",    tpoName: "Dr. Meera Nair",    studentsCount: 520, eligibleCount: 380, respondedOn: "14 Jun 2026", status: "Confirmed",   driveStage: "Offers Made",       rating: 4, naac: "A+",  avgPackage: "₹9 LPA"   },
  { id: "r5",  college: "SRM Institute",       location: "Chennai, TN",    tpoName: "Ms. Priya Das",     studentsCount: 460, eligibleCount: 290, respondedOn: "15 Jun 2026", status: "Pending",     driveStage: "Email Sent",        rating: 4, naac: "A+",  avgPackage: "₹8 LPA"   },
  { id: "r6",  college: "Manipal Institute",   location: "Manipal, KA",    tpoName: "Mr. Suresh Bhat",   studentsCount: 390, eligibleCount: 245, respondedOn: "15 Jun 2026", status: "Pending",     driveStage: "Email Sent",        rating: 4, naac: "A",   avgPackage: "₹7.5 LPA" },
  { id: "r7",  college: "PSG Tech",            location: "Coimbatore, TN", tpoName: "Dr. Kavitha S",     studentsCount: 220, eligibleCount: 160, respondedOn: "16 Jun 2026", status: "Shortlisted", driveStage: "TPO Confirmed",     rating: 3, naac: "A",   avgPackage: "₹6 LPA"   },
  { id: "r8",  college: "Amrita University",   location: "Coimbatore, TN", tpoName: "Prof. Deepak Nair", studentsCount: 175, eligibleCount: 110, respondedOn: "16 Jun 2026", status: "Rejected",    driveStage: "New",               rating: 3, naac: "A+",  avgPackage: "₹5.5 LPA" },
  { id: "r9",  college: "Thapar Institute",    location: "Patiala, PB",    tpoName: "Ms. Ritu Sharma",   studentsCount: 198, eligibleCount: 145, respondedOn: "17 Jun 2026", status: "Withdrawn",   driveStage: "New",               rating: 4, naac: "A",   avgPackage: "₹8 LPA"   },
  { id: "r10", college: "Jadavpur University", location: "Kolkata, WB",    tpoName: "Dr. Souvik Sen",    studentsCount: 265, eligibleCount: 190, respondedOn: "17 Jun 2026", status: "Pending",     driveStage: "Email Sent",        rating: 5, naac: "A+",  avgPackage: "₹9.5 LPA" },
];

const CHART_DATA = [
  { day: "Jun 10", responses: 2  },
  { day: "Jun 11", responses: 5  },
  { day: "Jun 12", responses: 8  },
  { day: "Jun 13", responses: 12 },
  { day: "Jun 14", responses: 18 },
  { day: "Jun 15", responses: 22 },
  { day: "Jun 16", responses: 28 },
  { day: "Jun 17", responses: 31 },
];

const BRANCH_DATA = [
  { name: "CSE",        value: 38 },
  { name: "IT",         value: 22 },
  { name: "ECE",        value: 18 },
  { name: "Mechanical", value: 12 },
  { name: "Others",     value: 10 },
];

const PIE_COLORS = ["#2563eb", "#60a5fa", "#74b9ff", "#55efc4", "#dfe6e9"];

const DRIVE_STAGE_CONFIG: Record<Exclude<DriveStage, "All Statuses">, { color: string; bg: string }> = {
  "New":               { color: "#6b7280", bg: "#f3f4f6" },
  "Email Sent":        { color: "#0369a1", bg: "#e0f2fe" },
  "TPO Confirmed":     { color: "#6c5ce7", bg: "#ede9ff" },
  "Drive Date Locked": { color: "#d97706", bg: "#fef3c7" },
  "Drive Completed":   { color: "#16a34a", bg: "#dcfce7" },
  "Offers Made":       { color: "#be185d", bg: "#fce7f3" },
};

const STATUS_CONFIG: Record<ResponseStatus, { color: string; bg: string; icon: React.ReactNode }> = {
  Confirmed:   { color: "#16a34a", bg: "#dcfce7", icon: <CheckCircle2 size={12} /> },
  Shortlisted: { color: "#2563eb", bg: "#dbeafe", icon: <Star size={12} />         },
  Pending:     { color: "#d97706", bg: "#fef3c7", icon: <Clock size={12} />        },
  Rejected:    { color: "#dc2626", bg: "#fee2e2", icon: <XCircle size={12} />      },
  Withdrawn:   { color: "#6b7280", bg: "#f3f4f6", icon: <RefreshCw size={12} />    },
};

// ─── Component ─────────────────────────────────────────────────────────────────

export default function DashboardPage({
  setActivePage,
}: {
  setActivePage: (p: Page) => void;
}) {
  const [liveModal, setLiveModal] = useState<string | null>(null);

  const counts = useMemo(() => ({
    total:        MOCK_RESPONSES.length,
    confirmed:    MOCK_RESPONSES.filter((r) => r.status === "Confirmed").length,
    shortlisted:  MOCK_RESPONSES.filter((r) => r.status === "Shortlisted").length,
    pending:      MOCK_RESPONSES.filter((r) => r.status === "Pending").length,
    students:     MOCK_RESPONSES.reduce((a, r) => a + r.studentsCount, 0),
    eligible:     MOCK_RESPONSES.reduce((a, r) => a + r.eligibleCount, 0),
    activeDrives: MOCK_DRIVES.length,
  }), []);

  const recent = useMemo(
    () => [...MOCK_RESPONSES].sort((a, b) => b.respondedOn.localeCompare(a.respondedOn)).slice(0, 5),
    []
  );

  const jobPosts = [
    { id: "j1", role: "Software Engineer",   type: "Full-time",  applicants: 184, views: 1240, status: "Active", posted: "2 days ago" },
    { id: "j2", role: "Data Analyst Intern", type: "Internship", applicants: 96,  views: 612,  status: "Active", posted: "4 days ago" },
    { id: "j3", role: "Product Manager",     type: "Full-time",  applicants: 41,  views: 380,  status: "Active", posted: "6 days ago" },
    { id: "j4", role: "UI/UX Designer",      type: "Full-time",  applicants: 58,  views: 510,  status: "Paused", posted: "1 wk ago"   },
  ];

  const outboundCampaigns = [
    { id: "o1", name: "Tier-1 Engineering FY26",   sent: 48, opened: 36, clicked: 22, replied: 14 },
    { id: "o2", name: "South India NITs Outreach", sent: 32, opened: 28, clicked: 19, replied: 11 },
    { id: "o3", name: "Women in Tech Drive",        sent: 26, opened: 21, clicked: 14, replied: 9  },
  ];

  const funnelData = useMemo(() => ([
    { stage: "Links Sent",  value: 84 },
    { stage: "Opened",      value: 67 },
    { stage: "Responded",   value: counts.total },
    { stage: "Shortlisted", value: counts.shortlisted + counts.confirmed },
    { stage: "Confirmed",   value: counts.confirmed },
    { stage: "Offers",      value: 6 },
  ]), [counts]);

  const upcomingDrives = [
    { id: "u1", college: "IIT Bombay",  role: "Software Engineer", date: "25 Jun", mode: "On-campus", students: 210 },
    { id: "u2", college: "BITS Pilani", role: "Data Analyst",      date: "02 Jul", mode: "Virtual",   students: 185 },
    { id: "u3", college: "VIT Vellore", role: "Product Manager",   date: "10 Jul", mode: "Hybrid",    students: 240 },
  ];

  const topColleges = useMemo(
    () => [...MOCK_RESPONSES].sort((a, b) => b.eligibleCount - a.eligibleCount).slice(0, 5),
    []
  );

  const totals = useMemo(() => ({
    activeJobs:      jobPosts.filter((j) => j.status === "Active").length,
    jobApplicants:   jobPosts.reduce((a, j) => a + j.applicants, 0),
    jobViews:        jobPosts.reduce((a, j) => a + j.views, 0),
    outboundLinks:   outboundCampaigns.reduce((a, c) => a + c.sent, 0),
    outboundReplies: outboundCampaigns.reduce((a, c) => a + c.replied, 0),
    avgRating:       (MOCK_RESPONSES.reduce((a, r) => a + r.rating, 0) / MOCK_RESPONSES.length).toFixed(1),
  }), []);

  const kpis = [
    { label: "Active Drives",     value: counts.activeDrives,              icon: Zap,           tint: "#2563eb", bg: "#dbeafe", delta: "+2 this week"                     },
    { label: "College Responses", value: counts.total,                     icon: Inbox,         tint: "#0369a1", bg: "#e0f2fe", delta: `${counts.pending} pending`         },
    { label: "Confirmed Drives",  value: counts.confirmed,                 icon: CheckCircle2,  tint: "#16a34a", bg: "#dcfce7", delta: `${counts.shortlisted} shortlisted` },
    { label: "Eligible Students", value: counts.eligible.toLocaleString(), icon: Target,        tint: "#d97706", bg: "#fef3c7", delta: `of ${counts.students.toLocaleString()} total` },
    { label: "Active Job Posts",  value: totals.activeJobs,                icon: Briefcase,     tint: "#be185d", bg: "#fce7f3", delta: `${totals.jobViews.toLocaleString()} views`    },
    { label: "Job Applicants",    value: totals.jobApplicants,             icon: MessageSquare, tint: "#d97706", bg: "#fef3c7", delta: "across all roles"                  },
    { label: "Outbound Links",    value: totals.outboundLinks,             icon: Building2,     tint: "#0d9488", bg: "#ccfbf1", delta: `${totals.outboundReplies} replies` },
    { label: "Partner Colleges",  value: MOCK_RESPONSES.length,            icon: Users,         tint: "#16a34a", bg: "#dcfce7", delta: `★ ${totals.avgRating} avg rating` },
  ];

  const quickActions = [
    { id: "campus-drive"    as Page, label: "Campus Drive Link",      desc: "Create a new campus drive",            icon: Building2,     tint: "#2563eb", bg: "#dbeafe" },
    { id: "drive-responses" as Page, label: "Drive Link Responses",   desc: `${counts.total} colleges responded`,   icon: Inbox,         tint: "#0369a1", bg: "#e0f2fe" },
    { id: "job-post"        as Page, label: "Job Post Link",          desc: `${totals.activeJobs} active openings`, icon: Briefcase,     tint: "#be185d", bg: "#fce7f3" },
    { id: "job-responses"   as Page, label: "Job Post Responses",     desc: `${totals.jobApplicants} applicants`,   icon: MessageSquare, tint: "#d97706", bg: "#fef3c7" },
    { id: "outbound"        as Page, label: "College Outbound Links", desc: `${totals.outboundLinks} links sent`,   icon: Building2,     tint: "#0d9488", bg: "#ccfbf1" },
    { id: "profiles"        as Page, label: "College Profiles",       desc: `${MOCK_RESPONSES.length} partners`,    icon: Users,         tint: "#16a34a", bg: "#dcfce7" },
  ];

  return (
    <div className="px-6 py-5 space-y-5">

      {/* ── Welcome Banner ── */}
      <div
        className="relative overflow-hidden rounded-2xl p-6 text-white shadow-sm"
        style={{ background: "linear-gradient(135deg, #1e3a8a 0%, #1e40af 60%, #2563eb 100%)" }}
      >
        <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full opacity-20" style={{ background: "#fbbf24" }} />
        <div className="absolute -right-24 bottom-0 w-72 h-72 rounded-full opacity-10 bg-white" />
        <div className="relative flex items-center justify-between gap-6 flex-wrap">
          <div>
            <div className="text-xs uppercase tracking-widest text-white/70 font-semibold">Welcome back</div>
            <div className="text-2xl font-bold mt-1">Your campus hiring at a glance</div>
            <div className="text-sm text-white/80 mt-1">Track drives, responses and applicants — all in one place.</div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setActivePage("campus-drive")}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-sm font-semibold shadow-md hover:shadow-lg transition-all"
              style={{ color: "#1e40af" }}
            >
              <Plus size={15} strokeWidth={2.5} /> New Campus Drive
            </button>
            <button
              onClick={() => setActivePage("drive-responses")}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 backdrop-blur text-sm font-semibold text-white border border-white/30 hover:bg-white/25 transition-all"
            >
              <Eye size={15} /> View Responses
            </button>
            <button
              onClick={() => setActivePage("job-post")}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 backdrop-blur text-sm font-semibold text-white border border-white/30 hover:bg-white/25 transition-all"
            >
              <Briefcase size={15} /> Post a Job
            </button>
          </div>
        </div>
      </div>

      {/* ── KPI Cards ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {kpis.map((k) => (
          <div key={k.label} className="bg-white rounded-xl border border-border p-3 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-start justify-between">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: k.bg }}>
                <k.icon size={15} style={{ color: k.tint }} />
              </div>
              <button
                onClick={() => setLiveModal(k.label)}
                style={{
                  display: "flex", alignItems: "center", gap: "5px",
                  padding: "1px 5px", borderRadius: "999px",
                  background: "linear-gradient(135deg, #dcfce7, #bbf7d0)",
                  border: "1.5px solid #86efac", color: "#15803d",
                  fontWeight: 700, fontSize: "9px", cursor: "pointer",
                  animation: "liveBlow 1.5s ease-in-out infinite",
                }}
              >
                <style>{`
                  @keyframes liveBlow {
                    0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(74,222,128,0.5); }
                    50% { transform: scale(1.15); box-shadow: 0 0 0 7px rgba(74,222,128,0); }
                  }
                  @keyframes livePulse {
                    0%, 100% { opacity: 1; transform: scale(1); }
                    50% { opacity: 0.3; transform: scale(0.6); }
                  }
                `}</style>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#16a34a", display: "inline-block", flexShrink: 0, animation: "livePulse 1s ease-in-out infinite" }} />
                live
              </button>
            </div>
            <div className="text-xl font-bold text-foreground mt-2">{k.value}</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">{k.label}</div>
            <div className="text-[10px] text-muted-foreground mt-1.5 pt-1.5 border-t border-border">{k.delta}</div>
          </div>
        ))}
      </div>

      {/* ── Quick Actions ── */}
      <div className="bg-white rounded-2xl border border-border p-5 shadow-sm">
        <div className="mb-4">
          <div className="text-base font-semibold text-foreground">Quick Actions</div>
          <div className="text-xs text-muted-foreground">Jump straight into any workspace</div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {quickActions.map((a) => (
            <button
              key={a.id}
              onClick={() => setActivePage(a.id)}
              className="group flex items-center gap-3 p-4 rounded-xl border border-border bg-white hover:border-transparent hover:shadow-md transition-all text-left"
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: a.bg }}>
                <a.icon size={20} style={{ color: a.tint }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-foreground truncate">{a.label}</div>
                <div className="text-[11px] text-muted-foreground truncate mt-0.5">{a.desc}</div>
              </div>
              <ChevronRight size={16} className="text-muted-foreground group-hover:translate-x-0.5 transition-transform" style={{ color: a.tint }} />
            </button>
          ))}
        </div>
      </div>

      {/* ── Charts Row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Response Trend */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-border p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-sm font-semibold text-foreground">Response Trend</div>
              <div className="text-[11px] text-muted-foreground">College responses over the last 8 days</div>
            </div>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full" style={{ background: "#dbeafe", color: "#2563eb" }}>
              Last 8 days
            </span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={CHART_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eef0f5" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #eef0f5", fontSize: 12 }} />
              <Line type="monotone" dataKey="responses" stroke="#2563eb" strokeWidth={2.5} dot={{ r: 3, fill: "#2563eb" }} activeDot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Branch Distribution */}
        <div className="bg-white rounded-2xl border border-border p-5 shadow-sm">
          <div className="text-sm font-semibold text-foreground">Branch Distribution</div>
          <div className="text-[11px] text-muted-foreground mb-3">Applicant mix across branches</div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={BRANCH_DATA} dataKey="value" cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={3}>
                {BRANCH_DATA.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #eef0f5", fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {BRANCH_DATA.map((b, i) => (
              <div key={b.name} className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm" style={{ background: PIE_COLORS[i] }} />
                  <span className="text-foreground font-medium">{b.name}</span>
                </div>
                <span className="text-muted-foreground">{b.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Hiring Funnel + Upcoming Drives ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Hiring Funnel */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-border p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-sm font-semibold text-foreground">Hiring Funnel</div>
              <div className="text-[11px] text-muted-foreground">From outreach links to final offers</div>
            </div>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full" style={{ background: "#dcfce7", color: "#16a34a" }}>
              {Math.round((6 / 84) * 100)}% conversion
            </span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={funnelData} layout="vertical" margin={{ left: 10, right: 30 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eef0f5" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="stage" tick={{ fontSize: 11, fill: "#475569" }} axisLine={false} tickLine={false} width={100} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #eef0f5", fontSize: 12 }} />
              <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                {funnelData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Upcoming Drives */}
        <div className="bg-white rounded-2xl border border-border p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-sm font-semibold text-foreground">Upcoming Drives</div>
              <div className="text-[11px] text-muted-foreground">Next 3 weeks</div>
            </div>
            <Clock size={15} className="text-muted-foreground" />
          </div>
          <div className="space-y-2.5">
            {upcomingDrives.map((u) => (
              <div key={u.id} className="flex items-center gap-3 p-3 rounded-xl border border-border hover:bg-gray-50/60 transition-colors">
                <div
                  className="w-11 h-11 rounded-lg flex flex-col items-center justify-center text-white shrink-0"
                  style={{ background: "linear-gradient(135deg, #1e40af, #2563eb)" }}
                >
                  <span className="text-[10px] font-semibold leading-none">{u.date.split(" ")[1]}</span>
                  <span className="text-sm font-bold leading-none mt-0.5">{u.date.split(" ")[0]}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-foreground truncate">{u.college}</div>
                  <div className="text-[11px] text-muted-foreground truncate">{u.role} • {u.mode}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-foreground">{u.students}</div>
                  <div className="text-[10px] text-muted-foreground">students</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Active Job Posts + Outbound Campaigns ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Job Posts */}
        <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <div>
              <div className="text-sm font-semibold text-foreground">Active Job Posts</div>
              <div className="text-[11px] text-muted-foreground">Live openings & applicant counts</div>
            </div>
            <button
              onClick={() => setActivePage("job-responses")}
              className="flex items-center gap-1 text-xs font-semibold hover:underline"
              style={{ color: "#be185d" }}
            >
              View all <ChevronRight size={13} />
            </button>
          </div>
          <div className="divide-y divide-border">
            {jobPosts.map((j) => {
              const isActive = j.status === "Active";
              return (
                <div key={j.id} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50/60 transition-colors">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "#fce7f3" }}>
                    <Briefcase size={16} style={{ color: "#be185d" }} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-foreground truncate">{j.role}</div>
                    <div className="text-[11px] text-muted-foreground flex items-center gap-2">
                      <span>{j.type}</span><span>•</span><span>{j.posted}</span>
                    </div>
                  </div>
                  <div className="text-right hidden sm:block">
                    <div className="text-[11px] text-muted-foreground">Views</div>
                    <div className="text-sm font-semibold text-foreground">{j.views.toLocaleString()}</div>
                  </div>
                  <div className="text-right pl-3">
                    <div className="text-[11px] text-muted-foreground">Applicants</div>
                    <div className="text-sm font-bold" style={{ color: "#be185d" }}>{j.applicants}</div>
                  </div>
                  <span
                    className="ml-2 px-2 py-0.5 rounded-full text-[10px] font-semibold"
                    style={{ background: isActive ? "#dcfce7" : "#f3f4f6", color: isActive ? "#16a34a" : "#6b7280" }}
                  >
                    {j.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Outbound Campaigns */}
        <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <div>
              <div className="text-sm font-semibold text-foreground">Outbound Campaigns</div>
              <div className="text-[11px] text-muted-foreground">Engagement across colleges</div>
            </div>
            <button
              onClick={() => setActivePage("outbound")}
              className="flex items-center gap-1 text-xs font-semibold hover:underline"
              style={{ color: "#0d9488" }}
            >
              Manage <ChevronRight size={13} />
            </button>
          </div>
          <div className="p-5 space-y-4">
            {outboundCampaigns.map((c) => {
              const openPct  = Math.round((c.opened  / c.sent) * 100);
              const clickPct = Math.round((c.clicked / c.sent) * 100);
              const replyPct = Math.round((c.replied / c.sent) * 100);
              return (
                <div key={c.id}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="text-sm font-semibold text-foreground truncate">{c.name}</div>
                    <div className="text-[11px] text-muted-foreground">{c.sent} sent</div>
                  </div>
                  <div className="flex h-2 rounded-full overflow-hidden bg-gray-100">
                    <div style={{ width: `${replyPct}%`,             background: "#0d9488" }} />
                    <div style={{ width: `${clickPct - replyPct}%`,  background: "#5eead4" }} />
                    <div style={{ width: `${openPct  - clickPct}%`,  background: "#ccfbf1" }} />
                  </div>
                  <div className="flex items-center gap-4 mt-1.5 text-[11px] text-muted-foreground">
                    <span><span className="inline-block w-2 h-2 rounded-sm mr-1" style={{ background: "#0d9488" }} />Replied {c.replied}</span>
                    <span><span className="inline-block w-2 h-2 rounded-sm mr-1" style={{ background: "#5eead4" }} />Clicked {c.clicked}</span>
                    <span><span className="inline-block w-2 h-2 rounded-sm mr-1" style={{ background: "#ccfbf1" }} />Opened  {c.opened}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Top Partner Colleges ── */}
      <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div>
            <div className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Award size={15} style={{ color: "#16a34a" }} /> Top Partner Colleges
            </div>
            <div className="text-[11px] text-muted-foreground">Ranked by eligible students this season</div>
          </div>
          <button
            onClick={() => setActivePage("profiles")}
            className="flex items-center gap-1 text-xs font-semibold hover:underline"
            style={{ color: "#16a34a" }}
          >
            All profiles <ChevronRight size={13} />
          </button>
        </div>
        <div className="divide-y divide-border">
          {topColleges.map((r, i) => (
            <div key={r.id} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50/60 transition-colors">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                style={{ background: i === 0 ? "#fef3c7" : "#f1f5f9", color: i === 0 ? "#b45309" : "#475569" }}
              >
                {i + 1}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold text-foreground truncate">{r.college}</div>
                <div className="text-[11px] text-muted-foreground flex items-center gap-1">
                  <MapPin size={10} /> {r.location} • NAAC {r.naac}
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} size={11} fill={j < r.rating ? "#f59e0b" : "none"} stroke="#f59e0b" />
                ))}
              </div>
              <div className="text-right pl-3">
                <div className="text-[11px] text-muted-foreground">Eligible</div>
                <div className="text-sm font-bold text-foreground">
                  {r.eligibleCount}<span className="text-muted-foreground font-normal">/{r.studentsCount}</span>
                </div>
              </div>
              <div className="text-right pl-3 hidden sm:block">
                <div className="text-[11px] text-muted-foreground">Avg Pkg</div>
                <div className="text-sm font-semibold" style={{ color: "#16a34a" }}>{r.avgPackage}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Recent College Responses ── */}
      <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div>
            <div className="text-sm font-semibold text-foreground">Recent College Responses</div>
            <div className="text-[11px] text-muted-foreground">Latest activity across your drives</div>
          </div>
          <button
            onClick={() => setActivePage("drive-responses")}
            className="flex items-center gap-1 text-xs font-semibold hover:underline"
            style={{ color: "#2563eb" }}
          >
            View all <ChevronRight size={13} />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[11px] uppercase tracking-wide text-muted-foreground bg-gray-50">
                {["College", "TPO", "Eligible", "Status", "Stage", "Responded"].map((h) => (
                  <th
                    key={h}
                    className={`text-left font-semibold py-2.5 ${h === "College" || h === "Responded" ? "px-5" : "px-3"}`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recent.map((r) => {
                const s  = STATUS_CONFIG[r.status];
                const st = DRIVE_STAGE_CONFIG[r.driveStage];
                return (
                  <tr key={r.id} className="border-t border-border hover:bg-gray-50/60 transition-colors">
                    <td className="px-5 py-3">
                      <div className="font-semibold text-foreground">{r.college}</div>
                      <div className="text-[11px] text-muted-foreground flex items-center gap-1">
                        <MapPin size={10} /> {r.location}
                      </div>
                    </td>
                    <td className="px-3 py-3 text-foreground text-xs">{r.tpoName}</td>
                    <td className="px-3 py-3 text-xs">
                      <span className="text-foreground font-medium">{r.eligibleCount}</span>
                      <span className="text-muted-foreground">/{r.studentsCount}</span>
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium"
                        style={{ background: s.bg, color: s.color }}
                      >
                        {s.icon} {r.status}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className="px-2 py-0.5 rounded-full text-[11px] font-medium"
                        style={{ background: st.bg, color: st.color }}
                      >
                        {r.driveStage}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-muted-foreground text-xs">{r.respondedOn}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Live Data Modal ── */}
      {liveModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)" }}
          onClick={() => setLiveModal(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <div className="flex items-center gap-3">
                <span style={{ display:"flex", alignItems:"center", gap:"5px", padding:"4px 10px", borderRadius:"999px", background:"linear-gradient(135deg,#dcfce7,#bbf7d0)", border:"1.5px solid #86efac", color:"#15803d", fontWeight:700, fontSize:"13px" }}>
                  <span style={{ width:"7px", height:"7px", borderRadius:"50%", background:"#16a34a", display:"inline-block", animation:"livePulse 1s ease-in-out infinite" }} />
                  ↗ live
                </span>
                <div>
                  <div className="text-base font-bold text-foreground">{liveModal}</div>
                  <div className="text-[11px] text-muted-foreground">Real-time snapshot</div>
                </div>
              </div>
              <button onClick={() => setLiveModal(null)} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
                <X size={16} className="text-muted-foreground" />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto flex-1 p-5 space-y-3">

              {liveModal === "Active Drives" && (
                <>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Total",     value: MOCK_DRIVES.length,                                     color: "#2563eb", bg: "#dbeafe" },
                      { label: "On-campus", value: MOCK_DRIVES.filter(d => d.mode === "On-campus").length, color: "#16a34a", bg: "#dcfce7" },
                      { label: "Virtual",   value: MOCK_DRIVES.filter(d => d.mode === "Virtual").length,   color: "#d97706", bg: "#fef3c7" },
                    ].map(s => (
                      <div key={s.label} className="rounded-xl p-3 text-center" style={{ background: s.bg }}>
                        <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
                        <div className="text-[11px] font-medium" style={{ color: s.color }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                  {MOCK_DRIVES.map(d => (
                    <div key={d.id} className="flex items-center gap-4 p-4 rounded-xl border border-border hover:bg-gray-50/60 transition-colors">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "#dbeafe" }}>
                        <Zap size={18} style={{ color: "#2563eb" }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-foreground">{d.name}</div>
                        <div className="text-[11px] text-muted-foreground mt-0.5">{d.role} • {d.mode}</div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-xs font-semibold text-foreground">{d.date}</div>
                        <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold" style={{ background: "#dcfce7", color: "#16a34a" }}>Scheduled</span>
                      </div>
                    </div>
                  ))}
                </>
              )}

              {liveModal === "College Responses" && (
                <>
                  <div className="grid grid-cols-4 gap-2">
                    {(["Confirmed","Shortlisted","Pending","Rejected"] as ResponseStatus[]).map(st => {
                      const cfg = STATUS_CONFIG[st];
                      return (
                        <div key={st} className="rounded-xl p-3 text-center" style={{ background: cfg.bg }}>
                          <div className="text-xl font-bold" style={{ color: cfg.color }}>{MOCK_RESPONSES.filter(r => r.status === st).length}</div>
                          <div className="text-[10px] font-semibold" style={{ color: cfg.color }}>{st}</div>
                        </div>
                      );
                    })}
                  </div>
                  {MOCK_RESPONSES.map(r => {
                    const s = STATUS_CONFIG[r.status]; const st = DRIVE_STAGE_CONFIG[r.driveStage];
                    return (
                      <div key={r.id} className="flex items-center gap-3 p-3 rounded-xl border border-border hover:bg-gray-50/60 transition-colors">
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-foreground">{r.college}</div>
                          <div className="text-[11px] text-muted-foreground flex items-center gap-1 mt-0.5"><MapPin size={9}/> {r.location} • {r.tpoName}</div>
                        </div>
                        <div className="text-right shrink-0 hidden sm:block">
                          <div className="text-[11px] text-muted-foreground">Eligible</div>
                          <div className="text-sm font-bold text-foreground">{r.eligibleCount}<span className="text-muted-foreground font-normal">/{r.studentsCount}</span></div>
                        </div>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0" style={{ background: s.bg, color: s.color }}>{s.icon} {r.status}</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0" style={{ background: st.bg, color: st.color }}>{r.driveStage}</span>
                      </div>
                    );
                  })}
                </>
              )}

              {liveModal === "Confirmed Drives" && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: "Confirmed",   value: MOCK_RESPONSES.filter(r => r.status === "Confirmed").length,   color: "#16a34a", bg: "#dcfce7" },
                      { label: "Shortlisted", value: MOCK_RESPONSES.filter(r => r.status === "Shortlisted").length, color: "#2563eb", bg: "#dbeafe" },
                    ].map(s => (
                      <div key={s.label} className="rounded-xl p-4 text-center" style={{ background: s.bg }}>
                        <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
                        <div className="text-[11px] font-semibold" style={{ color: s.color }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                  {MOCK_RESPONSES.filter(r => r.status === "Confirmed" || r.status === "Shortlisted").map(r => {
                    const s = STATUS_CONFIG[r.status]; const st = DRIVE_STAGE_CONFIG[r.driveStage];
                    return (
                      <div key={r.id} className="flex items-center gap-3 p-4 rounded-xl border border-border hover:bg-gray-50/60 transition-colors">
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-foreground">{r.college}</div>
                          <div className="text-[11px] text-muted-foreground mt-0.5">{r.tpoName} • {r.location}</div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0" style={{ background: st.bg, color: st.color }}>{r.driveStage}</span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0" style={{ background: s.bg, color: s.color }}>{s.icon} {r.status}</span>
                      </div>
                    );
                  })}
                </>
              )}

              {liveModal === "Eligible Students" && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl p-4 text-center" style={{ background: "#fef3c7" }}>
                      <div className="text-2xl font-bold" style={{ color: "#d97706" }}>{MOCK_RESPONSES.reduce((a,r)=>a+r.eligibleCount,0).toLocaleString()}</div>
                      <div className="text-[11px] font-semibold" style={{ color: "#d97706" }}>Eligible</div>
                    </div>
                    <div className="rounded-xl p-4 text-center bg-gray-50">
                      <div className="text-2xl font-bold text-foreground">{MOCK_RESPONSES.reduce((a,r)=>a+r.studentsCount,0).toLocaleString()}</div>
                      <div className="text-[11px] font-semibold text-muted-foreground">Total Registered</div>
                    </div>
                  </div>
                  {[...MOCK_RESPONSES].sort((a,b) => b.eligibleCount - a.eligibleCount).map(r => (
                    <div key={r.id} className="p-4 rounded-xl border border-border hover:bg-gray-50/60 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <div className="text-sm font-semibold text-foreground">{r.college}</div>
                          <div className="text-[11px] text-muted-foreground">{r.location} • NAAC {r.naac}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-bold" style={{ color: "#d97706" }}>{r.eligibleCount}</div>
                          <div className="text-[10px] text-muted-foreground">of {r.studentsCount}</div>
                        </div>
                      </div>
                      <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${Math.round((r.eligibleCount/r.studentsCount)*100)}%`, background: "#f59e0b" }} />
                      </div>
                      <div className="text-[10px] text-muted-foreground mt-1 text-right">{Math.round((r.eligibleCount/r.studentsCount)*100)}% eligible</div>
                    </div>
                  ))}
                </>
              )}

              {liveModal === "Active Job Posts" && (
                <>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Active",      value: jobPosts.filter(j=>j.status==="Active").length,              color: "#be185d", bg: "#fce7f3" },
                      { label: "Total Views", value: jobPosts.reduce((a,j)=>a+j.views,0).toLocaleString(),        color: "#0369a1", bg: "#e0f2fe" },
                      { label: "Applicants",  value: jobPosts.reduce((a,j)=>a+j.applicants,0).toLocaleString(),   color: "#d97706", bg: "#fef3c7" },
                    ].map(s => (
                      <div key={s.label} className="rounded-xl p-3 text-center" style={{ background: s.bg }}>
                        <div className="text-xl font-bold" style={{ color: s.color }}>{s.value}</div>
                        <div className="text-[10px] font-semibold" style={{ color: s.color }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                  {jobPosts.map(j => {
                    const isActive = j.status === "Active";
                    return (
                      <div key={j.id} className="flex items-center gap-4 p-4 rounded-xl border border-border hover:bg-gray-50/60 transition-colors">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "#fce7f3" }}><Briefcase size={18} style={{ color: "#be185d" }} /></div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-foreground">{j.role}</div>
                          <div className="text-[11px] text-muted-foreground">{j.type} • Posted {j.posted}</div>
                        </div>
                        <div className="text-center shrink-0 hidden sm:block">
                          <div className="text-sm font-bold text-foreground">{j.views.toLocaleString()}</div>
                          <div className="text-[10px] text-muted-foreground">views</div>
                        </div>
                        <div className="text-center shrink-0">
                          <div className="text-sm font-bold" style={{ color: "#be185d" }}>{j.applicants}</div>
                          <div className="text-[10px] text-muted-foreground">applicants</div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0" style={{ background: isActive ? "#dcfce7" : "#f3f4f6", color: isActive ? "#16a34a" : "#6b7280" }}>{j.status}</span>
                      </div>
                    );
                  })}
                </>
              )}

              {liveModal === "Job Applicants" && (
                <>
                  <div className="rounded-xl p-4 text-center" style={{ background: "#fef3c7" }}>
                    <div className="text-3xl font-bold" style={{ color: "#d97706" }}>{jobPosts.reduce((a,j)=>a+j.applicants,0)}</div>
                    <div className="text-sm font-semibold" style={{ color: "#d97706" }}>Total Applicants Across All Roles</div>
                  </div>
                  {jobPosts.map(j => {
                    const total = jobPosts.reduce((a,j)=>a+j.applicants,0);
                    return (
                      <div key={j.id} className="p-4 rounded-xl border border-border hover:bg-gray-50/60 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <div className="text-sm font-semibold text-foreground">{j.role}</div>
                            <div className="text-[11px] text-muted-foreground">{j.type} • {j.posted}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-base font-bold" style={{ color: "#d97706" }}>{j.applicants}</div>
                            <div className="text-[10px] text-muted-foreground">applicants</div>
                          </div>
                        </div>
                        <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${Math.round((j.applicants/total)*100)}%`, background: "#d97706" }} />
                        </div>
                        <div className="text-[10px] text-muted-foreground mt-1 text-right">{Math.round((j.applicants/total)*100)}% of total</div>
                      </div>
                    );
                  })}
                </>
              )}

              {liveModal === "Outbound Links" && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl p-4 text-center" style={{ background: "#ccfbf1" }}>
                      <div className="text-2xl font-bold" style={{ color: "#0d9488" }}>{outboundCampaigns.reduce((a,c)=>a+c.sent,0)}</div>
                      <div className="text-[11px] font-semibold" style={{ color: "#0d9488" }}>Links Sent</div>
                    </div>
                    <div className="rounded-xl p-4 text-center" style={{ background: "#d1fae5" }}>
                      <div className="text-2xl font-bold" style={{ color: "#059669" }}>{outboundCampaigns.reduce((a,c)=>a+c.replied,0)}</div>
                      <div className="text-[11px] font-semibold" style={{ color: "#059669" }}>Replies</div>
                    </div>
                  </div>
                  {outboundCampaigns.map(c => {
                    const openPct  = Math.round((c.opened/c.sent)*100);
                    const clickPct = Math.round((c.clicked/c.sent)*100);
                    const replyPct = Math.round((c.replied/c.sent)*100);
                    return (
                      <div key={c.id} className="p-4 rounded-xl border border-border hover:bg-gray-50/60 transition-colors">
                        <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-semibold text-foreground">{c.name}</div>
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full" style={{ background: "#ccfbf1", color: "#0d9488" }}>{c.sent} sent</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2 mb-3">
                          {[
                            { label:"Opened",  val:c.opened,  pct:openPct,  color:"#0d9488", bg:"#ccfbf1" },
                            { label:"Clicked", val:c.clicked, pct:clickPct, color:"#2563eb", bg:"#dbeafe" },
                            { label:"Replied", val:c.replied, pct:replyPct, color:"#16a34a", bg:"#dcfce7" },
                          ].map(s => (
                            <div key={s.label} className="rounded-lg p-2 text-center" style={{ background: s.bg }}>
                              <div className="text-sm font-bold" style={{ color: s.color }}>{s.val}</div>
                              <div className="text-[10px]" style={{ color: s.color }}>{s.label} ({s.pct}%)</div>
                            </div>
                          ))}
                        </div>
                        <div className="flex h-1.5 rounded-full overflow-hidden bg-gray-100">
                          <div style={{ width:`${replyPct}%`, background:"#0d9488" }} />
                          <div style={{ width:`${clickPct-replyPct}%`, background:"#5eead4" }} />
                          <div style={{ width:`${openPct-clickPct}%`, background:"#ccfbf1" }} />
                        </div>
                      </div>
                    );
                  })}
                </>
              )}

              {liveModal === "Partner Colleges" && (
                <>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label:"Total Partners", value: MOCK_RESPONSES.length,                                  color:"#16a34a", bg:"#dcfce7" },
                      { label:"Avg Rating",     value:`★ ${(MOCK_RESPONSES.reduce((a,r)=>a+r.rating,0)/MOCK_RESPONSES.length).toFixed(1)}`, color:"#f59e0b", bg:"#fef3c7" },
                      { label:"NAAC A++",       value: MOCK_RESPONSES.filter(r=>r.naac==="A++").length,        color:"#6c5ce7", bg:"#ede9ff" },
                    ].map(s => (
                      <div key={s.label} className="rounded-xl p-3 text-center" style={{ background: s.bg }}>
                        <div className="text-xl font-bold" style={{ color: s.color }}>{s.value}</div>
                        <div className="text-[10px] font-semibold" style={{ color: s.color }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                  {[...MOCK_RESPONSES].sort((a,b)=>b.rating-a.rating).map((r,i) => (
                    <div key={r.id} className="flex items-center gap-3 p-4 rounded-xl border border-border hover:bg-gray-50/60 transition-colors">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0" style={{ background: i===0?"#fef3c7":"#f1f5f9", color: i===0?"#b45309":"#475569" }}>{i+1}</div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-foreground">{r.college}</div>
                        <div className="text-[11px] text-muted-foreground flex items-center gap-1 mt-0.5"><MapPin size={9}/> {r.location} • NAAC {r.naac} • Avg {r.avgPackage}</div>
                      </div>
                      <div className="flex items-center gap-0.5 shrink-0">
                        {Array.from({length:5}).map((_,j)=><Star key={j} size={11} fill={j<r.rating?"#f59e0b":"none"} stroke="#f59e0b"/>)}
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-sm font-bold text-foreground">{r.eligibleCount}</div>
                        <div className="text-[10px] text-muted-foreground">eligible</div>
                      </div>
                    </div>
                  ))}
                </>
              )}

            </div>

            {/* Footer */}
            <div className="px-6 py-3 border-t border-border flex items-center justify-between bg-gray-50/60">
              <div className="text-[11px] text-muted-foreground flex items-center gap-1.5">
                
              </div>
              <button onClick={() => setLiveModal(null)} className="text-xs font-semibold px-4 py-1.5 rounded-lg text-white transition-all hover:opacity-90" style={{ background: "#1e40af" }}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}