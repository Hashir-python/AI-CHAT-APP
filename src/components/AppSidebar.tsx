import {
  Calendar,
  Home,
  Inbox,
  Search,
  Settings,
  Bot,
  MessageSquare,
  Zap,
  MessageSquarePlus,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { Link, NavLink } from "react-router-dom";
import { Button } from "./ui/button";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  getSevenDaysChats,
  getTodaysChats,
  getYesterdaysChats,
} from "@/lib/api";
import { cn } from "@/lib/utils";

const mainNav = [
  { title: "Home", url: "/", icon: Home },
  { title: "Inbox", url: "/inbox", icon: Inbox },
  { title: "Calendar", url: "/calendar", icon: Calendar },
  { title: "Search", url: "/search", icon: Search },
  { title: "Settings", url: "/settings", icon: Settings },
];

interface IChat {
  id: string;
  title: string;
  created?: string;
}

export function AppSidebar() {
  const [recentChats, setRecentChats] = useState<IChat[]>([]);
  const [yesterdaysChats, setYesterdaysChat] = useState<IChat[]>([]);
  const [sevenDaysChats, setSevenDaysChat] = useState<IChat[]>([]);

  const { data: toDaysData } = useQuery({
    queryKey: ["todaysChat"],
    queryFn: getTodaysChats,
  });

  const { data: yesterdaysData } = useQuery({
    queryKey: ["yesterdaysChat"],
    queryFn: getYesterdaysChats,
  });

  const { data: sevenDaysData } = useQuery({
    queryKey: ["sevenDaysChat"],
    queryFn: getSevenDaysChats,
  });

  useEffect(() => {
    if (toDaysData) {
      setRecentChats(toDaysData);
    }
  }, [toDaysData]);

  useEffect(() => {
    if (yesterdaysData) {
      setYesterdaysChat(yesterdaysData);
    }
  }, [yesterdaysData]);

  useEffect(() => {
    if (sevenDaysData) {
      setSevenDaysChat(sevenDaysData);
    }
  }, [sevenDaysData]);

  return (
    <Sidebar className="bg-background text-foreground border-r">
      <SidebarContent className="flex flex-col justify-between h-full">
        <div>
          {/* Main Nav */}
          <SidebarGroup>
            <SidebarGroupLabel className="text-xs text-muted-foreground uppercase px-4 pt-4 pb-2">
              Main Menu
              <Badge
                variant="secondary"
                className="ml-2 text-[10px] px-1.5 py-0.5"
              >
                Pro
              </Badge>
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {mainNav.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <Link
                      to={item.url}
                      className="flex items-center gap-3 px-4 py-2 hover:bg-muted rounded-md transition w-full"
                    >
                      <item.icon className="w-5 h-5 text-muted-foreground" />
                      <span className="text-sm font-medium">{item.title}</span>
                    </Link>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <div className="px-4 pt-4">
            <Link to="/chats/new">
              <Button
                variant="secondary"
                className="w-full justify-start cursor-pointer gap-2"
              >
                <MessageSquarePlus className="w-4 h-4" />
                New Chat
              </Button>
            </Link>
          </div>

          {/* Recent Chats */}
          {recentChats.length > 0 && (
            <SidebarGroup className="mt-6">
              <SidebarGroupLabel className="text-xs text-muted-foreground uppercase px-4 pb-2">
                Recent Chats
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {recentChats.map((chat: IChat) => (
                    <SidebarMenuItem key={chat.id}>
                      <NavLink 
                        to={`/chats/${chat.id}`}
                        className={({ isActive }) => 
                          cn(
                            "flex items-center gap-3 px-4 py-2 rounded-md transition w-full",
                            isActive ? "bg-muted" : "hover:bg-muted"
                          )
                        }
                      >
                        <MessageSquare className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm truncate">
                          {chat.title[0] === "'" || chat.title[0] === '"'
                            ? chat.title.slice(1, -1)
                            : chat.title}
                        </span>
                      </NavLink>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          )}

          {/* Yesterday */}
          {yesterdaysChats.length > 0 && (
            <SidebarGroup className="mt-6">
              <SidebarGroupLabel className="text-xs text-muted-foreground uppercase px-4 pb-2">
                Yesterday
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {yesterdaysChats.map((chat: IChat) => (
                    <SidebarMenuItem key={chat.id}>
                      <NavLink 
                        to={`/chats/${chat.id}`}
                        className={({ isActive }) => 
                          cn(
                            "flex items-center gap-3 px-4 py-2 rounded-md transition w-full",
                            isActive ? "bg-muted" : "hover:bg-muted"
                          )
                        }
                      >
                        <MessageSquare className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm truncate">
                          {chat.title[0] === "'" || chat.title[0] === '"'
                            ? chat.title.slice(1, -1)
                            : chat.title}
                        </span>
                      </NavLink>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          )}

          {/* Last 7 Days */}
          {sevenDaysChats.length > 0 && (
            <SidebarGroup className="mt-6">
              <SidebarGroupLabel className="text-xs text-muted-foreground uppercase px-4 pb-2">
                Last 7 Days
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {sevenDaysChats.map((chat: IChat) => (
                    <SidebarMenuItem key={chat.id}>
                      <NavLink 
                        to={`/chats/${chat.id}`}
                        className={({ isActive }) => 
                          cn(
                            "flex items-center gap-3 px-4 py-2 rounded-md transition w-full",
                            isActive ? "bg-muted" : "hover:bg-muted"
                          )
                        }
                      >
                        <MessageSquare className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm truncate">
                          {chat.title[0] === "'" || chat.title[0] === '"'
                            ? chat.title.slice(1, -1)
                            : chat.title}
                        </span>
                      </NavLink>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          )}

          {/* Explore GPTs */}
          <SidebarGroup className="mt-6">
            <SidebarMenu>
              <SidebarMenuItem>
                <Link
                  to="/explore-gpts"
                  className="flex items-center gap-3 px-4 py-2 hover:bg-muted rounded-md transition w-full"
                >
                  <Bot className="w-5 h-5 text-muted-foreground" />
                  <span className="text-sm font-semibold">Explore GPTs</span>
                </Link>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </div>

        {/* Upgrade CTA */}
        <div className="p-4 border-t">
          <Link
            to="/upgrade"
            className="flex items-center justify-between bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition"
          >
            <span className="flex items-center gap-2 text-sm font-medium">
              <Zap className="w-4 h-4" />
              Upgrade to Pro
            </span>
            <Badge variant="secondary" className="text-[10px] px-1.5 py-0.5">
              New
            </Badge>
          </Link>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}