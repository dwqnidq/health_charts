import { WidgetLayout } from '@/layouts/WidgetLayout';
import { useEffect, useState, useMemo } from 'react';
import { Loader2 } from 'lucide-react';
import { useNativeBridge } from '@/hooks/useNativeBridge';
import heartRateIcon from '@/assets/hr.webp';
import bpIcon from '@/assets/bp.webp';
import spo2Icon from '@/assets/POCT.webp';
import POCTIcon from '@/assets/SpO2.webp';

interface VitalSignsCardProps {
	icon: typeof heartRateIcon;
	title: string;
	value: string;
	unit: string;
	tag: string;
	isDanger: boolean;
}

interface VitalSignsItem {
	type: string;
	title: string;
	value: string | number;
	unit: string;
	warning: boolean;
	tag: string;
}

const PAGE_OPTION = {
	pageId: 'vital-signs',
	pageName: '体征指标',
	debug: import.meta.env.DEV,
};

function getIcon(type: string) {
	switch (type.toLocaleLowerCase()) {
		case 'hr':
			return heartRateIcon;
		case 'bp':
			return bpIcon;
		case 'spo2':
			return spo2Icon;
		case 'poct':
			return POCTIcon;
		default:
			return heartRateIcon;
	}
}

function VitalSignsCard({ icon, title, value, unit, tag, isDanger }: VitalSignsCardProps) {
	return (
		<div className="p-4 sm:p-6 md:p-9 rounded-2xl sm:rounded-3xl border-2 border-[#FB923CFF] transition-all duration-300 w-full flex flex-col justify-start">
			<div className="flex items-center">
				<img src={icon} className="w-8 h-8 sm:w-10 sm:h-10" />
				<span className="text-black text-xl sm:text-2xl md:text-[30px] font-bold ml-2 sm:ml-3 md:ml-4.5">
					{title}
				</span>
			</div>
			<div className=" flex flex-wrap items-baseline">
				<span className="text-[36px] sm:text-48px md:text-[60px] font-bold break-words">
					{value}
				</span>
				<span className="text-lg sm:text-xl md:text-[24px] ml-2 sm:ml-3 md:ml-4.5 text-[#918D8AFF] whitespace-nowrap">
					{unit}
				</span>
			</div>
			<div className="flex items-center">
				<div
					className={`w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 rounded-full bg-gradient-to-b ${!isDanger ? 'from-[#B1EDB3FF] to-[#8DC77AFF]' : 'bg-red-500'}`}
				></div>
				<span
					className={`text-lg sm:text-xl md:text-[24px] ml-2 sm:ml-3 md:ml-4.5 ${!isDanger ? 'text-[#8DC77AFF]' : 'text-red-500'}`}
				>
					{tag}
				</span>
			</div>
		</div>
	);
}

export function VitalSignsWidgetPage() {
	const [vitalSigns, setVitalSigns] = useState<VitalSignsItem[]>([]);
	const { onData } = useNativeBridge(PAGE_OPTION);

	useEffect(() => {
		onData((data) => {
			try {
				const vitalData = JSON.parse(data as string);
				setVitalSigns(vitalData as VitalSignsItem[]);
			} catch (error) {
				console.log('数据解析错误', error);
			}
		});
	
	}, [onData]);

	const renderVitalSigns = useMemo(() => {
		const items = vitalSigns.map((item: any) => {
			return (
				<VitalSignsCard
					key={item.type}
					icon={getIcon(item.type)}
					title={item.title}
					value={item.value}
					unit={item.unit}
					tag={item.tag}
					isDanger={item.warning}
				/>
			);
		});
		return items;
	}, [vitalSigns]);

	return (
		<WidgetLayout className="p-4 sm:p-6 md:p-8">
			<div className="w-full px-15 flex justify-center items-center">
				{vitalSigns.length ? (
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 auto-rows-fr">
						{renderVitalSigns}
					</div>
				) : (
					<Loader2 className="w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24 animate-spin self-center" />
				)}
			</div>
		</WidgetLayout>
	);
}
