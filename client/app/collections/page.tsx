import CollectionCard from "@/components/collections/collectionCard";
import SearchComponentCollection from "@/components/collections/searchComponent";

export default function Collections(){
    return (
        <div className="w-full h-full flex flex-col gap-10">
            <SearchComponentCollection/>
            <CollectionCard/>
        </div>
    )
}