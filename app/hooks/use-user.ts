import { useRouteLoaderData } from "react-router";

export function useUser() {
  const { user } = useRouteLoaderData("root");
  return user;
}
