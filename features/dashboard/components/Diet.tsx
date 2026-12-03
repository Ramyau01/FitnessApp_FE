import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
const Diet = () => {
  return (
    <Card className="border-none bg-accent/5">
      <CardHeader>
        <CardTitle>Diet</CardTitle>
        <CardDescription>
          Track performance and user engagement metrics. Monitor trends and
          identify growth opportunities.
        </CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        Page views are up 25% compared to last month.
      </CardContent>
    </Card>
  );
};
export default Diet;
