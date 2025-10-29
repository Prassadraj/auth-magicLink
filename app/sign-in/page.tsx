"use client";
import { authClient } from "@/lib/auth-client";
import React, { useState } from "react";

function SignIn() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const { data, error } = await authClient.signIn.magicLink({
      email,
      callbackURL: "/dashboard",
    });
    if (error) {
      setError(error.message as string);
    } else {
      setSent(true);
    }
  }
  return (
    <div className="h-screen w-screen flex flex-col justify-center items-center">
      {sent ? (
        <p>Check your email for the sign-in link.</p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col items-center justify-center ">
          <input
            type="email"
            required
            placeholder="Your email"
            value={email}
            className="outline p-2"
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit">Send magic link</button>
        </form>
      )}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default SignIn;
