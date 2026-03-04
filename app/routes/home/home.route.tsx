import { withAuth } from "@workos-inc/authkit-react-router";
import type { Route } from "./+types/home.route";
import { redirect } from "react-router";

export const loader = async (args: Route.LoaderArgs) => {
  const user = await withAuth(args);

  if (user) {
    return redirect("/app");
  }

  return 200;
};

export default function Home() {
  return <div>Home</div>;
}
