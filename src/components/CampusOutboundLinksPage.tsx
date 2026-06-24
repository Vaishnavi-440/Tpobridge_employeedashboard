import { useMemo, useState } from "react";
import {
  Link2, Send, Eye, Target, Plus, Search, ChevronDown,
  SlidersHorizontal, Share2, Copy, MoreHorizontal, TrendingUp,
  ChevronLeft, ChevronRight, X, Check, ExternalLink, Edit3,
  Trash2, AlertTriangle, Save, Globe,
} from "lucide-react";

type Status = "Active" | "Draft" | "Expired" | "Archived";

type LinkRow = {
  id: string;
  initials: string;
  college: string;
  url: string;
  badges: string[];
  campaign: string;
  status: Status;
  views: number;
  conversions: number;
  conversionRate: number;
  createdDate: string;
  createdTime: string;
  avatarTone: string;
  campaignTone: string;
};

const INITIAL_ROWS: LinkRow[] = [
  { id: "1", initials: "KL", college: "KLE Engineering College", url: "https://www.tpobridge.com/public/promo/kle-2027", badges: ["PUBLISHED", "OVERRIDES"], campaign: "Placement Drive", status: "Active", views: 2453, conversions: 186, conversionRate: 7.6, createdDate: "15 Jun 2026", createdTime: "10:30 AM", avatarTone: "bg-emerald-100 text-emerald-700", campaignTone: "bg-blue-50 text-blue-700 ring-blue-100" },
  { id: "2", initials: "AB", college: "ABC Engineering College", url: "https://www.tpobridge.com/public/promo/abc-2026", badges: ["PUBLISHED", "OVERRIDES"], campaign: "Internship Drive", status: "Active", views: 1892, conversions: 132, conversionRate: 7.0, createdDate: "12 Jun 2026", createdTime: "02:15 PM", avatarTone: "bg-blue-100 text-blue-700", campaignTone: "bg-sky-50 text-sky-700 ring-sky-100" },
  { id: "3", initials: "MIT", college: "MIT Bangalore", url: "https://www.tpobridge.com/public/promo/mit-2026", badges: ["PUBLISHED"], campaign: "Campus Placement", status: "Draft", views: 0, conversions: 0, conversionRate: 0, createdDate: "10 Jun 2026", createdTime: "11:40 AM", avatarTone: "bg-rose-100 text-rose-700", campaignTone: "bg-blue-50 text-blue-700 ring-blue-100" },
  { id: "4", initials: "PES", college: "PES University", url: "https://www.tpobridge.com/public/promo/pes-2026", badges: ["PUBLISHED"], campaign: "Placement Drive", status: "Expired", views: 756, conversions: 48, conversionRate: 6.3, createdDate: "05 Jun 2026", createdTime: "09:20 AM", avatarTone: "bg-amber-100 text-amber-700", campaignTone: "bg-blue-50 text-blue-700 ring-blue-100" },
  { id: "5", initials: "RV", college: "RV College of Engineering", url: "https://www.tpobridge.com/public/promo/rvce-2026", badges: ["PUBLISHED", "OVERRIDES"], campaign: "Internship Drive", status: "Archived", views: 1325, conversions: 98, conversionRate: 7.4, createdDate: "01 Jun 2026", createdTime: "04:05 PM", avatarTone: "bg-blue-100 text-blue-700", campaignTone: "bg-sky-50 text-sky-700 ring-sky-100" },
  { id: "6", initials: "BMS", college: "BMS College of Engineering", url: "https://www.tpobridge.com/public/promo/bms-2026", badges: ["PUBLISHED"], campaign: "Campus Placement", status: "Active", views: 3102, conversions: 224, conversionRate: 7.2, createdDate: "20 May 2026", createdTime: "10:00 AM", avatarTone: "bg-teal-100 text-teal-700", campaignTone: "bg-blue-50 text-blue-700 ring-blue-100" },
  { id: "7", initials: "NIT", college: "NIT Karnataka", url: "https://www.tpobridge.com/public/promo/nitk-2026", badges: ["PUBLISHED", "OVERRIDES"], campaign: "Placement Drive", status: "Active", views: 898, conversions: 62, conversionRate: 6.9, createdDate: "18 May 2026", createdTime: "03:45 PM", avatarTone: "bg-blue-100 text-blue-700", campaignTone: "bg-blue-50 text-blue-700 ring-blue-100" },
];

