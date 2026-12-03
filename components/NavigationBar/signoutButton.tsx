"use client";
import { useClerk } from "@clerk/nextjs";
import { SignInButton, SignOutButton, useAuth } from "@clerk/nextjs";
import { clearSessionCookies } from "@/actions/auth";
export const SignoutButton = () => {
  const { signOut } = useClerk();
  // const { sessionId } = useAuth();
  // if (!sessionId) {
  //   return <SignInButton />;
  // }
  const handleSignOut = async () => {
    await clearSessionCookies(); // clear httpOnly cookies server-side
    await signOut({ redirectUrl: "/sign-in" });
  };
  return (
    <button
      data-slot="tooltip-trigger"
      data-variant="ghost"
      data-size="icon"
      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm text-primary font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0 [&amp;_svg:not([class*='size-'])]:size-4 hover:bg-base-300 group/toggle extend-touch-target size-8"
      data-state="closed"
      onClick={handleSignOut}
    >
      {icon}
      <span className="sr-only">Sign out</span>
    </button>
  );
};
const icon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.25}
    stroke="currentColor"
    className="size-6"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M4 4H13V9H11.5V5.5H5.5V18.5H11.5V15H13V20H4V4Z"

      //   fill="#1F2328"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M17.1332 11.25L15.3578 9.47463L16.4184 8.41397L20.0045 12L16.4184 15.586L15.3578 14.5254L17.1332 12.75H9V11.25H17.1332Z"
      //   fill="#1F2328"
    />
  </svg>
);

// import LinkButton from "../Button/LinkButton";
// import { signOut } from "@/actions/auth";

// <LinkButton path="/sign-out" icon={icon} variant="ghost">
//   <span className="sr-only">Sign out</span>
// </LinkButton>
// <form action={signOut}>
//   <button
//     data-slot="tooltip-trigger"
//     data-variant="ghost"
//     data-size="icon"
//     className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm text-primary font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0 [&amp;_svg:not([class*='size-'])]:size-4 hover:bg-base-300 group/toggle extend-touch-target size-8"
//     data-state="closed"
//   >
//     {icon}
//     <span className="sr-only">Sign out</span>
//   </button>
// </form>

// <button
//   data-slot="tooltip-trigger"
//   data-variant="ghost"
//   data-size="icon"
//   className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm text-primary font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0 [&amp;_svg:not([class*='size-'])]:size-4 hover:bg-base-300 group/toggle extend-touch-target size-8"
//   data-state="closed"
// >
//   {icon}
//   <span className="sr-only">Sign out</span>
// </button>
