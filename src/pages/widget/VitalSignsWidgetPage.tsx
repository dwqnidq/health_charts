import { WidgetLayout } from '@/layouts/WidgetLayout'
import { useEffect, useState, useMemo, useCallback } from 'react'
import heartRateIcon from '@/assets/hr.webp'
import bpIcon from '@/assets/bp.webp'
import spo2Icon from '@/assets/POCT.webp'
import POCTIcon from '@/assets/SpO2.webp'

interface VitalSignsCardProps {
  icon: typeof heartRateIcon
  title: string
  value: string
  unit: string
  tag: string
  isDanger: boolean
}

function VitalSignsCard ({ icon, title, value, unit, tag, isDanger }: VitalSignsCardProps) {
  return <div className="p-4 sm:p-6 md:p-9 rounded-2xl sm:rounded-3xl border-2 border-[#FB923CFF] transition-all duration-300 w-full flex flex-col justify-start">
    <div className="flex items-center">
      <img src={icon} className="w-8 h-8 sm:w-10 sm:h-10" />
      <span className="text-black text-xl sm:text-2xl md:text-[30px] font-bold ml-2 sm:ml-3 md:ml-4.5">{title}</span>
    </div>
    <div className=" flex flex-wrap items-baseline">
      <span className="text-[36px] sm:text-48px md:text-[60px] font-bold break-words">{value}</span>
      <span className="text-lg sm:text-xl md:text-[24px] ml-2 sm:ml-3 md:ml-4.5 text-[#918D8AFF] whitespace-nowrap">{unit}</span>
    </div>
    <div className="flex items-center">
      <div className={`w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 rounded-full bg-gradient-to-b ${isDanger ? 'from-[#B1EDB3FF] to-[#8DC77AFF]' : 'bg-red-500'}`}></div>
      <span className={`text-lg sm:text-xl md:text-[24px] ml-2 sm:ml-3 md:ml-4.5 ${isDanger ? 'text-[#8DC77AFF]' : 'text-red-500'}`}>
        {tag}
      </span>
    </div>
  </div>
}

export function VitalSignsWidgetPage () {
  const [vitalSigns, setVitalSigns] = useState<any>([])

  useEffect(() => {
    setTimeout(() => {
      setVitalSigns([
        {
          id: 1,
          icon: heartRateIcon,
          title: "心率",
          value: "70",
          unit: "bpm",
          tag: "steady rhythm",
          isDanger: true,
        },
        {
          id: 2,
          icon: bpIcon,
          title: "血压",
          value: "120/80",
          unit: "mmHg",
          tag: "normal",
          isDanger: false,
        },
        {
          id: 3,
          icon: spo2Icon,
          title: "血氧",
          value: "98%",
          unit: "%",
          tag: "normal",
          isDanger: false,
        },
        {
          id: 4,
          icon: POCTIcon,
          title: "POCT",
          value: "5.1",
          unit: "mmol/L",
          tag: "normal",
          isDanger: false,
        },
      ])
    })
  }, [])

  const renderVitalSigns = useMemo(() => {
    const items = vitalSigns.map((item: any) => {
      return (
        <VitalSignsCard
          key={item.title}
          icon={item.icon}
          title={item.title}
          value={item.value}
          unit={item.unit}
          tag={item.tag}
          isDanger={item.isDanger}
        />
      )
    })
    return items
  }, [vitalSigns])

  return (
    <WidgetLayout className="p-4 sm:p-6 md:p-8">
      <div className="w-full px-15">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 auto-rows-fr">
          {renderVitalSigns}
        </div>
      </div>
    </WidgetLayout>
  )
}