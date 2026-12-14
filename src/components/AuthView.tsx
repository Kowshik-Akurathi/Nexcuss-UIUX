import { useState } from "react";
import RegisterView from "./RegisterView";

function GoogleMark() {
  return <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
  </svg>;
}

export default function AuthView({ onBack }: { onBack?: () => void }) {
  const [register, setRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState<string | null>(null);
  if (register) return <RegisterView onBackToLogin={() => { setNotice(null); setRegister(false); }} />;
  const unavailable = (message: string) => setNotice(message);
  return <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-base p-4 font-sans text-foreground">
    <div className="pointer-events-none absolute -top-40 right-0 h-[460px] w-[460px] rounded-full bg-[hsl(262_70%_62%/0.09)] blur-[120px]" />
    <div className="pointer-events-none absolute -bottom-40 left-0 h-[420px] w-[420px] rounded-full bg-[hsl(210_60%_55%/0.07)] blur-[120px]" />
    <div className="nex-surface-2 relative w-full max-w-md space-y-6 rounded-3xl p-8">
      {onBack && <button onClick={onBack} className="nex-btn-ghost mb-1 !px-2 text-xs font-mono">← Back to Landing Page</button>}
      <div className="flex flex-col items-center text-center"><div className="relative mb-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-line bg-elevated shadow-neu"><img src="/nexuss-logo.png" alt="NEXUSS Logo" className="h-full w-full object-contain" /></div><h1 className="text-2xl font-bold tracking-tight">Sign in to NEXUSS</h1><p className="mt-2 text-sm text-muted-foreground">Access your AI providers and local conversation data</p></div>
      {notice && <div className="rounded-xl border border-[hsl(38_90%_55%/.4)] bg-[hsl(38_90%_55%/.1)] p-4 text-sm text-amber-200">{notice}</div>}
      <div className="space-y-6"><button type="button" onClick={() => unavailable("Google sign-in is not configured in this build.")} className="nex-btn-secondary w-full !rounded-xl !py-3 text-sm font-semibold"><GoogleMark />Continue with Google</button>
        <div className="relative flex items-center justify-center"><div className="w-full border-t border-line" /><span className="absolute bg-elevated px-3 text-xs uppercase text-muted-foreground">Or with Email</span></div>
        <form onSubmit={(e) => { e.preventDefault(); unavailable("Credential verification is not configured in this build."); }} className="space-y-4"><label className="block text-xs font-medium text-muted-foreground">Email Address<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" className="nex-input mt-1 !rounded-xl !py-3" /></label><label className="block text-xs font-medium text-muted-foreground">Password<input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="nex-input mt-1 !rounded-xl !py-3" /></label><button type="submit" className="nex-btn-primary w-full !rounded-xl !py-3 text-sm">Sign In</button><button type="button" onClick={() => unavailable("Password recovery is not configured in this build.")} className="nex-btn-ghost w-full !py-1 text-xs font-mono">Forgot Password?</button></form>
        <div className="border-t border-line pt-4 text-center text-xs text-muted-foreground">New here? <button type="button" onClick={() => { setNotice(null); setRegister(true); }} className="font-semibold text-[#a78bfa] hover:text-[#c4b5fd]">Create an account</button></div>
      </div>
    </div>
  </div>;
}
