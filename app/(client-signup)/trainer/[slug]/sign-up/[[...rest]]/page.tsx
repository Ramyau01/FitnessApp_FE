import { SignUp } from "@clerk/nextjs";

interface Props {
  params: Promise<{ slug: string }>;
}

const ClientSignupPage = async ({ params }: Props) => {
  const { slug } = await params;

  return (
    <SignUp
      path={`/trainer/${slug}/sign-up`}
      forceRedirectUrl={"/signup-complete"}
    />
  );
};

export default ClientSignupPage;
