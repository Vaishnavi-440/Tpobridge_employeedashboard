






import { useState, useRef, useMemo } from "react";
import {
  LayoutDashboard, Link2, FileText, Briefcase, MessageSquare,
  Building2, Users, ChevronRight, Upload, Plus,
  X, Check, Edit3, AlertCircle, Zap, LogOut,
  Bell, HelpCircle, ArrowLeft, Eye, Save, Search,
  Download, TrendingUp, Clock, CheckCircle2,
  XCircle, Mail, Phone, MapPin, ExternalLink, BarChart2,
  RefreshCw, ChevronDown, Star, Award, Target, Inbox,
  Copy, GraduationCap, Sparkles,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell,
} from "recharts";
import HiringRequestsPage from "./HiringRequestsPage";
import CampusOutboundLinksPage from "./CampusOutboundLinksPage";
import ProfileSettingPage from "./ProfileSettingPage";
import DashboardPage from "./Dashboardpage";
import JobPostWizard from "./JobPostWizard";
import JobPostResponsesPage from "./JobPostResponsesPage";

// ─── Types ───────────────────────────────────────────────────────────────────

type DriveMode = "On-campus" | "Virtual" | "Hybrid";
type EmploymentType = "Full-time" | "Internship" | "Part-time" | "Both";
type Step = 1 | 2 | 3 | 4;
type Page =
  | "campus-drive"
  | "drive-responses"
  | "dashboard"
  | "job-post"
  | "job-responses"
  | "outbound"
  | "profiles"
  | "hiring-requests"
  | "launch-success"
  | "view-form";

export type ResponseStatus = "Pending" | "Shortlisted" | "Confirmed" | "Rejected" | "Withdrawn";
export type DriveStage = "New" | "Email Sent" | "TPO Confirmed" | "Drive Date Locked" | "Drive Completed" | "Offers Made";

export interface CollegeResponse {
  id: string;
  driveId: string;
  collegeName: string;
  city: string;
  state: string;
  collegeType: string;
  naacGrade: string;
  affiliatedUniversity: string;
  tpoName: string;
  designation: string;
  tpoEmail: string;
  tpoPhone: string;
  whatsappAvailable: boolean;
  eligibleStudentsCount: number;
  prevCompanies: string;
  additionalMessage: string;
  responseStatus: ResponseStatus;
  driveStage: DriveStage;
  rating: number;
  respondedAt: string;
}

interface DriveDetails {
  companyName: string;
  driveName: string;
  companyDescription: string;
  driveMode: DriveMode;
  responseDeadline: string;
  logo: string | null;
}

interface Requirement {
  id: string;
  roleTitle: string;
  employmentType: EmploymentType;
  ctcStipend: string;
  candidatesNeeded: string;
  yearOfPassing: string[];
  eligibleBranches: string[];
  degreeTypes: string[];
  minCGPA: string;
  backlogs: string;
  yearGapPolicy: string;
  min10th: string;
  min12th: string;
  minDiploma: string;
  jobDescription: string;
  jdFileName: string | null;
}

export interface CreatedDriveLink {
  id: string;
  companyName: string;
  driveName: string;
  role: string;
  status: "Active" | "Expired";
  createdOn: string;
  responses: number;
  url: string;
  logo: string | null;
  responseDeadline: string;
  driveMode: DriveMode;
  requirements: Requirement[];
}

const defaultRequirement = (): Requirement => ({
  id: Math.random().toString(36).slice(2),
  roleTitle: "",
  employmentType: "Full-time",
  ctcStipend: "",
  candidatesNeeded: "",
  yearOfPassing: ["2026"],
  eligibleBranches: ["CSE", "IT", "ECE"],
  degreeTypes: ["B.Tech"],
  minCGPA: "No bar",
  backlogs: "Allowed",
  yearGapPolicy: "Allowed",
  min10th: "No bar",
  min12th: "No bar",
  minDiploma: "No bar",
  jobDescription: "",
  jdFileName: null,
});

const ALL_BRANCHES = ["CSE", "IT", "ECE", "Mechanical", "EEE", "Civil", "Chemical", "Biotech"];
const ALL_DEGREES = ["B.Tech", "M.Tech", "B.E", "MCA", "MBA", "BCA", "B.Sc"];
const PASSING_YEARS = ["2024", "2025", "2026", "2027", "2028"];

const generateDriveUrl = (driveName: string, companyName: string): string => {
  const slug = (driveName || companyName || "campus-drive")
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .slice(0, 40);
  const id = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `https://tpobridge.com/drive/${slug}-${id}`;
};

// ─── Static config ────────────────────────────────────────────────────────────

const KPI_SPARKLINES: Record<string, { v: number }[]> = {
  total:      [{ v: 2 }, { v: 4 }, { v: 3 }, { v: 6 }, { v: 5 }, { v: 8 }, { v: 10 }],
  shortlisted:[{ v: 0 }, { v: 1 }, { v: 1 }, { v: 2 }, { v: 2 }, { v: 2 }, { v: 3 }],
  confirmed:  [{ v: 0 }, { v: 0 }, { v: 1 }, { v: 1 }, { v: 1 }, { v: 2 }, { v: 2 }],
  pending:    [{ v: 4 }, { v: 4 }, { v: 5 }, { v: 4 }, { v: 3 }, { v: 4 }, { v: 3 }],
};

const DRIVE_STAGES: DriveStage[] = ["New", "Email Sent", "TPO Confirmed", "Drive Date Locked", "Drive Completed", "Offers Made"];

const DRIVE_STAGE_CONFIG: Record<DriveStage, { color: string; bg: string }> = {
  "New":               { color: "#6b7280", bg: "#f3f4f6" },
  "Email Sent":        { color: "#0369a1", bg: "#e0f2fe" },
  "TPO Confirmed":     { color: "#2563eb", bg: "#dbeafe" },
  "Drive Date Locked": { color: "#d97706", bg: "#fef3c7" },
  "Drive Completed":   { color: "#16a34a", bg: "#dcfce7" },
  "Offers Made":       { color: "#1d4ed8", bg: "#dbeafe" },
};

const CHART_DATA = [
  { day: "Jun 10", responses: 2 },
  { day: "Jun 11", responses: 5 },
  { day: "Jun 12", responses: 8 },
  { day: "Jun 13", responses: 12 },
  { day: "Jun 14", responses: 18 },
  { day: "Jun 15", responses: 22 },
  { day: "Jun 16", responses: 28 },
  { day: "Jun 17", responses: 31 },
];

const BRANCH_DATA = [
  { name: "CSE", value: 38 },
  { name: "IT", value: 22 },
  { name: "ECE", value: 18 },
  { name: "Mechanical", value: 12 },
  { name: "Others", value: 10 },
];
const PIE_COLORS = ["#2563eb", "#60a5fa", "#74b9ff", "#55efc4", "#dfe6e9"];

const STATUS_CONFIG: Record<ResponseStatus, { color: string; bg: string; icon: React.ReactNode }> = {
  Confirmed:   { color: "#16a34a", bg: "#dcfce7", icon: <CheckCircle2 size={12} /> },
  Shortlisted: { color: "#2563eb", bg: "#dbeafe", icon: <Star size={12} /> },
  Pending:     { color: "#d97706", bg: "#fef3c7", icon: <Clock size={12} /> },
  Rejected:    { color: "#dc2626", bg: "#fee2e2", icon: <XCircle size={12} /> },
  Withdrawn:   { color: "#6b7280", bg: "#f3f4f6", icon: <RefreshCw size={12} /> },
};

// ─── My Created Links Modal ───────────────────────────────────────────────────

interface MyCreatedLinksModalProps {
  onClose: () => void;
  createdDrives: CreatedDriveLink[];
  onViewDrive: (drive: CreatedDriveLink) => void;
}

function MyCreatedLinksModal({ onClose, createdDrives, onViewDrive }: MyCreatedLinksModalProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const isExpired = (deadline: string) => {
    if (!deadline) return false;
    const d = new Date(deadline);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return d < today;
  };

  const allLinks = useMemo(() => createdDrives.map(drive => ({
    id: drive.id,
    company: drive.companyName,
    role: drive.role,
    status: isExpired(drive.responseDeadline) ? "Expired" as const : "Active" as const,
    createdOn: drive.createdOn,
    responses: drive.responses,
    url: drive.url,
    avatar: drive.companyName.charAt(0).toUpperCase(),
    logo: drive.logo,
    responseDeadline: drive.responseDeadline,
    originalDrive: drive,
  })), [createdDrives]);

  const filteredLinks = useMemo(() => {
    if (activeTab === 1) return allLinks.filter(l => l.status === "Active");
    if (activeTab === 2) return allLinks.filter(l => l.status === "Expired");
    return allLinks;
  }, [allLinks, activeTab]);

  const handleCopy = (url: string, id: string) => {
    navigator.clipboard?.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.45)" }} onClick={onClose}>
      <div className="relative w-full max-w-xl rounded-2xl bg-white shadow-2xl overflow-hidden" style={{ maxHeight: "85vh" }} onClick={e => e.stopPropagation()}>
        <div className="px-6 pt-6 pb-4 flex items-start justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-gray-900">My Created Links</h2>
            <p className="text-sm text-gray-500 mt-0.5">View and share your previously generated campus drive links.</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 transition ml-4 flex-shrink-0">
            <X size={18} />
          </button>
        </div>

        <div className="px-6 flex gap-4 border-b border-gray-100">
          {["All", "Active", "Expired"].map((tab, i) => (
            <button key={tab} onClick={() => setActiveTab(i)}
              className={`pb-3 text-sm font-semibold border-b-2 transition ${activeTab === i ? "border-blue-600 text-blue-700" : "border-transparent text-gray-400 hover:text-gray-600"}`}>
              {tab}
            </button>
          ))}
        </div>

        <div className="overflow-y-auto" style={{ maxHeight: "calc(85vh - 190px)" }}>
          {filteredLinks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-14 h-14 rounded-2xl mb-3 flex items-center justify-center bg-gray-100">
                <Link2 size={24} className="text-gray-400" />
              </div>
              <div className="text-sm font-semibold text-gray-700 mb-1">No drive links yet</div>
              <div className="text-xs text-gray-500">Create your first campus drive to generate a link</div>
            </div>
          ) : filteredLinks.map(link => (
            <div key={link.id} className="px-6 py-4 border-b border-gray-50 hover:bg-gray-50 transition">
              <div className="flex items-center gap-3 mb-1">
                {link.logo ? (
                  <img src={link.logo} alt="Logo" className="w-9 h-9 rounded-xl object-contain bg-gray-100 p-1 flex-shrink-0" />
                ) : (
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                    {link.avatar}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-gray-900 text-sm">{link.company}</span>
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${link.status === "Active" ? "bg-green-500" : "bg-red-400"}`} />
                    <span className={`text-xs font-medium ${link.status === "Active" ? "text-green-600" : "text-red-500"}`}>{link.status}</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">{link.role} · {link.createdOn}</div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button onClick={() => handleCopy(link.url, link.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition ${copiedId === link.id ? "bg-green-100 text-green-700" : "bg-gray-100 hover:bg-gray-200 text-gray-700"}`}>
                    {copiedId === link.id ? <Check size={12} /> : <Copy size={12} />}
                    {copiedId === link.id ? "Copied!" : "Copy Link"}
                  </button>
                  <button onClick={() => { onViewDrive(link.originalDrive); onClose(); }}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 text-white transition"
                    style={{ background: "linear-gradient(135deg,#2563eb,#9333ea)" }}>
                    <ExternalLink size={12} /> Review
                  </button>
                </div>
              </div>
              <div className="ml-12 text-[11px] text-gray-400 font-mono truncate">{link.url}</div>
              <div className="ml-12 mt-0.5 text-[11px] text-gray-500">
                <span className="font-semibold text-blue-600">{link.responses}</span> responses
                {link.responseDeadline && <span className="ml-2 text-gray-400">· Deadline: {link.responseDeadline}</span>}
              </div>
            </div>
          ))}
        </div>

        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
          <span className="text-xs text-gray-400">Showing {filteredLinks.length} of {allLinks.length} links</span>
          <button onClick={onClose} className="px-4 py-2 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition">Close</button>
        </div>
      </div>
    </div>
  );
}

// ─── College Detail Modal ─────────────────────────────────────────────────────

