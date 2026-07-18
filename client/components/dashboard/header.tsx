"use client";
import { useSession } from "next-auth/react";
import Logo from "../Logo";

export default function DashboardHeader() {
  const { data: session } = useSession();
  return (
    <header className="w-full h-12 bg-slate-900 px-10 shadow-2xl">
      <div className="flex justify-between items-center w-full h-full">
        <Logo />
        <div className="flex justify-between items-center gap-5">
          <p className="text-slate-200">
            Welcome, {session?.user?.name?.split(" ")[0]}
          </p>
            <img src={session?.user?.image || ""} alt="" className="w-9 h-9 rounded-full"/>
        </div>

      </div>
    </header>
  );
}
