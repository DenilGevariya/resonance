// import { SignUp } from "@clerk/nextjs";

// export default function SignUpPage(){
//     return(
//         <div className="flex min-h-screen items-center justify-center bg-background">
//             <SignUp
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


import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-50 via-white to-teal-50 px-4 py-10">

      {/* Background blobs */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cyan-200/60 blur-[90px] sm:h-96 sm:w-96" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-teal-200/60 blur-[90px] sm:h-96 sm:w-96" />

      {/* Dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(#0891b2 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />

      <div className="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-cyan-100 bg-white shadow-2xl shadow-cyan-100 lg:flex-row">

        {/* ── Clerk Sign Up ── */}
        <div className="flex flex-1 items-center justify-center bg-white p-6 sm:p-10">
          <SignUp
            appearance={{
              variables: {
                colorPrimary: "#0891b2",
                colorBackground: "#ffffff",
                colorText: "#0c4a6e",
                colorTextSecondary: "#6b7280",
                colorInputBackground: "#f0fdfb",
                colorInputText: "#0c4a6e",
                borderRadius: "12px",
                fontFamily: "inherit",
              },
              elements: {
                rootBox: "w-full",
                card: "shadow-none border-none bg-transparent p-0 w-full",
                headerTitle: "text-cyan-950 text-2xl font-bold",
                headerSubtitle: "text-gray-500 text-sm",
                socialButtonsBlockButton:
                  "border border-gray-200 bg-gray-50 text-gray-700 hover:bg-cyan-50 hover:border-cyan-200 transition-colors rounded-xl",
                socialButtonsBlockButtonText: "text-gray-700 font-medium text-sm",
                dividerLine: "bg-gray-200",
                dividerText: "text-gray-400 text-xs",
                formFieldLabel: "text-gray-600 text-sm font-medium",
                formFieldInput:
                  "bg-cyan-50/60 border border-gray-200 text-gray-900 rounded-xl focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 transition-all placeholder:text-gray-400",
                formButtonPrimary:
                  "bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white font-semibold rounded-xl shadow-md shadow-cyan-200 transition-all",
                footerActionLink: "text-cyan-600 hover:text-cyan-700 font-semibold",
                footerActionText: "text-gray-500 text-sm",
                identityPreviewText: "text-gray-700",
                identityPreviewEditButton: "text-cyan-600",
                formFieldInputShowPasswordButton: "text-gray-400 hover:text-gray-600",
                otpCodeFieldInput:
                  "bg-cyan-50 border border-gray-200 text-gray-900 rounded-xl",
                alertText: "text-red-600",
                formFieldErrorText: "text-red-500 text-xs",
              },
            }}
          />
        </div>

        {/* ── Brand Panel ── */}
        <div className="flex flex-col items-center justify-between gap-8 bg-gradient-to-bl from-cyan-500 via-cyan-600 to-teal-700 p-8 sm:p-10 lg:w-[380px] lg:shrink-0 lg:items-start">

          {/* Logo */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/20">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <rect x="9" y="2" width="6" height="12" rx="3" fill="white" />
                  <path d="M5 10a7 7 0 0014 0" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
                  <line x1="12" y1="17" x2="12" y2="21" stroke="white" strokeWidth="2" strokeLinecap="round" />
                  <line x1="8" y1="21" x2="16" y2="21" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-white">Resonance</span>
            </div>
            <p className="mt-1 ml-[52px] text-[10px] font-semibold uppercase tracking-[3px] text-cyan-100">
              AI Voice Generator
            </p>
          </div>

          {/* Feature cards */}
          <div className="flex flex-col gap-3 w-full">
            <h2 className="text-2xl font-extrabold leading-snug text-white sm:text-3xl">
              Start Creating <span className="text-teal-200">Today.</span>
            </h2>
            <p className="text-sm leading-relaxed text-cyan-100 mb-2">
              Join thousands of creators generating studio-quality AI voices in seconds.
            </p>
            {[
              { icon: "🎙️", title: "Ultra-Realistic Voices", desc: "Natural AI voices you can't tell apart from real ones." },
              { icon: "⚡", title: "Real-Time Synthesis", desc: "Generate audio in milliseconds with edge infrastructure." },
              { icon: "🌍", title: "50+ Languages", desc: "Reach your global audience in their native tongue." },
            ].map(({ icon, title, desc }) => (
              <div
                key={title}
                className="flex items-start gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur-sm"
              >
                <span className="text-xl leading-none mt-0.5">{icon}</span>
                <div>
                  <p className="text-sm font-semibold text-white">{title}</p>
                  <p className="text-xs leading-relaxed text-cyan-100">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Waveform */}
          <div className="flex items-end gap-[3px] h-10 w-full">
            {Array.from({ length: 30 }).map((_, i) => (
              <div
                key={i}
                className="w-[3px] rounded-sm bg-white/40"
                style={{
                  animation: `waveBar ${0.8 + (i % 5) * 0.15}s ease-in-out ${(i * 0.06) % 0.8}s infinite alternate`,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes waveBar {
          from { height: 4px; }
          to   { height: 32px; }
        }
      `}</style>
    </div>
  );
}