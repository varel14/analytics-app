import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface KpiCard {
  label: string;
  value: string;
  delta: number;
  tintIndex: number;
}

interface KpiCardsProps {
  kpiCards: KpiCard[];
}

const kpiTints = [
  { dot: "bg-green-200", text: "text-green-600" },
  { dot: "bg-blue-200", text: "text-blue-600" },
  { dot: "bg-purple-200", text: "text-purple-600" },
  { dot: "bg-orange-200", text: "text-orange-600" },
  { dot: "bg-gray-200", text: "text-gray-600" },
];

export default function KpiCards({ kpiCards }: KpiCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
      {kpiCards.map((card, index) => {
        const tint = kpiTints[card.tintIndex];

        return (
          <Card className="py-3" key={index}>
            <CardContent>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-2">
                  {/* <div
                    className={cn("size-3 rounded-full", tint.dot, tint.text)}
                    aria-hidden="true"
                  /> */}
                  <div>
                    <p className="text-xs text-muted-foreground text-balance">
                      {card.label}
                    </p>
                    <p className="mt-1 text-2xl font-bold tabular-nums">
                      {card.value}
                    </p>
                  </div>
                </div>

              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
