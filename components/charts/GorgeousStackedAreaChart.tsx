"use client";

import React from 'react';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts'; // Required for the gradient area fills

const GorgeousStackedAreaChart = () => {
  const option = {
    // 🎨 Layout boundaries to ensure no labels get clipped
    grid: {
      left: '4%',
      right: '4%',
      bottom: '5%',
      top: '12%',
      containLabel: true,
    },
    // 💬 Premium clean floating tooltip
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'line',
        lineStyle: { color: '#98A2B3', width: 1.5, type: 'dashed' }
      },
      backgroundColor: 'rgba(255, 255, 255, 0.96)',
      borderRadius: 10,
      borderWidth: 1,
      borderColor: '#E4E7EC',
      textStyle: { color: '#101828', fontSize: 13 },
      boxShadow: '0 4px 20px rgba(16, 24, 40, 0.08)',
    },
    // 🏷️ Horizontal interactive Legend
    legend: {
      data: ['Organic Search', 'Direct Traffic', 'Social Media'],
      bottom: '0%',
      icon: 'circle',
      textStyle: { color: '#475467', fontWeight: 500 }
    },
    xAxis: {
      type: 'category',
      boundaryGap: false, // Ensures the area chart starts flush against the Y-axis edge
      data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
      axisLine: { lineStyle: { color: '#E4E7EC' } },
      axisTick: { show: false },
      axisLabel: { color: '#667085', fontSize: 12, margin: 12 },
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: {
        lineStyle: { color: '#F2F4F7', type: 'solid' }, // Soft horizontal grid lines
      },
      axisLabel: { color: '#667085', fontSize: 12 },
    },
    series: [
      {
        name: 'Organic Search',
        type: 'line',
        stack: 'TotalAmount', // 👈 Crucial: Must match across all stacked series
        smooth: true,         // ✨ Makes the lines perfectly wavy and organic
        showSymbol: false,    // Hides symbols normally, shows them cleanly on hover
        lineStyle: { width: 3, color: '#4F46E5' }, // Premium Royal Purple line
        // 🌈 Fades the area nicely to transparent at the bottom
        areaStyle: {
          opacity: 0.8,
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(79, 70, 229, 0.5)' },
            { offset: 1, color: 'rgba(79, 70, 229, 0.2)' }
          ])
        },
        data: [120, 132, 101, 134, 90, 230, 210]
      },
      {
        name: 'Direct Traffic',
        type: 'line',
        stack: 'TotalAmount',
        smooth: true,
        showSymbol: false,
        lineStyle: { width: 3, color: '#06B6D4' }, // Modern Vibrant Teal line
        areaStyle: {
          opacity: 0.8,
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(6, 182, 212, 0.5)' },
            { offset: 1, color: 'rgba(6, 182, 212, 0.2)' }
          ])
        },
        data: [220, 182, 191, 234, 290, 330, 310]
      },
      {
        name: 'Social Media',
        type: 'line',
        stack: 'TotalAmount',
        smooth: true,
        showSymbol: false,
        lineStyle: { width: 3, color: '#F43F5E' }, // Sleek Rose Pink line
        areaStyle: {
          opacity: 0.8,
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(244, 63, 94, 0.5)' },
            { offset: 1, color: 'rgba(244, 63, 94, 0.2)' }
          ])
        },
        data: [150, 232, 201, 154, 190, 330, 410]
      }
    ]
  };

  return (
    <ReactECharts
      option={option}
      style={{ height: '450px', width: '100%' }}
      notMerge={true}
    />
  );
};

export default GorgeousStackedAreaChart;
