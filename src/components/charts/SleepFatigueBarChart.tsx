import React, { Children } from 'react';
import ReactECharts from 'echarts-for-react';
import { useTranslation } from 'react-i18next';

interface SleepFatigueBarChartProps {
  title: string;
  dataValue: number;
  standardValue: number;
  barColor: string;
  children: React.ReactNode;
  text: string;
}

export function SleepFatigueBarChart (props: SleepFatigueBarChartProps) {
  const { title, dataValue, standardValue, barColor, text } = props;
  const { t } = useTranslation();

  const getEChartsOption = () => {
    return {
      title: {
        text: '',
        left: 'center',
      },
      grid: {
        left: '25%',
        right: '25%',
        top: '20%',
        bottom: '10%',
      },
      xAxis: {
        type: 'category',
        data: [''],
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          show: false,
        },
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: 100,
        splitLine: {
          show: false,
        },
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          show: false,
        },
      },
      series: [
        {
          name: 'Data',
          type: 'bar',
          data: [dataValue],
          itemStyle: {
            color: barColor,
            borderRadius: [12, 12, 0, 0],
          },
          barWidth: 100,
          markLine: {
            silent: true,
            lineStyle: {
              color: '#e0e0e0',
              width: 1,
            },
            label: {
              show: true,
              position: 'middle',
              formatter: props.text,
              color: '#999',
              fontSize: 14,
            },
            data: [
              {
                yAxis: standardValue,
              },
            ],
          },
        },
      ],
    };
  };

  return (
    <div className="w-full rounded-2xl p-5 box-border overflow-hidden">
      <h3 className="text-lg font-medium text-gray-600 text-center mb-1">{title}</h3>
      <div className=" bg-white rounded-[20px]">
        <ReactECharts option={getEChartsOption()} style={{ width: '100%', height: '100%' }} />
      </div>
      {props.children}
    </div>
  );
}
