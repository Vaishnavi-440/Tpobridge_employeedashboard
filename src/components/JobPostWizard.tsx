























// import { useState } from "react";
// import {
//   Briefcase, Building2, Sparkles, Check, ChevronRight, ChevronLeft,
//   Upload, X, Link2, Clock, FileText, MapPin, IndianRupee, Calendar,
//   Globe, Send, Eye, Save, Plus, Zap, Target, Award, TrendingUp,
//   Linkedin, MessageSquare, Mail, Share2, Copy, Star, GraduationCap,
// } from "lucide-react";
// import type { JobPost, JobStatus } from "./JobPostResponsesPage";

// type Step = 1 | 2 | 3;

// interface JobPostData {
//   title: string;
//   industry: string;
//   jobFunction: string;
//   experienceType: "fresher" | "experienced";
//   logo: string | null;
//   minExp: string;
//   maxExp: string;
//   skills: string[];
//   notice: string;
//   description: string;
//   responsibilities: string[];
//   location: string;
//   ctcMin: string;
//   ctcMax: string;
//   hideCtc: boolean;
//   deadline: string;
//   audience: "anyone" | "connected" | "both";
//   postLinkedinProfile: boolean;
//   postLinkedinPage: boolean;
//   requireResume: boolean;
//   notifyTpos: boolean;
//   screeningQ: string;
// }

// const initial: JobPostData = {
//   title: "",
//   industry: "Information Technology",
//   jobFunction: "Software Engineering",
//   experienceType: "experienced",
//   logo: null,
//   minExp: "1",
//   maxExp: "5",
//   skills: [],
//   notice: "Any notice period",
//   description: "",
//   responsibilities: [],
//   location: "",
//   ctcMin: "",
//   ctcMax: "",
//   hideCtc: false,
//   deadline: "",
//   audience: "anyone",
//   postLinkedinProfile: false,
//   postLinkedinPage: false,
//   requireResume: true,
//   notifyTpos: true,
//   screeningQ: "",
// };

// const STEPS = [
//   { id: 1, label: "Basics", icon: Briefcase, hint: "Core role info" },
//   { id: 2, label: "Details", icon: FileText, hint: "Requirements" },
//   { id: 3, label: "Publish", icon: Send, hint: "Share & launch" },
// ] as const;

// function wizardToJobPost(data: JobPostData): JobPost {
//   return {
//     id: Date.now().toString(),
//     title: data.title || "Untitled Role",
//     industry: data.industry,
//     function: data.jobFunction,
//     location: data.location || "Remote",
//     batch: "2027",
//     ctc: data.hideCtc ? "Not disclosed" : `Rs ${data.ctcMin}-${data.ctcMax} LPA`,
//     status: "Live" as JobStatus,
//     createdAt: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
//     deadline: data.deadline || "",
//     visits: 0,
//     applications: 0,
//     shortlisted: 0,
//   };
// }

// export default function JobPostWizard() {
//   const [step, setStep] = useState<Step>(1);
//   const [data, setData] = useState<JobPostData>(initial);
//   const [skillInput, setSkillInput] = useState("");
//   const [respInput, setRespInput] = useState("");
//   const [published, setPublished] = useState(false);
//   const [createdPosts, setCreatedPosts] = useState<JobPost[]>([]);

//   const update = <K extends keyof JobPostData>(k: K, v: JobPostData[K]) =>
//     setData((d) => ({ ...d, [k]: v }));

//   const next = () => setStep((s) => (s < 3 ? ((s + 1) as Step) : s));
//   const back = () => setStep((s) => (s > 1 ? ((s - 1) as Step) : s));

//   const handlePublish = () => {
//     const post = wizardToJobPost(data);
//     setCreatedPosts(prev => [post, ...prev]);
//     setPublished(true);
//   };

//   const handleReset = () => {
//     setData(initial);
//     setStep(1);
//     setPublished(false);
//   };

//   if (published) return (
//     <PublishedSuccess
//       data={data}
//       createdPosts={createdPosts}
//       onReset={handleReset}
//     />
//   );

//   return (
//     <div className="px-6 md:px-10 pb-16 max-w-6xl mx-auto">
//       {/* Hero header */}
//       <div
//         className="relative overflow-hidden rounded-3xl p-6 md:p-8 mb-5 text-white shadow-2xl"
//         style={{
//           background: "linear-gradient(135deg,#1e3a8a 0%,#1d4ed8 45%,#1d4ed8 100%)",
//         }}
//       >
//         <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full blur-3xl opacity-40" style={{ background: "#9333ea" }} />
//         <div className="absolute -bottom-24 -left-16 w-80 h-80 rounded-full blur-3xl opacity-30" style={{ background: "#22d3ee" }} />
//         <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//           <div>
//             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md mb-3" style={{ background: "rgba(255,255,255,0.18)" }}>
//               <Sparkles size={14} className="text-yellow-300" />
//               SHAREABLE JOB POST
//             </div>
//             <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Create a Job Post Link</h1>
//             <p className="text-white/80 mt-2 text-sm md:text-base max-w-2xl">
//               Build it in 3 quick steps. We'll generate a beautiful shareable link — post it on LinkedIn, WhatsApp, email, or notify your connected TPOs.
//             </p>
//           </div>
//           <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-blue-700 font-semibold text-sm shadow-lg">
//             <Save size={16} /> {createdPosts.length} Created Links
//           </div>
//         </div>
//       </div>

