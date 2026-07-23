"use client";

import React from 'react';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts'; // Required for the gradient fill

const GorgeousHorizontalBarChart = () => {
  const option = {
    // 🎨 Clean layout margins
    grid: {
      left: '0%',
      right: '5%',
      bottom: '2%',
      top: '2%',
      containLabel: true,
    },
    // 📊 X-Axis handles the values for horizontal layout
    xAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: {
        // lineStyle: {
        //   color: '#F2F4F7', // Soft grid lines
        //   type: 'dashed',
        // },
        show: false,
      },
      axisLabel: {
        color: '#667085',
        fontSize: 12,
      },
    },
    // 🏷️ Y-Axis handles the text categories
    yAxis: {
      type: 'category',
      data: ['UI/UX Design', 'Frontend Dev', 'Backend Dev', 'Data Analytics', 'DevOps', 'Mobile Dev', 'AI', 'Marketing',],
      inverse: true, // Optional: Puts the highest item at the top instead of the bottom
      axisLine: {
        lineStyle: { color: '#E4E7EC' }, // Subtle vertical line
      },
      axisTick: { show: false },
      axisLabel: {
        color: '#344054',
        fontSize: 13,
        fontWeight: 500,
        margin: 15,
      },
    },
    // 💬 Premium dynamic tooltip
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' }, // Adds a subtle hover overlay behind the bar
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderRadius: 8,
      borderWidth: 1,
      borderColor: '#E4E7EC',
      textStyle: { color: '#101828' },
      boxShadow: '0 4px 12px rgba(16, 24, 40, 0.08)',
    },
    series: [
      {
        name: 'Applications',
        type: 'bar',
        barWidth: '70%',
        data: [85, 78, 92, 66, 55, 70, 81, 68],
        itemStyle: {
          borderRadius: [2, 2, 2, 2], 
          // 🌈 Premium Linear Gradient Fill (Deep Teal to Bright Cyan vibe)
        //   color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
        //     { offset: 0, color: '' }, // Start color (indigo)
        //     { offset: 1, color: '#06B6D4' }, // End color (cyan)
        //   ]),
            color: "#4F46E5",
        },
        label: {
          show: true,
          position: 'right',
          valueAnimation: true,
          color: '#475467',
          fontWeight: 600,
          fontSize: 13,
          distance: 10,
        },
        emphasis: {
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: '#6366F1' }, 
              { offset: 1, color: '#22D3EE' },
            ]),
          },
        },
      },
    ],
  };

  return (
    <ReactECharts
      option={option}
      style={{ height: '340px', width: '100%' }}
      notMerge={true}
    />
  );
};

export default GorgeousHorizontalBarChart;
