
/**
 * 解析 JSON 字符串
 * @param str - 要解析的 JSON 字符串
 * @returns 解析后的对象或 null（如果解析失败）
 */
export function JSONParse (str: any) {
  let data = null;
  try {
    if(typeof str === 'string'){
      data = JSON.parse(str);
    }else if(Array.isArray(str)){
      data = str;
    }else if(Object.prototype.toString.call(str) === '[object Object]'){
      data = str;
    }
    return data;
  } catch (error) {
    console.log('JSONParse error', error);
    return null
  }
  
}