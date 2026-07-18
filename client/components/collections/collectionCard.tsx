export default function CollectionCard(){
    return (
        <div className="w-full h-full grid grid-cols-4 gap-5 bg-slate-300 rounded-xl shadow-xl p-5">
            <CollectionCardComponent/>
            <CollectionCardComponent/>
            <CollectionCardComponent/>
            <CollectionCardComponent/>
            <CollectionCardComponent/>
            <CollectionCardComponent/>
        </div>
    )
}

function CollectionCardComponent(){
    return(
        <div className="bg-slate-400 rounded-xl w-50 h-40 flex justify-center items-center">
            <p className="text-center">Collection name</p>
        </div>
    )
}