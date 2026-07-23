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

export default function ExplorationPage() {
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Exploration</CardTitle>
          <CardDescription>
            Explorez les classes, les matières et les élèves individuellement.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Empty className="h-96 border">
            <EmptyHeader>
              <EmptyTitle>Bientôt disponible</EmptyTitle>
              <EmptyDescription>
                Le filtrage par classe, matière et élève sera ajouté ici.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        </CardContent>
      </Card>
    </div>
  );
}
