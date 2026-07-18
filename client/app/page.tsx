import Hero from "@/components/home/hero"
import Navbar from "@/components/home/Navbar";
import TaskDemo from "@/components/home/TaskDemo";

export default function Home(){
  return (
    <div className="w-screen h-screen bg-gray-950 relative overflow-x-hidden">
      <div>
        <Navbar/>
      </div>
      <div className="h-full w-full flex flex-col gap-5  md:flex-row justify-center md:justify-between px-5 md:px-25 items-center mt-20 md:mt-0">
        <div>
          <Hero/>
        </div>
        <div className="hidden sm:block">
          <TaskDemo/>
        </div>
      </div>
    </div>  
  )
}