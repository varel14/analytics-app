"use client";

import { useMemo } from "react";
import type { EChartsOption } from "echarts";
import EChart from "./EChart";
import { termLabels, schoolAverage, nationalBenchmark } from "@/lib/mock-data";

export default function PerformanceTrendChart() {
  const option = useMemo<EChartsOption>(
    () => ({
    grid: { left: 40, right: 16, top: 36, bottom: 28 },
    tooltip: {
      trigger: "axis",
      // backgroundColor: "#14201c",
      backgroundColor: "#ffffff",
      borderWidth: 0,
      // textStyle: { color: "#fff", fontSize: 12 },
      textStyle: { color: "#000", fontSize: 12 },
      valueFormatter: (v) => `${v}/100`,
    },
    legend: {
      top: 0,
      left: 0,
      itemWidth: 10,
      itemHeight: 10,
      icon: "roundRect",
      textStyle: { color: "#3d4a45", fontSize: 12 },
    },
    xAxis: {
      type: "category",
      data: termLabels,
      boundaryGap: false,
      axisLine: { lineStyle: { color: "#e7ece9" } },
      axisTick: { show: true },
      axisLabel: { color: "#6b7a74", fontSize: 11 },
    },
    yAxis: {
      type: "value",
      min: 0,
      max: 20,
      splitLine: { lineStyle: { color: "#f1f4f2" } },
      axisLabel: { color: "#6b7a74", fontSize: 11 },
    },
    series: [
      {
        name: "Moyenne de l'école",
        type: "line",
        data: schoolAverage,
        symbol: "circle",
        symbolSize: 8,
        itemStyle: { 
          color: "#fff",
          borderWidth: 3,               
          borderColor: "#1B4EF5"               
        },
        lineStyle: { 
          // "symbolSize": 4,
          // "symbol": "emptyCircle",
          // "symbolBorderWidth": 1,
          // "lineSmooth": false,
          width: 2.5, 
          color: "#3b4ecc", 
        },

        // areaStyle: {
        //   color: {
        //     type: "linear",
        //     x: 0, y: 0, x2: 0, y2: 1,
        //     colorStops: [
        //       { offset: 0, color: "rgba(59,78,204,0.16)" },
        //       { offset: 1, color: "rgba(59,78,204,0)" },
        //     ],
        //   },
        // },
      },
      {
        name: "Référence nationale",
        type: "line",
        data: nationalBenchmark,
        // smooth: true,
        symbol: "circle",
        symbolSize: 5,
        lineStyle: { width: 2, color: "#a6d9f7", type: "dashed" },
        itemStyle: { color: "#a6d9f7" },
      },
    ],
    }),
    []
  );

  return <EChart option={option} height={260} />;
}