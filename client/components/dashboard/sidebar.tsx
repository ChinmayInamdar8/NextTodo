export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-sky-950  text-white shadow-xl shrink-0 overflow-y-auto px-4 py-5 flex flex-col justify-baseline gap-10">
      <div className="text-xl border border-stone-400 text-stone-400 rounded-xl text-center">
        <a href="/dashboard">Dashboard</a>
      </div>
      <div className="text-xl border border-stone-400 text-stone-400 rounded-xl text-center">
        <a href="/collections">Collections</a>
      </div>
    </div>
  );
}
