import { useState } from "react";
import {
  Briefcase, Building2, Sparkles, Check, ChevronRight, ChevronLeft,
  Upload, X, Link2, Clock, FileText, MapPin, IndianRupee, Calendar,
  Globe, Users, Send, Eye, Save, Plus, Zap, Target, Award, TrendingUp,
  Linkedin, MessageSquare, Mail, Share2, Copy, Star, GraduationCap,
} from "lucide-react";

type Step = 1 | 2 | 3;

interface JobPostData {
  title: string;
  industry: string;
  jobFunction: string;
  experienceType: "fresher" | "experienced";
  logo: string | null;
  minExp: string;
  maxExp: string;
  skills: string[];
  notice: string;
  description: string;
  responsibilities: string[];
  location: string;
  ctcMin: string;
  ctcMax: string;
  hideCtc: boolean;
  deadline: string;
  audience: "anyone" | "connected" | "both";
  postLinkedinProfile: boolean;
  postLinkedinPage: boolean;
  requireResume: boolean;
  notifyTpos: boolean;
  screeningQ: string;
}

const initial: JobPostData = {
  title: "",
 industry: "",
  jobFunction: "",
  experienceType: "experienced",
  logo: null,
  minExp: "1",
  maxExp: "5",
  skills: [],
  notice: "Any notice period",
  description: "",
  responsibilities: [],
  location: "",
  ctcMin: "",
  ctcMax: "",
  hideCtc: false,
  deadline: "",
  audience: "anyone",
  postLinkedinProfile: false,
  postLinkedinPage: false,
  requireResume: true,
  notifyTpos: true,
  screeningQ: "",
};

const STEPS = [
  { id: 1, label: "Basics", icon: Briefcase, hint: "Core role info" },
  { id: 2, label: "Details", icon: FileText, hint: "Requirements" },
  { id: 3, label: "Publish", icon: Send, hint: "Share & launch" },
] as const;
const INDUSTRIES = [
  "Information Technology",
  "Software Development",
  "Artificial Intelligence & Machine Learning",
  "Cybersecurity",
  "Cloud Computing",
  "Data Analytics",
  "FinTech",
  "Banking & Financial Services",
  "Healthcare",
  "Education",
  "EdTech",
  "Telecommunications",
  "Manufacturing",
  "Automotive",
  "E-Commerce",
  "Retail",
  "Digital Marketing",
  "Media & Entertainment",
  "Consulting",
  "Human Resources",
  "Real Estate",
  "Construction",
  "Hospitality",
  "Travel & Tourism",
  "Government",
  "Non-Profit",
  "Others",
];

