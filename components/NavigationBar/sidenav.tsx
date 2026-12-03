import ClientNav from "./Client/ClientNav";
import TrainerNav from "./Trainer/TrainerNav";
type SideNavProps = {
  basePath: string;
  variant: "client" | "trainer";
};
export default function SideNav({ basePath, variant }: SideNavProps) {
  return (
    <div className="flex  flex-col md:h-full px-3 py-2 md:px-2 bg-base-100 rounded">
      <div className="flex grow flex-row justify-between space-x-2 md:flex-col md:space-x-0 md:space-y-2 md:items-start">
        {variant === "trainer" ? (
          <TrainerNav basePath={basePath} />
        ) : (
          <ClientNav basePath={basePath} />
        )}

        <div className="hidden h-auto w-full grow rounded-md bg-base-200 md:block"></div>
      </div>
    </div>
  );
}
