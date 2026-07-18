export default function TaskDemo() {
  const todoList = [
    {
      discription: "Design new Landing page",
      status: "completed",
    },
    {
      discription: "Review pull requests",
      status: "In Progress",
    },
    {
      discription: "Write weekly summary",
      status: "Tomorrow",
    },
  ];
  return (
    <div className="text-slate-600">
      <div className="flex flex-col justify-center items-center gap-5 w-60 md:w-90">
        {todoList.map((list) => (
          <div className=" w-full rounded-xl px-3 text-lg/tight bg-white/4 border border-white/8 py-3">
            <p
              className={`${list.status == "completed" ? "line-through" : " "}`}
            >
              {list.discription}
            </p>
            <p
              className={`text-sm ${list.status == "completed" ? "text-green-500" : list.status == "Tomorrow" ? " text-white " : "text-amber-400"} `}
            >
              {list.status}
            </p>
          </div>
        ))}
        <ProgressBar />
      </div>
    </div>
  );
}

function ProgressBar() {
  return (
    <div className="w-full">
      <div className="h-1 w-full bg-white/8 rounded-xl">
        <div className="h-full w-1/3 bg-amber-400"></div>
      </div>
      <p className="text-sm text-right w-full">1 of 3 done</p>
    </div>
  );
}
