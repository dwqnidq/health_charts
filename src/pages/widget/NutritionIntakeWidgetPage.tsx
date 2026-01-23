import { WidgetLayout } from '@/layouts/WidgetLayout';
import { Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import errorIcon from '@/assets/error.svg';
import { JSONParse } from '@/utils';
import { useNativeBridge } from '@/hooks/useNativeBridge';
import { useState, useRef, useEffect } from 'react';

interface NutritionIntake {
	nutritionScore: number;
	totalCalories: number;
	warningTitle: string;
	mealIntake: MealIntake;
	dailyIntake: DailyIntake;
	tipText: string;
}

interface MealIntake {
	value: number;
	unit: string;
	recommended: number;
	exceedPercent: number;
}

interface DailyIntake {
	value: number;
	unit: string;
	recommended: number;
	exceedPercent: number;
}

const PAGE_OPTION = {
	pageId: 'nutrition-intake',
	pageName: '营养摄入',
};

// 计算比例
function calculateExceedPercent(value: number, recommended: number): number {
	return Number((value / recommended).toFixed(2));
}

export function NutritionIntakeWidgetPage() {
	const [nutritionIntake, setNutritionIntake] = useState<NutritionIntake>({} as NutritionIntake);
	const { onData } = useNativeBridge(PAGE_OPTION);
	const { t } = useTranslation();

	const dailyIntakeRef = useRef<HTMLDivElement>(null);
	const mealIntakeRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		console.log(window.NativeBridge);
		onData((data) => {
			const nutritionData: NutritionIntake = JSONParse(data);
			if (!nutritionData) {
				return;
			}
			setNutritionIntake(nutritionData);
		});
	}, [onData]);

	useEffect(() => {
		if (dailyIntakeRef.current && mealIntakeRef.current) {
			// 如果div当中有元素，删除
			dailyIntakeRef.current.firstChild?.remove();
			mealIntakeRef.current.firstChild?.remove();
			// 获取元素信息
			const dailyIntakeWidth = dailyIntakeRef.current?.clientWidth || 0;
			const dailyIntakeHeight = dailyIntakeRef.current?.clientHeight || 0;
			const mealIntakeWidth = mealIntakeRef.current?.clientWidth || 0;
			const mealIntakeHeight = mealIntakeRef.current?.clientHeight || 0;

			if (nutritionIntake.warningTitle) {
				const dailyTotal =
					nutritionIntake.dailyIntake.value + nutritionIntake.dailyIntake.recommended;
				const mealTotal = nutritionIntake.mealIntake.value + nutritionIntake.mealIntake.recommended;

				// 计算比例
				const dailyPercent = calculateExceedPercent(
					nutritionIntake.dailyIntake.recommended,
					dailyTotal,
				);
				const mealPercent = calculateExceedPercent(
					nutritionIntake.mealIntake.recommended,
					mealTotal,
				);

				// 计算放置位置
				const dailyPosition = dailyPercent * dailyIntakeWidth;
				const mealPosition = mealPercent * mealIntakeWidth;

				// 分别创建各自的标志
				const dailyDiv = document.createElement('div');
				dailyDiv.id = 'dailyIntakeDiv';
				dailyDiv.style.width = `${20}px`;
				dailyDiv.style.height = `${dailyIntakeHeight}px`;
				dailyDiv.style.position = 'absolute';
				dailyDiv.style.left = `${0}px`;
				dailyDiv.style.top = `0px`;
				dailyDiv.style.backgroundColor = 'black';
				dailyDiv.style.transition = 'left 0.6s ease-in-out';
				dailyDiv.style.borderRadius = '40px';
				const mealDiv = document.createElement('div');
				mealDiv.id = 'mealIntakeDiv';
				mealDiv.style.width = `${20}px`;
				mealDiv.style.height = `${mealIntakeHeight}px`;
				mealDiv.style.position = 'absolute';
				mealDiv.style.left = `${0}px`;
				mealDiv.style.top = `0px`;
				mealDiv.style.backgroundColor = 'black';
				mealDiv.style.transition = 'left 0.6s ease-in-out';
				mealDiv.style.borderRadius = '40px';
				setTimeout(() => {
					dailyDiv.style.left = `${dailyPosition}px`;
					mealDiv.style.left = `${mealPosition}px`;
				}, 300);
				dailyIntakeRef.current.appendChild(dailyDiv);
				mealIntakeRef.current.appendChild(mealDiv);
			} else {
				// 计算比例
				const dailyPercent = calculateExceedPercent(
					nutritionIntake.dailyIntake.value,
					nutritionIntake.dailyIntake.recommended,
				);
				const mealPercent = calculateExceedPercent(
					nutritionIntake.mealIntake.value,
					nutritionIntake.mealIntake.recommended,
				);
				// 计算放置位置
				const dailyPosition = dailyPercent * dailyIntakeWidth;
				const mealPosition = mealPercent * mealIntakeWidth;
				const dailyDiv = document.createElement('div');
				dailyDiv.style.width = `${0}px`;
				dailyDiv.style.height = `${dailyIntakeHeight}px`;
				dailyDiv.style.transition = 'width 0.6s ease-in-out';
				dailyDiv.style.backgroundColor = '#40ddb0';
				dailyDiv.style.borderRadius = '40px';
				const mealDiv = document.createElement('div');
				mealDiv.style.width = `${0}px`;
				mealDiv.style.height = `${mealIntakeHeight}px`;
				mealDiv.style.transition = 'width 0.6s ease-in-out';
				mealDiv.style.backgroundColor = '#40ddb0';
				mealDiv.style.borderRadius = '40px';
				dailyIntakeRef.current.appendChild(dailyDiv);
				mealIntakeRef.current.appendChild(mealDiv);
				setTimeout(() => {
					dailyDiv.style.width = `${dailyPosition > dailyIntakeWidth ? dailyIntakeWidth : dailyPosition}px`;
					mealDiv.style.width = `${mealPosition > mealIntakeWidth ? mealIntakeWidth : mealPosition}px`;
				}, 300);
			}
		}
	});

	return (
		<WidgetLayout>
			<div className=" min-h-50 px-15">
				{nutritionIntake.nutritionScore ? (
					<div className={`p-9`}>
						<div className=" flex justify-start items-center">
							<span className="sm:mr-25">
								<span className="text-[25px] sm:text-[45px] font-bold text-[#333333]">
									{nutritionIntake.nutritionScore}
								</span>
								&nbsp;
								<span className="text-[#a4b1c2] sm:text-[25px]">
									{t('page.nutrition.nutritionScore')}
								</span>
							</span>
							<span>
								<span className="text-[25px] sm:text-[45px] font-bold text-[#333333]">
									{nutritionIntake.totalCalories}
								</span>
								&nbsp;
								<span className="text-[#a4b1c2]  sm:text-[25px]">
									{t('page.nutrition.totalCalories')}
								</span>
							</span>
						</div>
						<div className="border my-12.5 border-[#D7D2CDFF] "></div>
						{nutritionIntake.warningTitle ? (
							<div className={`flex items-center justify-start`}>
								<img src={errorIcon} />
								<span className="text-[#FB6262FF] text-[30px] font-bold ml-3">
									{nutritionIntake.warningTitle}
								</span>
							</div>
						) : (
							''
						)}
						<div className="mt-11.25">
							<div className="flex items-center justify-between">
								<span className="text-[30px] text-[#3a465a]">{t('page.nutrition.mealIntake')}</span>
								<span>
									<span
										className={`text-[30px] ml-auto ${nutritionIntake.warningTitle ? 'text-[#FB6262FF]' : 'text-[#8e959d]'}`}
									>
										<span>{nutritionIntake.mealIntake.value}</span>
										<span className="text-[25px]">mg</span>
									</span>
								</span>
							</div>
							<div
								ref={mealIntakeRef}
								className={`h-3 my-1 rounded-[60px] relative bg-[#f2f2f2] ${nutritionIntake.warningTitle ? 'bg-[#f04444]' : 'bg-[#40ddb0]'}`}
							></div>
							<div className="flex justify-between items-center">
								<span className="text-[24px] text-[#a4b1c2]">
									<span>{t('page.nutrition.recommendedIntake')}: </span>
									<span>{nutritionIntake.mealIntake.recommended}</span>
									<span>mg</span>
								</span>
								{nutritionIntake.warningTitle ? (
									<span className="text-[24px] text-[#FB6262FF]">
										{t('page.nutrition.exceed')} {nutritionIntake.mealIntake.exceedPercent}%
									</span>
								) : (
									''
								)}
							</div>
						</div>
						<div className="border my-9 border-[#D7D2CDFF] rounded-[60px]"></div>

						<div className="mb-9">
							<div className="flex justify-between items-center">
								<span className="text-[30px] text-[#3a465a]">{t('page.nutrition.totalDay')}</span>
								<span>
									<span
										className={`text-[30px] ml-auto ${nutritionIntake.warningTitle ? 'text-[#FB6262FF]' : 'text-[#8e959d]'}`}
									>
										<span>{nutritionIntake.dailyIntake.value}</span>
										<span className="text-[25px]">mg</span>
									</span>
								</span>
							</div>

							<div
								ref={dailyIntakeRef}
								className={`h-3 my-1 rounded-[60px] relative bg-[#f2f2f2] ${nutritionIntake.warningTitle ? 'bg-[#f04444]' : 'bg-[#40ddb0]'}`}
							></div>

							<div className="flex justify-between items-center">
								<span className="text-[24px] text-[#a4b1c2]">
									<span>{t('page.nutrition.recommendedIntake')}: </span>
									<span>{nutritionIntake.dailyIntake.recommended} </span>
									<span>mg</span>
								</span>
								{nutritionIntake.warningTitle ? (
									<span className="text-[24px] text-[#FB6262FF]">
										{t('page.nutrition.exceed')} {nutritionIntake.dailyIntake.exceedPercent}%
									</span>
								) : (
									''
								)}
							</div>
						</div>
						<div
							className={`p-9 bg-[#FB923C33] rounded-[30px] text-[20px] ${nutritionIntake.warningTitle ? 'text-[#ea580a]' : 'text-[#999da4]'}`}
						>
							<p>{nutritionIntake.tipText}</p>
						</div>
					</div>
				) : (
					<Loader2 className="animate-spin" />
				)}
			</div>
		</WidgetLayout>
	);
}