//       {/* Stepper */}
//       <div className="grid grid-cols-3 gap-3 mb-6">
//         {STEPS.map((s) => {
//           const active = step === s.id;
//           const done = step > s.id;
//           const Icon = s.icon;
//           return (
//             <div
//               key={s.id}
//               className={`flex items-center gap-3 p-4 rounded-2xl border transition-all ${
//                 active
//                   ? "bg-white border-blue-200 shadow-lg scale-[1.02]"
//                   : done
//                   ? "bg-blue-50 border-blue-100"
//                   : "bg-white border-slate-200"
//               }`}
//             >
//               <div
//                 className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold flex-shrink-0 ${
//                   active ? "bg-gradient-to-br from-blue-600 to-pink-500 text-white shadow-md" : done ? "bg-emerald-400 text-white" : "bg-gray-100 text-gray-400"
//                 }`}
//               >
//                 {done ? <Check size={18} /> : <Icon size={17} />}
//               </div>
//               <div>
//                 <div className={`text-[11px] uppercase tracking-wider font-semibold ${active ? "text-blue-600" : "text-slate-500"}`}>Step {s.id}</div>
//                 <div className={`text-sm font-bold leading-tight ${active ? "text-gray-900" : "text-gray-700"}`}>{s.label}</div>
//                 <div className="text-[11px] text-slate-500 hidden md:block">{s.hint}</div>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Body */}
//       <div className="grid lg:grid-cols-[1fr_320px] gap-6">
//         <div>
//           {step === 1 && <Step1 data={data} update={update} />}
//           {step === 2 && (
//             <Step2
//               data={data}
//               update={update}
//               skillInput={skillInput}
//               setSkillInput={setSkillInput}
//               respInput={respInput}
//               setRespInput={setRespInput}
//             />
//           )}
//           {step === 3 && <Step3 data={data} update={update} />}

//           {/* Footer actions */}
//           <div className="mt-6 flex items-center justify-between p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
//             <span className="text-xs text-slate-500 font-medium">Step {step} of 3 — A shareable link is generated after publishing.</span>
//             <div className="flex gap-2">
//               {step > 1 && (
//                 <button onClick={back} className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-medium text-sm hover:bg-slate-50 inline-flex items-center gap-2">
//                   <ChevronLeft size={16} /> Back
//                 </button>
//               )}
//               {step < 3 && (
//                 <button
//                   onClick={next}
//                   className="px-5 py-2.5 rounded-xl font-semibold text-sm text-white inline-flex items-center gap-2 shadow-lg hover:shadow-xl hover:scale-[1.02] transition"
//                   style={{ background: "linear-gradient(135deg,#1d4ed8,#9333ea)" }}
//                 >
//                   Continue <ChevronRight size={16} />
//                 </button>
//               )}
//               {step === 3 && (
//                 <>
//                   <button className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-medium text-sm hover:bg-slate-50 inline-flex items-center gap-2">
//                     <Eye size={16} /> Preview Link
//                   </button>
//                   <button
//                     onClick={handlePublish}
//                     className="px-5 py-2.5 rounded-xl font-semibold text-sm text-white inline-flex items-center gap-2 shadow-lg hover:shadow-xl hover:scale-[1.02] transition"
//                     style={{ background: "linear-gradient(135deg,#059669,#1d4ed8)" }}
//                   >
//                     <Check size={16} /> Publish Job Post
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Side rail */}
//         <SideRail data={data} />
//       </div>
//     </div>
//   );
// }

// function Step1({ data, update }: { data: JobPostData; update: <K extends keyof JobPostData>(k: K, v: JobPostData[K]) => void }) {
//   return (
//     <Card icon={Briefcase} title="Job basics" accent="from-blue-500 to-fuchsia-500">
//       <Field label="Job title" required>
//         <input
//           value={data.title}
//           onChange={(e) => update("title", e.target.value)}
//           placeholder="e.g. Software Development Intern"
//           className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
//         />
//       </Field>
//       <div className="grid md:grid-cols-2 gap-4">
//         <Field label="Industry" required>
//           <input
//             value={data.industry}
//             onChange={(e) => update("industry", e.target.value)}
//             className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
//           />
//         </Field>
//         <Field label="Job function" required>
//           <input
//             value={data.jobFunction}
//             onChange={(e) => update("jobFunction", e.target.value)}
//             className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
//           />
//         </Field>
//       </div>

//       <Field label="Experience type" required>
//         <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-slate-100">
//           {(["fresher", "experienced"] as const).map((t) => {
//             const active = data.experienceType === t;
//             return (
//               <button
//                 key={t}
//                 onClick={() => update("experienceType", t)}
//                 className={`px-4 py-3 rounded-xl text-sm font-semibold transition ${
//                   active ? "text-white shadow-lg" : "text-slate-600 hover:text-slate-900"
//                 }`}
//                 style={active ? { background: "linear-gradient(135deg,#1d4ed8,#9333ea)" } : {}}
//               >
//                 {t === "fresher" ? "Fresher (0-1 year)" : "Experienced (1+ years)"}
//               </button>
//             );
//           })}
//         </div>
//       </Field>

//       <Field label="Company Logo">
//         <div className="flex items-center gap-4 p-4 rounded-2xl border-2 border-dashed border-slate-200 hover:border-blue-400 transition cursor-pointer">
//           <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-100 to-pink-100 flex items-center justify-center overflow-hidden">
//             {data.logo ? (
//               <img src={data.logo} alt="logo" className="w-full h-full object-cover" />
//             ) : (
//               <Building2 size={28} className="text-blue-600" />
//             )}
//           </div>
//           <div className="flex-1">
//             <div className="text-sm font-semibold text-slate-800">Upload your company logo</div>
//             <div className="text-xs text-slate-500">PNG, JPG up to 2MB — boosts trust by 40%</div>
//           </div>
//           <button className="px-4 py-2 rounded-xl text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 inline-flex items-center gap-2">
//             <Upload size={14} /> Change Logo
//           </button>
//         </div>
//       </Field>
//     </Card>
//   );
// }

// function Step2({
//   data, update, skillInput, setSkillInput, respInput, setRespInput,
// }: {
//   data: JobPostData;
//   update: <K extends keyof JobPostData>(k: K, v: JobPostData[K]) => void;
//   skillInput: string; setSkillInput: (s: string) => void;
//   respInput: string; setRespInput: (s: string) => void;
// }) {
//   const addSkill = () => {
//     const v = skillInput.trim();
//     if (v && !data.skills.includes(v)) update("skills", [...data.skills, v]);
//     setSkillInput("");
//   };
//   const addResp = () => {
//     const v = respInput.trim();
//     if (v) update("responsibilities", [...data.responsibilities, v]);
//     setRespInput("");
//   };

