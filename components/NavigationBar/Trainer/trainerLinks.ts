// Map of links to display in the side navigation.
// Depending on the size of the application, this would be stored in a database.
import {
  Users,
  Settings,
  ReceiptText,
  Dumbbell,
  Salad,
  Moon,
  Activity,
  Droplet,
  NotebookIcon,
} from "lucide-react";
import {
  UserGroupIcon,
  HomeIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import { WorkoutPlanIcon } from "@/components/icons/WorkoutPlanIcon";
import type { ComponentType } from "react";

type LinkItem = {
  name: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
};

export const trainerLinks: LinkItem[] = [
  {
    name: "Clients",
    // href: "/trainer/[trainerid]/clients",
    href: "clients",
    icon: Users,
  },
  {
    name: "Settings",
    // href: "/trainer/[trainerid]/clients",
    href: "clients",
    icon: Settings,
  },
  {
    name: "Profile",
    // href: "/trainer/[trainerid]/clients",
    href: "clients",
    icon: SparklesIcon,
  },
  {
    name: "Calendar",
    // href: "/trainer/[trainerid]/clients",
    href: "clients",
    icon: HomeIcon,
  },
  {
    name: "Library",
    // href: "/trainer/[trainerid]/clients",
    href: "exercises",
    icon: WorkoutPlanIcon,
  },
  {
    name: "Billing",
    // href: "/trainer/[trainerid]/clients",
    href: "clients",
    icon: ReceiptText,
  },

  // {
  //   name: "Exercise",
  //   href: "/trainer/dashboard/create-workout",
  //   icon: WorkoutPlanIcon,
  // },
  // {
  //   name: "Theme",
  //   href: "/trainer/dashboard/themes",
  //   icon: SparklesIcon,
  // },

  // { name: "Profile", href: "/dashboard/profile", icon: HomeIcon },
];
