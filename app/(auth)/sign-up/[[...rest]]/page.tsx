import { SignUp } from "@clerk/nextjs";
import { ClerkSkeleton } from "@/components/ui/skeleton/SignupSkeleton";
import {
  ClerkLoaded,
  ClerkLoading,
  ClerkDegraded,
  ClerkFailed,
} from "@clerk/nextjs";

const SignUpPage = () => {
  return (
    <div className="flex justify-center items-center h-full">
      <div className="flex-row ">
        <ClerkLoading>
          <ClerkSkeleton />
        </ClerkLoading>

        <ClerkLoaded>
          <SignUp path="/sign-up" forceRedirectUrl={"/signup-complete"} />
          <ClerkDegraded>
            <p>Clerk is experiencing issues. Please try again later.</p>
          </ClerkDegraded>
        </ClerkLoaded>
        <ClerkFailed>
          <p>
            Something went wrong with Clerk Authentication. Please contact
            support.
          </p>
        </ClerkFailed>
      </div>
    </div>
  );
};
export default SignUpPage;
