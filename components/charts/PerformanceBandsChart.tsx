"use client";

import { useMemo } from "react";
import EChart from "./EChart";
import { performanceBands } from "@/lib/mock-data";
import { EChartsOption } from "echarts";

export default function PerformanceBandsChart() {
  const total = performanceBands.reduce((sum, b) => sum + b.value, 0);

  const option = useMemo<EChartsOption>(() => ({
    tooltip: {
      trigger: "item",
      backgroundColor: "#14201c",
      borderWidth: 0,
      textStyle: { color: "#fff", fontSize: 12 },
      formatter: (p: any) =>
        `${p.name}<br/>${p.value} étudiants · ${p.percent}%`,
    },
    legend: {
      orient: "horizontal",
      // right: 4,
      // top: "middle",
      left: "0",
      bottom: "0",
      itemWidth: 10,
      itemHeight: 10,
      icon: "circle",
      textStyle: { color: "#3d4a45", fontSize: 11.5 },
      itemGap: 14,
    },
    series: [
      {
        type: "pie",
        radius: "60%",
        // radius: ["58%", "82%"],
        center: ["50%", "35%"],
        // avoidLabelOverlap: false,
        label: { position: "outside" },
        labelLine: {  },
        itemStyle: {
          // borderColor: "#fff",
          // borderWidth: 2,
        },
        data: performanceBands.map((b) => ({
          name: b.name,
          value: b.value,
          itemStyle: { color: b.color },
        })),
      },
    ],
    graphic: {
      elements: [
        // {
        //   type: "text",
        //   left: "26.5%",
        //   top: "44%",
        //   style: {
        //     text: String(total),
        //     fontSize: 22,
        //     fontWeight: 600,
        //     fill: "#14201c",
        //   },
        // },
        // {
        //   type: "text",
        //   left: "24%",
        //   top: "57%",
        //   style: {
        //     text: "étudiants",
        //     fontSize: 11,
        //     fill: "#6b7a74",
        //   },
        // },
      ],
    },
  }), [total]);

  return <EChart option={option} height={300} />;
}
