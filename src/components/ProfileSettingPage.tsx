import { useState, useRef } from "react";
import {
  User, Building2, Shield, Camera, Mail, Phone, Globe,
  Linkedin, FileText, Check, X, Eye, EyeOff, Save,
  Upload, Trash2, Lock, Bell, ChevronRight, Sparkles,
  AlertCircle, CheckCircle2, Edit3, Badge, Star,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────
type Section = "personal" | "company" | "security";

interface ProfileForm {
  fullName: string;
  email: string;
  phone: string;
  linkedin: string;
  companyName: string;
  companyDescription: string;
  logo: string | null;
}

// ─── Verified Modal ───────────────────────────────────────────────────
function VerifiedModal({ title, onClose }: { title: string; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(15,10,40,0.55)" }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm rounded-2xl bg-white shadow-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative px-6 pt-6 pb-5 overflow-hidden" style={{ background: "linear-gradient(135deg,#3b82f6,#6366f1)" }}>
          <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10 blur-2xl" />
          <button onClick={onClose} className="absolute top-4 right-4 w-7 h-7 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition">
            <X className="h-4 w-4 text-white" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
              <CheckCircle2 className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="text-white font-bold text-base">Account Verified!</div>
              <div className="text-white/70 text-xs mt-0.5">Congratulations! Your profile has been verified.</div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-6 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-50 border-4 border-emerald-100 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="h-8 w-8 text-emerald-500" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-1">Your profile is verified!</h3>
          <p className="text-sm text-slate-500 leading-relaxed">
            You're all set! You can now start creating campus drives, posting jobs, and connecting with colleges across India.
          </p>

          {/* Status */}
          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-left">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">Submission Status</div>
            <div className="space-y-2.5">
              {["Verification Step", "Approved (Job Posting)"].map(step => (
                <div key={step} className="flex items-center justify-between">
                  <span className="text-sm text-slate-700">{step}</span>
                  <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center">
                    <Check className="h-3 w-3 text-emerald-600" strokeWidth={3} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={onClose}
            className="mt-5 w-full py-3 rounded-xl text-white text-sm font-semibold hover:opacity-90 transition shadow-lg"
            style={{ background: "linear-gradient(135deg,#3b82f6,#6366f1)" }}
          >
            Continue to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Save Toast ───────────────────────────────────────────────────────
function SaveToast({ msg, onDone }: { msg: string; onDone: () => void }) {
  useState(() => { setTimeout(onDone, 2500); });
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold shadow-xl">
      <Check className="h-4 w-4 text-emerald-400" /> {msg}
    </div>
  );
}

// ─── Nav Item ─────────────────────────────────────────────────────────
function NavItem({
  id, icon: Icon, label, sublabel, active, onClick,
}: {
  id: Section; icon: any; label: string; sublabel: string;
  active: boolean; onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl text-left transition-all group ${
        active
          ? "bg-gradient-to-r from-blue-600 to-blue-600 shadow-lg shadow-blue-500/25"
          : "hover:bg-slate-100"
      }`}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
        active ? "bg-white/20" : "bg-slate-100 group-hover:bg-blue-50"
      }`}>
        <Icon className={`h-5 w-5 ${active ? "text-white" : "text-slate-500 group-hover:text-blue-600"}`} />
      </div>
      <div className="flex-1 min-w-0">
        <div className={`text-sm font-semibold ${active ? "text-white" : "text-slate-800"}`}>{label}</div>
        <div className={`text-[11px] mt-0.5 ${active ? "text-white/60" : "text-slate-400"}`}>{sublabel}</div>
      </div>
      <ChevronRight className={`h-4 w-4 flex-shrink-0 transition-transform ${active ? "text-white/60" : "text-slate-300 group-hover:text-slate-500"} ${active ? "translate-x-0" : "-translate-x-1 group-hover:translate-x-0"}`} />
    </button>
  );
}

// ─── Field ────────────────────────────────────────────────────────────
function Field({
  label, required, icon: Icon, children,
}: {
  label: string; required?: boolean; icon?: any; children: React.ReactNode;
}) {
  return (
    <div>
      <label className="flex items-center gap-1 text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
        {label} {required && <span className="text-rose-400">*</span>}
      </label>
      {children}
    </div>
  );
}

function Input({
  value, onChange, placeholder, icon: Icon, type = "text", disabled,
}: {
  value: string; onChange: (v: string) => void; placeholder?: string;
  icon?: any; type?: string; disabled?: boolean;
}) {
  return (
    <div className="relative">
      {Icon && <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />}
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className={`w-full ${Icon ? "pl-10" : "pl-4"} pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 focus:bg-white transition disabled:opacity-50 disabled:cursor-not-allowed`}
      />
    </div>
  );
}

// ─── Personal Info Section ────────────────────────────────────────────
function PersonalInfoSection({
  form, setForm, onSave,
}: {
  form: ProfileForm; setForm: (f: ProfileForm) => void; onSave: () => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const upd = (k: keyof ProfileForm, v: string | null) => setForm({ ...form, [k]: v });

  const handleLogo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => upd("logo", reader.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-8">
      {/* Public Identity */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 pt-5 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center">
              <Star className="h-4 w-4 text-blue-600" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Public Identity</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Visible to colleges when you send hiring requests. <span className="text-rose-400">* Logo is optional, other fields are mandatory</span></p>
            </div>
          </div>
        </div>

        <div className="px-6 py-6">
          {/* Avatar */}
          <div className="flex items-center gap-5 mb-6 pb-6 border-b border-slate-100">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 shadow-md">
                {form.logo ? (
                  <img src={form.logo} alt="logo" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-2xl font-black text-white" style={{ background: "linear-gradient(135deg,#6366f1,#3b82f6)" }}>
                    {form.fullName ? form.fullName[0].toUpperCase() : "E"}
                  </div>
                )}
              </div>
              <button
                onClick={() => fileRef.current?.click()}
                className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center shadow-md hover:bg-blue-700 transition"
              >
                <Camera className="h-3.5 w-3.5 text-white" />
              </button>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleLogo} />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-800">{form.fullName || "Your Name"}</div>
              <div className="text-xs text-slate-400 mt-0.5">{form.email || "No email provided"}</div>
              <div className="flex gap-2 mt-3">
                <button onClick={() => fileRef.current?.click()} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold hover:bg-blue-100 transition">
                  <Upload className="h-3 w-3" /> Upload Photo
                </button>
                {form.logo && (
                  <button onClick={() => upd("logo", null)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-50 text-rose-600 text-xs font-semibold hover:bg-rose-100 transition">
                    <Trash2 className="h-3 w-3" /> Remove
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Fields */}
          <div className="grid grid-cols-2 gap-5">
            <Field label="Full Name" required>
              <Input value={form.fullName} onChange={v => upd("fullName", v)} placeholder="Enter your name" icon={User} />
            </Field>
            <Field label="Company Display Name" required>
              <Input value={form.companyName} onChange={v => upd("companyName", v)} placeholder="Enter company name" icon={Building2} />
            </Field>
            <Field label="Professional Email" required>
              <Input value={form.email} onChange={v => upd("email", v)} placeholder="you@company.com" icon={Mail} type="email" />
            </Field>
            <Field label="Contact Number" required>
              <Input value={form.phone} onChange={v => upd("phone", v)} placeholder="+91 98765 43210" icon={Phone} />
            </Field>
            <div className="col-span-2">
              <Field label="LinkedIn Profile" required>
                <Input value={form.linkedin} onChange={v => upd("linkedin", v)} placeholder="linkedin.com/in/username" icon={Globe} />
              </Field>
            </div>
            <div className="col-span-2">
              <Field label="Company Description" required>
                <textarea
                  value={form.companyDescription}
                  onChange={e => upd("companyDescription", e.target.value)}
                  placeholder="Describe your company and hiring needs..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 focus:bg-white transition resize-none"
                />
              </Field>
            </div>
          </div>
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 pt-5 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center">
              <Bell className="h-4 w-4 text-blue-600" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">Notification Preferences</h3>
          </div>
        </div>
        <div className="px-6 py-5 space-y-4">
          {[
            { label: "New college responses", sub: "Get notified when a college responds to your drive", defaultOn: true },
            { label: "Application updates", sub: "Alerts when students apply or update status", defaultOn: true },
            { label: "Drive reminders", sub: "Reminders before your drive deadlines", defaultOn: false },
            { label: "Weekly digest", sub: "Summary of your recruitment activity every Monday", defaultOn: false },
          ].map(({ label, sub, defaultOn }) => {
            const [on, setOn] = useState(defaultOn);
            return (
              <div key={label} className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-medium text-slate-800">{label}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{sub}</div>
                </div>
                <button
                  onClick={() => setOn(v => !v)}
                  className={`relative w-11 h-6 rounded-full transition-all flex-shrink-0 ${on ? "bg-blue-600" : "bg-slate-200"}`}
                >
                  <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${on ? "translate-x-5" : ""}`} />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 pt-2">
        <button
          onClick={() => setForm({ fullName: "", email: "", phone: "", linkedin: "", companyName: "", companyDescription: "", logo: null })}
          className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition"
        >
          Cancel
        </button>
        <button
          onClick={onSave}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white shadow-lg hover:opacity-90 transition"
          style={{ background: "linear-gradient(135deg,#6366f1,#3b82f6)" }}
        >
          <Save className="h-4 w-4" /> Save Changes
        </button>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────
export default function ProfileSettingPage() {
  const [activeSection, setActiveSection] = useState<Section>("personal");
  const [showVerified, setShowVerified] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [form, setForm] = useState<ProfileForm>({
    fullName: "", email: "", phone: "", linkedin: "",
    companyName: "", companyDescription: "", logo: null,
  });

  const handleSectionClick = (s: Section) => {
    if (s === "company" || s === "security") {
      setShowVerified(true);
    } else {
      setActiveSection(s);
    }
  };

  const handleSave = () => {
  if (
    !form.fullName.trim() ||
    !form.companyName.trim() ||
    !form.email.trim() ||
    !form.phone.trim() ||
    !form.linkedin.trim() ||
    !form.companyDescription.trim()
  ) {
    setToast("Please fill all mandatory fields before proceeding.");
    return;
  }

  setToast("Profile saved successfully!");
};

  const navItems: { id: Section; icon: any; label: string; sublabel: string }[] = [
    { id: "personal", icon: User, label: "Personal Info", sublabel: "Name, email, contact details" },
    { id: "company", icon: Building2, label: "Company Profile", sublabel: "Branding & company details" },
    { id: "security", icon: Shield, label: "Security & Access", sublabel: "Password & permissions" },
  ];

  const completionFields = [
  form.fullName,
  form.companyName,
  form.email,
  form.phone,
  form.linkedin,
  form.companyDescription
];
  const completion = Math.round((completionFields.filter(Boolean).length / completionFields.length) * 100);

  return (
    <div className="min-h-screen" style={{ background: "radial-gradient(900px 500px at 0% 0%, #dbeafe 0%, transparent 60%), radial-gradient(700px 400px at 100% 0%, #dbeafe 0%, transparent 55%), linear-gradient(180deg,#f8f9ff 0%,#f1f3fb 100%)" }}>

      {/* Modals */}
      {showVerified && <VerifiedModal title="Account Verified!" onClose={() => setShowVerified(false)} />}
      {toast && <SaveToast msg={toast} onDone={() => setToast(null)} />}

      <div className="max-w-[1800px] mx-auto px-8 py-10">
        {/* Page Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-md" style={{ background: "linear-gradient(135deg,#6366f1,#3b82f6)" }}>
            <Edit3 className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Profile Settings</h1>
            <p className="text-sm text-slate-500 mt-0.5">Manage your employer profile and preferences.</p>
          </div>
          <div className="ml-auto flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-xs font-semibold text-amber-700">KYC Pending</span>
          </div>
        </div>

        <div className="grid grid-cols-[280px_1fr] gap-6 items-start">

          {/* Left Sidebar */}
          <div className="space-y-4 sticky top-6">
            {/* Profile Completion */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">Profile Completion</span>
                <span className="text-sm font-black" style={{ color: completion >= 80 ? "#10b981" : "#6366f1" }}>{completion}%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${completion}%`, background: "linear-gradient(90deg,#6366f1,#3b82f6)" }}
                />
              </div>
              <p className="text-[11px] text-slate-400 mt-2">
                {completion < 100 ? `${6 - completionFields.filter(Boolean).length} field(s) remaining` : "Profile complete!"}
              </p>
            </div>

            {/* Nav */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-3 space-y-1">
              {navItems.map(item => (
                <NavItem
                  key={item.id}
                  {...item}
                  active={activeSection === item.id}
                  onClick={() => handleSectionClick(item.id)}
                />
              ))}
            </div>

            {/* KYC Status Card */}
            <div className="rounded-2xl border border-blue-200 p-4 overflow-hidden relative" style={{ background: "linear-gradient(135deg,#eef2ff,#eff6ff)" }}>
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-blue-100/60 blur-xl" />
              <div className="relative flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <div className="text-xs font-bold text-blue-800">KYC Verification</div>
                  <div className="text-[11px] text-blue-600 mt-0.5 leading-relaxed">Complete your KYC to unlock all platform features and start hiring.</div>
                  <button
                    onClick={() => setShowVerified(true)}
                    className="mt-2.5 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-[11px] font-semibold hover:bg-blue-700 transition"
                  >
                    <Sparkles className="h-3 w-3" /> Start KYC
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div>
            {activeSection === "personal" && (
              <PersonalInfoSection form={form} setForm={setForm} onSave={handleSave} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}