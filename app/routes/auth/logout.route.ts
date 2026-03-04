import type { Route } from "./+types/logout.route";
import { signOut } from "@workos-inc/authkit-react-router";

export const action = async ({ request }: Route.ActionArgs) =>
  await signOut(request, { returnTo: "/" });
