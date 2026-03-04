import { withAuth } from "@workos-inc/authkit-react-router";
import type { LoaderFunctionArgs } from "react-router";

export const requireAuth = async (args: LoaderFunctionArgs) => {
  if (typeof window !== "undefined") {
    throw new Error("This function is only meant to run on the server.");
  }

  const { user } = await withAuth(args);
  if (!user) {
    throw new Error("Unauthorized");
  }
  return user;
};
