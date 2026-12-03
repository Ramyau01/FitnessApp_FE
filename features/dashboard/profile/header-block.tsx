import { ClientProfileRead } from "@/types/profile.types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
const Header = ({ profileData }: { profileData: ClientProfileRead }) => {
  return (
    <div
      className="w-full bg-linear-to-br from-foreground/15 via-muted to-muted-foreground/10 "
      aria-hidden="true"
    >
      <div className="flex flex-col items-center justify-between mt-10 p-3 sm:p-4 lg:p-5">
        <div className="-mt-10">
          <Avatar className="size-20 border-4 border-primary">
            <AvatarImage
              src="https://i.pravatar.cc/160?img=32"
              alt="Priya Nair"
              className="grayscale"
            />
            <AvatarFallback>PN</AvatarFallback>
          </Avatar>
        </div>
        <div className="flex flex-col gap-1 justify-center items-center">
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold tracking-tight">
            {profileData.first_name} {profileData.last_name}
          </h1>
          <div className="flex gap-2">
            <span className="text-sm font-medium text-muted-foreground">
              {profileData.onboarding_answers.gender}
            </span>

            <span className="text-muted-foreground">·</span>
            <span className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">
                {profileData.onboarding_answers.age}
              </span>{" "}
              yrs
            </span>
            <span className="text-muted-foreground">·</span>
            <span className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">
                {profileData.onboarding_answers.height}
              </span>{" "}
              cm
            </span>
            <span className="text-muted-foreground">·</span>
            <span className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">
                {profileData.onboarding_answers.weight}
              </span>{" "}
              kg
            </span>
          </div>
          <div className="flex gap-2">
            <span className="text-sm font-medium text-foreground">
              {profileData.onboarding_answers.goals.map((item) => (
                <div key={item}>{item}</div>
              ))}
            </span>
            <span className="text-muted-foreground"> · </span>

            <span className="text-sm font-medium text-foreground">
              {profileData.onboarding_answers.fitnessLevel}
            </span>
          </div>
        </div>
      </div>

      {/* <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" size="sm">
              Email
            </Button>
            <Button variant="outline" size="sm" className="bg-primary">
              Call
            </Button>
          </div> */}
    </div>
  );
};
export default Header;