//   return (
//     <div className="space-y-5">
//       <Card icon={Clock} title="Experience requirements" accent="from-cyan-500 to-blue-500">
//         <div className="grid md:grid-cols-2 gap-4">
//           <Field label="Min experience (years)">
//             <input
//               value={data.minExp}
//               onChange={(e) => update("minExp", e.target.value)}
//               className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
//             />
//           </Field>
//           <Field label="Max experience (years)">
//             <input
//               value={data.maxExp}
//               onChange={(e) => update("maxExp", e.target.value)}
//               className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
//             />
//           </Field>
//         </div>

//         <Field label="Required skills">
//           <div className="px-3 py-2 rounded-xl border border-slate-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-200">
//             <div className="flex flex-wrap gap-2">
//               {data.skills.map((s) => (
//                 <span key={s} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-blue-700 bg-gradient-to-r from-blue-100 to-pink-100">
//                   {s}
//                   <button onClick={() => update("skills", data.skills.filter((x) => x !== s))}>
//                     <X size={12} />
//                   </button>
//                 </span>
//               ))}
//               <input
//                 value={skillInput}
//                 onChange={(e) => setSkillInput(e.target.value)}
//                 onKeyDown={(e) => {
//                   if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addSkill(); }
//                 }}
//                 placeholder={data.skills.length ? "" : "Type a skill and press Enter (e.g. React)"}
//                 className="flex-1 min-w-[160px] py-1 outline-none text-sm bg-transparent"
//               />
//             </div>
//           </div>
//           <div className="text-xs text-slate-500 mt-1">Press Enter or comma after each skill</div>
//         </Field>

//         <Field label="Notice period preference">
//           <select
//             value={data.notice}
//             onChange={(e) => update("notice", e.target.value)}
//             className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm bg-white"
//           >
//             <option>Any notice period</option>
//             <option>Immediate joiner</option>
//             <option>15 days</option>
//             <option>30 days</option>
//             <option>60 days</option>
//             <option>90 days</option>
//           </select>
//         </Field>
//       </Card>

//       <Card icon={FileText} title="Role details" accent="from-pink-500 to-orange-400">
//         <Field label="Job description" required>
//           <textarea
//             value={data.description}
//             onChange={(e) => update("description", e.target.value)}
//             rows={5}
//             placeholder="Describe what the role is about, the team, and what success looks like…"
//             className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm resize-y"
//           />
//         </Field>

//         <div className="flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-dashed border-slate-200 hover:border-blue-400 transition cursor-pointer">
//           <Upload size={16} className="text-slate-500" />
//           <span className="text-sm text-slate-600">Or upload JD file (PDF, DOC, DOCX)</span>
//         </div>

//         <Field label="Key responsibilities">
//           <div className="flex gap-2">
//             <input
//               value={respInput}
//               onChange={(e) => setRespInput(e.target.value)}
//               onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addResp(); } }}
//               placeholder="Add a responsibility and press Enter"
//               className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
//             />
//             <button onClick={addResp} className="px-4 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100">
//               <Plus size={18} />
//             </button>
//           </div>
//           {data.responsibilities.length > 0 && (
//             <ul className="mt-3 space-y-2">
//               {data.responsibilities.map((r, i) => (
//                 <li key={i} className="flex items-start gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-100">
//                   <div className="mt-0.5 w-5 h-5 rounded-full bg-gradient-to-br from-blue-500 to-pink-500 text-white text-[10px] flex items-center justify-center font-bold">{i + 1}</div>
//                   <span className="flex-1 text-sm text-slate-700">{r}</span>
//                   <button onClick={() => update("responsibilities", data.responsibilities.filter((_, j) => j !== i))}>
//                     <X size={14} className="text-slate-400 hover:text-rose-500" />
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           )}
//           <div className="text-xs text-slate-500 mt-1">Each responsibility appears as a bullet on the job post</div>
//         </Field>

//         <div className="grid md:grid-cols-2 gap-4">
//           <Field label="Location" required>
//             <div className="relative">
//               <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//               <input
//                 value={data.location}
//                 onChange={(e) => update("location", e.target.value)}
//                 placeholder="e.g. Pune, Remote, Hybrid"
//                 className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
//               />
//             </div>
//           </Field>
//           <Field label="CTC range">
//             <div className="flex items-center gap-2">
//               <div className="relative flex-1">
//                 <IndianRupee size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//                 <input
//                   value={data.ctcMin}
//                   onChange={(e) => update("ctcMin", e.target.value)}
//                   placeholder="Min (LPA)"
//                   className="w-full pl-9 pr-3 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
//                 />
//               </div>
//               <span className="text-xs text-slate-500">to</span>
//               <div className="relative flex-1">
//                 <IndianRupee size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//                 <input
//                   value={data.ctcMax}
//                   onChange={(e) => update("ctcMax", e.target.value)}
//                   placeholder="Max (LPA)"
//                   className="w-full pl-9 pr-3 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
//                 />
//               </div>
//             </div>
//             <label className="mt-2 inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
//               <input type="checkbox" checked={data.hideCtc} onChange={(e) => update("hideCtc", e.target.checked)} className="rounded accent-violet-600" />
//               Hide CTC from public post
//             </label>
//           </Field>
//         </div>
//       </Card>
//     </div>
//   );
// }

// function Step3({ data, update }: { data: JobPostData; update: <K extends keyof JobPostData>(k: K, v: JobPostData[K]) => void }) {
//   const audiences = [
//     { id: "anyone" as const, icon: Globe, title: "Anyone with the link", desc: "Share on LinkedIn, WhatsApp, email — anyone can apply", accent: "from-blue-500 to-pink-500" },
//     { id: "connected" as const, icon: GraduationCap, title: "Connected colleges only", desc: "Only TPOs from colleges you are connected with on TPOBridge get notified", accent: "from-cyan-500 to-blue-600" },
//     { id: "both" as const, icon: Share2, title: "Both (link + connected notify)", desc: "Public link for sharing, plus automatic notification to connected colleges", accent: "from-emerald-500 to-blue-500" },
//   ];

//   return (
//     <Card icon={Send} title="Application settings" accent="from-emerald-500 to-cyan-500">
//       <Field label="Application deadline" required>
//         <div className="relative">
//           <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
//           <input
//             type="date"
//             value={data.deadline}
//             onChange={(e) => update("deadline", e.target.value)}
//             className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
//           />
//         </div>
//       </Field>

