import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
const Progress = () => {
  return (
    <Card className="border-none bg-accent/5">
      <CardHeader>
        <CardTitle>Progress</CardTitle>
        <CardDescription>
          View your key metrics and recent project activity. Track progress
          across all your active projects.
        </CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        You have 12 active projects and 3 pending tasks.
      </CardContent>
    </Card>
  );
};
export default Progress;
