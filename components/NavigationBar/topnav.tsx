import Link from "next/link";
import { ModeToggle } from "@/components/NavigationBar/mode-toggle";
import Notification from "@/components/NavigationBar/notificationButton";
import Image from "next/image";

// import { SignOutButton } from "@clerk/nextjs";
import { SignoutButton } from "@/components/NavigationBar/signoutButton";

const TopNav = async () => {
  return (
    <div className="flex flex-col  md:pt-4 md:px-2 ">
      <div className="md:mb-2 flex h-20 items-end justify-between md:rounded-md bg-base-200 p-4 md:h-20">
        <Link href="/trainer/dashboard">
          <Image
            src="/logo.svg"
            alt="logo"
            width={50}
            height={50}
            className="h-auto"
          ></Image>
        </Link>
        <div className="flex p-2 gap-2 items-center justify-center h-full">
          <ModeToggle></ModeToggle>
          <div
            data-orientation="vertical"
            role="none"
            data-slot="separator"
            className="shrink-0 bg-base-300 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px mr-2"
          ></div>
          <Notification></Notification>
          <SignoutButton></SignoutButton>
        </div>
      </div>
    </div>
  );
};
export default TopNav;