const TABS: { key: "All" | Status; label: string }[] = [
  { key: "All", label: "All" },
  { key: "Active", label: "Active" },
  { key: "Draft", label: "Draft" },
  { key: "Expired", label: "Expired" },
  { key: "Archived", label: "Archived" },
];

const STATUS_DOT: Record<Status, string> = {
  Active: "bg-emerald-500", Draft: "bg-amber-500", Expired: "bg-rose-500", Archived: "bg-slate-400",
};
const STATUS_TEXT: Record<Status, string> = {
  Active: "text-emerald-600", Draft: "text-amber-600", Expired: "text-rose-600", Archived: "text-slate-500",
};

const CAMPAIGNS = ["Placement Drive", "Internship Drive", "Campus Placement", "Hackathon", "Workshop"];
const ROWS_PER_PAGE_OPTIONS = [5, 10, 15, 20];

// ─── Toast ────────────────────────────────────────────────────────────
function Toast({ msg, onDone }: { msg: string; onDone: () => void }) {
  useState(() => { setTimeout(onDone, 2500); });
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold shadow-xl">
      <Check className="h-4 w-4 text-emerald-400" /> {msg}
    </div>
  );
}

// ─── Create Link Modal ────────────────────────────────────────────────
function CreateLinkModal({ onClose, onSave }: { onClose: () => void; onSave: (r: LinkRow) => void }) {
  const [form, setForm] = useState({ college: "", url: "", campaign: CAMPAIGNS[0], status: "Active" as Status });
  const upd = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));
  const initials = form.college.split(" ").map(w => w[0]).slice(0, 3).join("").toUpperCase() || "??";

  const handleSave = () => {
    if (!form.college.trim() || !form.url.trim()) return;
    const newRow: LinkRow = {
      id: Date.now().toString(), initials, college: form.college,
      url: form.url.startsWith("http") ? form.url : `https://${form.url}`,
      badges: ["PUBLISHED"], campaign: form.campaign, status: form.status,
      views: 0, conversions: 0, conversionRate: 0,
      createdDate: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      createdTime: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
      avatarTone: "bg-blue-100 text-blue-700", campaignTone: "bg-blue-50 text-blue-700 ring-blue-100",
    };
    onSave(newRow);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(15,10,40,0.55)" }} onClick={onClose}>
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="px-6 pt-5 pb-4 flex items-center justify-between" style={{ background: "linear-gradient(135deg,#4f46e5,#1d4ed8)" }}>
          <div>
            <h2 className="text-lg font-bold text-white">Create Outbound Link</h2>
            <p className="text-xs text-white/60 mt-0.5">Add a new college promo link</p>
          </div>
          <button onClick={onClose} className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition">
            <X className="h-4 w-4 text-white" />
          </button>
        </div>
        <div className="px-6 py-5 space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1.5">College Name <span className="text-red-400">*</span></label>
            <input value={form.college} onChange={e => upd("college", e.target.value)} placeholder="e.g. IIT Bombay"
              className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300" />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1.5">Promo URL <span className="text-red-400">*</span></label>
            <input value={form.url} onChange={e => upd("url", e.target.value)} placeholder="https://www.tpobridge.com/public/promo/..."
              className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1.5">Campaign</label>
              <select value={form.campaign} onChange={e => upd("campaign", e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300">
                {CAMPAIGNS.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1.5">Status</label>
              <select value={form.status} onChange={e => upd("status", e.target.value as Status)}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300">
                {(["Active", "Draft"] as Status[]).map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>
        <div className="px-6 py-4 border-t border-slate-100 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition">Cancel</button>
          <button onClick={handleSave} className="px-5 py-2 rounded-lg text-sm font-semibold text-white shadow-md hover:opacity-90 transition" style={{ background: "linear-gradient(135deg,#4f46e5,#1d4ed8)" }}>
            <Save className="h-3.5 w-3.5 inline mr-1.5" /> Create Link
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Preview Modal ────────────────────────────────────────────────────
function PreviewModal({ row, onClose }: { row: LinkRow; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(15,10,40,0.55)" }} onClick={onClose}>
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl overflow-hidden flex flex-col" style={{ maxHeight: "88vh" }} onClick={e => e.stopPropagation()}>
        <div className="px-6 pt-5 pb-5 flex-shrink-0" style={{ background: "linear-gradient(135deg,#1e3a8a,#4f46e5)" }}>
          <button onClick={onClose} className="absolute top-4 right-4 w-7 h-7 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition">
            <X className="h-4 w-4 text-white" />
          </button>
          <div className="flex items-center gap-3 mb-3">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold ${row.avatarTone}`}>{row.initials}</div>
            <div>
              <div className="text-white font-bold text-lg">{row.college}</div>
              <div className="text-white/60 text-xs mt-0.5">{row.campaign}</div>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            {row.badges.map(b => <span key={b} className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 text-white">{b}</span>)}
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 text-white`}>{row.status}</span>
          </div>
        </div>
        <div className="overflow-y-auto flex-1 px-6 py-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Views", value: row.views.toLocaleString() },
              { label: "Conversions", value: row.conversions.toString() },
              { label: "Conv. Rate", value: `${row.conversionRate}%` },
              { label: "Created On", value: `${row.createdDate} ${row.createdTime}` },
            ].map(({ label, value }) => (
              <div key={label} className="rounded-xl border border-slate-200 p-3 bg-slate-50">
                <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-1">{label}</div>
                <div className="text-sm font-bold text-slate-800">{value}</div>
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-blue-200 p-4 bg-blue-50">
            <div className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-2 flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5" /> Promo URL
            </div>
            <div className="font-mono text-xs text-blue-800 bg-white rounded-lg px-3 py-2 border border-blue-200 break-all">{row.url}</div>
          </div>
        </div>
        <div className="flex-shrink-0 px-6 py-4 border-t border-slate-100 flex justify-between items-center bg-white">
          <a href={row.url} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1">
            <ExternalLink className="h-3.5 w-3.5" /> Open in browser
          </a>
          <button onClick={onClose} className="px-5 py-2 rounded-xl text-sm font-semibold text-white hover:opacity-90 transition" style={{ background: "linear-gradient(135deg,#4f46e5,#1d4ed8)" }}>Close</button>
        </div>
      </div>
    </div>
  );
}

// ─── Share Modal ──────────────────────────────────────────────────────
function ShareModal({ row, onClose, onToast }: { row: LinkRow; onClose: () => void; onToast: (m: string) => void }) {
  const copy = (text: string, msg: string) => { navigator.clipboard?.writeText(text); onToast(msg); };
  const shareLinks = [
    { label: "LinkedIn", color: "bg-sky-600", url: `https://linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(row.url)}` },
    { label: "WhatsApp", color: "bg-emerald-500", url: `https://wa.me/?text=${encodeURIComponent(`Check out ${row.college}'s promo: ${row.url}`)}` },
    { label: "Email", color: "bg-blue-500", url: `mailto:?subject=Campus Promo - ${row.college}&body=${encodeURIComponent(row.url)}` },
  ];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(15,10,40,0.55)" }} onClick={onClose}>
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="px-6 pt-5 pb-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-900">Share Link</h2>
            <p className="text-xs text-slate-400 mt-0.5">{row.college}</p>
          </div>
          <button onClick={onClose} className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition"><X className="h-3.5 w-3.5 text-slate-500" /></button>
        </div>
        <div className="px-6 py-5 space-y-4">
          <div className="rounded-xl border border-slate-200 p-3 bg-slate-50">
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-1.5">Promo URL</p>
            <div className="flex items-center gap-2">
              <p className="flex-1 font-mono text-xs text-slate-700 truncate">{row.url}</p>
              <button onClick={() => copy(row.url, "Link copied!")} className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold flex items-center gap-1 hover:bg-blue-700 transition">
                <Copy className="h-3 w-3" /> Copy
              </button>
            </div>
          </div>
          <div className="flex gap-2">
            {shareLinks.map(l => (
              <a key={l.label} href={l.url} target="_blank" rel="noreferrer"
                className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold text-white transition hover:opacity-90 ${l.color}`}>
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <div className="px-6 py-4 border-t border-slate-100 flex justify-end">
          <button onClick={onClose} className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition">Close</button>
        </div>
      </div>
    </div>
  );
}

// ─── Delete Confirm Modal ─────────────────────────────────────────────
function DeleteModal({ row, onClose, onConfirm }: { row: LinkRow; onClose: () => void; onConfirm: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(15,10,40,0.55)" }} onClick={onClose}>
      <div className="w-full max-w-sm rounded-2xl bg-white shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="px-6 pt-5 pb-4">
          <div className="w-12 h-12 rounded-xl bg-rose-100 flex items-center justify-center mb-4">
            <Trash2 className="h-5 w-5 text-rose-600" />
          </div>
          <h2 className="text-base font-bold text-slate-900">Delete Link</h2>
          <p className="text-sm text-slate-500 mt-1">Are you sure you want to delete the link for <strong>{row.college}</strong>? This action cannot be undone.</p>
          <div className="mt-3 rounded-xl bg-rose-50 border border-rose-200 p-3 flex items-start gap-2">
            <AlertTriangle className="h-4 w-4 text-rose-500 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-rose-700">All views and conversion data will be permanently lost.</p>
          </div>
        </div>
        <div className="px-6 py-4 border-t border-slate-100 flex gap-3">
          <button onClick={onClose} className="flex-1 px-4 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition">Cancel</button>
          <button onClick={onConfirm} className="flex-1 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700 transition">Delete</button>
        </div>
      </div>
    </div>
  );
}

// ─── More Menu ────────────────────────────────────────────────────────
function MoreMenu({ row, onEdit, onDelete, onClose }: { row: LinkRow; onEdit: () => void; onDelete: () => void; onClose: () => void }) {
  const statuses: Status[] = ["Active", "Draft", "Expired", "Archived"];
  return (
    <div className="absolute right-0 top-8 z-30 w-44 bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden" onClick={e => e.stopPropagation()}>
      <button onClick={() => { onEdit(); onClose(); }} className="w-full flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition">
        <Edit3 className="h-3.5 w-3.5 text-blue-500" /> Edit Link
      </button>
      <button onClick={() => { onDelete(); onClose(); }} className="w-full flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-rose-600 hover:bg-rose-50 transition border-t border-slate-100">
        <Trash2 className="h-3.5 w-3.5" /> Delete Link
      </button>
    </div>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, delta, tone }: { icon: any; label: string; value: string; delta: string; tone: { bg: string; text: string } }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200/70 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="flex items-start gap-4">
        <div className={`grid h-12 w-12 place-items-center rounded-xl ${tone.bg}`}>
          <Icon className={`h-6 w-6 ${tone.text}`} />
        </div>
        <div className="flex-1">
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">{value}</p>
          <p className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
            <TrendingUp className="h-3.5 w-3.5" /> {delta} <span className="text-slate-400 font-normal">vs last month</span>
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────
export default function CampusOutboundLinksPage() {
  const [rows, setRows] = useState<LinkRow[]>(INITIAL_ROWS);
  const [tab, setTab] = useState<"All" | Status>("All");
  const [query, setQuery] = useState("");
  const [campaignFilter, setCampaignFilter] = useState<string>("All Campaigns");
  const [campaignDropdown, setCampaignDropdown] = useState(false);
  const [sortOrder, setSortOrder] = useState<"Latest" | "Oldest" | "Most Views">("Latest");
  const [sortDropdown, setSortDropdown] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [rowsDropdown, setRowsDropdown] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // Modal states
  const [showCreate, setShowCreate] = useState(false);
  const [previewRow, setPreviewRow] = useState<LinkRow | null>(null);
  const [shareRow, setShareRow] = useState<LinkRow | null>(null);
  const [deleteRow, setDeleteRow] = useState<LinkRow | null>(null);
  const [moreMenuId, setMoreMenuId] = useState<string | null>(null);
  const [editRow, setEditRow] = useState<LinkRow | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let result = rows.filter(r => {
      const matchesTab = tab === "All" || r.status === tab;
      const q = query.trim().toLowerCase();
      const matchesQuery = !q || r.college.toLowerCase().includes(q) || r.campaign.toLowerCase().includes(q) || r.url.toLowerCase().includes(q);
      const matchesCampaign = campaignFilter === "All Campaigns" || r.campaign === campaignFilter;
      return matchesTab && matchesQuery && matchesCampaign;
    });
    if (sortOrder === "Latest") result = [...result].sort((a, b) => b.id.localeCompare(a.id));
    if (sortOrder === "Oldest") result = [...result].sort((a, b) => a.id.localeCompare(b.id));
    if (sortOrder === "Most Views") result = [...result].sort((a, b) => b.views - a.views);
    return result;
  }, [tab, query, rows, campaignFilter, sortOrder]);

  const totalPages = Math.ceil(filtered.length / rowsPerPage);
  const paginated = filtered.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  const counts = useMemo(() => {
    const c = { Active: 0, Draft: 0, Expired: 0, Archived: 0 } as Record<Status, number>;
    rows.forEach(r => (c[r.status] += 1));
    return c;
  }, [rows]);

  const totalViews = rows.reduce((s, r) => s + r.views, 0);
  const totalConversions = rows.reduce((s, r) => s + r.conversions, 0);

  const handleCreate = (r: LinkRow) => { setRows(prev => [r, ...prev]); setShowCreate(false); setToast("Outbound link created!"); setCurrentPage(1); };
  const handleDelete = () => { if (!deleteRow) return; setRows(prev => prev.filter(r => r.id !== deleteRow.id)); setDeleteRow(null); setToast("Link deleted."); };

  const handleCopy = (row: LinkRow) => {
    navigator.clipboard?.writeText(row.url);
    setCopiedId(row.id);
    setToast("Link copied!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-slate-50 via-white to-slate-50" onClick={() => { setMoreMenuId(null); setCampaignDropdown(false); setSortDropdown(false); setRowsDropdown(false); }}>

      {/* Modals */}
      {showCreate && <CreateLinkModal onClose={() => setShowCreate(false)} onSave={handleCreate} />}
      {previewRow && <PreviewModal row={previewRow} onClose={() => setPreviewRow(null)} />}
      {shareRow && <ShareModal row={shareRow} onClose={() => setShareRow(null)} onToast={setToast} />}
      {deleteRow && <DeleteModal row={deleteRow} onClose={() => setDeleteRow(null)} onConfirm={handleDelete} />}
      {toast && <Toast msg={toast} onDone={() => setToast(null)} />}

      <div className="px-8 py-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 mb-1">College Outbound Links</h1>
        <p className="text-sm text-slate-500">Discover and share published promo pages from partner colleges.</p>

        {/* Stats */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <StatCard icon={Link2} label="Total Links" value={String(rows.length)} delta="12%" tone={{ bg: "bg-blue-50", text: "text-blue-600" }} />
          <StatCard icon={Send} label="Active Links" value={String(counts.Active)} delta="8%" tone={{ bg: "bg-emerald-50", text: "text-emerald-600" }} />
          <StatCard icon={Eye} label="Total Views" value={totalViews.toLocaleString()} delta="16%" tone={{ bg: "bg-blue-50", text: "text-blue-600" }} />
          <StatCard icon={Target} label="Total Conversions" value={totalConversions.toLocaleString()} delta="14%" tone={{ bg: "bg-orange-50", text: "text-orange-600" }} />
          <button onClick={() => setShowCreate(true)} className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-blue-600 to-fuchsia-600 p-5 text-left text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:shadow-xl">
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -bottom-8 -left-4 h-24 w-24 rounded-full bg-white/10 blur-2xl" />
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-sm/5 text-white/80">Create New</p>
                <p className="mt-1 text-xl font-semibold">Outbound Link</p>
              </div>
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/15 ring-1 ring-white/30 backdrop-blur transition group-hover:rotate-90">
                <Plus className="h-5 w-5" />
              </div>
            </div>
          </button>
        </div>

        {/* Toolbar */}
        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200/70 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input value={query} onChange={e => { setQuery(e.target.value); setCurrentPage(1); }} placeholder="Search by college name or campaign..."
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/60 pl-9 pr-3 text-sm text-slate-700 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100" />
          </div>
          <div className="flex items-center gap-1 rounded-xl bg-slate-100/70 p-1">
            {TABS.map(t => {
              const active = tab === t.key;
              return (
                <button key={t.key} onClick={() => { setTab(t.key); setCurrentPage(1); }}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${active ? "bg-white text-blue-600 shadow-sm ring-1 ring-slate-200" : "text-slate-500 hover:text-slate-700"}`}>
                  {t.label}
                </button>
              );
            })}
          </div>

          {/* Campaign filter */}
          <div className="relative" onClick={e => e.stopPropagation()}>
            <button onClick={() => { setCampaignDropdown(v => !v); setSortDropdown(false); }}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-600 hover:bg-slate-50">
              {campaignFilter} <ChevronDown className="h-4 w-4 text-slate-400" />
            </button>
            {campaignDropdown && (
              <div className="absolute top-full left-0 mt-1 bg-white rounded-xl border border-slate-200 shadow-xl z-20 w-48 overflow-hidden">
                {["All Campaigns", ...CAMPAIGNS].map(c => (
                  <button key={c} onClick={() => { setCampaignFilter(c); setCampaignDropdown(false); setCurrentPage(1); }}
                    className={`w-full text-left px-4 py-2.5 text-xs font-medium hover:bg-slate-50 transition flex items-center justify-between ${campaignFilter === c ? "text-blue-600 font-semibold" : "text-slate-700"}`}>
                    {c} {campaignFilter === c && <Check className="h-3.5 w-3.5" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sort */}
          <div className="relative" onClick={e => e.stopPropagation()}>
            <button onClick={() => { setSortDropdown(v => !v); setCampaignDropdown(false); }}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-600 hover:bg-slate-50">
              Sort: <span className="font-medium text-slate-700">{sortOrder}</span>
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </button>
            {sortDropdown && (
              <div className="absolute top-full left-0 mt-1 bg-white rounded-xl border border-slate-200 shadow-xl z-20 w-40 overflow-hidden">
                {(["Latest", "Oldest", "Most Views"] as const).map(s => (
                  <button key={s} onClick={() => { setSortOrder(s); setSortDropdown(false); }}
                    className={`w-full text-left px-4 py-2.5 text-xs font-medium hover:bg-slate-50 transition flex items-center justify-between ${sortOrder === s ? "text-blue-600 font-semibold" : "text-slate-700"}`}>
                    {s} {sortOrder === s && <Check className="h-3.5 w-3.5" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-50">
            <SlidersHorizontal className="h-4 w-4" />
          </button>
        </div>

        {/* Table */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="grid grid-cols-[2.4fr_1fr_0.9fr_0.7fr_1fr_1fr_0.9fr] gap-4 border-b border-slate-200/80 bg-slate-50/60 px-6 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            <div>College / Campaign</div><div>Campaign Type</div><div>Status</div>
            <div>Views</div><div>Conversions</div><div>Created On</div>
            <div className="text-right">Actions</div>
          </div>

          {paginated.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-blue-50 to-fuchsia-50 ring-1 ring-blue-100">
                <Link2 className="h-7 w-7 text-blue-500" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900">No outbound links yet</h3>
              <p className="mt-1 max-w-sm text-sm text-slate-500">Create your first outbound link to share promo pages with partner colleges.</p>
              <button onClick={() => setShowCreate(true)} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-fuchsia-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-blue-500/20 hover:shadow-lg">
                <Plus className="h-4 w-4" /> Create Outbound Link
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {paginated.map(r => (
                <li key={r.id} className="grid grid-cols-[2.4fr_1fr_0.9fr_0.7fr_1fr_1fr_0.9fr] items-center gap-4 px-6 py-4 transition hover:bg-slate-50/60">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-xs font-bold ${r.avatarTone}`}>{r.initials}</div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate text-sm font-semibold text-slate-900">{r.college}</p>
                        {r.badges.map(b => (
                          <span key={b} className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-100">{b}</span>
                        ))}
                      </div>
                      <p className="mt-0.5 truncate text-xs text-blue-500">{r.url}</p>
                    </div>
                  </div>
                  <div>
                    <span className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium ring-1 ${r.campaignTone}`}>
                      {r.campaign}
                    </span>
                  </div>
                  <div className={`inline-flex items-center gap-1.5 text-sm font-medium ${STATUS_TEXT[r.status]}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[r.status]}`} />{r.status}
                  </div>
                  <div className="text-sm font-semibold text-slate-800 tabular-nums">{r.views.toLocaleString()}</div>
                  <div className="text-sm">
                    <p className="font-semibold text-slate-800 tabular-nums">{r.conversions}</p>
                    <p className="text-[11px] text-rose-500 tabular-nums">({r.conversionRate}%)</p>
                  </div>
                  <div className="text-xs leading-tight">
                    <p className="font-medium text-slate-700">{r.createdDate}</p>
                    <p className="text-slate-400">{r.createdTime}</p>
                  </div>
                  <div className="flex items-center justify-end gap-1 relative">
                    {/* Eye — Preview */}
                    <button onClick={() => setPreviewRow(r)} title="Preview" className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-blue-600">
                      <Eye className="h-4 w-4" />
                    </button>
                    {/* Share */}
                    <button onClick={() => setShareRow(r)} title="Share" className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-blue-600">
                      <Share2 className="h-4 w-4" />
                    </button>
                    {/* Copy */}
                    <button onClick={() => handleCopy(r)} title="Copy URL" className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-blue-600">
                      {copiedId === r.id ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                    </button>
                    {/* More */}
                    <div className="relative" onClick={e => e.stopPropagation()}>
                      <button onClick={() => setMoreMenuId(moreMenuId === r.id ? null : r.id)} title="More" className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-blue-600">
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                      {moreMenuId === r.id && (
                        <MoreMenu row={r} onEdit={() => setToast("Edit coming soon!")} onDelete={() => setDeleteRow(r)} onClose={() => setMoreMenuId(null)} />
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {/* Pagination */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 bg-slate-50/40 px-6 py-3 text-xs text-slate-500">
            <p>Showing <span className="font-semibold text-slate-700">{Math.min((currentPage - 1) * rowsPerPage + 1, filtered.length)}–{Math.min(currentPage * rowsPerPage, filtered.length)}</span> of <span className="font-semibold text-slate-700">{filtered.length}</span> entries</p>
            <div className="flex items-center gap-1">
              <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}
                className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 bg-white text-slate-400 hover:text-slate-600 disabled:opacity-40">
                <ChevronLeft className="h-4 w-4" />
              </button>
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => setCurrentPage(p)}
                  className={`h-8 min-w-8 rounded-lg px-2 text-xs font-semibold ${p === currentPage ? "bg-blue-600 text-white shadow-sm shadow-blue-500/30" : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"}`}>
                  {p}
                </button>
              ))}
              <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages || totalPages === 0}
                className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-slate-700 disabled:opacity-40">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center gap-2 relative" onClick={e => e.stopPropagation()}>
              Rows per page:
              <button onClick={() => setRowsDropdown(v => !v)} className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 font-semibold text-slate-700">
                {rowsPerPage} <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
              </button>
              {rowsDropdown && (
                <div className="absolute bottom-full right-0 mb-1 bg-white rounded-xl border border-slate-200 shadow-xl z-20 overflow-hidden">
                  {ROWS_PER_PAGE_OPTIONS.map(n => (
                    <button key={n} onClick={() => { setRowsPerPage(n); setRowsDropdown(false); setCurrentPage(1); }}
                      className={`w-full text-left px-4 py-2 text-xs font-medium hover:bg-slate-50 transition ${rowsPerPage === n ? "text-blue-600 font-semibold" : "text-slate-700"}`}>
                      {n} rows
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}