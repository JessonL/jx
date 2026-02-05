function encodePath(path) {
  path = encodeURI(path);
  // 替换空格为%20
  path = path.replace(/\s/g, '%20');
  // 替换#为%23
  path = path.replace(/#/g, '%23');
  // 替换?为%3F
  path = path.replace('?', '%3F');
  return path;
}

export { encodePath };
