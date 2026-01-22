import { useState, useEffect, useMemo } from 'react';
import sleepReportIcon from '../../assets/sleepReport.svg'
import { Loader2 } from 'lucide-react';
import { WidgetLayout } from '@/layouts/WidgetLayout';
import { useTranslation } from 'react-i18next'
import { useNativeBridge } from '@/hooks/useNativeBridge'
import { extractTimeValues, JSONParse } from '@/utils';



const PAGE_OPTION = {
  pageId: 'sleep-reports',
  pageName: '睡眠报告卡片',
}

function Tag ({
  text
}: { text: string }) {
  return <span className="bg-[rgba(255,255,255,0.2)] mx-2 border border-white rounded-[13px] mb-2 bg-opacity-30 px-3 py-1 sm:px-4 sm:py-2 text-white text-xs sm:text-sm">
    {text}
  </span>
}

export default function SleepReportWidgetPage () {
  const [sleepReportInfo, setSleepReportInfo] = useState<any>({});
  const { t } = useTranslation();
  const { onData, send } = useNativeBridge(PAGE_OPTION);
  useEffect(() => {
    onData((data: any) => {
      const sleepReportData = JSONParse(data);
      if (!sleepReportData) {
        console.log('sleepReportData is null');
        return;
      }

      const totalSleepMinutes = extractTimeValues(sleepReportData.totalSleepMinutes);
      const deepSleepMinutes = extractTimeValues(sleepReportData.deepSleepMinutes);

      data = {
        ...data,
        totalSleepHours: totalSleepMinutes.hours,
        totalSleepMinutes: totalSleepMinutes.minutes,
        deepSleepHours: deepSleepMinutes.hours,
        deepSleepMinutes: deepSleepMinutes.minutes,
      }
      setSleepReportInfo(data);
    })
  }, [onData])

  const renderTags = useMemo(() => {
    if (!sleepReportInfo?.tags?.length || !sleepReportInfo?.tags) {
      return [];
    }
    return sleepReportInfo?.tags?.map((item: { text: string, type: string }, index: number) => (
      <Tag key={index} text={item.text} />
    ))
  }, [sleepReportInfo])
  return (
    <WidgetLayout>
      <div className={`w-full min-h-100 items-center max-w-md mx-auto bg-white rounded-2xl shadow-lg overflow-hidden ${sleepReportInfo.score ? 'flex flex-col ' : 'flex justify-center items-center'}`}>
        {
          sleepReportInfo.score ?
            <>
              {/* 顶部紫色区域 */}
              <div className="bg-[#A27EFFFF] p-4 sm:p-6 w-full">
                <div className={`flex sm:flex-row 'items-start' justify-between gap-4 sm:gap-0`}>
                  <div>
                    <div className="text-white font-medium flex items-center">
                      <img src={sleepReportIcon} alt="Sleep report" className="h-5 w-5 sm:h-6 sm:w-6" />
                      <span className="ml-2 text-nowrap">{t('page.sleepReport.sleepScore')}</span>
                    </div>
                    <div className="flex items-baseline mt-1">
                      <span className="text-[clamp(2.5rem,10vw,3.5rem)] font-bold text-white">{sleepReportInfo.score}</span>
                      <span className="text-white text-lg sm:text-xl ml-2">/100</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap justify-end gap-2">
                    {renderTags}
                  </div>
                </div>
              </div>

              {/* 底部白色区域 */}
              <div className="p-4 sm:p-6 w-full">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:place-items-center">
                  <div className="flex-1">
                    <div className="flex items-baseline flex-wrap justify-center">
                      <span className="text-[#FB923CFF] text-xl sm:text-2xl font-bold">{sleepReportInfo.totalSleepHours}</span>
                      <span className="text-gray-700 text-lg sm:text-xl ml-1">{t('units.hour')}</span>
                      <span className="text-[#FB923CFF] text-xl sm:text-2xl font-bold ml-2">{sleepReportInfo.totalSleepMinutes}</span>
                      <span className="text-gray-700 text-lg sm:text-xl ml-1">{t('units.minute')}</span>
                    </div>
                    <p className=" text-[#918D8AFF] text-xs sm:text-sm text-center sm:text-left md:text-left mt-1">{t('page.sleepReport.totalSleepDuration')}</p>
                  </div>
                  <div>
                    <div className="flex items-baseline flex-wrap justify-center">
                      <span className="text-[#FB923CFF] text-xl sm:text-2xl font-bold">{sleepReportInfo.deepSleepHours}</span>
                      <span className="text-gray-700 text-lg sm:text-xl ml-1">{t('units.hour')}</span>
                      <span className="text-[#FB923CFF] text-xl sm:text-2xl font-bold ml-2">{sleepReportInfo.deepSleepMinutes}</span>
                      <span className="text-gray-700 text-lg sm:text-xl ml-1">{t('units.minute')}</span>
                    </div>
                    <p className="text-[#918D8AFF] text-xs sm:text-sm text-center sm:text-left md:text-left mt-1">{t('page.sleepReport.deepSleepDuration')}</p>
                  </div>
                </div>
              </div>
            </>
            : <Loader2 className="animate-spin h-8 w-8 text-gray-500" />
        }
      </div>
    </WidgetLayout>
  )
}
