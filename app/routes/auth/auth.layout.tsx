import type { Route } from "./+types/auth.layout";
import {  createContext, Outlet, redirect, useRouteLoaderData, type MiddlewareFunction } from "react-router";
import { SidebarProvider } from "~/components/ui/sidebar";
import { AppSidebar } from "~/components/app-sidebar";
import { ThemeToggle } from "~/components/theme-toggle";

type User = {
  id: string;
  email: string;
  name: string;
};

const userContext = createContext<{ user: User | null }>({ user: null });

function getUser(request: Request): User | null {
  return { id: "1", email: "test@test.com", name: "Test User" };
}
const authMiddleware: Route.MiddlewareFunction =  ({request, context}) => {
  const user = getUser(request);
  if (!user) {
    throw redirect("/login");
  }
  context.set(userContext, { user });
}

export const middleware = [
  authMiddleware,
];

export default function AuthLayout() {
  const { sidebarOpen } = useRouteLoaderData("root");

  return (
    <SidebarProvider defaultOpen={sidebarOpen}>
      <AppSidebar />

      <main className="flex flex-col max-h-screen flex-1">
        <div className="absolute top-0 right-0 p-4 flex justify-end">
          <ThemeToggle />
        </div>
        <div className="flex-1 overflow-hidden p-4">
          <Outlet />
        </div>
      </main>
    </SidebarProvider>
  );
}
