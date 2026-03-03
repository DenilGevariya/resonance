// import { OrganizationList } from "@clerk/nextjs";

// export default function OrgSelectionPage(){
//     return(
//         <div className="flex min-h-screen items-center justify-center bg-background">
//             <OrganizationList
//                 hidePersonal
//                 afterCreateOrganizationUrl='/'
//                 afterSelectOrganizationUrl='/'
//                 appearance={{
//                     elements:{
//                         rootBox:"mx-auto",
//                         card:"shadow-lg"      
//                     }
//                 }}
//             />
//         </div>
//     )
// }


import { OrganizationList } from "@clerk/nextjs";

export default function OrgSelectionPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-violet-50 px-4 py-10">

      {/* Background blobs */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-200/50 blur-[100px] sm:h-[420px] sm:w-[560px]" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-indigo-200/50 blur-[80px]" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-cyan-200/50 blur-[80px]" />

      {/* Grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(#7c3aed 1px, transparent 1px), linear-gradient(90deg, #7c3aed 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <div className="relative z-10 w-full max-w-4xl overflow-hidden rounded-3xl border border-violet-100 bg-white shadow-2xl shadow-violet-100">

        {/* ── Top Header Bar ── */}
        <div className="flex flex-col items-start gap-4 border-b border-gray-100 bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/20">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="9" y="2" width="6" height="12" rx="3" fill="white" />
                <path d="M5 10a7 7 0 0014 0" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
                <line x1="12" y1="17" x2="12" y2="21" stroke="white" strokeWidth="2" strokeLinecap="round" />
                <line x1="8" y1="21" x2="16" y2="21" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <p className="text-lg font-extrabold tracking-tight text-white">Resonance</p>
              <p className="text-[9px] font-semibold uppercase tracking-[3px] text-violet-200">AI Voice Generator</p>
            </div>
          </div>
          {/* Waveform */}
          <div className="flex items-end gap-[3px] h-8">
            {Array.from({ length: 22 }).map((_, i) => (
              <div
                key={i}
                className="w-[3px] rounded-sm bg-white/50"
                style={{
                  animation: `waveBar ${0.7 + (i % 5) * 0.15}s ease-in-out ${(i * 0.07) % 0.8}s infinite alternate`,
                }}
              />
            ))}
          </div>
        </div>

        {/* ── Body ── */}
        <div className="flex flex-col lg:flex-row">

          {/* ── Left Info Panel ── */}
          <div className="flex flex-col justify-between gap-8 border-b border-gray-100 bg-gradient-to-b from-violet-50 to-indigo-50 p-8 lg:w-[320px] lg:shrink-0 lg:border-b-0 lg:border-r lg:border-gray-100">
            <div className="flex flex-col gap-5">
              <div>
                <h2 className="text-2xl font-extrabold leading-snug text-gray-900">
                  Select Your{" "}
                  <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                    Workspace
                  </span>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-500">
                  Choose an organization to collaborate with your team on AI voice projects.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {[
                  { icon: "🏢", label: "Team Collaboration", desc: "Share voice projects across your org" },
                  { icon: "🔒", label: "Role-Based Access", desc: "Control who edits and who listens" },
                  { icon: "📊", label: "Usage Analytics", desc: "Track synthesis usage per workspace" },
                ].map(({ icon, label, desc }) => (
                  <div
                    key={label}
                    className="flex items-start gap-3 rounded-2xl border border-violet-100 bg-white p-4 shadow-sm"
                  >
                    <span className="text-xl leading-none mt-0.5">{icon}</span>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{label}</p>
                      <p className="text-xs text-gray-500">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sound rings — desktop only */}
            <div className="relative hidden h-32 w-32 items-center justify-center self-center lg:flex">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="absolute rounded-full border border-violet-300/50"
                  style={{
                    inset: i * 16,
                    animation: `pulseRing 3s ease-out ${i * 0.7}s infinite`,
                  }}
                />
              ))}
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 shadow-lg shadow-violet-200">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                  <circle cx="9" cy="7" r="4" stroke="white" strokeWidth="1.8" />
                  <path d="M23 21v-2a4 4 0 00-3-3.87" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M16 3.13a4 4 0 010 7.75" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>

          {/* ── Right: Clerk OrganizationList ── */}
          <div className="flex flex-1 items-center justify-center bg-white p-6 sm:p-10">
            <OrganizationList
              hidePersonal
              afterCreateOrganizationUrl="/"
              afterSelectOrganizationUrl="/"
              appearance={{
                variables: {
                  colorPrimary: "#7c3aed",
                  colorBackground: "#ffffff",
                  colorText: "#1e1b4b",
                  colorTextSecondary: "#6b7280",
                  colorInputBackground: "#f9f7ff",
                  colorInputText: "#1e1b4b",
                  borderRadius: "12px",
                  fontFamily: "inherit",
                },
                elements: {
                  rootBox: "w-full",
                  card: "shadow-none border-none bg-transparent p-0 w-full",
                  headerTitle: "text-gray-900 text-2xl font-bold",
                  headerSubtitle: "text-gray-500 text-sm",
                  organizationPreview: "text-gray-800",
                  organizationPreviewSecondaryIdentifier: "text-gray-500 text-xs",
                  organizationListPreviewButton:
                    "hover:bg-violet-50 rounded-xl transition-colors text-gray-800 border border-transparent hover:border-violet-100",
                  organizationListCreateOrganizationActionButton:
                    "bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold rounded-xl shadow-md shadow-violet-200 transition-all",
                  formButtonPrimary:
                    "bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold rounded-xl shadow-md shadow-violet-200 transition-all",
                  formButtonReset:
                    "text-gray-500 hover:text-gray-700 font-medium transition-colors",
                  formFieldLabel: "text-gray-600 text-sm font-medium",
                  formFieldInput:
                    "bg-violet-50/60 border border-gray-200 text-gray-900 rounded-xl focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-all placeholder:text-gray-400",
                  footerActionLink: "text-violet-600 hover:text-violet-700 font-semibold",
                  footerActionText: "text-gray-500 text-sm",
                  alertText: "text-red-600",
                  formFieldErrorText: "text-red-500 text-xs",
                },
              }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulseRing {
          0%   { transform: scale(0.85); opacity: 0.7; }
          70%  { opacity: 0.2; }
          100% { transform: scale(1.05); opacity: 0; }
        }
        @keyframes waveBar {
          from { height: 4px; }
          to   { height: 28px; }
        }
      `}</style>
    </div>
  );
}