"use client";

import { FunnelPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import Filter from "@/features/dashboard/trainer/workout_plan_builder/ExerciseSearch/FilterHandler";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Separator } from "@/components/ui/separator";

export function ExerciseFilterDrawer() {
  return (
    <Drawer direction="left">
      <DrawerTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-6 text-primary hover:bg-base-300"
        >
          <FunnelPlus className="size-6" />
        </Button>
      </DrawerTrigger>
      <DrawerContent className="bg-base-100">
        <div className="mx-auto flex h-full flex-col w-full max-w-sm ">
          <DrawerHeader className="shrink-0">
            <DrawerTitle>Exercise Filters</DrawerTitle>
            <DrawerDescription>Filter exercises by category.</DrawerDescription>
            <Separator className="bg-gray-300" />
          </DrawerHeader>
          <div className="min-h-0 flex-1 overflow-y-auto">
            <Filter />
          </div>

          <DrawerFooter className="shrink-0 border-t">
            <Button>Apply Filters</Button>
            <DrawerClose asChild>
              <Button variant="outline">Cancel</Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
