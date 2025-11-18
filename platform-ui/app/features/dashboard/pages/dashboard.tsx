import TrendCard from "../components/trend-card";

export default function Dashboard() {
  return (
    <div className="grid grid-cols-3 gap-5">
      <TrendCard />
      <TrendCard />
      <TrendCard />
    </div>
  );
}
