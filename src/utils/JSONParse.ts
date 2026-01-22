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