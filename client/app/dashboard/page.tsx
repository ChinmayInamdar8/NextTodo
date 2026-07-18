import CountCard from "@/components/dashboard/countCard";

export default function DashboardPage() {
  return (
    <div>
      <div className="w-full flex justify-between items-center">
        <CountCard title={"Total Collections"} count={"45"} />
        <CountCard title={"Total Collections"} count={"45"} />
        <CountCard title={"Total Collections"} count={"45"} />
        <CountCard title={"Total Collections"} count={"45"} />
      </div>
    </div>
  );
}
