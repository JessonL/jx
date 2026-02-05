/**
 * 解析queryString http://xxx?a=1&b=2
 * @returns {a:1,b:2}
 */
export const getQueryString = () => {
  const searchParams = new URL(location.href).searchParams;
  const obj = {};
  for (const iterator of searchParams.entries()) {
    obj[iterator[0]] = iterator[1];
  }
  return obj;
};
