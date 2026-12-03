"use client";
import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import ProgressSummaryCard from "./HoverCard";
import { Link, MoreHorizontalIcon } from "lucide-react";
import Pagination from "@/components/ui/pagination";
import Avatar from "@/components/Avatar";
import { useRouter } from "next/navigation";
import { TrainerClient } from "@/types/membership";

const ClientTableUI = ({
  clientDetails,
  totalPages,
}: {
  clientDetails: TrainerClient[];
  totalPages: number;
}) => {
  const router = useRouter();

  return (
    <>
      <div className="border border-gray-100 shadow-md/20 rounded-lg my-8 overflow-hidden hidden lg:table ">
        {/* Tables for big screens */}
        <Table className="relative">
          <TableHeader className="bg-primary/10">
            <TableRow className="border-b-gray-300">
              <TableHead>Name</TableHead>
              <TableHead>Goal</TableHead>
              <TableHead className="text-right">Progress </TableHead>
              <TableHead className="text-right">Notes </TableHead>
              <TableHead className="text-right">Action </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {clientDetails.map((item) => (
              <TableRow
                key={item.client.id}
                className="  hover:bg-accent/10 border-b border-gray-200 transition-colors"
                onClick={() => router.push(`clients/${item.client.id}`)}
              >
                <TableCell>
                  <div className="flex flex-row gap-2">
                    <div className="flex flex-col">
                      <div className="font-bold ">
                        {item.client.first_name} {item.client.last_name}
                      </div>
                      <div>whatsapp link{item.client.phone_number}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>Fat loss</TableCell>
                <TableCell className="text-right ">
                  <ProgressSummaryCard />
                </TableCell>
                <TableCell className="text-right">Notes modal</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="size-8">
                        <MoreHorizontalIcon />
                        <span className="sr-only">Open menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Edit</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem variant="destructive">
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Cards for small screens */}
      <div className="lg:hidden space-y-4 my-8">
        {clientDetails.map((item) => (
          <div
            key={item.client.id}
            className="border border-gray-200 rounded-xl p-4 shadow-sm bg-white"
            onClick={() => router.push(`clients/${item.client.id}`)}
          >
            {/* Top Row */}
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold text-lg">
                {item.client.first_name} {item.client.last_name}
              </h3>
              <span className="text-sm text-gray-500">goal details</span>
            </div>

            {/* Progress */}
            <div className="mb-3">
              <p className="text-sm text-gray-500 mb-1">Progress</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full"
                  // style={{ width: `${client.progress}%` }}
                />
              </div>
            </div>

            {/* Notes */}
            <div className="mb-3">
              <p className="text-sm text-gray-500">Notes</p>
              <p className="text-sm">NOTES</p>
            </div>

            {/* Action */}
            <div className="flex justify-end">
              <button className="text-primary text-sm font-medium hover:underline">
                View Details →
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="flex fixed bottom-16 bg-base-200 inset-x-0 pt-4 md:static md:bg-base-100 mt-80">
        <Pagination totalPages={totalPages}></Pagination>
      </div>
    </>
  );
};
export default ClientTableUI;
