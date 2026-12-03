"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

const weightData = [
  { date: "Nov 1", weight: 185 },
  { date: "Nov 4", weight: 183.8 },
  { date: "Nov 7", weight: 184.2 },
  { date: "Nov 10", weight: 182.6 },
  { date: "Nov 13", weight: 181.9 },
  { date: "Nov 16", weight: 180.5 },
  { date: "Nov 19", weight: 179.8 },
];

const chartConfig = {
  weight: {
    label: "Weight",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

export function WeightChart() {
  const startWeight = weightData[0].weight;
  const currentWeight = weightData.at(-1)?.weight ?? startWeight;
  const change = (currentWeight - startWeight).toFixed(1);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle>Weight Progress</CardTitle>
          <p className="mt-1 text-sm text-muted-foreground">
            Track your progress over time
          </p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold">{currentWeight} lbs</p>
          <p className="text-sm font-medium text-emerald-600">
            {Number(change) > 0 ? "+" : ""}
            {change} lbs
          </p>
        </div>
      </CardHeader>

      <CardContent>
        <ChartContainer config={chartConfig} className="h-[280px] w-full">
          <AreaChart
            accessibilityLayer
            data={weightData}
            margin={{ top: 12, right: 12, left: -12, bottom: 0 }}
          >
            <defs>
              <linearGradient id="weightFill" x1="0" x2="0" y1="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-weight)"
                  stopOpacity={0.35}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-weight)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis
              domain={["dataMin - 2", "dataMax + 2"]}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              unit=" lbs"
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Area
              dataKey="weight"
              type="monotone"
              fill="url(#weightFill)"
              stroke="var(--color-weight)"
              strokeWidth={2.5}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
