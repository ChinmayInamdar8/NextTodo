export default function SearchComponentCollection(){
    return (
        <div className="w-full h-full grid grid-cols-1 gap-5 bg-slate-300 rounded-xl shadow-xl py-5 px-20">
            <input type="text" name="collection" id="collection" className="outline-none border border-slate-900 rounded-xl text-center" placeholder="Enter Collction name to search"/>
        </div>
    )
}