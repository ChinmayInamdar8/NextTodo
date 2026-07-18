"use client"
import { useRouter } from "next/navigation";
import Logo from "../Logo";

export default function Navbar() {
    const router = useRouter();
  return (
    <div className="w-full bg-slate-900 h-12 shadow-xl fixed top-0 left-0 flex justify-center items-center md:px-10">
      <nav className="w-full flex justify-between items-center">
        <div><Logo/></div>
        <div className="flex justify-center items-center gap-4">
            <button className="text-slate-500 text-sm py-1 md:px-5 px-2 border border-slate-600 rounded-xl text-center cursor-pointer outline-none" onClick={()=>router.push('/auth/login')}>Sign In</button>
            <button className="text-slate-900 text-sm py-1 md:px-3 px-2 bg-amber-400 rounded-lg text-center cursor-pointer outline-none">Get Started</button>
        </div>
      </nav>
    </div>
  );
}
