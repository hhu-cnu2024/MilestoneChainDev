import ProjectCard from "../components/project-card";
export default function MyProjects() {
  return (
    <div className="grid grid-cols-4 gap-4 overflow-y-auto h-[90vh]">
      <div className="flex flex-col justify-center ">
        <h1 className="text-2xl font-extrabold">My Projects</h1>
        <span className="font-light">
          Manage your projects, receive donation, and update your Milestone!
        </span>
      </div>
      {Array.from({ length: 10 }).map(() => (
        <ProjectCard />
      ))}
    </div>
  );
}
