"use client";

import ReactEChart from 'echarts-for-react';
import * as echarts from 'echarts';

export default function EChart({
  option,
  height = 320,
}: {
  option: echarts.EChartsOption;
  height?: number;
}) {
  return (
    <ReactEChart
      option={option}
      style={{ width: '100%', height: height }}
    />
  );
}