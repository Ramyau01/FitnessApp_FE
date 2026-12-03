import { UserGroupIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { WorkoutPlanIcon } from "@/components/icons/WorkoutPlanIcon";
import type { ComponentType } from "react";
type LinkItem = {
  name: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
};

export const clientLinks: LinkItem[] = [
  {
    name: "Profile",
    href: "profile",
    icon: UserGroupIcon,
  },
  {
    name: "Diet",
    href: "dietplans",
    icon: SparklesIcon,
  },

  {
    name: "Exercise",
    href: "workoutplans",
    icon: SparklesIcon,
  },
  {
    name: "Progress",
    href: "progress",
    icon: UserGroupIcon,
  },
];

export type NavLinkListProps = {
  links: LinkItem[];
  basePath: string;
};
