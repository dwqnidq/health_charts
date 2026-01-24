import { WidgetLayout } from '@/layouts/WidgetLayout';
import { Loader2 } from 'lucide-react';
import { useState, useEffect, useMemo } from 'react';
import Right from '@/assets/right.svg';
import Up2 from '@/assets/up2.svg';
import { JSONParse } from '@/utils';
import { useTranslation } from 'react-i18next';
import Down from '@/assets/down.svg';
import Up from '@/assets/up.svg';
import { SleepFatigueBarChart } from '@/components/charts/SleepFatigueBarChart';
import { useNativeBridge } from '@/hooks/useNativeBridge';

interface SingleBarChart {
  title: string;
  textValue: string;
  status: 'high' | 'low';
  dataValue: number;
  standardValue: number;
  barColor: string;
  statusText: string;
  children: React.ReactNode;
}

const PAGE_OPTION = {
  pageId: 'sleep-fatigue-comparison',
  pageName: '深度疲劳对比卡片',
};
export function HRBPComparisonWidgetPage () {
  // 添加默认数据，确保页面加载时有图表显示
  const [chartConfigs, setChartConfigs] = useState<SingleBarChart[]>([] as SingleBarChart[]);
  const { t } = useTranslation();
  const { onData } = useNativeBridge(PAGE_OPTION);
  useEffect(() => {
    onData(() => {
      try {
        const data = {
          left: {
            title: 'Heart Rate',
            value: '45min',
            barPercent: 45,
            standardPercent: 40,
            status: 'low',
            statusText: 'Low',
          },
          right: {
            title: 'Blood Pressure',
            value: '',
            barPercent: 75,
            standardPercent: 55,
            status: 'high',
            statusText: 'Rise',
          },
        };
        let result = [];
        const newData = JSONParse(data);
        if (!newData) return;
        newData.left.children = (
          <div className="flex justify-center items-center">
            <span className={`text-2xl font-bold ${newData.left.status === 'low' ? 'text-[#589EFFFF]' : 'text-[#fb923d]'}`}>{newData.left.value}&nbsp;</span>
            {newData.left.status === 'low' ? (<img src={Down} />) : <img src={Up2} className="" alt="" />}
            <span className={`text-2xl font-bold  ${newData.left.status === 'low' ? 'text-[#589EFFFF]' : 'text-[#fb923d]'}`}>
              &nbsp;{newData.left.statusText}
            </span>
          </div>
        );
        newData.right.children = (
          <div className="flex justify-center items-center">
            <span className={`text-2xl font-bold ${newData.right.status === 'high' ? 'text-[#FB6262FF]' : 'text-[#589EFFFF]'}`}>
              {newData.right.value}&nbsp;
            </span>
            {newData.right.status === 'high' ? <img src={Up} /> : <img src={Down} />}
            <span className={`text-2xl font-bold ${newData.right.status === 'high' ? 'text-[#FB6262FF]' : 'text-[#589EFFFF]'}`}>
              &nbsp;{newData.right.statusText}
            </span>
          </div>
        );
        result.push(
          {
            title: newData.left.title,
            textValue: newData.left.value,
            status: newData.left.status,
            dataValue: newData.left.barPercent,
            standardValue: newData.left.standardPercent,
            barColor: '#fb923c',
            statusText: newData.left.statusText,
            children: newData.left.children,
          },
          {
            title: newData.right.title,
            textValue: newData.right.value,
            status: newData.right.status,
            dataValue: newData.right.barPercent,
            standardValue: newData.right.standardPercent,
            barColor: '#ff9192',
            statusText: newData.right.statusText,
            children: newData.right.children,
          },
        );
        setChartConfigs(result);
      } catch (error) {
        console.log('errpr', error)
      }
    });
    
  }, [onData]);

  const renderChart = useMemo(() => {
    return chartConfigs.map((config, index) => (
      <div key={index} className="w-full">
        <SleepFatigueBarChart
          title={config.title}
          dataValue={config.dataValue}
          standardValue={config.standardValue}
          barColor={config.barColor}
          text="Mean"
        >
          {config.children}
        </SleepFatigueBarChart>
      </div>
    ));
  }, [chartConfigs]);
  return (
    <WidgetLayout>
      <div className="flex min-h-[100px] relative justify-between items-center gap-8 p-5 w-full border border-black">
        {chartConfigs.length > 0 ? renderChart : <div className="w-full h-full flex justify-center items-center">
          <Loader2 className="animate-spin" />
        </div>}
        {
          chartConfigs.length > 0 && (
            <div className="absolute top-1/2 right-1/2 translate-y-[-25%] translate-x-[50%]">
              <img src={Right} />
            </div>
          )
        }
      </div>
    </WidgetLayout>
  );
}
