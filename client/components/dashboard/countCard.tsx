
interface CountCardtype{
    title: string,
    count:string
}

export default function CountCard({title, count}:CountCardtype){
    return (
        <div className="w-60 h-40 bg-slate-300 rounded-xl shadow-xl flex flex-col justify-center items-center gap-4">
            <p className="text-xl text-sky-800">{title}</p>
            <p className="text-3xl font-semibold text-green-600">{count}</p>
        </div>
    )
}