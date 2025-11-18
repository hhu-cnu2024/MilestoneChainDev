import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("features/dashboard/pages/dashboard.tsx"),
  route("/project/all", "features/project/pages/all-projects.tsx"),
  route("/project/create", "features/project/pages/create-project.tsx"),
  route("/project/:projectId", "features/project/pages/project.tsx"),
  route("/my-project/:my-projectId", "features/profile/pages/my-project.tsx"),
  route("/archive/finish", "features/archive/pages/finished-project.tsx"),
  route("/profile/project", "features/profile/pages/my-projects.tsx"),
  route("/profile/response", "features/profile/pages/my-fundings.tsx"),
] satisfies RouteConfig;
