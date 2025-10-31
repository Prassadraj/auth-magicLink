"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const { useSession } = authClient;

export default function DashboardPage() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!session && !isPending) {
      router.push("/login");
    }
  }, [session, isPending, router]);

  if (isPending) return <p>Loading...</p>;
  if (!session) return null;

  return (
    <div className="min-h-screen flex items-center justify-center flex-col space-y-4">
      <h1 className="text-2xl font-bold">Welcome, {session.user?.email} 👋</h1>

      <button
        onClick={() => authClient.signOut({ query: { callbackURL: "/login" } })}
        className="px-4 py-2 bg-black text-white rounded"
      >
        Logout
      </button>
    </div>
  );
}
