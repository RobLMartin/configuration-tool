import {
  type RouteConfig,
  index,
  layout,
  route,
  prefix,
} from "@react-router/dev/routes";

export default [
  // Public routes
  route("login", "routes/auth/login.route.tsx"),
  // route("callback", "routes/auth/callback.route.ts"),
  route("theme", "routes/resources/theme.route.ts"),

  // Protected routes with auth middleware
  layout("routes/auth/auth.layout.tsx", [
    index("routes/dashboard/dashboard.route.tsx"),
    route("feature-1", "routes/feature-1/feature-1.route.tsx"),
    route("feature-2", "routes/feature-2/feature-2.route.tsx"),
    route("feature-3", "routes/feature-3/feature-3.route.tsx"),
    route(":featureId", "routes/feature-4/feature-4.route.tsx"),
    // route("logout", "routes/auth/logout.route.ts"),
  ]),
] satisfies RouteConfig;