const JOB_FUNCTIONS = [
  "Software Engineering",
  "Frontend Development",
  "Backend Development",
  "Full Stack Development",
  "Mobile App Development",
  "DevOps Engineering",
  "Cloud Engineering",
  "Data Science",
  "Machine Learning Engineering",
  "Cybersecurity",
  "QA / Testing",
  "UI/UX Design",
  "Product Management",
  "Project Management",
  "Business Analysis",
  "Digital Marketing",
  "Sales",
  "Business Development",
  "Customer Support",
  "Human Resources",
  "Talent Acquisition",
  "Finance",
  "Operations",
  "Research & Development",
  "Mechanical Engineering",
  "Electrical Engineering",
  "Civil Engineering",
  "Embedded Systems",
  "Others",
];
export default function JobPostWizard() {
  const [step, setStep] = useState<Step>(1);
  const [data, setData] = useState<JobPostData>(initial);
  const [skillInput, setSkillInput] = useState("");
  const [respInput, setRespInput] = useState("");
  const [published, setPublished] = useState(false);
  const [showErrors, setShowErrors] = useState(false);
  const update = <K extends keyof JobPostData>(k: K, v: JobPostData[K]) =>
    setData((d) => ({ ...d, [k]: v }));

  const next = () => {
  if (step === 1) {
    setShowErrors(true);
    if (!data.title.trim() || !data.industry.trim() || !data.jobFunction.trim()) {
      return;
    }
  }
  if (step === 2) {
    setShowErrors(true);
    if (!data.description.trim() || !data.location.trim()) {
      return;
    }
  }
  if (step === 3) {
    setShowErrors(true);
    if (!data.deadline) {
      return;
    }
  }
  setShowErrors(false);
  setStep((s) => (s < 3 ? ((s + 1) as Step) : s));
};
  const back = () => setStep((s) => (s > 1 ? ((s - 1) as Step) : s));

  if (published) return <PublishedSuccess data={data} onReset={() => { setData(initial); setStep(1); setPublished(false); }} />;

  return (
    <div className="px-6 md:px-10 pb-16 max-w-6xl mx-auto">
      {/* Hero header */}
      <div
        className="relative overflow-hidden rounded-3xl p-6 md:p-8 mb-5 text-white shadow-2xl"
        style={{
          background:
            "linear-gradient(135deg,#1e3a8a 0%,#1d4ed8 45%,#1d4ed8 100%)",
        }}
      >
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full blur-3xl opacity-40" style={{ background: "#9333ea" }} />
        <div className="absolute -bottom-24 -left-16 w-80 h-80 rounded-full blur-3xl opacity-30" style={{ background: "#22d3ee" }} />
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md mb-3" style={{ background: "rgba(255,255,255,0.18)" }}>
              <Sparkles size={14} className="text-yellow-300" />
              SHAREABLE JOB POST
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Create a Job Post Link</h1>
            <p className="text-white/80 mt-2 text-sm md:text-base max-w-2xl">
              Build it in 3 quick steps. We'll generate a beautiful shareable link — post it on LinkedIn, WhatsApp, email, or notify your connected TPOs.
            </p>
          </div>
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-blue-700 font-semibold text-sm shadow-lg hover:scale-105 transition">
            <Save size={16} /> My Created Links
          </button>
        </div>
      </div>

      {/* Stepper — standalone cards outside the hero box */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {STEPS.map((s) => {
          const active = step === s.id;
          const done = step > s.id;
          const Icon = s.icon;
          return (
            <div
              key={s.id}
              className={`flex items-center gap-3 p-4 rounded-2xl border transition-all ${
                active
                  ? "bg-white border-blue-200 shadow-lg scale-[1.02]"
                  : done
                  ? "bg-blue-50 border-blue-100"
                  : "bg-white border-border"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold flex-shrink-0 ${
                  active ? "bg-gradient-to-br from-blue-600 to-purple-500 text-white shadow-md" : done ? "bg-emerald-400 text-white" : "bg-gray-100 text-gray-400"
                }`}
              >
                {done ? <Check size={18} /> : <Icon size={17} />}
              </div>
              <div>
                <div className={`text-[11px] uppercase tracking-wider font-semibold ${active ? "text-blue-600" : "text-muted-foreground"}`}>Step {s.id}</div>
                <div className={`text-sm font-bold leading-tight ${active ? "text-gray-900" : "text-gray-700"}`}>{s.label}</div>
                <div className="text-[11px] text-muted-foreground hidden md:block">{s.hint}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Body */}
      <div className="w-full">
        <div>
          {step === 1 && <Step1 data={data} update={update} showErrors={showErrors} />}
          {step === 2 && (
            <Step2
              data={data}
              update={update}
              skillInput={skillInput}
              setSkillInput={setSkillInput}
              respInput={respInput}
              setRespInput={setRespInput}
              showErrors={showErrors}
            />
          )}
          {step === 3 && <Step3 data={data} update={update} showErrors={showErrors} />}

          {/* Footer actions */}
          <div className="mt-6 flex items-center justify-between p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <span className="text-xs text-slate-500 font-medium">Step {step} of 3 · A shareable link is generated after publishing.</span>
            <div className="flex gap-2">
              {step > 1 && (
                <button onClick={back} className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-medium text-sm hover:bg-slate-50 inline-flex items-center gap-2">
                  <ChevronLeft size={16} /> Back
                </button>
              )}
              {step < 3 && (
                <button
                  onClick={next}
                  className="px-5 py-2.5 rounded-xl font-semibold text-sm text-white inline-flex items-center gap-2 shadow-lg hover:shadow-xl hover:scale-[1.02] transition"
                  style={{ background: "linear-gradient(135deg,#1d4ed8,#9333ea)" }}
                >
                  Continue <ChevronRight size={16} />
                </button>
              )}
              {step === 3 && (
                <>
                  <button className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-medium text-sm hover:bg-slate-50 inline-flex items-center gap-2">
                    <Eye size={16} /> Preview Link
                  </button>
                  <button
  onClick={() => {
    setShowErrors(true);

    if (!data.deadline) {
      return;
    }

    setPublished(true);
  }}
  className="px-5 py-2.5 rounded-xl font-semibold text-sm text-white inline-flex items-center gap-2 shadow-lg hover:shadow-xl hover:scale-[1.02] transition"
  style={{ background: "linear-gradient(135deg,#059669,#1d4ed8)" }}
>
  <Check size={16} /> Publish Job Post
</button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Step 1 ─────────────────────────────────────────────────────────────────
function Step1({
  data,
  update,
  showErrors,
}: {
  data: JobPostData;
  update: <K extends keyof JobPostData>(k: K, v: JobPostData[K]) => void;
  showErrors: boolean;
}) {
  return (
    <Card icon={Briefcase} title="Job basics" accent="from-blue-500 to-blue-500">
      <Field label="Job title" required>
  <input
    value={data.title}
    onChange={(e) => update("title", e.target.value)}
    placeholder="e.g. Software Development Intern"
    className={`w-full px-4 py-3 rounded-xl border ${
      showErrors && !data.title.trim()
        ? "border-red-500"
        : "border-slate-200"
    } focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm`}
  />
  {showErrors && !data.title.trim() && (
    <p className="text-red-500 text-xs mt-1">Job title is required</p>
  )}
</Field>
      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Industry" required>
  <select
  value={data.industry}
  onChange={(e) => update("industry", e.target.value)}
  className={`w-full px-4 py-3 rounded-xl border ${
    showErrors && !data.industry
      ? "border-red-500"
      : "border-slate-200"
  } text-sm text-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none bg-white`}
>
  <option value="" disabled className="text-slate-400">
    Select industry
  </option>

  {INDUSTRIES.map((industry) => (
    <option key={industry} value={industry}>
      {industry}
    </option>
  ))}
</select>
  {data.industry === "Others" && (
    <input
      placeholder="Enter Industry"
      className="mt-2 w-full px-4 py-3 rounded-xl border border-slate-200"
    />
  )}
</Field>
        <Field label="Job function" required>
  <select
  value={data.jobFunction}
  onChange={(e) => update("jobFunction", e.target.value)}
  className={`w-full px-4 py-3 rounded-xl border ${
    showErrors && !data.jobFunction
      ? "border-red-500"
      : "border-slate-200"
  } text-sm text-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none bg-white`}
>
  <option value="" disabled className="text-slate-400">
    Select function
  </option>

  {JOB_FUNCTIONS.map((func) => (
    <option key={func} value={func}>
      {func}
    </option>
  ))}
</select>
  {data.jobFunction === "Others" && (
    <input
      placeholder="Enter Job Function"
      className="mt-2 w-full px-4 py-3 rounded-xl border border-slate-200"
    />
  )}
</Field>
      </div>

      <Field label="Experience type" required>
        <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-slate-100">
          {(["fresher", "experienced"] as const).map((t) => {
            const active = data.experienceType === t;
            return (
              <button
                key={t}
                onClick={() => update("experienceType", t)}
                className={`px-4 py-3 rounded-xl text-sm font-semibold transition ${
                  active ? "text-white shadow-lg" : "text-slate-600 hover:text-slate-900"
                }`}
                style={active ? { background: "linear-gradient(135deg,#1d4ed8,#9333ea)" } : {}}
              >
                {t === "fresher" ? "Fresher (0–1 year)" : "Experienced (1+ years)"}
              </button>
            );
          })}
        </div>
      </Field>

      <Field label="Company Logo">
        <div className="flex items-center gap-4 p-4 rounded-2xl border-2 border-dashed border-slate-200 hover:border-blue-400 transition">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-100 to-pink-100 flex items-center justify-center overflow-hidden">
            {data.logo ? (
              <img src={data.logo} alt="logo" className="w-full h-full object-cover" />
            ) : (
              <Building2 size={28} className="text-blue-600" />
            )}
          </div>
          <div className="flex-1">
            <div className="text-sm font-semibold text-slate-800">Upload your company logo</div>
            <div className="text-xs text-slate-500">PNG, JPG up to 2MB — boosts trust by 40%</div>
          </div>
          <button className="px-4 py-2 rounded-xl text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 inline-flex items-center gap-2">
            <Upload size={14} /> Change Logo
          </button>
        </div>
      </Field>
    </Card>
  );
}

// ─── Step 2 ─────────────────────────────────────────────────────────────────
function Step2({
  data, update, skillInput, setSkillInput, respInput, setRespInput, showErrors,
}: {
  data: JobPostData;
  update: <K extends keyof JobPostData>(k: K, v: JobPostData[K]) => void;
  skillInput: string; setSkillInput: (s: string) => void;
  respInput: string; setRespInput: (s: string) => void;
  showErrors: boolean;
}) {
  const addSkill = () => {
    const v = skillInput.trim();
    if (v && !data.skills.includes(v)) update("skills", [...data.skills, v]);
    setSkillInput("");
  };
  const addResp = () => {
    const v = respInput.trim();
    if (v) update("responsibilities", [...data.responsibilities, v]);
    setRespInput("");
  };

  return (
    <div className="space-y-5">
      <Card icon={Clock} title="Experience requirements" accent="from-blue-500 to-blue-500">
        <div className="grid md:grid-cols-2 gap-4">
          <Field label="Min experience (years)">
            <input
              value={data.minExp}
              onChange={(e) => update("minExp", e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
            />
          </Field>
          <Field label="Max experience (years)">
            <input
              value={data.maxExp}
              onChange={(e) => update("maxExp", e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
            />
          </Field>
        </div>

        <Field label="Required skills">
          <div className="px-3 py-2 rounded-xl border border-slate-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-200">
            <div className="flex flex-wrap gap-2">
              {data.skills.map((s) => (
                <span key={s} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-blue-700 bg-gradient-to-r from-blue-100 to-pink-100">
                  {s}
                  <button onClick={() => update("skills", data.skills.filter((x) => x !== s))}>
                    <X size={12} />
                  </button>
                </span>
              ))}
              <input
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addSkill(); }
                }}
                placeholder={data.skills.length ? "" : "Type a skill and press Enter (e.g. React)"}
                className="flex-1 min-w-[160px] py-1 outline-none text-sm bg-transparent"
              />
            </div>
          </div>
          <div className="text-xs text-slate-500 mt-1">Press Enter or comma after each skill</div>
        </Field>

        <Field label="Notice period preference">
          <select
            value={data.notice}
            onChange={(e) => update("notice", e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm bg-white"
          >
            <option>Any notice period</option>
            <option>Immediate joiner</option>
            <option>15 days</option>
            <option>30 days</option>
            <option>60 days</option>
            <option>90 days</option>
          </select>
        </Field>
      </Card>

      <Card icon={FileText} title="Role details" accent="from-blue-500 to-blue-400">
        <Field label="Job description" required>
          <textarea
            value={data.description}
            onChange={(e) => update("description", e.target.value)}
            rows={5}
            placeholder="Describe what the role is about, the team, and what success looks like…"
           className={`w-full px-4 py-3 rounded-xl border ${
      showErrors && !data.description.trim()
        ? "border-red-500"
        : "border-slate-200"
    } focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm resize-y`}
  />
  {showErrors && !data.description.trim() && (
    <p className="text-red-500 text-xs mt-1">Job description is required</p>
  )}
</Field>

        <div className="flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-dashed border-slate-200 hover:border-blue-400 transition cursor-pointer">
          <Upload size={16} className="text-slate-500" />
          <span className="text-sm text-slate-600">Or upload JD file (PDF, DOC, DOCX)</span>
        </div>

        <Field label="Key responsibilities">
          <div className="flex gap-2">
            <input
              value={respInput}
              onChange={(e) => setRespInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addResp(); } }}
              placeholder="Add a responsibility and press Enter"
              className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
            />
            <button onClick={addResp} className="px-4 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100">
              <Plus size={18} />
            </button>
          </div>
          {data.responsibilities.length > 0 && (
            <ul className="mt-3 space-y-2">
              {data.responsibilities.map((r, i) => (
                <li key={i} className="flex items-start gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-gradient-to-br from-blue-500 to-pink-500 text-white text-[10px] flex items-center justify-center font-bold">{i + 1}</div>
                  <span className="flex-1 text-sm text-slate-700">{r}</span>
                  <button onClick={() => update("responsibilities", data.responsibilities.filter((_, j) => j !== i))}>
                    <X size={14} className="text-slate-400 hover:text-rose-500" />
                  </button>
                </li>
              ))}
            </ul>
          )}
          <div className="text-xs text-slate-500 mt-1">Each responsibility appears as a bullet on the job post</div>
        </Field>

        <div className="grid md:grid-cols-2 gap-4">
          <Field label="Location" required>
            <div className="relative">
              <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={data.location}
                onChange={(e) => update("location", e.target.value)}
                placeholder="e.g. Pune, Remote, Hybrid"
                className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
                showErrors && !data.location.trim()
                  ? "border-red-500"
                  : "border-slate-200"
              } focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm`}
              />
            </div>
            {showErrors && !data.location.trim() && (
              <p className="text-red-500 text-xs mt-1">Location is required</p>
            )}
          </Field>
          <Field label="CTC range">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <IndianRupee size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={data.ctcMin}
                  onChange={(e) => update("ctcMin", e.target.value)}
                  placeholder="Min (LPA)"
                  className="w-full pl-9 pr-3 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
                />
              </div>
              <span className="text-xs text-slate-500">to</span>
              <div className="relative flex-1">
                <IndianRupee size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={data.ctcMax}
                  onChange={(e) => update("ctcMax", e.target.value)}
                  placeholder="Max (LPA)"
                  className="w-full pl-9 pr-3 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
                />
              </div>
            </div>
            <label className="mt-2 inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
              <input type="checkbox" checked={data.hideCtc} onChange={(e) => update("hideCtc", e.target.checked)} className="rounded accent-violet-600" />
              Hide CTC from public post
            </label>
          </Field>
        </div>
      </Card>
    </div>
  );
}

// ─── Step 3 ─────────────────────────────────────────────────────────────────
function Step3({
  data,
  update,
  showErrors,
}: {
  data: JobPostData;
  update: <K extends keyof JobPostData>(
    k: K,
    v: JobPostData[K]
  ) => void;
  showErrors: boolean;
}) {
  const audiences = [
    { id: "anyone" as const, icon: Globe, title: "Anyone with the link", desc: "Share on LinkedIn, WhatsApp, email — anyone can apply", accent: "from-blue-500 to-pink-500" },
    { id: "connected" as const, icon: GraduationCap, title: "Connected colleges only", desc: "Only TPOs from colleges you are connected with on TPOBridge get notified", accent: "from-cyan-500 to-blue-600" },
    { id: "both" as const, icon: Share2, title: "Both (link + connected notify)", desc: "Public link for sharing, plus automatic notification to connected colleges", accent: "from-emerald-500 to-blue-500" },
  ];

  return (
    <Card icon={Send} title="Application settings" accent="from-blue-500 to-blue-500">
      <Field label="Application deadline" required>
        <div className="relative">
          <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="date"
            value={data.deadline}
            onChange={(e) => update("deadline", e.target.value)}
            className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
              showErrors && !data.deadline
                ? "border-red-500"
                : "border-slate-200"
            } focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm`}
          />
        </div>
        {showErrors && !data.deadline && (
          <p className="text-red-500 text-xs mt-1">Application deadline is required</p>
        )}
      </Field>

      <Field label="Who can see and apply?">
        <div className="space-y-2.5">
          {audiences.map((a) => {
            const active = data.audience === a.id;
            const Icon = a.icon;
            return (
              <button
                key={a.id}
                onClick={() => update("audience", a.id)}
                className={`w-full text-left flex items-start gap-3 p-4 rounded-2xl border-2 transition ${
                  active ? "border-blue-500 bg-gradient-to-br from-blue-50 to-pink-50 shadow-md" : "border-slate-200 hover:border-blue-300 bg-white"
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white bg-gradient-to-br ${a.accent} shadow`}>
                  <Icon size={18} />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-bold text-slate-900">{a.title}</div>
                  <div className="text-xs text-slate-600 mt-0.5">{a.desc}</div>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${active ? "border-blue-600 bg-blue-600" : "border-slate-300"}`}>
                  {active && <Check size={12} className="text-white" />}
                </div>
              </button>
            );
          })}
        </div>
      </Field>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100">
          <div className="flex items-center gap-2 mb-3">
            <Linkedin size={16} className="text-blue-600" />
            <div className="text-sm font-bold text-slate-900">Promotion preferences</div>
          </div>
          <Toggle label="Post this job to your LinkedIn profile" value={data.postLinkedinProfile} onChange={(v) => update("postLinkedinProfile", v)} />
          <Toggle label="Post this job to TPOBridge LinkedIn page" value={data.postLinkedinPage} onChange={(v) => update("postLinkedinPage", v)} />
        </div>

        <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100">
          <div className="flex items-center gap-2 mb-3">
            <Zap size={16} className="text-emerald-600" />
            <div className="text-sm font-bold text-slate-900">Application options</div>
          </div>
          <Toggle label="Require resume upload (PDF, max 2MB)" value={data.requireResume} onChange={(v) => update("requireResume", v)} />
          <Toggle label="Notify connected TPOs when this post goes live" value={data.notifyTpos} onChange={(v) => update("notifyTpos", v)} />
        </div>
      </div>

      <Field label="Screening question (optional)">
        <input
          value={data.screeningQ}
          onChange={(e) => update("screeningQ", e.target.value)}
          placeholder="e.g. Why do you want to join our company?"
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
        />
        <div className="text-xs text-slate-500 mt-1">One short-answer question shown to every applicant</div>
      </Field>
    </Card>
  );
}

// ─── Published Success ──────────────────────────────────────────────────────
function PublishedSuccess({ data, onReset }: { data: JobPostData; onReset: () => void }) {
  const link = `https://tpobridge.com/j/${(data.title || "job").toLowerCase().replace(/\s+/g, "-").slice(0, 24)}-${Math.random().toString(36).slice(2, 6)}`;
  return (
    <div className="px-6 md:px-10 pb-16 max-w-3xl mx-auto">
      <div className="relative overflow-hidden rounded-3xl p-8 text-white shadow-2xl"
        style={{ background: "linear-gradient(135deg,#059669 0%,#0d9488 50%,#1d4ed8 100%)" }}>
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full blur-3xl opacity-40 bg-yellow-300" />
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center mb-4">
            <Check size={32} />
          </div>
          <h2 className="text-3xl font-extrabold">Your job post is live! 🎉</h2>
          <p className="text-white/85 mt-2">Share the link below across LinkedIn, WhatsApp, email or wait for connected TPOs to notify their students.</p>

          <div className="mt-6 flex items-center gap-2 p-2 pl-4 rounded-2xl bg-white/15 backdrop-blur border border-white/30">
            <Link2 size={16} />
            <span className="flex-1 text-sm font-mono truncate">{link}</span>
            <button onClick={() => navigator.clipboard?.writeText(link)} className="px-3 py-2 rounded-xl bg-white text-emerald-700 font-semibold text-xs inline-flex items-center gap-1.5">
              <Copy size={14} /> Copy
            </button>
          </div>

          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-2">
            {[{ icon: Linkedin, label: "LinkedIn" }, { icon: MessageSquare, label: "WhatsApp" }, { icon: Mail, label: "Email" }, { icon: Share2, label: "More" }].map((s) => {
              const I = s.icon;
              return (
                <button key={s.label} className="px-3 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur border border-white/20 text-sm font-semibold inline-flex items-center justify-center gap-2">
                  <I size={14} /> {s.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-5 flex justify-center">
        <button onClick={onReset} className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 inline-flex items-center gap-2">
          <Plus size={16} /> Create another post
        </button>
      </div>
    </div>
  );
}

// ─── Atoms ──────────────────────────────────────────────────────────────────
function Card({ icon: Icon, title, accent, children }: { icon: any; title: string; accent: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden">
      <div className={`px-6 py-4 flex items-center gap-3 bg-gradient-to-r ${accent} text-white`}>
        <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
          <Icon size={18} />
        </div>
        <div className="font-bold text-base">{title}</div>
      </div>
      <div className="p-6 space-y-5">{children}</div>
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-1.5">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
      {children}
    </div>
  );
}

function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-3 py-1.5 cursor-pointer">
      <button
        type="button"
        onClick={() => onChange(!value)}
        className={`relative w-10 h-5.5 rounded-full transition ${value ? "bg-gradient-to-r from-blue-600 to-pink-500" : "bg-slate-300"}`}
        style={{ height: 22, width: 40 }}
      >
        <span className={`absolute top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow transition ${value ? "left-[20px]" : "left-0.5"}`} />
      </button>
      <span className="text-sm text-slate-700">{label}</span>
    </label>
  );
}

function Pill({ icon: Icon, children }: { icon: any; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold text-slate-700 bg-white border border-slate-200">
      <Icon size={11} /> {children}
    </span>
  );
}

function Bullet({ icon: Icon, children }: { icon: any; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 py-1.5 text-xs text-slate-700">
      <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-100 to-pink-100 flex items-center justify-center">
        <Icon size={12} className="text-blue-700" />
      </div>
      {children}
    </div>
  );
}
