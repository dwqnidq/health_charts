import { useState, useEffect } from 'react';
import { useNativeBridge } from '@/hooks/useNativeBridge';
import SodiumIntakeChart from '@/components/charts/SodiumIntakeChart';
import { WidgetLayout } from '@/layouts/WidgetLayout';
import bp2 from '@/assets/bp2.svg';
import right from '@/assets/right.svg';
import { Loader2 } from 'lucide-react';

const PAGE_OPTION = {
  pageId: 'sodium-intake-chart',
  pageName: '钠摄入图表',
}

interface ChartData {
  hrValue: number;
  max: number;
  hrLabel: string;
  bpLabel: string;
}

export function SodiumIntakeWidgetPage () {
  const [chartData, setChartData] = useState<ChartData>({} as ChartData)
  const { onData } = useNativeBridge(PAGE_OPTION)

  useEffect(() => {
    onData((data) => {
      try {
        const newData = JSON.parse(data as string) as ChartData
        if (!newData) {
          return; 
        }
        setChartData(newData)
      } catch (err) {
        console.log('parse data error', err)
      }
    })
  }, [onData])

  return (
    <WidgetLayout>
      <div className={`w-full ${chartData.hrValue ? '' : 'flex items-center justify-center'}`}>
       {chartData.hrValue ? <SodiumIntakeChart value={chartData.hrValue} max={chartData.max} label={chartData.hrLabel}>
          <div className=" shrink-0 flex flex-col items-center justify-center relative">
            <div>
              <img src={bp2} />
            </div>
            <button className="bg-[#FB6262FF] my-1 py-2 px-4 rounded-[10px] text-[24px] text-white">BP sharp rise</button>
            <div className="text-center">
              <span className="text-[24px] text-[#918D8AFF]">{chartData.bpLabel}</span>
            </div>
          </div>
          <img src={right} className="absolute top-[50%] left-[50%]" />
        </SodiumIntakeChart> : <Loader2 className="animate-spin" />}
      </div>
    </WidgetLayout>

  );
}