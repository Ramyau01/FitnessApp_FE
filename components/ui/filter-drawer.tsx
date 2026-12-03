"use client";
import { SlidersHorizontal } from "lucide-react";
import Filter from "@/features/dashboard/trainer/workout_program/ExerciseSearch/FilterHandler";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Separator } from "@/components/ui/separator";

export function FilterDrawer() {
  return (
    <Drawer direction="left">
      <DrawerTrigger asChild>
        {/* <Button
          variant="ghost"
          size="icon"
          className="size-6 text-primary hover:bg-base-300"
        >
          <FunnelPlus className="size-6" />
        </Button> */}
        <button className="h-9 w-9 flex items-center justify-center rounded-md border border-slate-200 text-primary hover:bg-slate-50">
          <SlidersHorizontal className="size-4" />
        </button>
      </DrawerTrigger>
      <DrawerContent className="bg-base-100">
        <div className="mx-auto flex h-full flex-col w-full max-w-sm ">
          <DrawerHeader className="shrink-0">
            <DrawerTitle>Exercise Filters</DrawerTitle>
            <DrawerDescription>Filter exercises by category.</DrawerDescription>
            <Separator className="bg-gray-300" />
          </DrawerHeader>
          <div className="min-h-0 flex-1 overflow-y-auto">
            <Filter></Filter>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
