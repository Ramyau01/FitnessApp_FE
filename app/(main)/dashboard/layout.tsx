import { ThemeProvider } from "@/context/theme-provider";
import { themes } from "@/components/themes/themes";
import TopNav from "@/components/NavigationBar/topnav";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import QueryProvider from "@/app/providers/QueryProvider";

export default async function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // const { getToken } = await auth();
  // const token = await getToken();
  // const initialNotifications = await notificationsAPI.getNotificationUsingToken(
  //   token
  // );
  // const initialNotificationsCount: number = initialNotifications.filter(
  //   (n) => !n.is_read
  // ).length;
  // console.log("Layout: Notification count : ", initialNotificationsCount);
  return (
    // Provide the client to your App
    <QueryProvider>
      <ThemeProvider
        attribute="class"
        defaultTheme="theme-light"
        disableTransitionOnChange
        enableSystem={false}
        themes={themes}
      >
        <TooltipProvider>
          {/* <TopNav initialNotificationsCount={initialNotificationsCount} /> */}
          <TopNav></TopNav>
          <div className="flex-1 min-h-0">{children}</div>
        </TooltipProvider>
      </ThemeProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryProvider>
  );
}
// when the main app/dashboard loads, the server component will read the user_id from the url
//it will fetch the notification count
//when user clicks the notification icon - it will display the list of messages
