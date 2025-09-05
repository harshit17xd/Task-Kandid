'use client';

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const doRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await authClient.signUp.email({ email, password, name, callbackURL: "/dashboard" });
    setLoading(false);
    if (!error) router.push("/dashboard");
    else alert(error.message);
  };

  return (
    <div className="min-h-dvh grid place-items-center">
      <form onSubmit={doRegister} className="w-full max-w-sm border rounded-lg p-6 space-y-3">
        <h1 className="text-xl font-semibold ml-35">Login</h1>
        <Input placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} required />
        <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <Button type="submit" disabled={loading} className="w-full">{loading ? "..." : "Login"}</Button>
        <p className="text-sm text-center">Don't have an account? <a className="underline" href="/login">Register</a></p>
      </form>
    </div>
  );
}
