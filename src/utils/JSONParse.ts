
/**
 * 解析 JSON 字符串
 * @param str - 要解析的 JSON 字符串
 * @returns 解析后的对象或 null（如果解析失败）
 */
export function JSONParse(str: any): object | null {
  try {
    return JSON.parse(str);
  } catch (error) {
    console.error('JSON 解析错误:', error);
    return null;
  }
}