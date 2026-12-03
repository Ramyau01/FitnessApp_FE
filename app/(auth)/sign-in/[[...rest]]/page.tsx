import { SignIn } from "@clerk/nextjs";

const SignInPage = async () => {
  return <SignIn path="/sign-in" forceRedirectUrl={"/signin-complete"} />;
};
export default SignInPage;
