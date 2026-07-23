import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

export default function ActionPlanPage() {
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Plan d&apos;action</CardTitle>
          <CardDescription>
            Interventions concrètes et priorisées générées à partir des données
            de ce trimestre.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Empty className="h-96 border">
            <EmptyHeader>
              <EmptyTitle>Bientôt disponible</EmptyTitle>
              <EmptyDescription>
                Les recommandations classées par priorité apparaîtront ici.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        </CardContent>
      </Card>
    </div>
  );
}
