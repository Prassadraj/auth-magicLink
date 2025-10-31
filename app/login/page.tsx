"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleMagicLink() {
    try {
      setLoading(true);
      const res = await authClient.signIn.magicLink({
        email,
        callbackURL: "/dashboard",
      });

      if (res.error) {
        setMsg("❌ Error sending link. Try again.");
      } else {
        setMsg("✅ Magic link sent! Check your email ✨");
      }
    } catch {
      setMsg("❌ Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center ">
      <div className=" w-[350px] p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-center">
          Login with Magic Link ✨
        </h2>

        <input
          type="email"
          placeholder="Enter email"
          className="w-full px-4 py-2 border rounded mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={handleMagicLink}
          disabled={loading}
          className="w-full bg-black text-white border py-2 rounded hover:opacity-80"
        >
          {loading ? "Sending..." : "Send Login Link"}
        </button>

        {msg && <p className="text-center mt-3 text-sm text-white">{msg}</p>}
      </div>
    </div>
  );
}