//       <Field label="Who can see and apply?">
//         <div className="space-y-2.5">
//           {audiences.map((a) => {
//             const active = data.audience === a.id;
//             const Icon = a.icon;
//             return (
//               <button
//                 key={a.id}
//                 onClick={() => update("audience", a.id)}
//                 className={`w-full text-left flex items-start gap-3 p-4 rounded-2xl border-2 transition ${
//                   active ? "border-blue-500 bg-gradient-to-br from-blue-50 to-pink-50 shadow-md" : "border-slate-200 hover:border-blue-300 bg-white"
//                 }`}
//               >
//                 <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white bg-gradient-to-br ${a.accent} shadow`}>
//                   <Icon size={18} />
//                 </div>
//                 <div className="flex-1">
//                   <div className="text-sm font-bold text-slate-900">{a.title}</div>
//                   <div className="text-xs text-slate-600 mt-0.5">{a.desc}</div>
//                 </div>
//                 <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${active ? "border-blue-600 bg-blue-600" : "border-slate-300"}`}>
//                   {active && <Check size={12} className="text-white" />}
//                 </div>
//               </button>
//             );
//           })}
//         </div>
//       </Field>

//       <div className="grid md:grid-cols-2 gap-4">
//         <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100">
//           <div className="flex items-center gap-2 mb-3">
//             <Linkedin size={16} className="text-blue-600" />
//             <div className="text-sm font-bold text-slate-900">Promotion preferences</div>
//           </div>
//           <Toggle label="Post this job to your LinkedIn profile" value={data.postLinkedinProfile} onChange={(v) => update("postLinkedinProfile", v)} />
//           <Toggle label="Post this job to TPOBridge LinkedIn page" value={data.postLinkedinPage} onChange={(v) => update("postLinkedinPage", v)} />
//         </div>

//         <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100">
//           <div className="flex items-center gap-2 mb-3">
//             <Zap size={16} className="text-emerald-600" />
//             <div className="text-sm font-bold text-slate-900">Application options</div>
//           </div>
//           <Toggle label="Require resume upload (PDF, max 2MB)" value={data.requireResume} onChange={(v) => update("requireResume", v)} />
//           <Toggle label="Notify connected TPOs when this post goes live" value={data.notifyTpos} onChange={(v) => update("notifyTpos", v)} />
//         </div>
//       </div>

//       <Field label="Screening question (optional)">
//         <input
//           value={data.screeningQ}
//           onChange={(e) => update("screeningQ", e.target.value)}
//           placeholder="e.g. Why do you want to join our company?"
//           className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
//         />
//         <div className="text-xs text-slate-500 mt-1">One short-answer question shown to every applicant</div>
//       </Field>
//     </Card>
//   );
// }

// function PublishedSuccess({ data, createdPosts, onReset }: { data: JobPostData; createdPosts: JobPost[]; onReset: () => void }) {
//   const link = `https://tpobridge.com/j/${(data.title || "job").toLowerCase().replace(/\s+/g, "-").slice(0, 24)}-${Math.random().toString(36).slice(2, 6)}`;
//   return (
//     <div className="px-6 md:px-10 pb-16 max-w-3xl mx-auto">
//       <div className="relative overflow-hidden rounded-3xl p-8 text-white shadow-2xl"
//         style={{ background: "linear-gradient(135deg,#059669 0%,#0d9488 50%,#1d4ed8 100%)" }}>
//         <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full blur-3xl opacity-40 bg-yellow-300" />
//         <div className="relative">
//           <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center mb-4">
//             <Check size={32} />
//           </div>
//           <h2 className="text-3xl font-extrabold">Your job post is live!</h2>
//           <p className="text-white/85 mt-2">Share the link below across LinkedIn, WhatsApp, email or wait for connected TPOs to notify their students.</p>

//           <div className="mt-6 flex items-center gap-2 p-2 pl-4 rounded-2xl bg-white/15 backdrop-blur border border-white/30">
//             <Link2 size={16} />
//             <span className="flex-1 text-sm font-mono truncate">{link}</span>
//             <button onClick={() => navigator.clipboard?.writeText(link)} className="px-3 py-2 rounded-xl bg-white text-emerald-700 font-semibold text-xs inline-flex items-center gap-1.5">
//               <Copy size={14} /> Copy
//             </button>
//           </div>

//           <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-2">
//             {[{ icon: Linkedin, label: "LinkedIn" }, { icon: MessageSquare, label: "WhatsApp" }, { icon: Mail, label: "Email" }, { icon: Share2, label: "More" }].map((s) => {
//               const I = s.icon;
//               return (
//                 <button key={s.label} className="px-3 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur border border-white/20 text-sm font-semibold inline-flex items-center justify-center gap-2">
//                   <I size={14} /> {s.label}
//                 </button>
//               );
//             })}
//           </div>
//         </div>
//       </div>

//       {/* Created posts list */}
//       {createdPosts.length > 0 && (
//         <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
//           <div className="flex items-center justify-between mb-3">
//             <h3 className="text-sm font-bold text-slate-900">Your Created Posts</h3>
//             <span className="text-xs text-slate-500">{createdPosts.length} total</span>
//           </div>
//           <div className="space-y-2">
//             {createdPosts.map((post) => (
//               <div key={post.id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
//                 <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
//                   <Briefcase size={14} className="text-blue-600" />
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <div className="text-sm font-semibold text-slate-900 truncate">{post.title}</div>
//                   <div className="text-xs text-slate-500">{post.location} - {post.ctc}</div>
//                 </div>
//                 <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-700">{post.status}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       <div className="mt-5 flex justify-center">
//         <button onClick={onReset} className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 inline-flex items-center gap-2">
//           <Plus size={16} /> Create another post
//         </button>
//       </div>
//     </div>
//   );
// }

