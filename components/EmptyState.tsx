import UserNotFoundIcon from "./icons/UserNotFoundIcon";
import { PropsWithChildren } from "react";

function EmptyState({ children }: PropsWithChildren) {
  return (
    <div className="flex flex-col items-center justify-center py-10 bg-base-100 rounded-lg my-5">
      <div className="animate-pulse w-40 h-40">
        <UserNotFoundIcon />
      </div>

      {children}

      {/* <button className="bg-blue-600 text-white px-4 py-2 rounded-md">
        + Add Client
      </button> */}
    </div>
  );
}
export default EmptyState;
