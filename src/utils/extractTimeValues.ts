/**
 * 从时间字符串中提取小时和分钟数值
 * @param timeStr 时间字符串，格式如 "1hours15minutes" 或 "23hours 1minutes"
 * @returns 包含小时和分钟的对象 { hours: number, minutes: number }
 */
const extractTimeValues = (timeStr:  number): { hours: number, minutes: number } => {
    return {
      hours: Math.floor(timeStr / 60),
      minutes: timeStr % 60
    }
};

export { extractTimeValues };