const path = require("path");
const glob = require("glob");

const PATTERN_ENTRY_JS = new RegExp(
  "^\\./src/pages/index/(modules/(?<module>[^\\/]+)/)?pages/(?<folder>.+)/__(?<name>[^\\/]+)\\.js$"
);

const compactNoCode = (pages) => {
  const pathMap = {
    designer: "hussarNoCode",
    dashboard: "hussarDashboard",
  };
  const startPage = process.env.VUE_APP_START_PAGE;
  const startPages = startPage ? startPage.split(",") : [];
  const names= Object.keys(pathMap);
  startPages.forEach((name) => {
    if(!names.includes(name)) return;
    let entryJsPath = `./src/pages/${name}/src/main.js`;
    let template = `./src/pages/${name}/public/index.html`;
    pages[name] = {
      title: `pages - ${name}`,
      entry: entryJsPath,
      template: template,
      filename: `${pathMap[name]}/index.html`,
    };
  });
};

/**
 * 在 vue-cli-service 启动时，搜索多页面项目的编译入口。
 */
function searchMultiPages() {
  let pages = {};
  const startPage = process.env.VUE_APP_START_PAGE;
  const startPages = startPage ? startPage.split(',') : [];
  // 生产构建不走多入口
  if (process.env.NODE_ENV !== 'production') {
    compactNoCode(pages);
  }
  // 集成零代码
  const buildConsole = process.argv.includes('console') && process.argv.includes('--envType')

  // 搜索多页面入口
  glob.sync("./src/pages/*/index.html").forEach((item) => {
    const name = path.basename(path.dirname(item));
    let entryJsPath = `./src/pages/${name}/index.js`;
    let filename = 'index.html';
    if(name ==='console' && ((process.env.NODE_ENV === 'development' && !startPages.includes(name)) || (process.env.NODE_ENV === 'production' && !buildConsole))) return;
    if(name === 'index' && buildConsole) return;
    // 子应用的入口文件读取src/pages/index/indexMicro.js
    if (name === "index" && process.env.VUE_APP_APP_TYPE === "child") {
      entryJsPath = `./src/pages/${name}/indexMicro.js`;
    }
    if (name === 'console') {
      if(process.env.NODE_ENV === 'development') {
        filename = 'console/index.html';
      } else {
        filename = 'index.html';
      }
    }
    pages[name] = {
      title: `pages - ${name}`,
      entry: entryJsPath,
      template: `./src/pages/${name}/index.html`,
      filename: filename
    };
    if (process.env.VUE_APP_HUSSAR_FRONT_DEBUG) {
      console.log("multiple page entry: ", name, pages[name]);
    }
  });

  // 搜索本地不重启入口
  if (process.env.VUE_APP_LOCAL_UNRESTART === "yes") {
    [
      ...glob.sync("./src/pages/index/pages/**/__*.js"),
      ...glob.sync("./src/pages/index/modules/*/pages/**/__*.js"),
    ].forEach((item) => {
      const match = PATTERN_ENTRY_JS.exec(item);
      if (!match) return;

      const name = [
        match.groups.module,
        ...match.groups.folder.split(/[\\/]/g),
        match.groups.name,
      ]
        .filter(Boolean)
        .map((segment) => segment[0].toUpperCase() + segment.slice(1))
        .join("");
      const html = `${match.groups.folder}/${match.groups.name}.html`;
      pages[name] = {
        title: `page - ${name}`,
        entry: item,
        template: `./src/pages/index/index.html`,
        filename: match.groups.module ? `${match.groups.module}/${html}` : html,
      };
      if (process.env.VUE_APP_HUSSAR_FRONT_DEBUG) {
        console.log("local un-restart page entry: ", name, pages[name]);
      }
    });
  }

  return pages;
}

module.exports = searchMultiPages;
