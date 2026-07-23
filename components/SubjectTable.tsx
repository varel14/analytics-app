import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  ArrowUp01Icon,
} from "@hugeicons/core-free-icons";
import { subjectRows } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

function passRateBadgeClass(rate: number) {
  if (rate >= 75) return "bg-good-100 text-good-600";
  if (rate >= 60) return "bg-warn-100 text-warn-600";
  return "bg-risk-100 text-risk-600";
}

export default function SubjectTable() {
  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>Performance des matières</CardTitle>
        <CardDescription>
          Moyenne du terme, taux de réussite et tendance par rapport au dernier
          terme
        </CardDescription>
        <CardAction>
          <Button variant="outline" size="sm">
            Voir toutes les matières
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="px-6">Matière</TableHead>
              <TableHead className="px-6">Professeur</TableHead>
              <TableHead className="px-6">Moyenne</TableHead>
              <TableHead className="px-6">Taux de réussite</TableHead>
              <TableHead className="px-6">Tendance</TableHead>
              <TableHead className="px-6">En difficulté</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {subjectRows.map((row) => (
              <TableRow key={row.subject}>
                <TableCell className="px-6 font-medium">{row.subject}</TableCell>
                <TableCell className="px-6 text-muted-foreground">
                  {row.teacher}
                </TableCell>
                <TableCell className="px-6 tabular-nums">
                  {row.average.toFixed(1)}/20
                </TableCell>
                <TableCell className="px-6">
                  <Badge
                    variant="secondary"
                    className={cn(
                      "tabular-nums",
                      passRateBadgeClass(row.passRate)
                    )}
                  >
                    {row.passRate}%
                  </Badge>
                </TableCell>
                <TableCell className="px-6 tabular-nums">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1",
                      row.trend >= 0 ? "text-good-600" : "text-risk-600"
                    )}
                  >
                    <HugeiconsIcon
                      icon={row.trend >= 0 ? ArrowUp01Icon : ArrowDown01Icon}
                      strokeWidth={2}
                    />
                    {Math.abs(row.trend).toFixed(1)} pts
                  </span>
                </TableCell>
                <TableCell className="px-6">{row.atRisk} élèves</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
