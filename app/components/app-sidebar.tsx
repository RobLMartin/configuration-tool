import {
  Home,
  LogOut,
  ChartBar,
  FileText,
  Settings,
  Users,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "~/components/ui/sidebar";

import { Link, useLocation, useFetcher } from "react-router";
import LogoSymbol from "./logo-mark";
import LogoText from "./logo-text";

type MenuItem = {
  title: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
};

// Menu items.
const items: MenuItem[] = [
  {
    title: "Dashboard",
    url: "/",
    icon: Home,
  },
  {
    title: "Feature 1",
    url: "/feature-1",
    icon: ChartBar,
  },
  {
    title: "Feature 2",
    url: "/feature-2",
    icon: FileText,
  },
  {
    title: "Feature 3",
    url: "/feature-3",
    icon: Users,
  },
  {
    title: "Feature 4",
    url: "/my-feature-id",
    icon: Settings,
  },
];

export function AppSidebar() {
  const location = useLocation();
  const fetcher = useFetcher();

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader className="border-b">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link to="/app" className="flex items-center gap-2">
                <LogoSymbol />
                <span>
                  <LogoText className="h-2.5" />
                </span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarRail />

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className="w-full hover:bg-secondary/50 active:bg-secondary/70 rounded-lg transition-colors"
                    isActive={location.pathname.startsWith(item.url)}
                    tooltip={item.title}
                  >
                    <Link to={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span className="font-light">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* <SidebarFooter className="border-t border-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <fetcher.Form method="POST" action="/app/logout">
              <SidebarMenuButton
                className="w-full hover:bg-secondary/50 active:bg-secondary/70 rounded-lg transition-colors"
                tooltip="Logout"
                type="submit"
              >
                <LogOut className="h-4 w-4" />
                <span className="font-light">Logout</span>
              </SidebarMenuButton>
            </fetcher.Form>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter> */}
    </Sidebar>
  );
}
