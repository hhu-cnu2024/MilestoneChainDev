import ProjectCard from "../components/project-card";

export default function AllSruveys() {
  return (
    <div className="grid grid-cols-4 gap-4 overflow-y-auto h-[90vh]">
      <div className="flex flex-col justify-center ">
        <h1 className="text-2xl font-extrabold">Funding Projects</h1>
        <span className="font-light">Find and Fund!</span>
      </div>
      {Array.from({ length: 10 }).map(() => (
        <ProjectCard />
      ))}
    </div>
  );
}