// function SideRail({ data }: { data: JobPostData }) {
//   return (
//     <div className="space-y-4">
//       <div className="rounded-2xl p-5 bg-white border border-slate-200 shadow-sm sticky top-4">
//         <div className="flex items-center gap-2 text-xs font-bold text-blue-700 mb-3">
//           <Eye size={14} /> LIVE PREVIEW
//         </div>
//         <div className="rounded-xl p-4 bg-gradient-to-br from-slate-50 to-blue-50 border border-slate-100">
//           <div className="flex items-start gap-3">
//             <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-pink-500 flex items-center justify-center text-white">
//               <Building2 size={20} />
//             </div>
//             <div className="flex-1 min-w-0">
//               <div className="font-bold text-slate-900 text-sm truncate">{data.title || "Job Title"}</div>
//               <div className="text-xs text-slate-500">{data.jobFunction} - {data.industry}</div>
//             </div>
//           </div>
//           <div className="mt-3 flex flex-wrap gap-1.5">
//             {data.location && <Pill icon={MapPin}>{data.location}</Pill>}
//             {(data.ctcMin || data.ctcMax) && !data.hideCtc && (
//               <Pill icon={IndianRupee}>{data.ctcMin || "?"}-{data.ctcMax || "?"} LPA</Pill>
//             )}
//             <Pill icon={Clock}>{data.minExp}-{data.maxExp} yrs</Pill>
//           </div>
//           {data.skills.length > 0 && (
//             <div className="mt-3 flex flex-wrap gap-1.5">
//               {data.skills.slice(0, 6).map((s) => (
//                 <span key={s} className="px-2 py-0.5 rounded-full text-[10px] font-semibold text-blue-700 bg-blue-100">{s}</span>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>

//       <div className="rounded-2xl p-5 bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200">
//         <div className="flex items-center gap-2 mb-2">
//           <Star size={14} className="text-amber-600 fill-amber-500" />
//           <div className="text-xs font-bold text-amber-900">PRO TIP</div>
//         </div>
//         <div className="text-xs text-amber-900/80 leading-relaxed">
//           Posts with a logo and 3+ skills receive <b>2.4x more applications</b>. Add them to stand out.
//         </div>
//       </div>

//       <div className="rounded-2xl p-5 bg-white border border-slate-200">
//         <div className="text-xs font-bold text-slate-500 mb-3">WHY USE LINKS</div>
//         <Bullet icon={Target}>Track every applicant in one dashboard</Bullet>
//         <Bullet icon={TrendingUp}>Boost reach via connected TPOs</Bullet>
//         <Bullet icon={Award}>Build a branded recruiter profile</Bullet>
//       </div>
//     </div>
//   );
// }

// function Card({ icon: Icon, title, accent, children }: { icon: React.ElementType; title: string; accent: string; children: React.ReactNode }) {
//   return (
//     <div className="rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden">
//       <div className={`px-6 py-4 flex items-center gap-3 bg-gradient-to-r ${accent} text-white`}>
//         <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
//           <Icon size={18} />
//         </div>
//         <div className="font-bold text-base">{title}</div>
//       </div>
//       <div className="p-6 space-y-5">{children}</div>
//     </div>
//   );
// }

// function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
//   return (
//     <div>
//       <label className="block text-sm font-semibold text-slate-700 mb-1.5">
//         {label} {required && <span className="text-rose-500">*</span>}
//       </label>
//       {children}
//     </div>
//   );
// }

// function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
//   return (
//     <label className="flex items-center gap-3 py-1.5 cursor-pointer">
//       <button
//         type="button"
//         onClick={() => onChange(!value)}
//         className={`relative w-10 rounded-full transition ${value ? "bg-gradient-to-r from-blue-600 to-pink-500" : "bg-slate-300"}`}
//         style={{ height: 22, width: 40 }}
//       >
//         <span className={`absolute top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow transition ${value ? "left-[20px]" : "left-0.5"}`} />
//       </button>
//       <span className="text-sm text-slate-700">{label}</span>
//     </label>
//   );
// }

// function Pill({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) {
//   return (
//     <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold text-slate-700 bg-white border border-slate-200">
//       <Icon size={11} /> {children}
//     </span>
//   );
// }

// function Bullet({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) {
//   return (
//     <div className="flex items-center gap-2 py-1.5 text-xs text-slate-700">
//       <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-100 to-pink-100 flex items-center justify-center">
//         <Icon size={12} className="text-blue-700" />
//       </div>
//       {children}
//     </div>
//   );
// }






