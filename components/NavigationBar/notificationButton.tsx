"use client";

import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import NotifyIcon from "../icons/NotifyIcon";
import { notificationsAPI } from "@/lib/api/notification";
import { useAuth } from "@clerk/nextjs";

import { useQuery } from "@tanstack/react-query";

const Notification = () => {
  const { getToken, isLoaded } = useAuth();

  const { data: unreadCount = 0 } = useQuery({
    queryKey: ["notification-count"],
    queryFn: async () => {
      const token = await getToken();
      const { unread_count } = await notificationsAPI.getUnreadNotifyCount(
        token
      );

      return unread_count;
    },
    refetchInterval: 30000,
    enabled: isLoaded, // don't fetch until Clerk is ready
  });

  //fetch Notification list using token alone
  // Heavier fetch — full list, only when dropdown opens
  const { data: notifyList = [], refetch: refetchList } = useQuery({
    queryKey: ["notification-list"],
    queryFn: async () => {
      const token = await getToken();
      return notificationsAPI.getNotificationUsingToken(token);
    },
    enabled: false, // don't auto-fetch, only on demand
  });

  // output
  //[
  //   {
  //     id: "e9b4e8b0-d159-4ea5-adf9-f20660a68a48",
  //     type: "new_client_onboarded",
  //     title: "Client completed onboarding",
  //     message: "New client Ramya Unnikrishnan completed onboarding.",
  //     action_url: "/client/f3669aea-dfed-4277-9ec6-2664c2839518/profile",
  //     reference_id: "f3669aea-dfed-4277-9ec6-2664c2839518",
  //     recipient_id: "ca9d9cef-0603-4627-a83c-7d18fab3f179",
  //     is_read: false,
  //     priority: "Important",
  //     created_at: "2026-06-11T15:58:17.143118Z",
  //   },
  // ];
  return (
    <DropdownMenu
      onOpenChange={(open) => {
        if (open) refetchList();
      }}
    >
      <DropdownMenuTrigger asChild>
        <button
          data-variant="ghost"
          data-size="icon"
          className="relative inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm text-primary font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0 [&amp;_svg:not([class*='size-'])]:size-4 hover:bg-base-300 group/toggle extend-touch-target size-8"
        >
          <NotifyIcon></NotifyIcon>
          {unreadCount > 0 && (
            <Badge
              variant="default"
              className=" text-white absolute -top-1 right-0 h-4 w-4 p-0 flex items-center justify-center text-[10px]"
            >
              {unreadCount}
            </Badge>
          )}
          <span className="sr-only">Notification Button</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="mr-2 bg-white border-0 shadow-2xl">
        <DropdownMenuGroup className="transition-all p-2">
          <DropdownMenuLabel className="font-bold text-sm">
            Notification
          </DropdownMenuLabel>
          {notifyList === null ? (
            <DropdownMenuItem>Loading...</DropdownMenuItem>
          ) : notifyList.length === 0 ? (
            <DropdownMenuItem>No notifications</DropdownMenuItem>
          ) : (
            notifyList.map((n) => (
              <DropdownMenuItem className="focus:bg-base-200" key={n.id}>
                <div className="flex flex-col">
                  <p className="font-medium">{n.title}</p>
                  <p className="text-sm text-muted-foreground">{n.message}</p>
                  <p className="text-sm text-muted-foreground">
                    link to client profile
                  </p>
                  <p>
                    on click, redirect to client profile, set is_read to true in
                    db, clear notification
                  </p>
                </div>
              </DropdownMenuItem>
            ))
          )}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
export default Notification;
