"use client";

import { signIn } from "next-auth/react";

export default function LoginPage() {
  return (
    <div className="card max-w-md mx-auto space-y-4">
      <button
        className="btn-primary w-full"
        onClick={() => signIn("google")}
      >
        Login with Google
      </button>

      <button
        className="btn-secondary w-full"
        onClick={() =>
          signIn("credentials", {
            email: "test@email.com",
            password: "123456",
          })
        }
      >
        Login with Email
      </button>
    </div>
  );
}
