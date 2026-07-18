'use client'
import Logo from "@/components/Logo";
import { signIn } from "next-auth/react";

export default function Login() {
  return (
    <div className="w-screen h-screen bg-gray-950 flex justify-center items-center overflow-hidden relative">
      <div className="absolute top-10 right-0 w-40 h-40 sm:w-60 sm:h-60 bg-indigo-500/15 blur-3xl" />
      <div className="absolute top-10 left-0 w-40 h-40 sm:w-60 sm:h-60 bg-amber-400/20 blur-3xl" />
      <div className=" w-[90%] max-w-md bg-white/8 px-6 py-4 sm:py-12 sm:px-10 md:py-15 md:px-15 rounded-xl shadow-xl text-white flex flex-col justify-center items-center gap-5 border border-white/20 outline-none">
        <Logo />
        <div className="w-full px-3 md:px-10">
          <button
            className="text-slate-800 bg-slate-200 border-2 border-amber-400/15 py-1 md:py-2 w-full rounded-xl text-sm md:text-lg shadow-[0_4px_20px_rgba(245,158,11,0.15)] hover:shadow-[0_8px_30px_rgba(245,158,11,0.25)] transition-all duration-300 cursor-pointer hover:bg-slate-300 flex items-center justify-center gap-3"
            onClick={()=>{
                signIn("google", {
                    callbackUrl:'/dashboard'
                })
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
              className="w-7 h-7"
            >
              <path
                fill="#FFC107"
                d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12S17.4 12 24 12c3 0 5.7 1.1 7.8 2.9l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z"
              />
              <path
                fill="#FF3D00"
                d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.7 1.1 7.8 2.9l5.7-5.7C34.1 6.1 29.3 4 24 4c-7.7 0-14.3 4.3-17.7 10.7z"
              />
              <path
                fill="#4CAF50"
                d="M24 44c5.2 0 10-2 13.6-5.2l-6.3-5.3C29.3 35.1 26.8 36 24 36c-5.2 0-9.6-3.3-11.2-8l-6.5 5C9.7 39.6 16.3 44 24 44z"
              />
              <path
                fill="#1976D2"
                d="M43.6 20.5H42V20H24v8h11.3c-1 2.9-3 5.1-5.9 6.5l6.3 5.3C39.4 36.3 44 30.7 44 24c0-1.3-.1-2.7-.4-3.5z"
              />
            </svg>
            Login With Google
          </button>
        </div>
      </div>
    </div>
  );
}
