"use client";
import React from "react";
import Link from "next/link";
import { usePathname, useParams } from "next/navigation";
import clsx from "clsx";
import type { NavLinkListProps } from "./Client/clientLinks";

export function NavLinkList({ links, basePath }: NavLinkListProps) {
  const pathname = usePathname();
  console.log("the pathname is: ", pathname);
  console.log("the base pathname is: ", basePath);

  return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
        const href = `${basePath}/${link.href}`;
        const isActive = pathname === href;

        return (
          <Link
            key={link.name}
            href={href}
            className={clsx(
              "flex min-h-14 flex-1 flex-col items-center justify-center gap-1 rounded-md px-1 py-1.5 text-[10px] leading-none font-medium transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              "md:min-h-11 md:w-full md:flex-none md:flex-col md:justify-start md:gap-0.5 md:px-3 md:py-2 md:text-sm md:leading-5 ",
              isActive
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <LinkIcon className="size-5 shrink-0" />

            <span className="max-w-full truncate">{link.name}</span>
          </Link>
        );
      })}
    </>
    // <>
    //   {links.map((link) => {
    //     const LinkIcon = link.icon;
    //     const href = `${basePath}/${link.href}`;
    //     return (
    //       <Link
    //         key={link.name}
    //         href={href}
    //         // className="flex h-12 w-full items-center rounded-md gap-2 p-3 text-sm overflow-hidden justify-center md:justify-start md:p-2 md:px-3 font-medium text-primary"
    //         className={clsx(
    //           "flex grow items-center justify-center gap-2 rounded-md  p-3 text-sm font-medium hover:bg-secondary/10 hover:text-base-content md:flex-none md:justify-start md:p-2 md:px-3 lg:w-full hover:shadow-lg transition-shadow duration-300",
    //           {
    //             "bg-primary text-primary-content": pathname === href,
    //           }
    //         )}
    //       >
    //         <div className="flex gap-2 md:flex-col items-center md:w-12 ">
    //           <LinkIcon className="w-6 md:w-8  text-primary " />
    //           <p className="hidden md:block text-primary md:text-xs ">
    //             {link.name}
    //           </p>
    //         </div>
    //       </Link>
    //     );
    //   })}
    // </>
  );
}
