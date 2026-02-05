/**
 * 回滚webpack4 依赖 项目配置 并且备份原来的配置以及package.json
 */

const semver = require('semver');
const packageJsonPath = '../../package.json';
const pkg = require(packageJsonPath);
const rollDependencies = require('./dependencies');
const fs = require('fs');
const path = require('path');

/**
 * 检查是否是webpack4
 * @returns
 */
function checkIsWebpack4 () {
  return semver.minVersion(pkg.devDependencies.webpack).major === 4;
}

console.log('is webpack4 ?', checkIsWebpack4());

function changeDependencies (newDependencies, pkg) {
  // 首先移除workspace
  delete pkg.workspaces;
  // 修改的依赖
  const dependencies = Object.keys(newDependencies.dependenciesChangeVersion);
  dependencies.forEach(dep => {
    const newVersion = newDependencies.dependenciesChangeVersion[dep];
    changeValueIfHas(pkg.dependencies, dep, newVersion);
    changeValueIfHas(pkg.devDependencies, dep, newVersion);
    changeValueIfHas(pkg.resolutions, dep, newVersion);
  });
  // 删除的依赖
  const deleteDepGroup = Object.keys(newDependencies.dependenciesDelete);
  deleteDepGroup.forEach(group => {
    const deleteDeps = Object.keys(newDependencies.dependenciesDelete[group]);
    deleteDeps.forEach(dep => {
      deleteIfHas(pkg[group], dep);
    });
  });
  //   添加的依赖
  const groups = Object.keys(newDependencies.dependenciesAdd);
  groups.forEach(group => {
    const deps = Object.keys(newDependencies.dependenciesAdd[group]);
    deps.forEach(dep => {
      pkg[group][dep] = newDependencies.dependenciesAdd[group][dep];
    });
  });
  //  将package.json的内容写入到 ../package.json中
  fs.writeFileSync(path.resolve(__dirname, packageJsonPath), JSON.stringify(pkg, null, 2));
}
function changeValueIfHas (obj, key, value) {
  if (obj[key]) {
    obj[key] = value;
  }
}
function deleteIfHas (obj, key, value) {
  if (obj[key]) {
    delete obj[key];
  }
}
function copyItem(sourcePath, targetPath) {
  // 检查源路径是否存在
  if (!fs.existsSync(sourcePath)) {
    console.error(`Source path ${sourcePath} does not exist.`);
    return;
  }

  // 检查源路径是文件还是目录
  const stats = fs.statSync(sourcePath);
  if (stats.isFile()) {
    // 如果是文件，创建目标目录
    const targetDir = path.dirname(targetPath);
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }
    // 复制文件
    fs.copyFileSync(sourcePath, targetPath);
    console.log(`File ${path.basename(sourcePath)} copied to ${path.basename(targetPath)}`);
  } else if (stats.isDirectory()) {
    // 如果是目录，递归复制目录
    if (!fs.existsSync(targetPath)) {
      fs.mkdirSync(targetPath, { recursive: true });
    }
    const entries = fs.readdirSync(sourcePath, { withFileTypes: true });
    entries.forEach(entry => {
      const entrySourcePath = path.join(sourcePath, entry.name);
      const entryTargetPath = path.join(targetPath, entry.name);
      copyItem(entrySourcePath, entryTargetPath);
    });
  }
}
function rollbackFile() {
  const rootPath = '../../';
  const backPath = '../back';
  console.log(`开始备份配置文件到${path.resolve(__dirname, backPath)}`);
  copyItem(
    path.resolve(__dirname, rootPath, 'package.json'),
    path.resolve(__dirname, backPath, 'package.json')
  );
  copyItem(
    path.resolve(__dirname, rootPath, 'vue.config.js'),
    path.resolve(__dirname, backPath, 'vue.config.js')
  );
  copyItem(
    path.resolve(__dirname, rootPath, 'config'),
    path.resolve(__dirname, backPath, 'config')
  );
  copyItem(
    path.resolve(__dirname, rootPath, 'build'),
    path.resolve(__dirname, backPath, 'build')
  );
  console.log('配置文件备份完成');

  console.log('开始回退配置文件');
  // 源目录和目标目录的路径
  const sourceDir = path.resolve(__dirname, 'v4');
  const targetDir = path.resolve(__dirname, rootPath);
  copyItem(sourceDir, targetDir);
}
function main() {
  //  webpack4版本的时候 回退package.json 部分依赖，用户在线编译服务
  const isWebpack4 = checkIsWebpack4();
  console.log('package.json以及配置回退？', isWebpack4 ? '不需要' : '需要');
  if (!isWebpack4) {
    console.log('开始...');
    changeDependencies(rollDependencies, pkg);
    console.log('依赖修改完成');
    rollbackFile();
    console.log('配置文件回退完成');
  }
  console.log('完成');
}
main();