function CollegeDetailModal({
  row, onClose, onUpdateStatus,
}: {
  row: CollegeResponse;
  onClose: () => void;
  onUpdateStatus: (id: string, updates: Partial<Pick<CollegeResponse, "responseStatus" | "driveStage" | "rating">>) => void;
}) {
  const s = STATUS_CONFIG[row.responseStatus];
  const stageConf = DRIVE_STAGE_CONFIG[row.driveStage];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.45)" }} onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="relative px-6 pt-5 pb-6" style={{ background: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)" }}>
          <button onClick={onClose} className="absolute top-4 right-4 w-7 h-7 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-all">
            <X size={14} className="text-white" />
          </button>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl border-4 border-white shadow-lg flex items-center justify-center bg-white text-2xl font-bold shrink-0"
              style={{ color: `hsl(${row.collegeName.charCodeAt(0) * 7 % 360}, 60%, 45%)` }}>
              {row.collegeName.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="text-white font-bold text-2xl leading-tight truncate drop-shadow">{row.collegeName}</div>
              <div className="flex items-center gap-1.5 text-white/85 text-xs mt-1.5">
                <MapPin size={11} /> {row.city}, {row.state}
                {row.naacGrade && <span className="px-1.5 py-0.5 rounded bg-white/20 text-white text-[10px] font-medium ml-1">NAAC {row.naacGrade}</span>}
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 pb-6 pt-5">
          <div className="flex items-center gap-2 mb-5">
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium" style={{ background: s.bg, color: s.color }}>
              {s.icon} {row.responseStatus}
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-medium" style={{ background: stageConf.bg, color: stageConf.color }}>
              {row.driveStage}
            </span>
            <div className="ml-auto flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={13} fill={i < row.rating ? "#f59e0b" : "none"} stroke="#f59e0b" />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            {[
              { label: "City", value: row.city },
              { label: "State", value: row.state },
              { label: "Eligible Students", value: row.eligibleStudentsCount?.toString() || "—" },
              { label: "TPO Name", value: row.tpoName },
              { label: "Designation", value: row.designation || "—" },
              { label: "WhatsApp", value: row.whatsappAvailable ? "Yes" : "No" },
            ].map(({ label, value }) => (
              <div key={label} className="bg-gray-50 rounded-xl p-3 border border-gray-200">
                <div className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide mb-1">{label}</div>
                <div className="text-sm font-bold text-gray-900">{value}</div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border-2 overflow-hidden mb-5" style={{ borderColor: "#0d9488" }}>
            <div className="px-4 py-2 flex items-center gap-2" style={{ background: "#0d9488" }}>
              <Users size={13} className="text-white" />
              <span className="text-white text-xs font-semibold tracking-wide uppercase">TPO Contact Details</span>
            </div>
            <div className="grid grid-cols-3 divide-x divide-teal-200 bg-teal-50">
              {[
                { icon: <Users size={13} />, label: "Name", value: row.tpoName },
                { icon: <Mail size={13} />, label: "Email", value: row.tpoEmail },
                { icon: <Phone size={13} />, label: "Phone", value: row.tpoPhone },
              ].map(({ icon, label, value }) => (
                <div key={label} className="px-4 py-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase mb-1" style={{ color: "#0d9488" }}>
                    <span style={{ color: "#0d9488" }}>{icon}</span>{label}
                  </div>
                  <div className="text-xs font-semibold text-teal-900">{value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2">
            <a href={`mailto:${row.tpoEmail}`}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-teal-300 text-teal-700 bg-teal-50 text-xs font-semibold hover:bg-teal-100 transition-all">
              <Mail size={13} /> Send Email
            </a>
            <a href={`tel:${row.tpoPhone}`}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-white text-xs font-semibold hover:opacity-90 transition-all"
              style={{ background: "#2563eb" }}>
              <Phone size={13} /> Call TPO
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Drive Link Responses Page ────────────────────────────────────────────────

interface DriveResponsesPageProps {
  onCreateDrive: () => void;
  createdDrives: CreatedDriveLink[];
  allResponses: Record<string, CollegeResponse[]>;
  onUpdateResponse: (driveId: string, responseId: string, updates: Partial<CollegeResponse>) => void;
  initialDriveId?: string;
}

function DriveResponsesPage({ onCreateDrive, createdDrives, allResponses, onUpdateResponse, initialDriveId }: DriveResponsesPageProps) {
  const [selectedDriveId, setSelectedDriveId] = useState<string | null>(
    initialDriveId ?? (createdDrives[0]?.id ?? null)
  );
  const [activeTab, setActiveTab] = useState<"All" | ResponseStatus>("All");
  const [driveStageFilter, setDriveStageFilter] = useState<DriveStage | "All Statuses">("All Statuses");
  const [stageDropdownOpen, setStageDropdownOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [driveDropdown, setDriveDropdown] = useState(false);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [detailRow, setDetailRow] = useState<CollegeResponse | null>(null);

  const selectedDrive = createdDrives.find(d => d.id === selectedDriveId) ?? null;
  const responses = selectedDriveId ? (allResponses[selectedDriveId] ?? []) : [];

  const filtered = useMemo(() => responses.filter(r => {
    const matchTab = activeTab === "All" || r.responseStatus === activeTab;
    const matchStage = driveStageFilter === "All Statuses" || r.driveStage === driveStageFilter;
    const matchSearch =
      r.collegeName.toLowerCase().includes(search.toLowerCase()) ||
      r.tpoName.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchStage && matchSearch;
  }), [responses, activeTab, driveStageFilter, search]);

  const counts = useMemo(() => ({
    total: responses.length,
    confirmed: responses.filter(r => r.responseStatus === "Confirmed").length,
    shortlisted: responses.filter(r => r.responseStatus === "Shortlisted").length,
    pending: responses.filter(r => r.responseStatus === "Pending").length,
  }), [responses]);

  const handleUpdateStatus = (id: string, updates: Partial<Pick<CollegeResponse, "responseStatus" | "driveStage" | "rating">>) => {
    if (selectedDriveId) onUpdateResponse(selectedDriveId, id, updates);
    if (detailRow?.id === id) setDetailRow(prev => prev ? { ...prev, ...updates } : prev);
  };

  return (
    <div className="px-10 py-5 space-y-5">
      {detailRow && <CollegeDetailModal row={detailRow} onClose={() => setDetailRow(null)} onUpdateStatus={handleUpdateStatus} />}

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            {selectedDrive ? selectedDrive.driveName : "Drive Responses"}
            <span className="italic font-light text-2xl text-gray-500"> {selectedDrive?.requirements?.[0]?.yearOfPassing?.[0] || "2026"}</span>
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            All India · {selectedDrive?.requirements?.length || 0} Requirement{(selectedDrive?.requirements?.length || 0) !== 1 ? "s" : ""} · Deadline {selectedDrive?.responseDeadline || "—"}
          </p>
        </div>
        <button onClick={onCreateDrive}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold shadow-lg hover:opacity-90 transition-all"
          style={{ background: "linear-gradient(135deg,#2563eb,#4f46e5)" }}>
          <Plus size={15} /> New Drive Link
        </button>
      </div>

      {/* Drive selector */}
      <div className="relative">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">VIEW BY:</span>
          <div className="relative">
            <button onClick={() => setDriveDropdown(!driveDropdown)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border-2 text-xs font-semibold transition-all"
              style={{ borderColor: "#2563eb", color: "#2563eb", background: "#eff6ff" }}>
              {selectedDrive ? selectedDrive.driveName.slice(0, 25) : "Select Drive"}
              <ChevronDown size={12} className={driveDropdown ? "rotate-180 transition-transform" : "transition-transform"} />
            </button>
            {driveDropdown && (
              <div className="absolute top-full left-0 mt-1 bg-white rounded-xl border border-gray-200 shadow-lg z-20 w-96 max-h-64 overflow-y-auto">
                {createdDrives.length === 0 ? (
                  <div className="px-4 py-3 text-xs text-gray-500">No drives created yet</div>
                ) : createdDrives.map(d => (
                  <button key={d.id} onClick={() => { setSelectedDriveId(d.id); setDriveDropdown(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-all first:rounded-t-xl last:rounded-b-xl ${selectedDriveId === d.id ? "bg-blue-50" : ""}`}>
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#dbeafe" }}>
                      <Target size={13} style={{ color: "#2563eb" }} />
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-medium text-gray-900">{d.driveName}</div>
                      <div className="text-[11px] text-gray-500">{d.role} · {d.driveMode}</div>
                    </div>
                    {selectedDriveId === d.id && <Check size={14} className="ml-auto" style={{ color: "#2563eb" }} />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Responses", value: counts.total, icon: Inbox, color: "#2563eb", borderColor: "#2563eb", bg: "#dbeafe", spark: KPI_SPARKLINES.total, subLabel: "colleges responded" },
          { label: "Strong Matches", value: counts.shortlisted, icon: Star, color: "#16a34a", borderColor: "#16a34a", bg: "#dcfce7", spark: KPI_SPARKLINES.shortlisted, subLabel: "score 80+" },
          { label: "This Week", value: counts.confirmed, icon: CheckCircle2, color: "#d97706", borderColor: "#d97706", bg: "#fef3c7", spark: KPI_SPARKLINES.confirmed, subLabel: "new responses" },
          { label: "Drives Confirmed", value: counts.pending, icon: Clock, color: "#6b7280", borderColor: "#6b7280", bg: "#f3f4f6", spark: KPI_SPARKLINES.pending, subLabel: "awaiting" },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden" style={{ borderTopWidth: 3, borderTopColor: stat.borderColor }}>
            <div className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: stat.bg }}>
                  <stat.icon size={18} style={{ color: stat.color }} />
                </div>
                <div className="w-20 h-8">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={stat.spark}>
                      <Line type="monotone" dataKey="v" stroke={stat.color} strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-0.5">{stat.value}</div>
              <div className="text-xs text-gray-500">{stat.subLabel}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-[1fr_280px] gap-4">
        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-sm font-semibold text-gray-900">Response Activity</div>
              <div className="text-xs text-gray-500">Colleges responding over time</div>
            </div>
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-green-50 text-green-600 text-xs font-medium">
              <TrendingUp size={12} /> +31% this week
            </div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={CHART_DATA} barSize={24}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 12 }} cursor={{ fill: "#eff6ff" }} />
              <Bar dataKey="responses" fill="#2563eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
          <div className="text-sm font-semibold text-gray-900 mb-1">Branch Distribution</div>
          <div className="text-xs text-gray-500 mb-3">Eligible students by branch</div>
          <ResponsiveContainer width="100%" height={120}>
            <PieChart>
              <Pie data={BRANCH_DATA} cx="50%" cy="50%" innerRadius={35} outerRadius={58} dataKey="value" paddingAngle={2}>
                {BRANCH_DATA.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1 mt-1">
            {BRANCH_DATA.map((b, i) => (
              <div key={b.name} className="flex items-center justify-between text-[10px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: PIE_COLORS[i] }} />
                  <span className="text-gray-500">{b.name}</span>
                </div>
                <span className="font-semibold text-gray-900">{b.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-5 pt-5 pb-3 border-b border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold text-gray-900">College Responses</div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search colleges..."
                  className="pl-8 pr-3 py-1.5 rounded-lg border border-gray-200 text-xs bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200 w-44" />
              </div>
              <div className="relative">
                <button onClick={() => setStageDropdownOpen(!stageDropdownOpen)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all"
                  style={driveStageFilter !== "All Statuses"
                    ? { borderColor: "#2563eb", background: "#dbeafe", color: "#2563eb" }
                    : { borderColor: "#e5e7eb", color: "#6b7280" }}>
                  {driveStageFilter} <ChevronDown size={11} className={stageDropdownOpen ? "rotate-180" : ""} />
                </button>
                {stageDropdownOpen && (
                  <div className="absolute top-full right-0 mt-1 bg-white rounded-xl border border-gray-200 shadow-xl z-30 w-48 py-1 overflow-hidden">
                    <button onClick={() => { setDriveStageFilter("All Statuses"); setStageDropdownOpen(false); }}
                      className={`w-full text-left px-4 py-2 text-xs hover:bg-gray-50 ${driveStageFilter === "All Statuses" ? "font-semibold" : ""}`}>
                      All Statuses
                    </button>
                    {DRIVE_STAGES.map(stage => (
                      <button key={stage} onClick={() => { setDriveStageFilter(stage); setStageDropdownOpen(false); }}
                        className={`w-full flex items-center justify-between px-4 py-2 text-xs hover:bg-gray-50 ${driveStageFilter === stage ? "font-semibold" : ""}`}>
                        <span>{stage}</span>
                        <span className="w-2 h-2 rounded-full" style={{ background: DRIVE_STAGE_CONFIG[stage].color }} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-gray-500 hover:border-blue-300 hover:text-blue-600 transition-all">
                <Download size={12} /> Export All
              </button>
            </div>
          </div>
          <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
            {(["All", "Shortlisted", "Confirmed", "Pending", "Rejected", "Withdrawn"] as const).map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${activeTab === tab ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
                {tab}
              </button>
            ))}
          </div>
        </div>

        {!selectedDrive ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-14 h-14 rounded-2xl mb-3 flex items-center justify-center" style={{ background: "#dbeafe" }}>
              <Target size={24} style={{ color: "#2563eb" }} />
            </div>
            <div className="text-sm font-semibold text-gray-900 mb-1">Select a drive to view responses</div>
            <div className="text-xs text-gray-500">Create your first campus drive or select from existing drives</div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-14 h-14 rounded-2xl mb-3 flex items-center justify-center" style={{ background: "#dbeafe" }}>
              <Inbox size={24} style={{ color: "#2563eb" }} />
            </div>
            <div className="text-sm font-semibold text-gray-900 mb-1">No responses yet</div>
            <div className="text-xs text-gray-500">Share the drive link with TPOs to start collecting responses</div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50/60">
                  {["College", "TPO Contact", "Students", "Responded On", "Status", "Actions"].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(row => {
                  const s = STATUS_CONFIG[row.responseStatus];
                  const expanded = expandedRow === row.id;
                  return (
                    <>
                      <tr key={row.id} onClick={() => setExpandedRow(expanded ? null : row.id)}
                        className="border-b border-gray-200 hover:bg-blue-50/30 cursor-pointer transition-all">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 font-bold text-xs text-white"
                              style={{ background: `hsl(${row.collegeName.charCodeAt(0) * 7 % 360}, 60%, 55%)` }}>
                              {row.collegeName.slice(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 text-xs">{row.collegeName}</div>
                              <div className="flex items-center gap-1 text-[10px] text-gray-500 mt-0.5">
                                <MapPin size={9} /> {row.city}, {row.state}
                                {row.naacGrade && <span className="ml-1 px-1 py-0.5 rounded bg-gray-100 font-medium">NAAC {row.naacGrade}</span>}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="font-medium text-gray-900">{row.tpoName}</div>
                          <div className="text-[10px] text-gray-500 mt-0.5">{row.tpoEmail}</div>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="font-semibold text-gray-900">{row.eligibleStudentsCount || 0}</div>
                        </td>
                        <td className="px-5 py-3.5 text-gray-500">
                          {new Date(row.respondedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="flex items-center gap-1 w-fit px-2 py-1 rounded-full text-[11px] font-medium" style={{ background: s.bg, color: s.color }}>
                            {s.icon} {row.responseStatus}
                          </span>
                        </td>
                        <td className="px-5 py-3.5" onClick={e => e.stopPropagation()}>
                          <button onClick={() => setDetailRow(row)}
                            className="p-1.5 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="View Profile">
                            <ExternalLink size={13} />
                          </button>
                        </td>
                      </tr>
                      {expanded && (
                        <tr key={`${row.id}-exp`}>
                          <td colSpan={6} className="px-0 py-0">
                            <div className="border-b-2 border-teal-200" style={{ background: "linear-gradient(to right, #f0fdfa, #e6fffa)" }}>
                              <div className="flex items-center gap-2 px-5 py-2 border-b border-teal-100" style={{ background: "#0d9488" }}>
                                <Users size={11} className="text-white" />
                                <span className="text-white text-[10px] font-bold uppercase tracking-widest">Additional Details — {row.collegeName}</span>
                              </div>
                              <div className="px-5 py-4 grid grid-cols-5 gap-4 items-center">
                                <div>
                                  <div className="text-[10px] font-semibold uppercase tracking-wide mb-1" style={{ color: "#0d9488" }}>TPO Phone</div>
                                  <div className="text-xs font-semibold text-teal-900 flex items-center gap-1.5">
                                    <Phone size={11} style={{ color: "#0d9488" }} /> {row.tpoPhone}
                                  </div>
                                </div>
                                <div>
                                  <div className="text-[10px] font-semibold uppercase tracking-wide mb-1" style={{ color: "#0d9488" }}>Drive Stage</div>
                                  <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold"
                                    style={{ background: DRIVE_STAGE_CONFIG[row.driveStage].bg, color: DRIVE_STAGE_CONFIG[row.driveStage].color }}>
                                    {row.driveStage}
                                  </span>
                                </div>
                                <div>
                                  <div className="text-[10px] font-semibold uppercase tracking-wide mb-1" style={{ color: "#0d9488" }}>Rating</div>
                                  <div className="flex gap-0.5">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                      <button key={i} onClick={() => handleUpdateStatus(row.id, { rating: i + 1 })}>
                                        <Star size={13} fill={i < row.rating ? "#f59e0b" : "none"} stroke="#f59e0b" />
                                      </button>
                                    ))}
                                  </div>
                                </div>
                                <div className="flex items-center gap-2 col-span-2">
                                  {row.responseStatus === "Pending" && (
                                    <>
                                      <button onClick={() => handleUpdateStatus(row.id, { responseStatus: "Shortlisted" })}
                                        className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white" style={{ background: "#2563eb" }}>
                                        Shortlist
                                      </button>
                                      <button onClick={() => handleUpdateStatus(row.id, { responseStatus: "Rejected" })}
                                        className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-red-200 text-red-600 hover:bg-red-50">
                                        Reject
                                      </button>
                                    </>
                                  )}
                                  {row.responseStatus === "Shortlisted" && (
                                    <button onClick={() => handleUpdateStatus(row.id, { responseStatus: "Confirmed" })}
                                      className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white" style={{ background: "#16a34a" }}>
                                      Confirm
                                    </button>
                                  )}
                                  <button onClick={() => setDetailRow(row)}
                                    className="px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1 transition-all"
                                    style={{ borderColor: "#0d9488", color: "#0d9488" }}>
                                    <ExternalLink size={11} /> Full Profile
                                  </button>
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="px-5 py-3 border-t border-gray-200 flex items-center justify-between">
          <span className="text-xs text-gray-500">Showing {filtered.length} of {responses.length} colleges</span>
        </div>
      </div>
    </div>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────

function Sidebar({ activePage, setActivePage }: { activePage: Page; setActivePage: (v: Page) => void }) {
  const nav = [
    { section: "OVERVIEW", items: [{ id: "dashboard" as Page, icon: LayoutDashboard, label: "Dashboard" }] },
    {
      section: "TALENT SEARCH",
      items: [
        { id: "campus-drive" as Page, icon: Link2, label: "Campus Drive Link" },
        { id: "drive-responses" as Page, icon: FileText, label: "Drive Link Responses" },
        { id: "job-post" as Page, icon: Briefcase, label: "Job Post Link" },
        { id: "job-responses" as Page, icon: MessageSquare, label: "Job Post Responses" },
      ],
    },
    {
      section: "COLLEGE CONNECT",
      items: [
        { id: "outbound" as Page, icon: Building2, label: "College Outbound Links" },
        { id: "profiles" as Page, icon: Users, label: "College Profiles" },
        { id: "hiring-requests" as Page, icon: MessageSquare, label: "Hiring Requests" },
      ],
    },
  ];

  return (
    <aside className="w-60 flex-shrink-0 flex flex-col h-full relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #1e3a8a 0%, #1e3a8a 40%, #1e40af 100%)" }}>
      <div className="pointer-events-none absolute -top-20 -left-16 w-64 h-64 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, #2563eb 0%, transparent 70%)" }} />
      <div className="pointer-events-none absolute bottom-0 -right-10 w-56 h-56 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #9333ea 0%, transparent 70%)" }} />
      <div className="relative px-5 py-4 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/40 ring-1 ring-white/20"
            style={{ background: "linear-gradient(135deg, #2563eb 0%, #9333ea 100%)" }}>
            <Zap size={18} className="text-white drop-shadow" />
          </div>
          <div>
            <div className="text-white font-bold text-sm leading-tight tracking-tight">TPObridge</div>
            <div className="text-white/50 text-[10px]">Campus Placements Platform</div>
          </div>
        </div>
      </div>
      <nav className="relative flex-1 overflow-y-auto py-3 px-2">
        {nav.map(group => (
          <div key={group.section} className="mb-4">
            <div className="px-3 py-1 text-[10px] font-semibold tracking-widest text-white/40 uppercase mb-1">{group.section}</div>
            {group.items.map(item => {
              const active = activePage === item.id;
              return (
                <button key={item.id} onClick={() => setActivePage(item.id)}
                  className={`group w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all mb-0.5 relative ${active ? "text-white font-medium shadow-lg shadow-blue-900/40" : "text-white/55 hover:text-white hover:bg-white/5 hover:translate-x-0.5"}`}
                  style={active ? { background: "linear-gradient(90deg, #2563eb 0%, #3b82f6 100%)" } : {}}>
                  {active && <span className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r-full bg-white/80" />}
                  <item.icon size={15} className={active ? "" : "group-hover:scale-110 transition-transform"} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        ))}
      </nav>
      <div className="relative mx-3 mb-3 rounded-xl p-3 border border-white/10" style={{ background: "linear-gradient(135deg, rgba(108,92,231,0.25), rgba(236,72,153,0.15))" }}>
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-white/90 tracking-wider mb-1">
          <Star size={11} className="text-yellow-300" /> PRO TIP
        </div>
        <div className="text-[11px] text-white/70 leading-snug">Launch a drive in less than 2 min. Use templates from the Messages step.</div>
      </div>
      <div className="relative px-2 pb-4 border-t border-white/10 pt-3">
        <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 text-xs transition-all mb-1">
          <HelpCircle size={14} /> Need Help? Guides & FAQs
        </button>
        <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 text-xs transition-all">
          <LogOut size={14} /> Logout
        </button>
      </div>
    </aside>
  );
}

// ─── Top Header ───────────────────────────────────────────────────────────────

function Header() {
  return (
    <header className="h-14 flex items-center justify-between px-6 bg-white/80 backdrop-blur-xl border-b border-gray-200 relative z-10">
      <div className="flex items-center gap-3">
        <button className="text-gray-500 hover:text-gray-900 transition-colors">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <span className="font-semibold text-gray-900 text-sm">Recruiter Portal</span>
        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide text-white shadow-sm"
          style={{ background: "linear-gradient(90deg, #2563eb, #9333ea)" }}>EMPLOYER</span>
        <div className="hidden md:flex items-center gap-1.5 ml-2 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[11px] font-semibold">
          <Award size={12} /> Top 5% recruiter this month
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border border-green-200 shadow-sm"
          style={{ background: "linear-gradient(90deg,#dcfce7,#bbf7d0)", color: "#15803d" }}>
          <Check size={12} strokeWidth={3} /> KYC VERIFIED
        </div>
        <button className="relative p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors">
          <Bell size={16} />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
        </button>
        <div className="flex items-center gap-2 pl-3 border-l border-gray-200">
          <div className="text-right">
            <div className="text-xs font-semibold text-gray-900">New Recruiter</div>
            <div className="text-[10px] text-gray-500">recruiter@tpobridge.com</div>
          </div>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md ring-2 ring-white"
            style={{ background: "linear-gradient(135deg, #2563eb, #9333ea)" }}>R</div>
        </div>
      </div>
    </header>
  );
}

// ─── Step Progress Bar ────────────────────────────────────────────────────────

function StepBar({ step }: { step: Step }) {
  const steps = [
    { n: 1, label: "Drive Details" },
    { n: 2, label: "Requirements" },
    { n: 3, label: "Messages" },
    { n: 4, label: "Preview & Launch" },
  ];
  return (
    <div className="flex items-center w-full bg-white rounded-xl border border-gray-200 px-6 py-3 shadow-sm">
      {steps.map((s, i) => {
        const done = step > s.n;
        const active = step === s.n;
        return (
          <div key={s.n} className="flex items-center flex-1 last:flex-none">
            <div className="flex items-center gap-2">
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 border-2 transition-all ${done ? "border-green-500 bg-green-500 text-white" : active ? "text-white border-transparent" : "border-gray-300 bg-white text-gray-400"}`}
                style={active ? { background: "#2563eb", borderColor: "#2563eb" } : {}}
              >
                {done ? <Check size={11} strokeWidth={3} /> : s.n}
              </span>
              <span className={`text-sm whitespace-nowrap ${done ? "text-green-600 font-medium" : active ? "text-gray-900 font-semibold" : "text-gray-400 font-medium"}`}>
                {s.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className="flex-1 h-px mx-3 min-w-[20px]" style={{ background: done ? "#22c55e" : "#e5e7eb" }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Step 1: Drive Details ────────────────────────────────────────────────────

function Step1({ drive, setDrive, submitted }: { drive: DriveDetails; setDrive: (d: DriveDetails) => void; submitted?: boolean }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const update = (key: keyof DriveDetails, val: string | null) => setDrive({ ...drive, [key]: val });
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => update("logo", reader.result as string);
    reader.readAsDataURL(file);
  };
  const err = (field: string) => submitted && !field ? (
    <p className="text-[11px] text-red-500 font-medium mt-1 flex items-center gap-1"><AlertCircle size={11} /> This field is required</p>
  ) : null;

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: "#2563eb" }}><Building2 size={12} /></div>
          <h3 className="font-semibold text-gray-900">Company & Drive Information</h3>
        </div>
        <div className="grid grid-cols-[160px_1fr] gap-5">
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">Company Logo</label>
            <div onClick={() => fileRef.current?.click()}
              className="w-full h-[100px] border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 transition-all bg-gray-50">
              {drive.logo ? (
                <img src={drive.logo} className="w-full h-full object-contain rounded-xl p-2" alt="logo" />
              ) : (
                <>
                  <div className="w-7 h-7 rounded-full flex items-center justify-center mb-1" style={{ background: "#dbeafe" }}>
                    <Upload size={13} style={{ color: "#2563eb" }} />
                  </div>
                  <span className="text-[10px] text-gray-500 text-center leading-relaxed">Upload Logo<br />PNG / JPG · Square</span>
                </>
              )}
            </div>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
          </div>
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">Company Name</label>
<input value={drive.companyName} onChange={e => update("companyName", e.target.value)} placeholder="Enter company name"
                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">Drive Name <span className="text-red-500">*</span></label>
              <input value={drive.driveName} onChange={e => update("driveName", e.target.value)} placeholder="Enter drive name"
                className={`w-full px-3 py-2.5 rounded-lg border bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 ${submitted && !drive.driveName ? "border-red-400" : "border-gray-200"}`} />
              {err(drive.driveName)}
            </div>
          </div>
        </div>
        <div className="mt-5">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1">Company Description</label>
          <textarea value={drive.companyDescription} onChange={e => update("companyDescription", e.target.value)} rows={3}
            placeholder="Enter company description"
            className="w-full px-3 py-2.5 rounded-lg border border-gray-200 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none" />
        </div>
      </div>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: "#2563eb" }}><MapPin size={12} /></div>
          <h3 className="font-semibold text-gray-900">Location & Mode</h3>
        </div>
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">Drive Mode <span className="text-red-500">*</span></label>
        <div className="flex flex-wrap gap-3 mb-4">
          {(["On-campus", "Virtual", "Hybrid"] as DriveMode[]).map(m => (
            <button key={m} onClick={() => update("driveMode", m)}
              className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${drive.driveMode === m ? "text-white shadow-md" : "bg-white border border-gray-200 text-gray-500 hover:border-blue-300"}`}
              style={drive.driveMode === m ? { background: "#2563eb" } : {}}>
              {m}
            </button>
          ))}
        </div>
        {submitted && !drive.driveMode && <p className="text-[11px] text-red-500 font-medium mb-3 flex items-center gap-1"><AlertCircle size={11} /> Please select a drive mode</p>}
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">Response Deadline <span className="text-red-500">*</span></label>
        <div className="w-52">
          <input type="date" value={drive.responseDeadline} onChange={e => update("responseDeadline", e.target.value)}
            className={`w-full px-3 py-2.5 rounded-lg border bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300 ${submitted && !drive.responseDeadline ? "border-red-400" : "border-gray-200"}`} />
          {submitted && !drive.responseDeadline
            ? <p className="text-[11px] text-red-500 font-medium mt-1 flex items-center gap-1"><AlertCircle size={11} /> Please set a response deadline</p>
            : <p className="text-[10px] text-gray-500 mt-1">TPO responses will stop being accepted after this date.</p>}
        </div>
      </div>
    </div>
  );
}

// ─── Step 2: Requirements ─────────────────────────────────────────────────────

function Step2({ requirements, setRequirements, submitted }: { requirements: Requirement[]; setRequirements: (r: Requirement[]) => void; submitted?: boolean }) {
  const [activeReq, setActiveReq] = useState(0);
  const updateReq = (idx: number, patch: Partial<Requirement>) =>
    setRequirements(requirements.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
  const toggle = (idx: number, field: "yearOfPassing" | "eligibleBranches" | "degreeTypes", val: string) => {
    const arr = requirements[idx][field];
    updateReq(idx, { [field]: arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val] });
  };
  const req = requirements[activeReq] || requirements[0];
  const errMsg = (show: boolean, msg: string) => show ? (
    <p className="text-[11px] text-red-500 font-medium mt-1 flex items-center gap-1"><AlertCircle size={11} /> {msg}</p>
  ) : null;
  const ctcLabel = req.employmentType === "Internship" ? "Stipend" : "CTC";

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 flex-wrap">
        {requirements.map((r, i) => (
          <button key={r.id} onClick={() => setActiveReq(i)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all border ${activeReq === i ? "border-blue-300 bg-blue-50 text-blue-700" : "border-gray-200 bg-white text-gray-500 hover:border-blue-200"}`}>
            Requirement #{i + 1}
            {r.roleTitle && <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold" style={{ background: "#dbeafe", color: "#2563eb" }}>{r.roleTitle}</span>}
          </button>
        ))}
        <button onClick={() => { setRequirements([...requirements, defaultRequirement()]); setActiveReq(requirements.length); }}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm border border-dashed border-gray-200 text-gray-500 hover:border-blue-400 hover:text-blue-600 transition-all">
          <Plus size={13} /> Add Role
        </button>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs" style={{ background: "#2563eb" }}><Briefcase size={12} /></div>
          <h3 className="font-semibold">Role Details</h3>
        </div>
        <div className="grid grid-cols-2 gap-5 mb-5">
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">Role / Job Title <span className="text-red-500">*</span></label>
            <input value={req.roleTitle} onChange={e => updateReq(activeReq, { roleTitle: e.target.value })} placeholder="e.g. Software Engineer"
              className={`w-full px-3 py-2.5 rounded-lg border bg-white text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 ${submitted && !req.roleTitle ? "border-red-400" : "border-gray-200"}`} />
            {errMsg(!!(submitted && !req.roleTitle), "Role title is required")}
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">Employment Type <span className="text-red-500">*</span></label>
            <div className="flex gap-2">
              {(["Full-time", "Part-time", "Internship"] as EmploymentType[]).map(t => (
                <button key={t} onClick={() => updateReq(activeReq, { employmentType: t })}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all border ${req.employmentType === t ? "text-white border-transparent" : "border-gray-200 text-gray-500 hover:border-blue-300"}`}
                  style={req.employmentType === t ? { background: "#2563eb" } : {}}>{t}</button>
              ))}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-5">
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">{ctcLabel}</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-500 font-medium">₹</span>
              <input type="number" inputMode="numeric" min="1" step="1" value={req.ctcStipend}
                onChange={e => updateReq(activeReq, { ctcStipend: e.target.value })} placeholder={req.employmentType === "Internship" ? "e.g. 15000" : "e.g. 6"}
                className="w-full pl-7 pr-20 py-2.5 rounded-lg border border-gray-200 bg-white text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300" />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500 font-medium">{req.employmentType === "Internship" ? "Monthly" : "LPA"}</span>
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">Candidates Needed</label>
            <input type="number" inputMode="numeric" min="1" value={req.candidatesNeeded}
              onChange={e => updateReq(activeReq, { candidatesNeeded: e.target.value.replace(/[^0-9]/g, "") })} placeholder="e.g. 50"
              className="w-full px-3 py-2.5 rounded-lg border border-gray-200 bg-white text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs" style={{ background: "#2563eb" }}><Users size={12} /></div>
          <h3 className="font-semibold">Eligibility Criteria</h3>
        </div>
        <div className="mb-5">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">Year of Passing <span className="text-red-400">*</span></label>
          <div className="flex flex-wrap gap-2">
            {PASSING_YEARS.map(y => (
              <button key={y} onClick={() => toggle(activeReq, "yearOfPassing", y)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${req.yearOfPassing.includes(y) ? "text-white border-transparent" : "border-gray-200 text-gray-500 hover:border-blue-300"}`}
                style={req.yearOfPassing.includes(y) ? { background: "#2563eb" } : {}}>{y}</button>
            ))}
          </div>
          {errMsg(!!(submitted && req.yearOfPassing.length === 0), "Select at least one year of passing")}
        </div>
        <div className="mb-5">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">Eligible Branches <span className="text-red-500">*</span></label>
          <div className="flex flex-wrap gap-2">
            {req.eligibleBranches.map(b => (
              <span key={b} className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border border-blue-200" style={{ background: "#dbeafe", color: "#2563eb" }}>
                {b}<button onClick={() => toggle(activeReq, "eligibleBranches", b)}><X size={10} strokeWidth={3} /></button>
              </span>
            ))}
            <div className="relative group">
              <button className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs border-dashed border border-gray-200 text-gray-500 hover:border-blue-400"><Plus size={11} /> Add Branches</button>
              <div className="absolute top-full left-0 mt-1 bg-white rounded-lg border border-gray-200 shadow-lg p-2 z-10 hidden group-focus-within:block">
                {ALL_BRANCHES.filter(b => !req.eligibleBranches.includes(b)).map(b => (
                  <button key={b} onClick={() => toggle(activeReq, "eligibleBranches", b)} className="block w-full text-left px-3 py-1 text-xs hover:bg-gray-50 rounded">{b}</button>
                ))}
              </div>
            </div>
          </div>
          {errMsg(!!(submitted && req.eligibleBranches.length === 0), "Select at least one eligible branch")}
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">Degree Type <span className="text-red-500">*</span></label>
          <div className="flex flex-wrap gap-2">
            {req.degreeTypes.map(d => (
              <span key={d} className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border border-blue-200" style={{ background: "#dbeafe", color: "#2563eb" }}>
                {d}<button onClick={() => toggle(activeReq, "degreeTypes", d)}><X size={10} strokeWidth={3} /></button>
              </span>
            ))}
            <div className="relative group">
              <button className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs border-dashed border border-gray-200 text-gray-500 hover:border-blue-400"><Plus size={11} /> Add Degree</button>
              <div className="absolute top-full left-0 mt-1 bg-white rounded-lg border border-gray-200 shadow-lg p-2 z-10 hidden group-focus-within:block">
                {ALL_DEGREES.filter(d => !req.degreeTypes.includes(d)).map(d => (
                  <button key={d} onClick={() => toggle(activeReq, "degreeTypes", d)} className="block w-full text-left px-3 py-1 text-xs hover:bg-gray-50 rounded">{d}</button>
                ))}
              </div>
            </div>
          </div>
          {errMsg(!!(submitted && req.degreeTypes.length === 0), "Select at least one degree type")}
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs" style={{ background: "#2563eb" }}><FileText size={12} /></div>
          <h3 className="font-semibold">Academic Requirements</h3>
        </div>
        <div className="grid grid-cols-3 gap-4 mb-4">
          {[{ label: "Min CGPA", field: "minCGPA" as const }, { label: "Backlogs", field: "backlogs" as const }, { label: "Year Gap Policy", field: "yearGapPolicy" as const }].map(({ label, field }) => (
            <div key={field}>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">{label}</label>
              <select value={req[field]} onChange={e => updateReq(activeReq, { [field]: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300">
                {["No bar", "Allowed", "Not Allowed", "6.0", "6.5", "7.0", "7.5", "8.0"].map(opt => <option key={opt}>{opt}</option>)}
              </select>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-4">
          {[{ label: "Min 10th %", field: "min10th" as const }, { label: "Min 12th %", field: "min12th" as const }, { label: "Min Diploma %", field: "minDiploma" as const }].map(({ label, field }) => (
            <div key={field}>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">{label}</label>
              <select value={req[field]} onChange={e => updateReq(activeReq, { [field]: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300">
                {["No bar", "50%", "55%", "60%", "65%", "70%", "75%", "80%"].map(opt => <option key={opt}>{opt}</option>)}
              </select>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs" style={{ background: "#2563eb" }}><FileText size={12} /></div>
          <h3 className="font-semibold">Additional Details</h3>
        </div>
        <div className="grid grid-cols-2 gap-5">
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">Job Description</label>
            <textarea value={req.jobDescription} onChange={e => updateReq(activeReq, { jobDescription: e.target.value })}
              placeholder="Brief role description..." rows={3}
              className="w-full px-3 py-2.5 rounded-lg border border-gray-200 bg-white text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none" />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-2">Upload JD File</label>
            <label className="w-full h-[88px] border-2 border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 transition-all bg-gray-50">
              <Upload size={14} style={{ color: "#2563eb" }} />
              <span className="text-xs mt-1" style={{ color: "#2563eb" }}>{req.jdFileName ? req.jdFileName : "Choose file or drag and drop"}</span>
              <span className="text-[10px] text-gray-500 mt-0.5">Max size 10 MB</span>
              <input type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={e => updateReq(activeReq, { jdFileName: e.target.files?.[0]?.name || null })} />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Step 3: Messages ─────────────────────────────────────────────────────────

type MessageKey = "preForm" | "postSubmission" | "whatNext";
interface Messages { preForm: string; postSubmission: string; whatNext: string; }

function Step3({ messages, setMessages, drive, req }: { messages: Messages; setMessages: (m: Messages) => void; drive: DriveDetails; req: Requirement }) {
  const [editingMsg, setEditingMsg] = useState<MessageKey | null>(null);
  const [previewMsg, setPreviewMsg] = useState<MessageKey | null>(null);

  const defaults: Record<MessageKey, string> = {
    preForm: `Dear <College Name>,\n\nWe are excited to announce our hiring drive for ${req.roleTitle || "Software Engineer"}. We are looking for talented students from your esteemed institution to join ${drive.companyName || "our company"}.\n\nPlease fill out the interest form below.`,
    postSubmission: `Thank you, <TPO Name>!\n\nWe've received your submission for ${drive.driveName || "our drive"}. Our team will review it within 48 hours.`,
    whatNext: `Our team will review all responses by ${drive.responseDeadline || "the deadline"}.\n\nShortlisted colleges will receive an email with drive dates.\n\nFor queries: support@tpobridge.com`,
  };
  const getValue = (key: MessageKey) => messages[key] || defaults[key];

  const TOKENS = ["{{college_name}}", "{{tpo_name}}", "{{drive_name}}", "{{response_deadline}}", "{{company_name}}"];

  const insertToken = (key: MessageKey, token: string) =>
    setMessages({ ...messages, [key]: getValue(key) + " " + token });

  const msgDefs: { key: MessageKey; label: string; subtitle: string; icon: React.ReactNode; accent: string; accentBg: string; step: string }[] = [
    {
      key: "preForm",
      label: "Introduction",
      subtitle: "Shown before TPO fills the form",
      icon: <Mail size={16} />,
      accent: "#2563eb",
      accentBg: "#dbeafe",
      step: "01",
    },
    {
      key: "postSubmission",
      label: "Confirmation",
      subtitle: "Shown after TPO submits the form",
      icon: <CheckCircle2 size={16} />,
      accent: "#059669",
      accentBg: "#d1fae5",
      step: "02",
    },
    {
      key: "whatNext",
      label: "What Happens Next",
      subtitle: "Sets expectations for next steps",
      icon: <Zap size={16} />,
      accent: "#7c3aed",
      accentBg: "#ede9fe",
      step: "03",
    },
  ];

  return (
    <div className="space-y-5">

      {/* Journey bar */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm px-6 py-4">
        <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4">Message journey</div>
        <div className="flex items-center gap-0">
          {[
            { label: "TPO opens link", sub: "Intro message shown", color: "#2563eb", bg: "#dbeafe" },
            { label: "Fills the form", sub: "Standard fields", color: "#6b7280", bg: "#f3f4f6" },
            { label: "Submits response", sub: "Confirmation shown", color: "#059669", bg: "#d1fae5" },
            { label: "Awaits next steps", sub: "What-next message", color: "#7c3aed", bg: "#ede9fe" },
          ].map((s, i, arr) => (
            <div key={i} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: s.bg, color: s.color }}>
                  {i + 1}
                </div>
                <div className="text-center">
                  <div className="text-[11px] font-semibold text-gray-800">{s.label}</div>
                  <div className="text-[10px] text-gray-400">{s.sub}</div>
                </div>
              </div>
              {i < arr.length - 1 && (
                <div className="flex-1 h-px mx-3 border-t-2 border-dashed border-gray-200 mb-5" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Message cards */}
      <div className="space-y-4">
        {msgDefs.map((msg) => {
          const isEditing = editingMsg === msg.key;
          const isPreviewing = previewMsg === msg.key;
          const charCount = getValue(msg.key).length;

          return (
            <div key={msg.key} className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">

              {/* Card header */}
              <div className="flex items-center gap-4 px-6 py-4 border-b border-gray-100"
                style={{ background: `linear-gradient(to right, ${msg.accentBg}55, #ffffff)` }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: msg.accentBg }}>
                  <span style={{ color: msg.accent }}>{msg.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold tracking-widest uppercase"
                      style={{ color: msg.accent }}>Step {msg.step}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-300" />
                    <span className="text-sm font-bold text-gray-900">{msg.label}</span>
                  </div>
                  <div className="text-[11px] text-gray-500 mt-0.5">{msg.subtitle}</div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => { setPreviewMsg(isPreviewing ? null : msg.key); setEditingMsg(null); }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${isPreviewing ? "border-transparent text-white" : "border-gray-200 text-gray-500 hover:border-gray-300 hover:text-gray-700"}`}
                    style={isPreviewing ? { background: msg.accent } : {}}>
                    <Eye size={12} /> Preview
                  </button>
                  <button
                    onClick={() => { setEditingMsg(isEditing ? null : msg.key); setPreviewMsg(null); }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${isEditing ? "border-transparent text-white" : "border-gray-200 text-gray-500 hover:border-gray-300 hover:text-gray-700"}`}
                    style={isEditing ? { background: msg.accent } : {}}>
                    <Edit3 size={12} /> {isEditing ? "Done" : "Edit"}
                  </button>
                </div>
              </div>

              {/* Card body */}
              <div className="px-6 py-5">
                {isPreviewing ? (
                  /* ── Preview: mock email bubble ── */
                  <div className="rounded-xl border border-gray-100 overflow-hidden"
                    style={{ background: "#f8fafc" }}>
                    <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 bg-white">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
                        style={{ background: msg.accent }}>
                        {(drive.companyName || "C").charAt(0)}
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-gray-900">{drive.companyName || "Your Company"}</div>
                        <div className="text-[10px] text-gray-400">via TPOBridge · {msg.label}</div>
                      </div>
                      <div className="ml-auto">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold text-white"
                          style={{ background: msg.accent }}>LIVE PREVIEW</span>
                      </div>
                    </div>
                    <div className="px-5 py-4">
                      <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                        {getValue(msg.key)
                          .replace(/{{college_name}}/g, "IIT Bombay")
                          .replace(/{{tpo_name}}/g, "Dr. Sharma")
                          .replace(/{{drive_name}}/g, drive.driveName || "Campus Drive 2026")
                          .replace(/{{response_deadline}}/g, drive.responseDeadline || "Dec 31, 2026")
                          .replace(/{{company_name}}/g, drive.companyName || "Your Company")}
                      </p>
                    </div>
                    <div className="px-5 py-2 border-t border-gray-100 text-[10px] text-gray-400 bg-white">
                      Tokens replaced with sample values for preview
                    </div>
                  </div>
                ) : isEditing ? (
                  /* ── Edit mode ── */
                  <div className="space-y-4">
                    <textarea
                      value={getValue(msg.key)}
                      onChange={e => setMessages({ ...messages, [msg.key]: e.target.value })}
onKeyDown={e => {
                        e.stopPropagation();
                        if ((e.ctrlKey || e.metaKey) && e.key === 'a') {
                          e.currentTarget.select();
                        }
                        if (e.key === 'Backspace' || e.key === 'Delete') {
                          const el = e.currentTarget;
                          if (el.selectionStart === 0 && el.selectionEnd === el.value.length) {
                            e.preventDefault();
                            setMessages({ ...messages, [msg.key]: '' });
                          }
                        }
                      }}
                      rows={6}
                      className="w-full px-4 py-3 rounded-xl border bg-gray-50 text-sm text-gray-800 leading-relaxed focus:outline-none focus:ring-2 resize-none transition"
                      style={{
                        borderColor: `${msg.accent}55`,
                        focusRingColor: msg.accent,
                      }}
                      placeholder="Type your message here..."
                    />
                    {/* Token chips */}
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">
                        Insert personalisation token
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {TOKENS.map(tok => (
                          <button key={tok} onClick={() => insertToken(msg.key, tok)}
                            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono border transition-all hover:opacity-80"
                            style={{ background: msg.accentBg, color: msg.accent, borderColor: `${msg.accent}33` }}>
                            <Plus size={9} /> {tok}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* ── Read mode ── */
                  <div className="relative">
                    <div className="absolute left-0 top-0 bottom-0 w-0.5 rounded-full"
                      style={{ background: msg.accent }} />
                    <p className="pl-4 text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                      {getValue(msg.key)}
                    </p>
                  </div>
                )}

                {/* Footer: char counter + status */}
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1 rounded-full bg-gray-100 overflow-hidden">
                      <div className="h-full rounded-full transition-all"
                        style={{ width: `${Math.min((charCount / 288) * 100, 100)}%`, background: charCount > 288 ? "#dc2626" : msg.accent }} />
                    </div>
                    <span className={`text-[11px] font-medium ${charCount > 288 ? "text-red-500" : "text-gray-400"}`}>
                      {charCount} / 288
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-medium"
                    style={{ color: msg.accent }}>
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: msg.accent }} />
                    Ready
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Step 4: Preview & Launch ─────────────────────────────────────────────────

function Step4({ drive, requirements }: { drive: DriveDetails; requirements: Requirement[] }) {
  const overviewFields = [
    { icon: <Building2 size={16} style={{ color: "#2563eb" }} />, label: "Company", value: drive.companyName || "—" },
    { icon: <FileText size={16} style={{ color: "#2563eb" }} />, label: "Drive Name", value: drive.driveName || "—" },
    { icon: <Users size={16} style={{ color: "#2563eb" }} />, label: "Batch", value: requirements[0]?.yearOfPassing?.join(", ") || "2026" },
    { icon: <MapPin size={16} style={{ color: "#2563eb" }} />, label: "Mode", value: drive.driveMode || "On-campus" },
    { icon: <Clock size={16} style={{ color: "#2563eb" }} />, label: "Deadline", value: drive.responseDeadline || "—" },
    { icon: <Target size={16} style={{ color: "#2563eb" }} />, label: "States", value: "All India" },
    { icon: <Star size={16} style={{ color: "#2563eb" }} />, label: "Months", value: "TBD" },
    { icon: <Briefcase size={16} style={{ color: "#2563eb" }} />, label: "Requirements", value: `${requirements.length} role${requirements.length > 1 ? "s" : ""}` },
  ];

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#dbeafe" }}>
            <Eye size={16} style={{ color: "#2563eb" }} />
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-900">Drive Overview</div>
            <div className="text-[11px] text-gray-400">All the key details of your drive at a glance.</div>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {overviewFields.map(({ icon, label, value }) => (
            <div key={label} className="flex flex-col gap-2">
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-gray-400 uppercase tracking-wide">{icon} {label}</div>
              <div className="text-sm font-semibold text-gray-900">{value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <div className="text-sm font-semibold text-gray-900 mb-4">Role Summary</div>
        {requirements.map((r, idx) => (
          <div key={r.id} className="rounded-xl border border-gray-100 p-4 mb-3 last:mb-0">
            <div className="flex items-center gap-2 mb-3">
              <span className="font-bold text-gray-900 text-sm">{r.roleTitle || `Role ${idx + 1}`}</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold text-white" style={{ background: "#2563eb" }}>{r.employmentType}</span>
              {r.ctcStipend && <span className="text-xs text-gray-500">₹{r.ctcStipend} {r.employmentType === "Internship" ? "Monthly" : "LPA"}</span>}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {r.eligibleBranches.map(b => (
                <span key={b} className="px-2 py-0.5 rounded-full text-[10px] font-semibold border border-blue-200" style={{ background: "#dbeafe", color: "#1d4ed8" }}>{b}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Campus Drive Wizard ──────────────────────────────────────────────────────

interface CampusDriveWizardProps {
  onViewResponses: () => void;
  onLaunch: (drive: DriveDetails, requirements: Requirement[]) => void;
  createdDrives: CreatedDriveLink[];
  onViewDrive: (drive: CreatedDriveLink) => void;
}

function CampusDriveWizard({ onViewResponses, onLaunch, createdDrives, onViewDrive }: CampusDriveWizardProps) {
  const [step, setStep] = useState<Step>(1);
  const [savedDraft, setSavedDraft] = useState(false);
  const [showLinksModal, setShowLinksModal] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [drive, setDrive] = useState<DriveDetails>({
    companyName: "",
    driveName: "",
companyDescription: "",
    driveMode: "On-campus",
    responseDeadline: "",
    logo: null,
  });
  const [requirements, setRequirements] = useState<Requirement[]>([defaultRequirement()]);
  const [messages, setMessages] = useState<Messages>({ preForm: "", postSubmission: "", whatNext: "" });

  const stepTitles: Record<Step, { title: string; subtitle: string }> = {
    1: { title: "Campus Drive Creation", subtitle: "Create and configure your hiring drive" },
    2: { title: "Job Requirements", subtitle: "Add one or more roles for this drive." },
    3: { title: "TPO Messages", subtitle: "Write messages that TPOs will see." },
    4: { title: "Preview & Launch", subtitle: "Review your drive, then finish and launch." },
  };

  const handleSaveDraft = () => { setSavedDraft(true); setTimeout(() => setSavedDraft(false), 2000); };

  const handleNext = () => {
    if (step === 1) {
      if (!drive.driveName || !drive.driveMode || !drive.responseDeadline) { setAttempted(true); return; }
      setAttempted(false);
    }
    if (step === 2) {
      const invalid = requirements.some(r => !r.roleTitle || !r.employmentType || r.yearOfPassing.length === 0 || r.eligibleBranches.length === 0 || r.degreeTypes.length === 0);
      if (invalid) { setAttempted(true); return; }
      setAttempted(false);
    }
    if (step < 4) {
      setStep((step + 1) as Step);
    } else {
      onLaunch(drive, requirements);
    }
  };

  return (
    <>
      {showLinksModal && (
        <MyCreatedLinksModal
          onClose={() => setShowLinksModal(false)}
          createdDrives={createdDrives}
          onViewDrive={(d) => { onViewDrive(d); setShowLinksModal(false); }}
        />
      )}

      <div className="px-10 py-5">
        <button onClick={() => step > 1 && setStep((step - 1) as Step)}
          className={`flex items-center gap-1.5 text-sm mb-3 transition-all ${step > 1 ? "text-blue-600 hover:text-blue-800" : "opacity-0 pointer-events-none"}`}>
          <ArrowLeft size={14} /> Back to {step === 2 ? "Drive Details" : step === 3 ? "Requirements" : "Messages"}
        </button>

        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{stepTitles[step].title}</h1>
            <p className="text-sm text-gray-500 mt-0.5">{stepTitles[step].subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            {step === 1 && (
              <button onClick={() => setShowLinksModal(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold shadow-md hover:opacity-90 transition-all"
                style={{ background: "#2563eb" }}>
                <Link2 size={15} /> My Created Links
              </button>
            )}
            <span className="text-xs text-gray-500">Step {step} of 4</span>
            <div className="w-32 h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all" style={{ width: `${(step / 4) * 100}%`, background: "#2563eb" }} />
            </div>
          </div>
        </div>

        <div className="mb-6"><StepBar step={step} /></div>

        <div className="flex-1 min-w-0">
          {step === 1 && <Step1 drive={drive} setDrive={setDrive} submitted={attempted} />}
          {step === 2 && <Step2 requirements={requirements} setRequirements={setRequirements} submitted={attempted} />}
          {step === 3 && <Step3 messages={messages} setMessages={setMessages} drive={drive} req={requirements[0]} />}
          {step === 4 && <Step4 drive={drive} requirements={requirements} />}
        </div>

        <div className="flex items-center justify-between mt-6 pt-5 border-t border-gray-200">
          <button className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900" onClick={onViewResponses}>
            <Eye size={14} /> View Responses
          </button>
          <div className="flex items-center gap-3">
            <button onClick={handleSaveDraft}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg border text-sm font-medium transition-all ${savedDraft ? "border-green-300 text-green-700 bg-green-50" : "border-gray-200 text-gray-500 hover:border-blue-300 hover:text-blue-600"}`}>
              {savedDraft ? <Check size={14} strokeWidth={3} /> : <Save size={14} />}
              {savedDraft ? "Saved!" : "Save Draft"}
            </button>
            <button onClick={handleNext}
              className="flex items-center gap-2 px-5 py-2 rounded-lg text-white text-sm font-semibold shadow-sm hover:opacity-90 transition-all"
              style={{ background: step === 4 ? "linear-gradient(135deg,#059669,#1d4ed8)" : "#2563eb" }}>
              {step === 4 ? "Finish & Launch" : step === 3 ? "Continue to Preview & Launch" : step === 2 ? "Continue to Messages" : "Continue to Requirements"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── Drive Success Screen ─────────────────────────────────────────────────────


function DriveSuccessScreen({
  drive, requirements, driveUrl,
  onViewDashboard, onViewForm, onCreateAnother, onEdit,
}: {
  drive: DriveDetails;
  requirements: Requirement[];
  driveUrl: string;
  onViewDashboard: () => void;
  onViewForm: () => void;
  onCreateAnother: () => void;
  onEdit: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const [linkGenerated, setLinkGenerated] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(driveUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const metaChips = [
    { icon: <MapPin size={11} />, label: drive.driveMode || "On-campus" },
    { icon: <Clock size={11} />, label: drive.responseDeadline ? `Deadline ${drive.responseDeadline}` : "No deadline" },
    { icon: <Briefcase size={11} />, label: `${requirements.length} role${requirements.length !== 1 ? "s" : ""}` },
    { icon: <Users size={11} />, label: requirements[0]?.yearOfPassing?.join(", ") || "2026" },
  ];

  const summaryRows = [
    { label: "Company", value: drive.companyName || "—" },
    { label: "Drive Name", value: drive.driveName || "—" },
    { label: "Mode", value: drive.driveMode || "—" },
    { label: "Deadline", value: drive.responseDeadline || "—" },
    { label: "Batch", value: requirements[0]?.yearOfPassing?.join(", ") || "2026" },
    { label: "States", value: "All India" },
  ];

  return (
    <div className="px-10 py-6 max-w-4xl mx-auto">

      {/* ── Hero banner ── */}
      <div className="relative rounded-2xl overflow-hidden mb-6 shadow-lg"
        style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #1d4ed8 100%)" }}>

        {/* Decorative circles */}
        <div className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #60a5fa, transparent 70%)" }} />
        <div className="pointer-events-none absolute -bottom-8 -left-8 w-36 h-36 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #818cf8, transparent 70%)" }} />
        <div className="pointer-events-none absolute top-4 right-1/3 w-24 h-24 rounded-full opacity-5"
          style={{ background: "radial-gradient(circle, #ffffff, transparent 70%)" }} />

        <div className="relative px-8 py-7 flex items-center gap-6">
          {/* Logo / avatar */}
          <div className="flex-shrink-0">
            {drive.logo ? (
              <div className="w-16 h-16 rounded-2xl border-2 border-white/20 overflow-hidden bg-white/10 backdrop-blur-sm p-1">
                <img src={drive.logo} alt="logo" className="w-full h-full object-contain rounded-xl" />
              </div>
            ) : (
              <div className="w-16 h-16 rounded-2xl border-2 border-white/20 flex items-center justify-center text-2xl font-extrabold text-white"
                style={{ background: "rgba(255,255,255,0.12)" }}>
                {(drive.companyName || "D").charAt(0)}
              </div>
            )}
          </div>

          {/* Title block */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider text-emerald-300 border border-emerald-400/30"
                style={{ background: "rgba(16,185,129,0.15)" }}>
                ✦ DRIVE CREATED
              </span>
            </div>
            <h1 className="text-2xl font-extrabold text-white leading-tight truncate">
              {drive.driveName || "Campus Drive 2026"}
            </h1>
            <p className="text-white/60 text-sm mt-1">
              by <span className="text-white/90 font-semibold">{drive.companyName || "Your Company"}</span>
            </p>
            {/* Meta chips */}
            <div className="flex flex-wrap gap-2 mt-3">
              {metaChips.map((c, i) => (
                <span key={i} className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium text-white/80 border border-white/15"
                  style={{ background: "rgba(255,255,255,0.08)" }}>
                  {c.icon} {c.label}
                </span>
              ))}
            </div>
          </div>

          {/* Right: big success tick */}
          <div className="flex-shrink-0 flex flex-col items-center gap-2">
            <div className="w-14 h-14 rounded-full flex items-center justify-center border-2 border-emerald-400/50"
              style={{ background: "rgba(16,185,129,0.2)" }}>
              <Check size={26} className="text-emerald-400" strokeWidth={3} />
            </div>
            <span className="text-[10px] font-bold text-emerald-400 tracking-wider uppercase">Ready</span>
          </div>
        </div>
      </div>

      {/* ── Two-column body ── */}
      <div className="grid grid-cols-[1fr_300px] gap-5 mb-5">

        {/* Left: link generator */}
        <div className="space-y-4">

          {!linkGenerated ? (
            /* Pre-generate state */
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "#dbeafe" }}>
                  <Link2 size={18} style={{ color: "#2563eb" }} />
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900">Generate Shareable Link</div>
                  <div className="text-[11px] text-gray-500">Share this with TPOs via LinkedIn, email or WhatsApp</div>
                </div>
              </div>

              {/* Dashed placeholder URL bar */}
              <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 mb-5">
                <div className="flex gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-200" />
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-200" />
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-200" />
                </div>
                <span className="text-xs text-gray-400 font-mono">tpobridge.com/drive/your-link-here</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button onClick={onViewForm}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-gray-200 bg-white text-sm font-semibold text-gray-700 hover:border-blue-300 hover:text-blue-600 transition-all">
                  <Eye size={15} /> Preview Form
                </button>
                <button onClick={() => setLinkGenerated(true)}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-white text-sm font-bold shadow-md hover:opacity-95 transition-all"
                  style={{ background: "linear-gradient(135deg, #059669 0%, #047857 100%)" }}>
                  <Link2 size={15} /> Generate Link
                </button>
              </div>
            </div>
          ) : (
            /* Post-generate state */
            <div className="bg-white rounded-2xl border-2 border-emerald-200 shadow-sm overflow-hidden">
              {/* Green success header */}
              <div className="px-6 py-4 flex items-center gap-3"
                style={{ background: "linear-gradient(135deg, #059669, #047857)" }}>
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <Check size={16} className="text-white" strokeWidth={3} />
                </div>
                <div>
                  <div className="text-white font-bold text-sm">Your link is live!</div>
                  <div className="text-white/70 text-[11px]">Share it now — TPOs can start responding immediately</div>
                </div>
                <div className="ml-auto">
                  <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold text-emerald-300 border border-emerald-400/30"
                    style={{ background: "rgba(255,255,255,0.15)" }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-ping absolute" />
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 relative" />
                    LIVE
                  </span>
                </div>
              </div>

              <div className="px-6 py-5 space-y-4">
                {/* URL bar */}
                <div className="flex items-center gap-2 px-4 py-3 rounded-xl border border-emerald-200 bg-emerald-50">
                  <Link2 size={13} className="text-emerald-600 flex-shrink-0" />
                  <span className="flex-1 text-sm font-mono text-emerald-800 truncate">{driveUrl}</span>
                </div>

                {/* Action row */}
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={handleCopy}
                    className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all ${copied ? "border-emerald-300 bg-emerald-50 text-emerald-700" : "border-gray-200 bg-white text-gray-700 hover:border-blue-300 hover:text-blue-600"}`}>
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? "Copied!" : "Copy Link"}
                  </button>
                  <button onClick={onViewForm}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold hover:opacity-90 transition-all shadow-sm"
                    style={{ background: "#2563eb" }}>
                    <ExternalLink size={14} /> View Live Form
                  </button>
                </div>

                {/* Share row */}
                <div className="flex items-center gap-2 pt-1">
                  <span className="text-[11px] text-gray-400 font-medium">Share via:</span>
                  {[
                    { label: "Email", icon: <Mail size={12} />, color: "#2563eb", bg: "#dbeafe" },
                    { label: "WhatsApp", icon: <Phone size={12} />, color: "#059669", bg: "#d1fae5" },
                    { label: "LinkedIn", icon: <ExternalLink size={12} />, color: "#0369a1", bg: "#e0f2fe" },
                  ].map(s => (
                    <button key={s.label}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition-all hover:opacity-80"
                      style={{ background: s.bg, color: s.color, borderColor: `${s.color}33` }}>
                      {s.icon} {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Stats strip */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Responses", value: "0", icon: <Inbox size={14} />, color: "#2563eb", bg: "#dbeafe" },
              { label: "Shortlisted", value: "0", icon: <Star size={14} />, color: "#d97706", bg: "#fef3c7" },
              { label: "Confirmed", value: "0", icon: <CheckCircle2 size={14} />, color: "#059669", bg: "#d1fae5" },
            ].map(s => (
              <div key={s.label} className="bg-white rounded-xl border border-gray-200 px-4 py-3 flex items-center gap-3 shadow-sm">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: s.bg }}>
                  <span style={{ color: s.color }}>{s.icon}</span>
                </div>
                <div>
                  <div className="text-lg font-extrabold text-gray-900">{s.value}</div>
                  <div className="text-[10px] text-gray-500">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: summary card */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2"
            style={{ background: "linear-gradient(to right, #eff6ff, #ffffff)" }}>
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#dbeafe" }}>
              <FileText size={13} style={{ color: "#2563eb" }} />
            </div>
            <span className="text-sm font-bold text-gray-900">Drive Summary</span>
          </div>
          <div className="px-5 py-4 space-y-3">
            {summaryRows.map(({ label, value }) => (
              <div key={label} className="flex items-start justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mt-0.5 flex-shrink-0">{label}</span>
                <span className="text-xs font-semibold text-gray-900 text-right">{value}</span>
              </div>
            ))}
          </div>

          {/* Role pills */}
          <div className="px-5 pb-5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Roles</div>
            <div className="space-y-2">
              {requirements.map((r, i) => (
                <div key={r.id} className="flex items-center gap-2 px-3 py-2 rounded-lg border border-blue-100"
                  style={{ background: "#f0f7ff" }}>
                  <div className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0"
                    style={{ background: "#dbeafe" }}>
                    <Briefcase size={10} style={{ color: "#2563eb" }} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-gray-900 truncate">{r.roleTitle || `Role ${i + 1}`}</div>
                    <div className="text-[10px] text-gray-500">{r.employmentType} {r.ctcStipend ? `· ₹${r.ctcStipend}` : ""}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="px-5 pb-5">
            <button onClick={onViewDashboard}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-white text-xs font-bold shadow-sm hover:opacity-90 transition-all"
              style={{ background: "linear-gradient(135deg, #2563eb, #4f46e5)" }}>
              <BarChart2 size={13} /> View Dashboard
            </button>
          </div>
        </div>
      </div>

      {/* ── Bottom action bar ── */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <button onClick={onEdit}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-all">
          <Edit3 size={14} /> Edit Drive
        </button>
        <div className="flex items-center gap-3">
          <button onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 1800); }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all ${saved ? "border-emerald-300 bg-emerald-50 text-emerald-700" : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"}`}>
            {saved ? <Check size={14} /> : <Save size={14} />}
            {saved ? "Saved!" : "Save"}
          </button>
          <button onClick={onCreateAnother}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-bold shadow-sm hover:opacity-90 transition-all"
            style={{ background: "linear-gradient(135deg, #2563eb, #4f46e5)" }}>
            <Plus size={14} /> Create Another Drive
          </button>
        </div>
      </div>
    </div>
  );
}
// ─── Expired Drive Page ───────────────────────────────────────────────────────

function ExpiredDrivePage({ drive, onBack }: { drive: DriveDetails; onBack: () => void }) {
  return (
    <div className="min-h-full flex flex-col items-center justify-center px-6 py-16"
      style={{ background: "linear-gradient(160deg, #f0f4ff 0%, #f9fafb 60%, #f0fdf4 100%)" }}>
      <button onClick={onBack} className="absolute top-4 left-6 flex items-center gap-1.5 text-xs text-gray-500 hover:text-blue-600 transition font-medium">
        <ArrowLeft size={13} /> Back
      </button>
      <div className="w-full max-w-md text-center">
        <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg" style={{ background: "linear-gradient(135deg, #fef3c7 0%, #fee2e2 100%)" }}>
          <Clock size={40} className="text-amber-500" />
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4" style={{ background: "#fef3c7" }}>
          <XCircle size={14} className="text-amber-600" />
          <span className="text-xs font-bold text-amber-700 uppercase tracking-wide">Response Period Expired</span>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{drive.driveName || "Campus Drive"}</h2>
        <p className="text-sm text-gray-500 mb-4">by <span className="font-semibold text-gray-700">{drive.companyName || "Company"}</span></p>
        <div className="bg-white rounded-xl border border-red-200 p-4 mb-6">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Response Deadline</div>
          <div className="text-lg font-bold text-red-600">
            {drive.responseDeadline ? new Date(drive.responseDeadline).toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" }) : "—"}
          </div>
          <div className="text-xs text-gray-500 mt-1">This deadline has passed</div>
        </div>
        <div className="flex items-start gap-2 px-4 py-3 rounded-xl bg-blue-50 border border-blue-100">
          <AlertCircle size={14} className="text-blue-500 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-blue-700 text-left">To extend the deadline, please contact <span className="font-semibold">support@tpobridge.com</span></p>
        </div>
      </div>
    </div>
  );
}

// ─── College Response Form ────────────────────────────────────────────────────

// Step rail section definitions for TPO form
type TpoSectionId = "roles" | "college" | "tpo" | "students" | "additional";
const TPO_SECTIONS: { id: TpoSectionId; label: string; icon: any }[] = [
  { id: "roles",      label: "Open Roles",  icon: Briefcase    },
  { id: "college",    label: "College",     icon: Building2    },
  { id: "tpo",        label: "TPO Contact", icon: Users        },
  { id: "students",   label: "Students",    icon: GraduationCap },
  { id: "additional", label: "Extras",      icon: Sparkles     },
];

// ── Small helpers used only inside the form ──────────────────────────────────
const tpoInputCls =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:bg-gray-50 disabled:text-gray-500";

function TpoField({ label, required, children }: { label: string; required?: boolean; children: any }) {
  return (
    <label className="block">
      <div className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">
        {label}{required && <span className="ml-1 text-red-500">*</span>}
      </div>
      {children}
    </label>
  );
}

function TpoProgressRing({ value }: { value: number }) {
  const r = 22; const c = 2 * Math.PI * r;
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" className="-rotate-90">
      <circle cx="28" cy="28" r={r} fill="none" stroke="#dbeafe" strokeWidth="5" />
      <circle cx="28" cy="28" r={r} fill="none" stroke="#2563eb" strokeWidth="5"
        strokeDasharray={c} strokeDashoffset={c - (value / 100) * c}
        strokeLinecap="round" style={{ transition: "stroke-dashoffset 0.4s ease" }} />
    </svg>
  );
}

function TpoSectionCard({
  id, index, total, children,
}: { id: TpoSectionId; index: number; total: number; children: any }) {
  const meta = TPO_SECTIONS.find(s => s.id === id)!;
  const Icon = meta.icon;
  const descMap: Record<TpoSectionId, string> = {
    roles:      "Roles offered in this drive — read-only summary from the recruiter.",
    college:    "Tell us about your institution so we can route correctly.",
    tpo:        "Primary contact for coordination and updates.",
    students:   "Indicate eligible student counts per role.",
    additional: "Anything else recruiters should know.",
  };
  return (
    <div className="rounded-2xl bg-white border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-50 bg-gray-50/60">
        <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">
          Step {index} / {total}
        </div>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "linear-gradient(135deg,#2563eb,#4f46e5)", boxShadow: "0 4px 14px rgba(37,99,235,0.3)" }}>
            <Icon size={17} className="text-white" />
          </div>
          <div>
            <div className="font-bold text-gray-900 text-sm">{meta.label}</div>
            <div className="text-[11px] text-gray-400 mt-0.5">{descMap[id]}</div>
          </div>
        </div>
      </div>
      <div className="px-6 py-5">{children}</div>
    </div>
  );
}

function CollegeResponseFormPage({
  drive, requirements, onBack, onViewDashboard, isPreview = false, onSubmitResponse,
}: {
  drive: DriveDetails;
  requirements: Requirement[];
  onBack: () => void;
  onViewDashboard: () => void;
  isPreview?: boolean;
  onSubmitResponse?: (data: Omit<CollegeResponse, "id" | "respondedAt" | "responseStatus" | "driveStage" | "rating">) => void;
}) {
  const isExpired = useMemo(() => {
    if (!drive.responseDeadline) return false;
    const d = new Date(drive.responseDeadline);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return d < today;
  }, [drive.responseDeadline]);

  if (isExpired && !isPreview) return <ExpiredDrivePage drive={drive} onBack={onBack} />;

  const INDIAN_STATES = ["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Delhi","Jammu & Kashmir","Ladakh","Puducherry"];
  const NAAC_GRADES = ["A++","A+","A","B++","B+","B","C","Not Accredited"];
  const COLLEGE_TYPES = ["Government","Private Aided","Private Unaided","Deemed University","Autonomous"];

  // ── All existing state ───────────────────────────────────────────────────────
  const [collegeName, setCollegeName] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [collegeType, setCollegeType] = useState("");
  const [naacGrade, setNaacGrade] = useState("");
  const [affiliatedUniversity, setAffiliatedUniversity] = useState("");
  const [tpoName, setTpoName] = useState("");
  const [designation, setDesignation] = useState("");
  const [officialEmail, setOfficialEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [whatsapp, setWhatsapp] = useState(false);
  const [prevCompanies, setPrevCompanies] = useState("");
  const [additionalMessage, setAdditionalMessage] = useState("");
  const [eligibleCounts, setEligibleCounts] = useState<Record<string, string>>({});
  const [editMode, setEditMode] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  // ── New step-rail state ──────────────────────────────────────────────────────
  const [activeSection, setActiveSection] = useState<TpoSectionId>("roles");
  const [completedSections, setCompletedSections] = useState<Record<TpoSectionId, boolean>>({
    roles: true, college: false, tpo: false, students: false, additional: false,
  });
  const [showPreviewBanner, setShowPreviewBanner] = useState(isPreview);
  const [collegeAttempted, setCollegeAttempted] = useState(false);
  const [tpoAttempted, setTpoAttempted] = useState(false);

  const sectionProgress = useMemo(() => {
    const done = Object.values(completedSections).filter(Boolean).length;
    return Math.round((done / TPO_SECTIONS.length) * 100);
  }, [completedSections]);

  const markSectionDone = (id: TpoSectionId) =>
    setCompletedSections(p => ({ ...p, [id]: true }));

  const goNextSection = () => {
    const i = TPO_SECTIONS.findIndex(s => s.id === activeSection);
    if (activeSection === "college") {
      if (!collegeName || !city || !state || !collegeType) {
        setCollegeAttempted(true);
        return;
      }
      setCollegeAttempted(false);
    }
    if (activeSection === "tpo") {
      if (!tpoName || !officialEmail || !mobileNumber) {
        setTpoAttempted(true);
        return;
      }
      setTpoAttempted(false);
    }
    markSectionDone(activeSection);
    if (i < TPO_SECTIONS.length - 1) setActiveSection(TPO_SECTIONS[i + 1].id);
  };
  const goPrevSection = () => {
    const i = TPO_SECTIONS.findIndex(s => s.id === activeSection);
    if (i > 0) setActiveSection(TPO_SECTIONS[i - 1].id);
  };

  // ── Existing submit handler ──────────────────────────────────────────────────
  const handleSubmit = () => {
    // Validate required fields before submitting
    const missingCollege = !collegeName || !city || !state || !collegeType;
    const missingTpo = !tpoName || !officialEmail || !mobileNumber;
    if (missingCollege) {
      setCollegeAttempted(true);
      setActiveSection("college");
      return;
    }
    if (missingTpo) {
      setTpoAttempted(true);
      setActiveSection("tpo");
      return;
    }
    if (!isPreview && onSubmitResponse) {
      onSubmitResponse({
        driveId: "",
        collegeName,
        city,
        state,
        collegeType,
        naacGrade,
        affiliatedUniversity,
        tpoName,
        designation,
        tpoEmail: officialEmail,
        tpoPhone: mobileNumber,
        whatsappAvailable: whatsapp,
        eligibleStudentsCount: parseInt(eligibleCounts[requirements[0]?.id] || "0"),
        prevCompanies,
        additionalMessage,
      });
    }
    setSubmitted(true);
    setEditMode(false);
  };

  // ── Success screen ───────────────────────────────────────────────────────────
  if (submitted) {
    return (
      <div className="min-h-full flex flex-col items-center justify-center px-6 py-16"
        style={{ background: "linear-gradient(135deg,#f0f4ff 0%,#f9fafb 60%,#f0fdf4 100%)" }}>
        <div className="w-full max-w-lg text-center">
          <div className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-5 shadow-xl"
            style={{ background: "linear-gradient(135deg,#059669,#2563eb)" }}>
            <Check size={36} className="text-white" strokeWidth={3} />
          </div>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Response Submitted!</h2>
          <p className="text-sm text-gray-500 mb-6">
            {collegeName || "Your college"} has been registered for{" "}
            <strong>{drive.driveName || drive.companyName}</strong>.
          </p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => setSubmitted(false)}
              className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition">
              Edit Response
            </button>
            <button onClick={onViewDashboard}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white hover:opacity-90 transition shadow-md"
              style={{ background: "linear-gradient(135deg,#2563eb,#4f46e5)" }}>
              View Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Main form with new design ─────────────────────────────────────────────
  const activeSectionIndex = TPO_SECTIONS.findIndex(s => s.id === activeSection) + 1;

  return (
    <div className="min-h-full" style={{ background: "linear-gradient(160deg,#f0f4ff 0%,#f9fafb 60%,#f0fdf4 100%)" }}>

      {/* Preview mode top banner */}
      {showPreviewBanner && (
        <div className="flex items-center justify-between px-6 py-2 text-white text-xs font-semibold"
          style={{ background: "#0b1437" }}>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider"
              style={{ background: "#2563eb" }}>PREVIEW MODE</span>
            <span className="opacity-90">How TPOs will see your drive form</span>
          </div>
          <button onClick={() => { setShowPreviewBanner(false); onBack(); }}
            className="text-white/80 hover:text-white transition">Close Preview</button>
        </div>
      )}

      {/* Sticky compact header */}
      <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <div className="flex items-center justify-between px-8 py-3">
          <div className="flex items-center gap-3">
            <button onClick={onBack}
              className="flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-blue-600 transition">
              <ArrowLeft size={13} /> Back
            </button>
            <div className="w-px h-4 bg-gray-200" />
            <span className="text-xs font-semibold text-gray-700 truncate max-w-[200px]">
              {drive.driveName || "Campus Drive"}
            </span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold text-white ${isExpired ? "bg-red-500" : "bg-emerald-500"}`}>
              {isExpired ? "EXPIRED" : "LIVE"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {editMode ? (
              <>
                <button onClick={() => setEditMode(false)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-gray-50 transition">
                  <Eye size={12} /> Preview
                </button>
                <button onClick={handleSubmit} disabled={isExpired}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white shadow-sm hover:opacity-90 transition disabled:opacity-50"
                  style={{ background: "linear-gradient(135deg,#2563eb,#4f46e5)" }}>
                  Submit Response <ChevronRight size={12} />
                </button>
              </>
            ) : (
              <>
                <button onClick={() => setEditMode(true)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-indigo-200 text-xs font-semibold text-indigo-600 hover:bg-indigo-50 transition">
                  <Edit3 size={11} /> Edit
                </button>
                <button onClick={handleSubmit} disabled={isExpired}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white shadow-sm hover:opacity-90 transition disabled:opacity-50"
                  style={{ background: "#059669" }}>
                  <Check size={11} /> Confirm & Submit
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Hero — light gradient card with blue vector shapes */}
      <div className="mx-6 mt-5 mb-1 relative overflow-hidden rounded-2xl shadow-sm"
        style={{ background: "linear-gradient(120deg,#ffffff 0%,#eff6ff 55%,#dbeafe 100%)", border: "1px solid #e0eaff" }}>

        {/* Blue vector shapes on the right */}
        <div className="pointer-events-none absolute right-0 top-0 h-full w-56 overflow-hidden">
          <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full opacity-25"
            style={{ background: "radial-gradient(circle,#2563eb,transparent 70%)" }} />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 w-28 h-28 rounded-full opacity-15"
            style={{ background: "radial-gradient(circle,#4f46e5,transparent 70%)" }} />
          <svg className="absolute right-0 top-0 h-full opacity-10" viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M160 0 L160 120 L60 120 Z" fill="#2563eb" />
            <path d="M160 0 L160 80 L100 0 Z" fill="#4f46e5" opacity="0.6" />
          </svg>
        </div>

        <div className="relative px-8 py-5 flex items-center justify-between gap-6">
          {/* Left: logo + info */}
          <div className="flex items-center gap-4 min-w-0">
            {drive.logo ? (
              <img src={drive.logo}
                className="w-11 h-11 rounded-xl border border-blue-100 object-contain bg-white p-1 flex-shrink-0 shadow-sm"
                alt="logo" />
            ) : (
              <div className="w-11 h-11 rounded-xl flex items-center justify-center text-lg font-extrabold text-white flex-shrink-0 shadow-md"
                style={{ background: "linear-gradient(135deg,#2563eb,#4f46e5)" }}>
                {(drive.companyName || "T").charAt(0)}
              </div>
            )}
            <div className="min-w-0">
              <div className="text-[11px] text-gray-400 font-medium mb-0.5">
                Campus Drive by <span className="font-bold text-gray-700">{drive.companyName || "Company"}</span>
              </div>
              <h1 className="text-gray-900 text-lg font-extrabold leading-tight truncate mb-2">
                {drive.driveName || "Campus Placement Drive 2026"}
              </h1>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-blue-100 text-blue-700">
                  {drive.driveMode}
                </span>
                {drive.responseDeadline && (
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${isExpired ? "bg-red-100 text-red-600" : "bg-gray-100 text-gray-600"}`}>
                    Deadline · {drive.responseDeadline}
                  </span>
                )}
                <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${isExpired ? "bg-red-100 text-red-600" : "bg-emerald-100 text-emerald-700"}`}>
                  {isExpired
                    ? <><XCircle size={11} /> No Longer Accepting</>
                    : <><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Accepting Responses</>}
                </span>
              </div>
            </div>
          </div>

          {/* Right: progress ring */}
          <div className="flex-shrink-0 flex flex-col items-center gap-1 px-5 py-3 rounded-xl bg-white border border-blue-100 shadow-sm">
            <div className="relative">
              <TpoProgressRing value={sectionProgress} />
              <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-blue-700">
                {sectionProgress}%
              </div>
            </div>
            <div className="text-[10px] text-gray-400 font-medium text-center leading-tight">
              Completion<br />
              <span className="text-gray-800 font-bold">
                {Object.values(completedSections).filter(Boolean).length}/{TPO_SECTIONS.length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Body: step rail + section content */}
      <div className="flex gap-0 max-w-5xl mx-auto px-4 py-6">

        {/* Step rail (left sidebar) */}
        <div className="w-52 flex-shrink-0 mr-5">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sticky top-20">
            <div className="text-[9px] font-bold uppercase tracking-widest text-gray-400 mb-3 px-1">
              Form sections
            </div>
            <div className="space-y-0.5">
              {TPO_SECTIONS.map((s, i) => {
                const isActive = activeSection === s.id;
                const isDone = completedSections[s.id];
                const Icon = s.icon;
                return (
                  <button key={s.id} onClick={() => setActiveSection(s.id)}
                    className={`group w-full flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-all ${
                      isActive
                        ? "bg-blue-50 border border-blue-100"
                        : "hover:bg-gray-50 border border-transparent"
                    }`}>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-[11px] font-bold transition-all ${
                      isDone
                        ? "bg-emerald-500 text-white"
                        : isActive
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-400"
                    }`}>
                      {isDone ? <Check size={10} strokeWidth={3} /> : i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className={`text-xs font-semibold truncate ${isActive ? "text-blue-700" : isDone ? "text-gray-700" : "text-gray-500"}`}>
                        {s.label}
                      </div>
                    </div>
                    {isActive && <ChevronRight size={12} className="text-blue-400 flex-shrink-0" />}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-xl p-3 text-[11px] leading-snug"
              style={{ background: "linear-gradient(135deg,#eff6ff,#f5f3ff)", color: "#4f46e5" }}>
              <div className="font-bold mb-0.5 text-[10px] uppercase tracking-wide">Quick tip</div>
              Fields auto-save as you type. Submit anytime before the deadline.
            </div>
          </div>
        </div>

        {/* Section content */}
        <div className="flex-1 min-w-0 space-y-4">
          <TpoSectionCard id={activeSection} index={activeSectionIndex} total={TPO_SECTIONS.length}>

            {/* ── ROLES section ── */}
            {activeSection === "roles" && (
              <div className="space-y-3">
                {requirements.map((r, idx) => (
                  <div key={r.id} className="flex items-start gap-4 p-4 rounded-xl border border-indigo-100 bg-indigo-50/50">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: "linear-gradient(135deg,#2563eb,#4f46e5)" }}>
                      <Briefcase size={16} className="text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1.5">
                        <span className="font-bold text-gray-900 text-sm">{r.roleTitle || `Role ${idx + 1}`}</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold text-white"
                          style={{ background: "#2563eb" }}>{r.employmentType}</span>
                        {r.ctcStipend && (
<span className="text-xs font-semibold text-gray-500">₹{r.ctcStipend} {r.employmentType === "Internship" ? "Monthly" : "LPA"}</span>
)}
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-gray-500">
                        <span>YOP: {r.yearOfPassing.join(", ")}</span>
                        <span>Min CGPA: {r.minCGPA}</span>
                        <span>Branches: {r.eligibleBranches.join(", ")}</span>
                      </div>
                    </div>
                  </div>
                ))}
                <p className="text-[11px] text-gray-400 pt-1">
                  Detailed JDs and CTC info will be shared with shortlisted students.
                </p>
              </div>
            )}

            {/* ── COLLEGE section ── */}
            {activeSection === "college" && (
              <div className="space-y-4">
                {collegeAttempted && (!collegeName || !city || !state || !collegeType) && (
                  <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-semibold">
                    <AlertCircle size={13} /> Please fill in all required fields before continuing.
                  </div>
                )}
                <TpoField label="College Name" required>
                  <input value={collegeName} onChange={e => { setCollegeName(e.target.value); if (e.target.value) setCollegeAttempted(false); }}
                    disabled={!editMode || isExpired} placeholder="e.g. IIT Bombay"
                    className={`${tpoInputCls} ${collegeAttempted && !collegeName ? "border-red-400 focus:border-red-400 focus:ring-red-100" : ""}`} />
                  {collegeAttempted && !collegeName && (
                    <p className="mt-1 text-[11px] text-red-500 flex items-center gap-1"><AlertCircle size={10} /> This field is required</p>
                  )}
                </TpoField>
                <div className="grid grid-cols-2 gap-4">
                  <TpoField label="City" required>
                    <input value={city} onChange={e => setCity(e.target.value)}
                      disabled={!editMode || isExpired} placeholder="e.g. Mumbai"
                      className={`${tpoInputCls} ${collegeAttempted && !city ? "border-red-400 focus:border-red-400 focus:ring-red-100" : ""}`} />
                    {collegeAttempted && !city && (
                      <p className="mt-1 text-[11px] text-red-500 flex items-center gap-1"><AlertCircle size={10} /> Required</p>
                    )}
                  </TpoField>
                  <TpoField label="State" required>
                    <select value={state} onChange={e => setState(e.target.value)}
                      disabled={!editMode || isExpired}
                      className={`${tpoInputCls} ${collegeAttempted && !state ? "border-red-400 focus:border-red-400 focus:ring-red-100" : ""}`}>
                      <option value="">Select state</option>
                      {INDIAN_STATES.map(s => <option key={s}>{s}</option>)}
                    </select>
                    {collegeAttempted && !state && (
                      <p className="mt-1 text-[11px] text-red-500 flex items-center gap-1"><AlertCircle size={10} /> Required</p>
                    )}
                  </TpoField>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <TpoField label="College Type" required>
                    <select value={collegeType} onChange={e => setCollegeType(e.target.value)}
                      disabled={!editMode || isExpired}
                      className={`${tpoInputCls} ${collegeAttempted && !collegeType ? "border-red-400 focus:border-red-400 focus:ring-red-100" : ""}`}>
                      <option value="">Select type</option>
                      {COLLEGE_TYPES.map(t => <option key={t}>{t}</option>)}
                    </select>
                    {collegeAttempted && !collegeType && (
                      <p className="mt-1 text-[11px] text-red-500 flex items-center gap-1"><AlertCircle size={10} /> Required</p>
                    )}
                  </TpoField>
                  <TpoField label="NAAC Grade">
                    <select value={naacGrade} onChange={e => setNaacGrade(e.target.value)}
                      disabled={!editMode || isExpired} className={tpoInputCls}>
                      <option value="">Select grade</option>
                      {NAAC_GRADES.map(g => <option key={g}>{g}</option>)}
                    </select>
                  </TpoField>
                </div>
                <TpoField label="Affiliated University">
                  <input value={affiliatedUniversity} onChange={e => setAffiliatedUniversity(e.target.value)}
                    disabled={!editMode || isExpired} placeholder="e.g. Mumbai University"
                    className={tpoInputCls} />
                </TpoField>
              </div>
            )}

            {/* ── TPO section ── */}
            {activeSection === "tpo" && (
              <div className="space-y-4">
                {tpoAttempted && (!tpoName || !officialEmail || !mobileNumber) && (
                  <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-semibold">
                    <AlertCircle size={13} /> Please fill in all required fields before continuing.
                  </div>
                )}
                <div className="grid grid-cols-2 gap-4">
                  <TpoField label="Your Name" required>
                    <input value={tpoName} onChange={e => setTpoName(e.target.value)}
                      disabled={!editMode || isExpired} placeholder="Dr. / Mr. / Ms."
                      className={`${tpoInputCls} ${tpoAttempted && !tpoName ? "border-red-400 focus:border-red-400 focus:ring-red-100" : ""}`} />
                    {tpoAttempted && !tpoName && (
                      <p className="mt-1 text-[11px] text-red-500 flex items-center gap-1"><AlertCircle size={10} /> This field is required</p>
                    )}
                  </TpoField>
                  <TpoField label="Designation">
                    <input value={designation} onChange={e => setDesignation(e.target.value)}
                      disabled={!editMode || isExpired} placeholder="Training & Placement Officer"
                      className={tpoInputCls} />
                  </TpoField>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <TpoField label="Official Email" required>
                    <input type="email" value={officialEmail} onChange={e => setOfficialEmail(e.target.value)}
                      disabled={!editMode || isExpired} placeholder="tpo@college.edu"
                      className={`${tpoInputCls} ${tpoAttempted && !officialEmail ? "border-red-400 focus:border-red-400 focus:ring-red-100" : ""}`} />
                    {tpoAttempted && !officialEmail && (
                      <p className="mt-1 text-[11px] text-red-500 flex items-center gap-1"><AlertCircle size={10} /> Required</p>
                    )}
                  </TpoField>
                  <TpoField label="Mobile Number" required>
                    <input type="tel" value={mobileNumber} onChange={e => setMobileNumber(e.target.value)}
                      disabled={!editMode || isExpired} placeholder="+91 98765 43210"
                      className={`${tpoInputCls} ${tpoAttempted && !mobileNumber ? "border-red-400 focus:border-red-400 focus:ring-red-100" : ""}`} />
                    {tpoAttempted && !mobileNumber && (
                      <p className="mt-1 text-[11px] text-red-500 flex items-center gap-1"><AlertCircle size={10} /> Required</p>
                    )}
                  </TpoField>
                </div>
                <button onClick={() => editMode && !isExpired && setWhatsapp(v => !v)}
                  disabled={!editMode || isExpired}
                  className={`w-full flex items-center justify-between rounded-xl border px-4 py-3.5 text-left transition ${
                    whatsapp
                      ? "border-emerald-200 bg-emerald-50"
                      : "border-gray-200 bg-gray-50/60"
                  }`}>
                  <div>
                    <div className="text-sm font-semibold text-gray-800">WhatsApp available on this number</div>
                    <div className="text-[11px] text-gray-400 mt-0.5">Employers may contact you on WhatsApp</div>
                  </div>
                  <div className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 ${whatsapp ? "bg-emerald-500" : "bg-gray-200"}`}>
                    <span className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${whatsapp ? "translate-x-6" : "translate-x-1"}`} />
                  </div>
                </button>
              </div>
            )}

            {/* ── STUDENTS section ── */}
            {activeSection === "students" && (
              <div className="space-y-4">
                {requirements.map((r, idx) => (
                  <div key={r.id} className="rounded-xl border border-gray-100 p-4">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-2 h-2 rounded-full bg-indigo-500" />
                      <span className="text-sm font-semibold text-gray-800">{r.roleTitle || `Role ${idx + 1}`}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <TpoField label="No. of Eligible Students">
                        <input type="number"
                          value={eligibleCounts[r.id] || ""}
                          onChange={e => setEligibleCounts(prev => ({ ...prev, [r.id]: e.target.value }))}
                          disabled={!editMode || isExpired}
                          placeholder="e.g. 120"
                          className={tpoInputCls} />
                      </TpoField>
                      <div>
                        <div className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">
                          Available Branches
                        </div>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {r.eligibleBranches.map(b => (
                            <span key={b}
                              className="px-2.5 py-1 rounded-full text-[11px] font-semibold border border-indigo-200"
                              style={{ background: "#ede9fe", color: "#4f46e5" }}>{b}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* ── ADDITIONAL section ── */}
            {activeSection === "additional" && (
              <div className="space-y-4">
                <TpoField label="Previous Companies That Visited">
                  <input value={prevCompanies} onChange={e => setPrevCompanies(e.target.value)}
                    disabled={!editMode || isExpired}
                    placeholder="e.g. TCS, Wipro, Cognizant"
                    className={tpoInputCls} />
                </TpoField>
                <TpoField label={`Message to ${(drive.companyName || "Company").toUpperCase()} Recruitment Team`}>
                  <textarea value={additionalMessage} onChange={e => setAdditionalMessage(e.target.value)}
                    disabled={!editMode || isExpired}
                    rows={4} placeholder="Any additional information..."
                    className={`${tpoInputCls} resize-none`} />
                </TpoField>
              </div>
            )}

          </TpoSectionCard>

          {/* Section footer nav */}
          <div className="flex items-center justify-between pt-1">
            <button onClick={goPrevSection}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-gray-700 hover:bg-gray-50 transition ${activeSectionIndex === 1 ? "opacity-0 pointer-events-none" : ""}`}>
              <ArrowLeft size={14} /> Previous
            </button>

            {activeSection === TPO_SECTIONS[TPO_SECTIONS.length - 1].id ? (
              <div className="flex flex-col items-end gap-1.5">
                {isExpired ? (
                  <button disabled
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-200 text-gray-500 font-bold text-sm cursor-not-allowed">
                    <XCircle size={15} /> Submission Closed
                  </button>
                ) : (
                  <button onClick={handleSubmit}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white shadow-lg hover:opacity-95 transition"
                    style={{ background: "linear-gradient(135deg,#2563eb,#4f46e5)" }}>
                    Submit Response <ChevronRight size={15} />
                  </button>
                )}
                <p className="text-[11px] text-gray-400 text-right pr-1">
                  By submitting you agree to TPOBridge's{" "}
                  <span className="text-indigo-500 cursor-pointer hover:underline">Terms of Use</span> &amp;{" "}
                  <span className="text-indigo-500 cursor-pointer hover:underline">Privacy Policy</span>
                </p>
              </div>
            ) : (
              <button onClick={goNextSection}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white shadow-sm hover:opacity-90 transition"
                style={{ background: "#2563eb" }}>
                Mark done & continue <ChevronRight size={14} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function CampusDashboard() {
  const [activePage, setActivePage] = useState<Page>("campus-drive");
  const [launchedDrive, setLaunchedDrive] = useState<DriveDetails | null>(null);
  const [launchedRequirements, setLaunchedRequirements] = useState<Requirement[]>([]);
  const [launchedDriveId, setLaunchedDriveId] = useState<string | null>(null);

  // All created drives stored in state
  const [allCreatedDrives, setAllCreatedDrives] = useState<CreatedDriveLink[]>([]);

  // All responses per drive: { driveId -> CollegeResponse[] }
  const [allResponses, setAllResponses] = useState<Record<string, CollegeResponse[]>>({});

  // Which drive to show when navigating to drive-responses
  const [responsesTargetDriveId, setResponsesTargetDriveId] = useState<string | undefined>(undefined);

  // View form state
  const [viewFormData, setViewFormData] = useState<{
    drive: DriveDetails;
    requirements: Requirement[];
    isPreview: boolean;
    driveId: string;
  } | null>(null);

  const [jobPosts, setJobPosts] = useState<any[]>([]);

  const handleLaunch = (drive: DriveDetails, requirements: Requirement[]) => {
    const id = `drive-${Date.now()}`;
    const url = generateDriveUrl(drive.driveName, drive.companyName);

    const newDrive: CreatedDriveLink = {
      id,
      companyName: drive.companyName || "Company Pending",
      driveName: drive.driveName || "Untitled Drive",
      role: requirements[0]?.roleTitle || "Multiple Roles",
      status: "Active",
      createdOn: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      responses: 0,
      url,
      logo: drive.logo,
      responseDeadline: drive.responseDeadline,
      driveMode: drive.driveMode,
      requirements,
    };

    setAllCreatedDrives(prev => [newDrive, ...prev]);
    setAllResponses(prev => ({ ...prev, [id]: [] }));
    setLaunchedDrive(drive);
    setLaunchedRequirements(requirements);
    setLaunchedDriveId(id);
    setActivePage("launch-success");
  };

  const handleSubmitResponse = (driveId: string, data: Omit<CollegeResponse, "id" | "respondedAt" | "responseStatus" | "driveStage" | "rating">) => {
    const newResponse: CollegeResponse = {
      ...data,
      driveId,
      id: `resp-${Date.now()}`,
      respondedAt: new Date().toISOString(),
      responseStatus: "Pending",
      driveStage: "New",
      rating: 0,
    };
    setAllResponses(prev => ({
      ...prev,
      [driveId]: [newResponse, ...(prev[driveId] || [])],
    }));
    // Update response count on drive
    setAllCreatedDrives(prev =>
      prev.map(d => d.id === driveId ? { ...d, responses: d.responses + 1 } : d)
    );
  };

  const handleUpdateResponse = (driveId: string, responseId: string, updates: Partial<CollegeResponse>) => {
    setAllResponses(prev => ({
      ...prev,
      [driveId]: (prev[driveId] || []).map(r => r.id === responseId ? { ...r, ...updates } : r),
    }));
  };

  const handleViewDrive = (driveLink: CreatedDriveLink) => {
    setViewFormData({
      drive: {
        companyName: driveLink.companyName,
        driveName: driveLink.driveName,
        companyDescription: "",
        driveMode: driveLink.driveMode,
        responseDeadline: driveLink.responseDeadline,
        logo: driveLink.logo,
      },
      requirements: driveLink.requirements,
      isPreview: false,
      driveId: driveLink.id,
    });
    setActivePage("view-form");
  };

  const handleViewDashboard = (driveId: string) => {
    setResponsesTargetDriveId(driveId);
    setActivePage("drive-responses");
  };

  return (
    <div className="flex h-screen overflow-hidden" style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto relative"
          style={{ background: "radial-gradient(1200px 600px at -10% -10%, #dbeafe 0%, transparent 60%), radial-gradient(900px 500px at 110% 10%, #dbeafe 0%, transparent 55%), linear-gradient(180deg,#f5f6fb 0%,#eff6ff 100%)" }}>

          {activePage === "dashboard" && (
            <DashboardPage
              setActivePage={setActivePage}
              allCreatedDrives={allCreatedDrives}
              allResponses={allResponses}
            />
          )}

          {activePage === "campus-drive" && (
            <CampusDriveWizard
              onViewResponses={() => setActivePage("drive-responses")}
              onLaunch={handleLaunch}
              createdDrives={allCreatedDrives}
              onViewDrive={handleViewDrive}
            />
          )}

          {activePage === "launch-success" && launchedDrive && launchedDriveId && (
            <DriveSuccessScreen
              drive={launchedDrive}
              requirements={launchedRequirements}
              driveUrl={allCreatedDrives.find(d => d.id === launchedDriveId)?.url || ""}
              onViewDashboard={() => handleViewDashboard(launchedDriveId)}
              onViewForm={() => {
                setViewFormData({ drive: launchedDrive, requirements: launchedRequirements, isPreview: true, driveId: launchedDriveId });
                setActivePage("view-form");
              }}
              onCreateAnother={() => { setLaunchedDrive(null); setLaunchedDriveId(null); setActivePage("campus-drive"); }}
              onEdit={() => setActivePage("campus-drive")}
            />
          )}

          {activePage === "drive-responses" && (
            <DriveResponsesPage
              onCreateDrive={() => setActivePage("campus-drive")}
              createdDrives={allCreatedDrives}
              allResponses={allResponses}
              onUpdateResponse={handleUpdateResponse}
              initialDriveId={responsesTargetDriveId}
            />
          )}

          {activePage === "view-form" && viewFormData && (
            <CollegeResponseFormPage
              drive={viewFormData.drive}
              requirements={viewFormData.requirements}
              isPreview={viewFormData.isPreview}
              onBack={() => setActivePage(launchedDriveId ? "launch-success" : "drive-responses")}
              onViewDashboard={() => handleViewDashboard(viewFormData.driveId)}
              onSubmitResponse={data => handleSubmitResponse(viewFormData.driveId, data)}
            />
          )}

          {activePage === "job-post" && <JobPostWizard posts={jobPosts} setPosts={setJobPosts} />}
          {activePage === "job-responses" && <JobPostResponsesPage posts={jobPosts} setPosts={setJobPosts} onCreateNew={() => setActivePage("job-post")} />}
          {activePage === "outbound" && <CampusOutboundLinksPage />}
          {activePage === "hiring-requests" && <HiringRequestsPage />}
          {activePage === "profiles" && <ProfileSettingPage />}
        </main>
      </div>
    </div>
  );
}