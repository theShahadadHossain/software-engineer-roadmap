import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard, Target, Sprout, Cog, Rocket, Briefcase, Landmark, User2,
  Compass, Trophy, BookOpen, Brain, Database, Cloud, Container, Building2,
  Lock, Zap, TestTube, Radio, Terminal, GitBranch, Palette, FolderKanban,
  Mic, FileText, ChevronRight,
} from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

type Item = { title: string; url: string; icon: React.ComponentType<{ className?: string }> };

const groups: { label: string; items: Item[] }[] = [
  {
    label: "Overview",
    items: [
      { title: "Dashboard", url: "/", icon: LayoutDashboard },
      { title: "Career Goal", url: "/goal", icon: Target },
    ],
  },
  {
    label: "Roadmap",
    items: [
      { title: "Phase 0 — Foundations", url: "/phase/phase-0", icon: Sprout },
      { title: "Phase 1 — Backend Fundamentals", url: "/phase/phase-1", icon: Cog },
      { title: "Phase 2 — First Job Prep", url: "/phase/phase-2", icon: Rocket },
      { title: "Junior Backend Developer", url: "/career/junior", icon: Briefcase },
      { title: "Phase 3 — Professional Engineer", url: "/phase/phase-3", icon: Cog },
      { title: "Mid-Level Backend Developer", url: "/career/mid", icon: User2 },
      { title: "Phase 4 — Mid-Level Engineer", url: "/phase/phase-4", icon: Landmark },
      { title: "Phase 5 — Senior Backend Skills", url: "/phase/phase-5", icon: Compass },
      { title: "Phase 6 — Big Tech Prep", url: "/phase/phase-6", icon: Trophy },
    ],
  },
  {
    label: "Topics",
    items: [
      { title: "Computer Science", url: "/topic/cs", icon: BookOpen },
      { title: "Data Structures & Algorithms", url: "/topic/dsa", icon: Brain },
      { title: "Database Engineering", url: "/topic/database", icon: Database },
      { title: "Cloud Engineering", url: "/topic/cloud", icon: Cloud },
      { title: "DevOps", url: "/topic/devops", icon: Container },
      { title: "Software Architecture", url: "/topic/architecture", icon: Building2 },
      { title: "Security", url: "/topic/security", icon: Lock },
      { title: "Performance", url: "/topic/performance", icon: Zap },
      { title: "Testing", url: "/topic/testing", icon: TestTube },
      { title: "Networking", url: "/topic/networking", icon: Radio },
      { title: "Linux", url: "/topic/linux", icon: Terminal },
      { title: "Git & GitHub", url: "/topic/git", icon: GitBranch },
      { title: "Frontend Support", url: "/topic/frontend", icon: Palette },
    ],
  },
  {
    label: "Career",
    items: [
      { title: "Backend Projects", url: "/projects", icon: FolderKanban },
      { title: "Interview Preparation", url: "/interview", icon: Mic },
      { title: "Resume & Portfolio", url: "/resume", icon: FileText },
    ],
  },
];

export function AppSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const isActive = (url: string) => (url === "/" ? pathname === "/" : pathname.startsWith(url));

  return (
    <Sidebar collapsible="icon" className="border-r">
      <SidebarHeader className="border-b">
        <Link to="/" className="flex items-center gap-2 px-2 py-2">
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-elegant)]">
            <Rocket className="h-4 w-4" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">Backend OS</p>
              <p className="truncate text-[11px] text-muted-foreground">Career Dashboard</p>
            </div>
          )}
        </Link>
      </SidebarHeader>
      <SidebarContent>
        {groups.map((g) => (
          <SidebarGroup key={g.label}>
            <SidebarGroupLabel>{g.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {g.items.map((item) => {
                  const active = isActive(item.url);
                  return (
                    <SidebarMenuItem key={item.url}>
                      <SidebarMenuButton asChild isActive={active} tooltip={item.title}>
                        <Link to={item.url} className={cn("group", active && "font-medium")}>
                          <item.icon className="h-4 w-4 shrink-0" />
                          <span className="truncate">{item.title}</span>
                          {active && <ChevronRight className="ml-auto h-3.5 w-3.5 opacity-60" />}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}