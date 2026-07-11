"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Welcome() {
  const [username, setUsername] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("username");
    if (user) {
      setUsername(user);
    }
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center bg-blue-600">
      <div className="bg-white p-10 rounded-xl shadow-xl text-center">
        <h1 className="text-4xl font-bold text-green-600">
          Welcome {username}! 🎉
        </h1>

        <p className="mt-4">Login Successful</p>

        <Link href="/">
          <button className="mt-6 bg-red-500 text-white px-6 py-3 rounded-lg">
            Logout
          </button>
        </Link>
      </div>
    </main>
  );
}