import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

// The app stores are given these addresses, so keep them the same.
export default [
  layout("components/site-layout.tsx", [
    index("routes/home.tsx"),
    route("privacy", "routes/privacy.tsx"),
    route("terms", "routes/terms.tsx"),
    route("support", "routes/support.tsx"),
    route("delete-data", "routes/delete-data.tsx"),
  ]),
] satisfies RouteConfig;
