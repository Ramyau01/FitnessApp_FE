"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ReactNode } from "react";

type NavigateButtonProps = {
  path: string;
  children: ReactNode;
  variant?: "default" | "outline" | "ghost";
  icon?: ReactNode;
  loading?: boolean;
  disabled?: boolean;
  external?: false;
  onClick?: () => void;
};

export default function LinkButton({
  path,
  children,
  variant = "default",
  icon,
  loading = false,
  disabled = false,
  external = false,
  onClick,
}: NavigateButtonProps) {
  function handleClick() {
    if (onClick) onClick();
  }
  const content = (
    <>
      {loading ? "Loading.." : icon}
      {children}
    </>
  );

  if (external) {
    return (
      <button
        disabled={disabled}
        onClick={handleClick}
        data-slot="tooltip-trigger"
        data-variant="ghost"
        data-size="icon"
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm text-primary font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0 [&amp;_svg:not([class*='size-'])]:size-4 hover:bg-base-300 group/toggle extend-touch-target size-8"
        data-state="closed"
      >
        <a href={path} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      </button>
    );
  }

  return (
    <button
      disabled={disabled}
      data-slot="tooltip-trigger"
      data-variant="ghost"
      data-size="icon"
      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm text-primary font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0 [&amp;_svg:not([class*='size-'])]:size-4 hover:bg-base-300 group/toggle extend-touch-target size-8"
      data-state="closed"
    >
      <Link href={path}>{content}</Link>
    </button>
  );
}

{
  /* <LinkButton path="/dashboard">Dashboard</LinkButton>;
  with icon:
  <LinkButton href="/settings" icon={<SettingsIcon />}>
  Settings
</LinkButton>

with loading state :
<LinkButton href="/checkout" loading>
  Processing
</LinkButton>

navigate to external link :
<LinkButton
  href="https://stripe.com"
  external
>
  Payment Portal
</LinkButton>



*/
}
