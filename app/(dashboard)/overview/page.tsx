import PerformanceTrendChart from "@/components/charts/PerformanceTrendChart";
import PerformanceBandsChart from "@/components/charts/PerformanceBandsChart";
import SubjectTable from "@/components/SubjectTable";
import KpiCards from "@/components/KpiCards";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import StackedColumnChart from "@/components/charts/StackedColumnChart";
import GorgeousStackedAreaChart from "@/components/charts/GorgeousStackedAreaChart";
import GorgeousHorizontalBarChart from "@/components/charts/GorgeousHorizontalBarChart";

export default function OverviewPage() {
  const kpiCards = [
    {
      label: "Score moyen",
      value: "78.5",
      delta: 2.3,
      tintIndex: 0,
    },
    {
      label: "Taux de réussite",
      value: "85%",
      delta: 1.5,
      tintIndex: 1,
    },
    {
      label: "Tendance",
      value: "+3.2",
      delta: 3.2,
      tintIndex: 2,
    },
    {
      label: "Engagement",
      value: "92",
      delta: -0.8,
      tintIndex: 3,
    },
    {
      label: "Utilisation",
      value: "67%",
      delta: 1.2,
      tintIndex: 4,
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <KpiCards kpiCards={kpiCards} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-12">
          <Card>
            <CardHeader>
              <CardTitle>Tendance de performance</CardTitle>
              {/* <CardDescription>
                Moyenne de l&apos;école par rapport à la référence nationale, sur
                100
              </CardDescription> */}
            </CardHeader>
            <CardContent>
              <div className="min-h-[300px] w-full">
                <StackedColumnChart />
                {/* <PerformanceTrendChart /> */}
                {/* <StackedColumnChart /> */}
              </div>
            </CardContent>
          </Card>
        </div>
        {/* <div className="lg:col-span-4">
          <Card>
            <CardHeader>
              <CardTitle>Répartition des étudiants</CardTitle>
              <CardDescription>
                Par tranche de performance, ce trimestre
              </CardDescription>
            </CardHeader>
            <CardContent className="">
              <div className="mt-2 max-h-[260px] w-full">
                <PerformanceBandsChart />
              </div>
            </CardContent>
          </Card>
        </div> */}
        {/* <div className="lg:col-span-12">
          <SubjectTable />
        </div> */}
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* <div className="lg:col-span-6">
          <Card>
            <CardHeader>
              <CardTitle>Tendance de performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="min-h-[300px] w-full">
                <GorgeousStackedAreaChart/>
              </div>
            </CardContent>
          </Card>
        </div> */}
        {/* <div className="lg:col-span-6">
          <Card>
            <CardHeader>
              <CardTitle>Tendance de performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="min-h-[300px] w-full">
                <GorgeousHorizontalBarChart/>
              </div>
            </CardContent>
          </Card>
        </div> */}
      </div>
    </div>
  );
}