import { useState, useRef } from "react";
import {
  Briefcase, Building2, Sparkles, Check, ChevronRight, ChevronLeft,
  Upload, X, Link2, Clock, FileText, MapPin, IndianRupee, Calendar,
  Globe, Send, Eye, Plus, Zap, Target, Award, TrendingUp,
  Linkedin, MessageSquare, Mail, Share2, Copy, Star, GraduationCap,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────
export type JobStatus = "Live" | "Expired" | "Draft";

export interface JobPost {
  id: string;
  title: string;
  industry: string;
  function: string;
  location: string;
  batch: string;
  ctc: string;
  status: JobStatus;
  createdAt: string;
  deadline: string;
  visits: number;
  applications: number;
  shortlisted: number;
  jobLink?: string;
  description?: string;
  skills?: string[];
  responsibilities?: string[];
  minExp?: string;
  maxExp?: string;
}

// ─── LocalStorage helpers ────────────────────────────────────────────
const STORAGE_KEY = "tpobridge_created_jobs";

export function getCreatedJobs(): JobPost[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function saveCreatedJob(job: JobPost): void {
  const jobs = getCreatedJobs();
  localStorage.setItem(STORAGE_KEY, JSON.stringify([job, ...jobs]));
}

export function clearCreatedJobs(): void {
  localStorage.removeItem(STORAGE_KEY);
}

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
  industry: "Information Technology",
  jobFunction: "Software Engineering",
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

function wizardToJobPost(data: JobPostData): JobPost {
  const slug = (data.title || "job").toLowerCase().replace(/\s+/g, "-").slice(0, 24);
  const randomSuffix = Math.random().toString(36).slice(2, 6);
  const jobLink = `https://tpobridge.com/j/${slug}-${randomSuffix}`;

  return {
    id: Date.now().toString(),
    title: data.title || "Untitled Role",
    industry: data.industry,
    function: data.jobFunction,
    location: data.location || "Remote",
    batch: "2027",
    ctc: data.hideCtc ? "Not disclosed" : `Rs ${data.ctcMin}-${data.ctcMax} LPA`,
    status: "Live",
    createdAt: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    deadline: data.deadline || "",
    visits: 0,
    applications: 0,
    shortlisted: 0,
    jobLink,
    description: data.description,
    skills: data.skills,
    responsibilities: data.responsibilities,
    minExp: data.minExp,
    maxExp: data.maxExp,
  };
}

export default function JobPostWizard() {
  const [step, setStep] = useState<Step>(1);
  const [data, setData] = useState<JobPostData>(initial);
  const [skillInput, setSkillInput] = useState("");
  const [respInput, setRespInput] = useState("");
  const [published, setPublished] = useState(false);
  const [createdJob, setCreatedJob] = useState<JobPost | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
   const [showLinksModal, setShowLinksModal] = useState(false);

  const titleRef = useRef<HTMLInputElement>(null);
  const industryRef = useRef<HTMLInputElement>(null);
  const jobFunctionRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);
  const locationRef = useRef<HTMLInputElement>(null);
  const deadlineRef = useRef<HTMLInputElement>(null);

  const update = <K extends keyof JobPostData>(k: K, v: JobPostData[K]) =>
    setData((d) => ({ ...d, [k]: v }));

  const validateStep = (currentStep: Step): { valid: boolean; field?: string; message?: string } => {
    if (currentStep === 1) {
      if (!data.title.trim()) return { valid: false, field: "title", message: "Job title is required" };
      if (!data.industry.trim()) return { valid: false, field: "industry", message: "Industry is required" };
      if (!data.jobFunction.trim()) return { valid: false, field: "jobFunction", message: "Job function is required" };
    }
    if (currentStep === 2) {
      if (!data.description.trim()) return { valid: false, field: "description", message: "Job description is required" };
      if (!data.location.trim()) return { valid: false, field: "location", message: "Location is required" };
    }
    if (currentStep === 3) {
      if (!data.deadline) return { valid: false, field: "deadline", message: "Application deadline is required" };
    }
    return { valid: true };
  };

  const focusField = (field: string) => {
    const refs: Record<string, React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>> = {
      title: titleRef,
      industry: industryRef,
      jobFunction: jobFunctionRef,
      description: descriptionRef,
      location: locationRef,
      deadline: deadlineRef,
    };
    refs[field]?.current?.focus();
  };

  const next = () => {
    const validation = validateStep(step);
    if (!validation.valid && validation.field) {
      setValidationError(validation.message || "Please fill all required fields");
      focusField(validation.field);
      return;
    }
    setValidationError(null);
    setStep((s) => (s < 3 ? ((s + 1) as Step) : s));
  };

  const back = () => setStep((s) => (s > 1 ? ((s - 1) as Step) : s));

  const handlePublish = () => {
    const validation = validateStep(step);
    if (!validation.valid && validation.field) {
      setValidationError(validation.message || "Please fill all required fields");
      focusField(validation.field);
      return;
    }
    const job = wizardToJobPost(data);
    saveCreatedJob(job);
    setCreatedJob(job);
    setPublished(true);
  };

  const handleCopyLink = () => {
    if (createdJob?.jobLink) {
      navigator.clipboard?.writeText(createdJob.jobLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleReset = () => {
    setData(initial);
    setStep(1);
    setPublished(false);
    setCreatedJob(null);
    setValidationError(null);
  };

  if (published && createdJob) return (
    <PublishedSuccess
      data={data}
      createdJob={createdJob}
      copied={copied}
      onCopy={handleCopyLink}
      onReset={handleReset}
    />
  );

  return (
    <>
    {showLinksModal && (
      <JobPostLinksModal
        onClose={() => setShowLinksModal(false)}
      />
    )}
    <div className="px-10 pb-16 max-w-6xl mx-auto">
      {/* Header — matches Campus Drive page */}
      <div className="flex items-center justify-between mb-5 pt-5">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Job Post Creation</h1>
          <p className="text-sm text-gray-500 mt-0.5">Create and publish your shareable job post link</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowLinksModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold shadow-md hover:opacity-90 transition-all"
            style={{ background: "#2563eb" }}
          >
            <Link2 size={15} /> My Created Links
          </button>
          <span className="text-xs text-gray-500">Step {step} of 3</span>
          <div className="w-32 h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full rounded-full transition-all" style={{ width: `${(step / 3) * 100}%`, background: "#2563eb" }} />
          </div>
        </div>
      </div>

     {/* Stepper */}
      <div className="grid grid-cols-3 gap-3 mb-6 mt-0">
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
                  : "bg-white border-slate-200"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold flex-shrink-0 ${
                  active ? "bg-gradient-to-br from-blue-600 to-pink-500 text-white shadow-md" : done ? "bg-emerald-400 text-white" : "bg-gray-100 text-gray-400"
                }`}
              >
                {done ? <Check size={18} /> : <Icon size={17} />}
              </div>
              <div>
                <div className={`text-[11px] uppercase tracking-wider font-semibold ${active ? "text-blue-600" : "text-slate-500"}`}>Step {s.id}</div>
                <div className={`text-sm font-bold leading-tight ${active ? "text-gray-900" : "text-gray-700"}`}>{s.label}</div>
                <div className="text-[11px] text-slate-500 hidden md:block">{s.hint}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Validation Error */}
      {validationError && (
        <div className="mb-4 px-4 py-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-semibold flex items-center gap-2">
          <X size={16} />
          {validationError}
        </div>
      )}

      {/* Body */}
      <div className="grid lg:grid-cols-[1fr_320px] gap-6">
        <div>
          {step === 1 && <Step1 data={data} update={update} titleRef={titleRef} industryRef={industryRef} jobFunctionRef={jobFunctionRef} />}
          {step === 2 && (
            <Step2
              data={data}
              update={update}
              skillInput={skillInput}
              setSkillInput={setSkillInput}
              respInput={respInput}
              setRespInput={setRespInput}
              descriptionRef={descriptionRef}
              locationRef={locationRef}
            />
          )}
          {step === 3 && <Step3 data={data} update={update} deadlineRef={deadlineRef} />}

          {/* Footer actions */}
          <div className="mt-6 flex items-center justify-between p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <span className="text-xs text-slate-500 font-medium">Step {step} of 3 - A shareable link is generated after publishing.</span>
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
                    onClick={handlePublish}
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

        {/* Side rail */}
        <SideRail data={data} />
      </div>
    </div>
    </>
  );
}

// ─── Job Post Links Modal ────────────────────────────────────────────
function JobPostLinksModal({ onClose }: { onClose: () => void }) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState(0);
  const allPosts = getCreatedJobs();

  const filtered = activeTab === 1
    ? allPosts.filter(p => p.status === "Live")
    : activeTab === 2
    ? allPosts.filter(p => p.status === "Expired")
    : allPosts;

  const handleCopy = (post: JobPost) => {
    const link = post.jobLink || `https://tpobridge.com/jobs/${post.id}`;
    navigator.clipboard?.writeText(link);
    setCopiedId(post.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.45)" }} onClick={onClose}>
      <div className="relative w-full max-w-xl rounded-2xl bg-white shadow-2xl overflow-hidden" style={{ maxHeight: "85vh" }} onClick={e => e.stopPropagation()}>
        <div className="px-6 pt-6 pb-4 flex items-start justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-gray-900">My Created Links</h2>
            <p className="text-sm text-gray-500 mt-0.5">View and share your previously generated job post links.</p>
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
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-14 h-14 rounded-2xl mb-3 flex items-center justify-center bg-gray-100">
                <Link2 size={24} className="text-gray-400" />
              </div>
              <div className="text-sm font-semibold text-gray-700 mb-1">No job post links yet</div>
              <div className="text-xs text-gray-500">Create your first job post to generate a link</div>
            </div>
          ) : filtered.map(post => (
            <div key={post.id} className="px-6 py-4 border-b border-gray-50 hover:bg-gray-50 transition">
              <div className="flex items-center gap-3 mb-1">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {post.title.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-gray-900 text-sm">{post.title}</span>
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${post.status === "Live" ? "bg-green-500" : "bg-red-400"}`} />
                    <span className={`text-xs font-medium ${post.status === "Live" ? "text-green-600" : "text-red-500"}`}>{post.status}</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">{post.function} · {post.createdAt}</div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button onClick={() => handleCopy(post)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition ${copiedId === post.id ? "bg-green-100 text-green-700" : "bg-gray-100 hover:bg-gray-200 text-gray-700"}`}>
                    {copiedId === post.id ? <Check size={12} /> : <Copy size={12} />}
                    {copiedId === post.id ? "Copied!" : "Copy Link"}
                  </button>
                </div>
              </div>
              <div className="ml-12 text-[11px] text-gray-400 font-mono truncate">{post.jobLink || `https://tpobridge.com/jobs/${post.id}`}</div>
              {post.deadline && <div className="ml-12 mt-0.5 text-[11px] text-gray-500">Deadline: {post.deadline}</div>}
            </div>
          ))}
        </div>
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
          <span className="text-xs text-gray-400">Showing {filtered.length} of {allPosts.length} links</span>
          <button onClick={onClose} className="px-4 py-2 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition">Close</button>
        </div>
      </div>
    </div>
  );
}

function Step1({ data, update, titleRef, industryRef, jobFunctionRef }: {
data: JobPostData;
  update: <K extends keyof JobPostData>(k: K, v: JobPostData[K]) => void;
  titleRef: React.RefObject<HTMLInputElement | null>;
  industryRef: React.RefObject<HTMLInputElement | null>;
  jobFunctionRef: React.RefObject<HTMLInputElement | null>;
}) {
  return (
    <Card icon={Briefcase} title="Job basics" accent="from-blue-500 to-fuchsia-500">
      <Field label="Job title" required>
        <input
          ref={titleRef}
          value={data.title}
          onChange={(e) => update("title", e.target.value)}
          placeholder="e.g. Software Development Intern"
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
        />
      </Field>
      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Industry" required>
          <input
            ref={industryRef}
            value={data.industry}
            onChange={(e) => update("industry", e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
          />
        </Field>
        <Field label="Job function" required>
          <input
            ref={jobFunctionRef}
            value={data.jobFunction}
            onChange={(e) => update("jobFunction", e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
          />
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
                {t === "fresher" ? "Fresher (0-1 year)" : "Experienced (1+ years)"}
              </button>
            );
          })}
        </div>
      </Field>

      <Field label="Company Logo">
        <div className="flex items-center gap-4 p-4 rounded-2xl border-2 border-dashed border-slate-200 hover:border-blue-400 transition cursor-pointer">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-100 to-pink-100 flex items-center justify-center overflow-hidden">
            {data.logo ? (
              <img src={data.logo} alt="logo" className="w-full h-full object-cover" />
            ) : (
              <Building2 size={28} className="text-blue-600" />
            )}
          </div>
          <div className="flex-1">
            <div className="text-sm font-semibold text-slate-800">Upload your company logo</div>
            <div className="text-xs text-slate-500">PNG, JPG up to 2MB - boosts trust by 40%</div>
          </div>
          <button className="px-4 py-2 rounded-xl text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 inline-flex items-center gap-2">
            <Upload size={14} /> Change Logo
          </button>
        </div>
      </Field>
    </Card>
  );
}

function Step2({
  data, update, skillInput, setSkillInput, respInput, setRespInput, descriptionRef, locationRef,
}: {
  data: JobPostData;
  update: <K extends keyof JobPostData>(k: K, v: JobPostData[K]) => void;
  skillInput: string; setSkillInput: (s: string) => void;
  respInput: string; setRespInput: (s: string) => void;
  descriptionRef: React.RefObject<HTMLTextAreaElement | null>;
  locationRef: React.RefObject<HTMLInputElement | null>;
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
      <Card icon={Clock} title="Experience requirements" accent="from-cyan-500 to-blue-500">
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

      <Card icon={FileText} title="Role details" accent="from-pink-500 to-orange-400">
        <Field label="Job description" required>
          <textarea
            ref={descriptionRef}
            value={data.description}
            onChange={(e) => update("description", e.target.value)}
            rows={5}
            placeholder="Describe what the role is about, the team, and what success looks like..."
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm resize-y"
          />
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
                ref={locationRef}
                value={data.location}
                onChange={(e) => update("location", e.target.value)}
                placeholder="e.g. Pune, Remote, Hybrid"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
              />
            </div>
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

function Step3({ data, update, deadlineRef }: { data: JobPostData; update: <K extends keyof JobPostData>(k: K, v: JobPostData[K]) => void; deadlineRef: React.RefObject<HTMLInputElement | null> }) {
  const audiences = [
    { id: "anyone" as const, icon: Globe, title: "Anyone with the link", desc: "Share on LinkedIn, WhatsApp, email - anyone can apply", accent: "from-blue-500 to-pink-500" },
    { id: "connected" as const, icon: GraduationCap, title: "Connected colleges only", desc: "Only TPOs from colleges you are connected with on TPOBridge get notified", accent: "from-cyan-500 to-blue-600" },
    { id: "both" as const, icon: Share2, title: "Both (link + connected notify)", desc: "Public link for sharing, plus automatic notification to connected colleges", accent: "from-emerald-500 to-blue-500" },
  ];

  return (
    <Card icon={Send} title="Application settings" accent="from-emerald-500 to-cyan-500">
      <Field label="Application deadline" required>
        <div className="relative">
          <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            ref={deadlineRef}
            type="date"
            value={data.deadline}
            onChange={(e) => update("deadline", e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-sm"
          />
        </div>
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

function PublishedSuccess({ data, createdJob, copied, onCopy, onReset }: {
  data: JobPostData;
  createdJob: JobPost;
  copied: boolean;
  onCopy: () => void;
  onReset: () => void;
}) {
  return (
    <div className="px-6 md:px-10 pb-16 max-w-3xl mx-auto">
      <div className="relative overflow-hidden rounded-3xl p-8 text-white shadow-2xl"
        style={{ background: "linear-gradient(135deg,#059669 0%,#0d9488 50%,#1d4ed8 100%)" }}>
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full blur-3xl opacity-40 bg-yellow-300" />
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center mb-4">
            <Check size={32} />
          </div>
          <h2 className="text-3xl font-extrabold">Your job post is live!</h2>
          <p className="text-white/85 mt-2">Share the link below across LinkedIn, WhatsApp, email or wait for connected TPOs to notify their students.</p>

          <div className="mt-6 flex items-center gap-2 p-2 pl-4 rounded-2xl bg-white/15 backdrop-blur border border-white/30">
            <Link2 size={16} />
            <span className="flex-1 text-sm font-mono truncate">{createdJob.jobLink}</span>
            <button
              onClick={onCopy}
              className={`px-3 py-2 rounded-xl font-semibold text-xs inline-flex items-center gap-1.5 transition ${
                copied ? "bg-white text-emerald-600" : "bg-white text-emerald-700"
              }`}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? "Copied!" : "Copy"}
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

      {/* Created post summary */}
      <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-slate-900">Your Created Post</h3>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-700">{createdJob.status}</span>
        </div>
        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
          <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
            <Briefcase size={14} className="text-blue-600" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-slate-900 truncate">{createdJob.title}</div>
            <div className="text-xs text-slate-500">{createdJob.location} - {createdJob.ctc}</div>
          </div>
          <span className="text-xs text-slate-400">{createdJob.createdAt}</span>
        </div>
      </div>

      <div className="mt-5 flex justify-center gap-3">
        <button
          onClick={() => window.open(createdJob.jobLink, "_blank")}
          className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 inline-flex items-center gap-2"
        >
          <Eye size={16} /> Preview Post
        </button>
        <button onClick={onReset} className="px-5 py-2.5 rounded-xl font-semibold text-sm text-white inline-flex items-center gap-2 shadow-lg hover:shadow-xl hover:scale-[1.02] transition"
          style={{ background: "linear-gradient(135deg,#1d4ed8,#9333ea)" }}>
          <Plus size={16} /> Create another post
        </button>
      </div>
    </div>
  );
}

function SideRail({ data }: { data: JobPostData }) {
  return (
    <div className="space-y-4">
      <div className="rounded-xl p-5 bg-white border border-gray-200 shadow-sm sticky top-4">
        <div className="flex items-center gap-2 text-xs font-bold text-blue-700 mb-3">
          <Eye size={14} /> LIVE PREVIEW
        </div>
        <div className="rounded-xl p-4 bg-gray-50 border border-gray-100">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white">
              <Building2 size={20} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-bold text-gray-900 text-sm truncate">{data.title || "Job Title"}</div>
              <div className="text-xs text-gray-500">{data.jobFunction} - {data.industry}</div>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {data.location && <Pill icon={MapPin}>{data.location}</Pill>}
            {(data.ctcMin || data.ctcMax) && !data.hideCtc && (
              <Pill icon={IndianRupee}>{data.ctcMin || "?"}-{data.ctcMax || "?"} LPA</Pill>
            )}
            <Pill icon={Clock}>{data.minExp}-{data.maxExp} yrs</Pill>
          </div>
          {data.skills.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {data.skills.slice(0, 6).map((s) => (
                <span key={s} className="px-2 py-0.5 rounded-full text-[10px] font-semibold text-blue-700 bg-blue-100">{s}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Card({ icon: Icon, title, accent, children }: { icon: React.ElementType; title: string; accent: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl bg-white border border-gray-200 shadow-sm overflow-hidden">
      <div className="px-6 py-4 flex items-center gap-2 border-b border-gray-100 bg-white">
        <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ background: "#2563eb" }}>
          <Icon size={12} />
        </div>
        <div className="font-semibold text-gray-900 text-sm">{title}</div>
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
        className={`relative w-10 rounded-full transition ${value ? "bg-gradient-to-r from-blue-600 to-pink-500" : "bg-slate-300"}`}
        style={{ height: 22, width: 40 }}
      >
        <span className={`absolute top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow transition ${value ? "left-[20px]" : "left-0.5"}`} />
      </button>
      <span className="text-sm text-slate-700">{label}</span>
    </label>
  );
}

function Pill({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold text-slate-700 bg-white border border-slate-200">
      <Icon size={11} /> {children}
    </span>
  );
}

function Bullet({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 py-1.5 text-xs text-slate-700">
      <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-100 to-pink-100 flex items-center justify-center">
        <Icon size={12} className="text-blue-700" />
      </div>
      {children}
    </div>
  );
}
