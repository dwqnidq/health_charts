import { useEffect, useState } from 'react';
import { WidgetLayout } from '@/layouts/WidgetLayout';
import { useNativeBridge } from '@/hooks/useNativeBridge';
import iconImage from '@/assets/weekly score.svg';
import sleepIcon from '@/assets/sleep.webp';
import exerciseIcon from '@/assets/exercise.webp';
import dietaryIcon from '@/assets/dietary.webp';

interface BottmCardProps {
	hexColor: string;
	text: string;
	type: string;
	time: string;
}

// 页面信息
const PAGE_OPTION = {
	pageId: 'weekly-health-score',
	pageName: '周报健康得分',
	debug: import.meta.env.DEV,
};

// 根据type返回对应的icon
function getIcon (type: string) {
	switch (type) {
		case 'sleep':
			return sleepIcon;
		case 'exercise':
			return exerciseIcon;
		case 'dietary':
			return dietaryIcon;
		default:
			return sleepIcon;
	}
}

// 根据type和text返回对应的时间或次数
function getTypeTime (type: string, time: string) {
	switch (type) {
		case 'sleep':
			return '8h 30m';
		case 'exercise':
			return (
				<>
					<div>
						<span className="text-[45px] text-[#FB923CFF] font-bold mr-2">{+time}</span>
						<span className="text-[30px] text-[#161718FF]">times</span>
					</div>
				</>
			);
		case 'dietary':
			return '2,300 kcal';
		default:
			return '';
	}
}

// 底部卡片组件
function BottmCard ({ hexColor, text, type, time }: BottmCardProps) {
	return (
		<div
			className={`w-65 p-10 rounded-[30px] flex flex-col items-center justify-center  box-border ${hexColor}`}
		>
			{/* icon */}
			<div>
				<img src={getIcon(type)} alt="" />
			</div>
			{/* 文字 */}
			<div className="text-[#918D8AFF] my-2.5 text-[24px]">{text}</div>
			{/* 时间 次数 .. */}
			<div className="flex items-center justify-center">{getTypeTime(type, time)}</div>
		</div>
	);
}

export function WeeklyHealthScorePage () {
	const [healthData, setHealthScore] = useState<any>(0);
	const { onData, send, isReady } = useNativeBridge(PAGE_OPTION);

	useEffect(() => {
		onData((data) => {
			console.log('收到数据:', data);
			if (data && typeof data === 'string') {
				try {
					const jsonData = JSON.parse(data);
					setHealthScore(jsonData.score);
				} catch (error) {
					console.error('解析JSON数据失败:', error);
				}
			} else if (Object.prototype.toString.call(data) === '[object Object]') {
				setHealthScore(data);
			} else {
				console.error('未知数据格式:', data);
			}
		});
	}, [onData]);


	// 监听数据接收
	useEffect(() => {
		onData((data) => {
			console.log('收到数据:', data);
		});
	}, [onData]);

	return (
		<WidgetLayout className="bg-[#FFFFFF1A]">
			<div className=" max-[720px] p-15">
				<div className="w-full bg-amber-950 rounded-[30px] border border-black">
					{/* 睡眠分数相关信息 */}
					<div className="bg-[#FB923CFF] p-15 h-4/5 rounded-t-[30px]">
						{/* 标题 */}
						<div className="flex items-center justify-center">
							<div className="flex items-center justify-center">
								<img src={iconImage} />
								<span className="text-[#FFFFFF] font-bold text-[36px] ml-4.5 mr-30">
									Weekly health score
								</span>
							</div>
							<div className="h-13.5 w-66 p-6 text-[24px] flex justify-center items-center rounded-[18px] bg-[#fca863] text-white border border-white">
								Week 42 Summary
							</div>
						</div>
						{/* 分数展示 */}
						<div>
							<span className="text-[#FFFFFF] font-bold text-[150px]">92</span>
							<span className="text-[#FFFFFF] text-[30px]">/100</span>
						</div>
						{/* 标签 */}
						<div>
							<span className="w-75 h-13.5 px-6 py-4.5 text-white bg-[#fca863] rounded-[18px] mr-2.5 text-[24px]">
								5 days to reach target
							</span>
							<span className="w-75 h-13.5 px-6 py-4.5 text-white bg-[#fca863] rounded-[18px] mr-2.5 text-[24px]">
								12 points higher than last week
							</span>
						</div>
					</div>
					{/* 时间 */}
					<div className="w-full flex justify-between h-1/5 p-7.5 rounded-b-[30px] bg-white">
						<BottmCard hexColor="bg-[#A27EFF26]" text="Sleep duration" type="sleep" time="8h 30m" />
						<BottmCard hexColor="bg-[#B8DBFF4D]" text="Exercise" type="exercise" time="30" />
						<BottmCard hexColor="bg-[#B1EDB333]" text="Dietary" type="dietary" time="2,300" />
					</div>
				</div>
			</div>
		</WidgetLayout>
	);
}
