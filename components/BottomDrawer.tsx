"use client";

import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import type { ReactNode } from "react";
import { Plus } from "lucide-react";
interface BottomDrawerProps {
  children: ReactNode;
  totalExercises: number;
}
const BottomDrawer = ({ children, totalExercises }: BottomDrawerProps) => (
  <Drawer>
    <DrawerTrigger asChild>
      <button className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 py-3 text-sm font-medium text-slate-500 hover:border-slate-400 hover:text-slate-700 transition-colors">
        <Plus className="size-4" /> Add exercise
      </button>
      {/* <Button variant="outline">
        <Plus className="size-4" /> Add exercises
      </Button> */}
    </DrawerTrigger>
    <DrawerContent className="bg-white border-slate-200">
      <div className="max-h-[60vh] overflow-y-auto  pb-6">
        <div className="text-sm flex justify-center p-4">
          {totalExercises} exercises selected
        </div>
        <div>{children}</div>
      </div>
    </DrawerContent>
  </Drawer>
);
//  <button className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 py-3 text-sm font-medium text-slate-500 hover:border-slate-400 hover:text-slate-700 transition-colors">
//                 <Plus className="size-4" /> Add exercise
//               </button>
export default BottomDrawer;
