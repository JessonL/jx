const gulp = require('gulp');
const path = require('path');
const { exec } = require('child_process');
const watch = require('gulp-watch');

/**
 * 将js的name属性变为小驼峰形式，以.分割的第一个字母大写
 * @param str
 * @returns {*}
 */
function toLowerCamelCase(str) {
  // 使用split方法将字符串按点号分割成数组
  const parts = str.split('.');
  // 验证分割后的数组长度是否大于0
  if (parts.length === 0) {
    throw new Error('Invalid string format');
  }
  // 初始化结果字符串，并将第一个部分转为小写（如果需要的话）
  let result = parts[0].toLowerCase();
  // 从第二个部分开始遍历
  for (let i = 1; i < parts.length; i++) {
    // 将每个部分的首字母转为大写，其余部分转为小写，然后拼接到结果字符串上
    result += parts[i].charAt(0).toUpperCase() + parts[i].slice(1).toLowerCase();
  }
  // 返回结果字符串
  return result;
}

/* 获取js local模板 */
const generateLocaljs = ({ fileName, compressedCode }) => `
/* 文件通过脚本自动生成, 请勿直接修改! */

export default {
  name: '${fileName}',
  title: '扩展脚本${fileName}',
  type: 'JXDNExtScriptJS',
  description: '扩展脚本',
  author: '',
  version: '0.0.1',
  __local: true,
  source: import('./index.js'),
  code: "${compressedCode}"
};
`;

/* 获取css local模板 */
const generateLocalCss = ({ fileName, compressedCode }) => `
/* 文件通过脚本自动生成, 请勿直接修改! */

export default {
    name: "${fileName}",
    title: "扩展样式${fileName}",
    type: "JXDNExtScriptCSS",
    description: "",
    author: "",
    version: "0.0.1",
    __local: true,
    code: "${compressedCode}",
  };
 `;

/* 执行命令后的回调方法 */
const execCallback = (cb, err, stdout, stderr) => {
  if (err) {
    // 发生错误时
    console.error(err);
    return cb(err);
  }
  // 输出标准输出和标准错误
  console.log(stdout);
  console.error(stderr);
  cb();
};

gulp.task('run-local-widgets', (cb) => {
  exec('npm run local:widgets', (err, stdout, stderr) => {
    execCallback(cb, err, stdout, stderr);
  });
});

gulp.task('run-local-props', (cb) => {
  exec('npm run local:props', (err, stdout, stderr) => {
    execCallback(cb, err, stdout, stderr);
  });
});

// 定义【js监控】任务
gulp.task('watch-js', function () {
  return watch('./src/pages/index/noCodeExtend/scripts/js/**/index.js', function (event) {
    const changedFilePath = event.path;
    return gulp.src(changedFilePath).on('data', function (file) {
      const fs = require('fs');
      const filePath = file.path;
      const compressedCode = file.contents.toString();
      const newContent = compressedCode.replace(/\n/g, '\\n');

      const dirPath = path.dirname(filePath);
      const dirName = path.basename(dirPath);
      const localPath = path.join(dirPath, 'local.js');

      // 获取local模版
      let fileName = `jxd.ncdp.ext.js.${dirName.charAt(0).toUpperCase()}${dirName.slice(1)}`;
      fileName = `${toLowerCamelCase(fileName)}.js`;

      const exportCode = generateLocaljs({ fileName, compressedCode: newContent });

      // 将变化后的内容写入 local.js 文件
      fs.writeFileSync(localPath, exportCode);
      console.log(localPath + '更新');
    });
  });
});

// 定义【css监控】任务
gulp.task('watch-css', function () {
  return watch('./src/pages/index/noCodeExtend/scripts/css/**/index.css', function (event) {
    const changedFilePath = event.path;
    return gulp.src(changedFilePath).on('data', function (file) {
      const fs = require('fs');
      const filePath = file.path;
      const compressedCode = file.contents.toString();
      // 将文件内容按字符分割为数组，然后用换行符连接起来
      const newContent = compressedCode.replace(/\n/g, '\\n');

      const dirPath = path.dirname(filePath);
      const dirName = path.basename(dirPath);
      const localPath = path.join(dirPath, 'local.js');

      // 获取local模版
      let fileName = `jxd.ncdp.ext.css.${dirName.charAt(0).toUpperCase()}${dirName.slice(1)}`;
      fileName = `${toLowerCamelCase(fileName)}.js`;

      // 将变化后的内容写入 local.js 文件
      const exportCode = generateLocalCss({ fileName, compressedCode: newContent });
      // 将变化后的内容写入 local.js 文件
      fs.writeFileSync(localPath, exportCode);
    });
  });
});

// 定义【扩展组件监控】任务
gulp.task('watch-widgets', function (cb) {
  return watch('./src/pages/index/noCodeExtend/widgets/**/manifest.js', function (file) {
    if (file.event === 'change') {
      gulp.series('run-local-widgets')();
    }
  });
});

// 定义【扩展页面监控】任务
gulp.task('watch-pages', function () {
  return watch('./src/pages/index/noCodeExtend/pages/**/manifest.js', function (file) {
    if (file.event === 'change') {
      gulp.series('run-local-pages')();
    }
  });
});

// 定义【扩展编辑器监控】任务
gulp.task('watch-props', function () {
  return watch('./src/pages/index/noCodeExtend/props/**/manifest.js', function (file) {
    if (file.event === 'change') {
      gulp.series('run-local-props')();
    }
  });
});

gulp.task('watch', gulp.parallel('watch-js', 'watch-css', 'watch-widgets', 'watch-props'));
