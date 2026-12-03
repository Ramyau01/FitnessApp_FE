import SideNav from "@/components/NavigationBar/sidenav";

const DashboardLayout = async ({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ userid: string }>;
}) => {
  const { userid } = await params;
  return (
    <div className="flex flex-col h-full flex-1 md:flex-row md:overflow-hidden md:px-2 rounded-lg bg-white dark:bg-transparent text-base-content relative">
      <div className="order-2 md:order-0 w-full flex-none bottom-0 inset-x-0 fixed z-50 md:static  md:w-auto lg:w-48">
        <SideNav
          basePath={`/dashboard/client/${userid}`}
          variant="client"
        ></SideNav>
      </div>

      <main className="px-4 py-6 grow order-1 md:order-0 overflow-y-auto ">
        {children}
      </main>
    </div>
  );
};
export default DashboardLayout;
