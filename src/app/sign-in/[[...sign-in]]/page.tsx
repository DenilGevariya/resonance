// import { SignIn } from "@clerk/nextjs";

// export default function SignInPage(){
//     return(
//         <div className="flex min-h-screen items-center justify-center bg-background">
//             <SignIn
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


import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-violet-50 via-white to-cyan-50 px-4 py-10">

      {/* Background blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-violet-200/60 blur-[90px] sm:h-96 sm:w-96" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-cyan-200/60 blur-[90px] sm:h-96 sm:w-96" />

      {/* Dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(#7c3aed 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />

      <div className="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-violet-100 bg-white shadow-2xl shadow-violet-100 lg:flex-row">

        {/* ── Brand Panel ── */}
        <div className="flex flex-col items-center justify-between gap-8 bg-gradient-to-br from-violet-600 via-violet-700 to-indigo-700 p-8 sm:p-10 lg:w-[380px] lg:shrink-0 lg:items-start">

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
            <p className="mt-1 ml-[52px] text-[10px] font-semibold uppercase tracking-[3px] text-violet-200">
              AI Voice Generator
            </p>
          </div>

          {/* Sound rings — hidden on mobile */}
          <div className="relative hidden h-44 w-44 items-center justify-center lg:flex">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="absolute rounded-full border border-white/20"
                style={{
                  inset: i * 18,
                  animation: `pulseRing 3s ease-out ${i * 0.6}s infinite`,
                }}
              />
            ))}
            <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-white/20">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                <rect x="9" y="2" width="6" height="12" rx="3" fill="white" />
                <path d="M5 10a7 7 0 0014 0" stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="none" />
                <line x1="12" y1="17" x2="12" y2="21" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="8" y1="21" x2="16" y2="21" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* Tagline */}
          <div className="text-center lg:text-left">
            <h2 className="text-2xl font-extrabold leading-snug text-white sm:text-3xl">
              Your Voice,{" "}
              <span className="text-cyan-300">Reimagined.</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-violet-200">
              Ultra-realistic AI voices in 50+ languages. Sign in to start creating.
            </p>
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

        {/* ── Clerk Sign In ── */}
        <div className="flex flex-1 items-center justify-center bg-white p-6 sm:p-10">
          <SignIn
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
                headerTitle: "text-indigo-950 text-2xl font-bold",
                headerSubtitle: "text-gray-500 text-sm",
                socialButtonsBlockButton:
                  "border border-gray-200 bg-gray-50 text-gray-700 hover:bg-violet-50 hover:border-violet-200 transition-colors rounded-xl",
                socialButtonsBlockButtonText: "text-gray-700 font-medium text-sm",
                dividerLine: "bg-gray-200",
                dividerText: "text-gray-400 text-xs",
                formFieldLabel: "text-gray-600 text-sm font-medium",
                formFieldInput:
                  "bg-violet-50/60 border border-gray-200 text-gray-900 rounded-xl focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-all placeholder:text-gray-400",
                formButtonPrimary:
                  "bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold rounded-xl shadow-md shadow-violet-200 transition-all",
                footerActionLink: "text-violet-600 hover:text-violet-700 font-semibold",
                footerActionText: "text-gray-500 text-sm",
                identityPreviewText: "text-gray-700",
                identityPreviewEditButton: "text-violet-600",
                formFieldInputShowPasswordButton: "text-gray-400 hover:text-gray-600",
                otpCodeFieldInput:
                  "bg-violet-50 border border-gray-200 text-gray-900 rounded-xl",
                alertText: "text-red-600",
                formFieldErrorText: "text-red-500 text-xs",
              },
            }}
          />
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
          to   { height: 32px; }
        }
      `}</style>
    </div>
  );
}