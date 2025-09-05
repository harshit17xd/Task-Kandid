'use client';

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const doLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await authClient.signIn.email({ email, password, callbackURL: "/dashboard" });
    setLoading(false);
    if (!error) router.push("/dashboard");
    else alert(error.message);
  };

  const google = async () => {
    await authClient.signIn.social({ provider: "google", callbackURL: "/dashboard" });
  };

  return (
    <div className="min-h-dvh grid place-items-center">
      <form onSubmit={doLogin} className="w-full max-w-sm border rounded-lg p-6 space-y-3">
        <h1 className="text-xl font-semibold">Sign in</h1>
        <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <Button type="submit" disabled={loading} className="w-full">{loading ? "..." : "Sign In"}</Button>
        <Button type="button" variant="outline" onClick={google} className="w-full">Continue with Google</Button>
        <p className="text-sm text-center">No account? <a className="underline" href="/register">Register</a></p>
      </form>
    </div>
  );
}
