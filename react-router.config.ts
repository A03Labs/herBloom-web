import type { Config } from "@react-router/dev/config";

export default {
  // Static hosting: no server at runtime.
  ssr: false,
  // Write an HTML file for every route, so opening or refreshing any page works on any host.
  prerender: true,
} satisfies Config;
