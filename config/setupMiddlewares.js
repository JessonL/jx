const fs = require('fs');
const path = require('path');
const mime = require('mime');

const startPage = process.env.VUE_APP_START_PAGE;
console.log(startPage);

const startPages = startPage ? startPage.split(',') : [];
const source = {
  console: 'console',
  designer: 'hussarNoCode',
  // application: 'hussarAppFrame',
  dashboard: 'hussarDashboard',
}


const setupMiddlewares = (middlewares, devServer) => {
  if (!devServer) {
    throw new Error('webpack-dev-server is not defined');
  }
  middlewares.unshift((req, res, next) => {
    try {
      // console.log('前端前置请求拦截', req.url);
      const url = req.url.split('?')[0];
      // 根据url读取staticPublic 下是否存在对应文件，有的好就返回文件，没有next()
      // 检查文件是否存在
      const filePath = path.join(__dirname, '../', 'static-public', url);
      const index = 'index.html';
      // source中的 源码启动的优先
      //  console.html 的中转页面不走源码，走static-public
      const developConsoleRedict = '/console.html'
      const isDeveopConsole = url.startsWith(developConsoleRedict)
      if(!isDeveopConsole){
        for (const page of startPages) {
          const prefix = '/' + source[page]
          if (url.startsWith(prefix)) {
            // console.log('走源码的');
            next()
            return
          }
        }
      }

      // console.log('filePath', filePath);

      //  文件夹情况默认需要查看是否存在index.html
      const stat = fs.statSync(filePath);
      let targetPath = filePath;
      let content;
      if (stat.isDirectory()) {
        //   console.log('is isDirectory', stat.isDirectory());
        targetPath = path.join(filePath, index);
      }
      const isExist = fs.existsSync(targetPath);
      // console.log('isExist', isExist);
      if (isExist) {
        // 如果文件存在,读取并返回文件内容
        content = fs.readFileSync(targetPath);
        // 用于映射文件扩展名到 Content-Type 的对象
        const ext = path.extname(targetPath);
        let type = ''
        // 3.0.0 版本写法，后续删除即可，
        if (mime.getType) {
          type = mime.getType(ext)
        } else {
          //  1.6.0 版本写法 同webpack-dev-server 使用的是一个版本
          type = mime.lookup(ext)
        }
        if (type) {
          res.type(type)
        }
        res.end(content);
        content = null;
      } else {
        // 文件不存在,继续下一个中间件
        next();
      }
    } catch (err) {
      // 错误情况走原来的
      // console.log(err);
      next();
    }
  });
  return middlewares;
}
module.exports = setupMiddlewares
