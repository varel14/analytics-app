'use client';

import React from 'react';
import ReactECharts from 'echarts-for-react';

export default function StackedColumnChart() {
  const terms = ['Séquence 1', 'Séquence 2', 'Séquence 3', 'Séquence 4', 'Séquence 5', 'Séquence 6'];

  /**
   * Data structured as percentages (0-100%) so that every single 
   * column naturally adds up to exactly 100 and retains identical heights.
   */
  const dataset = {
    '00-07': [60,  150, 180, 160, 120, 50],  // Min at start (60) and end (50)
    '08-09': [110, 160, 170, 165, 150, 100], // Min at start (110) and end (100)
    '10-11': [150, 175, 190, 185, 170, 140], // Min at start (150) and end (140)
    '12-14': [190, 200, 210, 215, 220, 180], // Min at start (190) and end (180)
    '15-16': [230, 240, 150, 165, 235, 220], // Counter-weight row to lock the 1000 total
    '17-20': [260, 75,  100, 110, 105, 310], // Counter-weight row (Your Brand Color)
  };


  const colors = [
    '#FFE4E6', // 00-07: Flat Soft Rose
    '#FFEDD5', // 08-09: Flat Soft Amber
    '#E2E8F0', // 10-11: Flat Slate Neutral
    '#DBEAFE', // 12-14: Flat Light Brand Blue
    '#60A5FA', // 15-16: Flat Medium Brand Blue
    '#1A4EF5', // 17-20: YOUR EXACT BRAND COLOR (oklch 0.5155 0.2526 264.7)
  ];

  const series = Object.keys(dataset).map((modality, index) => {
    return {
      name: modality,
      type: 'bar',
      stack: 'total',
      barWidth: '90%', 
      itemStyle: {
        borderRadius: index === 5 ? [6, 6, 0, 0] : index === 0 ? [0, 0, 6, 6] : 0,
        color: colors[index],
      },
      data: dataset[modality as keyof typeof dataset],
    };
  });

  const option = {
    backgroundColor: '#FFFFFF',
    textStyle: {
      fontFamily: 'Inter, system-ui, sans-serif',
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
        shadowStyle: {
          color: 'rgba(26, 78, 245, 0.01)',
        },
      },
      backgroundColor: 'rgba(255, 255, 255, 0.98)',
      borderColor: '#E2E8F0',
      borderWidth: 1,
      borderRadius: 12,
      shadowBlur: 20,
      shadowColor: 'rgba(0, 0, 0, 0.04)',
      padding: 12,
      textStyle: {
        color: '#0F172A',
      },
      formatter: (params: any) => {
        let html = `<div style="font-weight: 700; margin-bottom: 8px; color: #64748B; font-size: 12px;">${params.name}</div>`;
        [...params].reverse().forEach((item) => {
          html += `
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 32px; margin: 6px 0;">
              <div style="display: flex; align-items: center; gap: 8px;">
                <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: ${item.color};"></span>
                <span style="color: #475569; font-size: 13px; font-weight: 500;">Modality ${item.seriesName}</span>
              </div>
              <span style="font-weight: 700; color: #0F172A; font-size: 13px;">${item.value}%</span>
            </div>
          `;
        });
        return html;
      },
    },
    legend: {
      data: Object.keys(dataset),
      top: '0%',
      right: '0%',
      icon: 'circle',
      itemGap: 18,
      textStyle: {
        color: '#64748B',
        fontSize: 12,
        fontWeight: 500,
      },
    },
    grid: {
      top: '10%',
      left: '0%',
      right: '0%',
      bottom: '2%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: terms,
      axisLine: { show: false }, // Completely removed the X axis structural line
      axisTick: { show: false },
      axisLabel: {
        color: '#64748B',
        fontSize: 12,
        margin: 16,
        fontWeight: 500,
      },
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 1000, // Explicitly binds columns to share a perfectly uniform height
      splitLine: { show: false }, // Completely removed background grid lines
      axisLine: { show: false },  // Removed the Y axis structural line
      axisTick: { show: false },
      axisLabel: { show: false }, // Completely hidden the Y values
    },
    series: series,
  };

  return (
    <div className="w-full bg-white p-2">
      <ReactECharts 
        option={option} 
        style={{ height: '310px', width: '100%' }} 
        notMerge={true}
        lazyUpdate={true}
      />
    </div>
  );
}
