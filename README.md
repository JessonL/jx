# hussar-base-front 轻骑兵开发平台前端空环境

## 一、安装开发工具

> 安装nodejs、yarn、Visual Studio Code或webstrom

### nodejs 版本建议使用最新版 ***v14.17.0***
```
  安装过程详见[在线开发文档](http://192.168.127.21:8087/help/Node-d229d841afae4696b63a0e7a585fe82b.jhtml)
```

## 二、私服地址配置

> 使用npm

win+R 输入cmd进入命令行，输入
```
npm config set registry http://123.232.10.234:8212/nexus/content/groups/npm-public/
```
> 使用yarn

win+R 输入cmd进入命令行，输入
```
yarn config set registry http://123.232.10.234:8212/nexus/content/groups/npm-public/
```

## 三、导入项目

```
1. 使用Visual Studio Code或Webstrom导入项目。
2. 启动Visual Studio Code或Webstrom，依次点击File→Open→选择前端项目路径。
3. 进入Terminal输入npm install或yarn install。
4. 修改前台项目hussar-front/.evn.development文件中的后台访问地址配置项，此地址要与后台访问地址一致。
5. 进入Terminal输入npm run serve运行项目
```

## 四、前台样式规范

页面元素 | class
----- | -----
el-table | class="lcdp-table"
el-pagination | class="lcdp-pagination" popper-class="lcdp-page-select"
el-dialog | class="lcdp-dialog"
el-date-picker | class="lcdp-date" popper-class="lcdp-date-pop"
el-tree | class="lcdp-tree"
消息弹框 |  cancelButtonClass: 'dialog-cancel', confirmButtonClass: 'dialog-save', customClass: 'lcdp-message',
查询按钮 | class="btn-search"
重置按钮 | class="btn-reset"
新增按钮 | class="btn-add"
删除按钮 | class="btn-del"
表格内编辑按钮 | class="btn-blue"
表格内删除按钮 | class="btn-red"

## 五、模块源代码开发说明

空环境启动包，包括启动框架：图标资源；登录页首页以及403、404静态图片资源；登录api；登录页；首页；“厂”字型框架；
配置文件：
  .env.development；.env.production；.eslintrc.js；pachage.json；vue.config.js：babel.config.js；postcss.config.js；README.md;

```text
hussar-front
├── build                                       # 构建相关
│   ├── log.js
│   ├── server.js
│   ├── task.js
│   ├── webpack.js
│   └── webpack-dll.config.js
├── code-format                                      # 可视化设计器生成的页面代码格式化
├── config                                      # 配置相关
│   ├── common.js
│   ├── devToolsProxy.js
│   ├── dllConfig.js
│   ├── dynamicAlias.js
│   ├── extraCopyList.js
│   ├── multiplePages.js
│   ├── templateMultiplexLoader.js
│   └── vueConfigSetting.js
├── public                                      # 静态资源
│   ├── console.html                            # 开发运维html模板
│   ├── favicon.ico                             # favicon图标
│   └── index.html                              # 统一门户html模板
├── src                                         # 源代码
│   ├── api                                     # 公共API
│   │   ├── authority
│   │   │   ├── forgetPwd.js            # 弃用
│   │   │   └── forgetPwdApi.js
│   │   ├── bpm
│   │   ├── flow
│   │   ├── login
│   │   ├── changeSkin.js                       # 无用
│   │   └── loginApi.js                         # 登录API
│   ├── assets                                  # 图片 字体等静态资源
│   │   ├── css
│   │   ├── flowChart
│   │   ├── font
│   │   ├── icon
│   │   ├── img
│   │   ├── js
│   │   ├── json
│   │   ├── languages
│   │   ├── submitUser
│   │   └── theme
│   ├── components                              # 全局公用组件
│   │   ├── bpm
│   │   ├── compose
│   │   ├── frame
│   │   ├── innerIframe
│   │   ├── jxdInput
│   │   ├── RichText
│   │   ├── SortTableOverall
│   │   └── ui
│   ├── config                              # 配置
│   │   ├── index.js
│   │   ├── net.config.js
│   │   ├── settings.js
│   │   └── xss.config.js
│   ├── constants                               # 常量
│   │   └── permission.js
│   ├── directives                               # 全局指令
│   │   ├── click_outside.js
│   │   ├── directives.js
│   │   ├── drag_dialog.js
│   │   └── scrollbar.js
│   ├── icons                                    # 项目 svg icons
│   │   ├── colorfulIcon
│   │   ├── common
│   │   ├── console
│   │   ├── index
│   │   ├── svg
│   │   └── svgo.config.js
│   ├── mock                                     # 项目mock 模拟数据
│   │   ├── index.js
│   │   └── login.js
│   ├── models                                     # 实体类
│   │   ├── Menu.js
│   │   └── MenuRoute.js
│   ├── pages                                    # 页面
│   │   │── console
│   │   │   ├── api
│   │   │   ├── migration
│   │   │   ├── plugins
│   │   │   ├── router
│   │   │   ├── store
│   │   │   ├── utils
│   │   │   ├── views
│   │   │   ├── App.vue
│   │   │   ├── favicon.ico
│   │   │   ├── index.html
│   │   │   ├── index.js
│   │   │   ├── permission.js
│   │   └── index
│   │       ├── api
│   │       ├── extend
│   │       ├── plugins
│   │       ├── router
│   │       ├── store
│   │       ├── utils
│   │       ├── views
│   │       │   ├── dashboard
│   │       │   ├── layout
│   │       │   ├── login
│   │       │   ├── permit
│   │       │   └── redirect
│   │       ├── App.vue
│   │       ├── custom.js
│   │       ├── favicon.ico
│   │       ├── index.html
│   │       ├── index.js
│   │       └── permission.js
│   ├── styles                                   # 全局样式
│   │   ├── console
│   │   ├── index
│   │   ├── _international.scss
│   │   ├── _themes.scss
│   │   ├── consoleIndex.scss
│   │   ├── element-ui.scss
│   │   ├── element-variables.scss
│   │   ├── index.scss
│   │   ├── mixin.scss
│   │   ├── sidebar.scss
│   │   ├── transition.scss
│   │   └── variables.scss
│   └── utils                               # 全局公用方法
│       ├── Constants
│       ├── echartsUi.js
│       ├── environmentSetup.js
│       ├── HussarRouter.js
│       ├── initAxiosConfig.js
│       ├── message.js
│       ├── refreshEncryptionSetup.js
│       └── xssUtils.js
├── .env.development                        # 开发环境配置文件
├── .env.production                         # 生产环境配置文件
├── .eslintignore                           # eslint配置文件
├── .eslintrc.js                            # eslint配置文件
├── .gitignore                              # 忽略git提交的配置文件
├── babel.config.js                         # babel配置文件
├── package.json                            # npm依赖描述文件
├── postcss.config.js                       # postcss配置文件
├── README.md                               # 项目介绍文档
└── vue.config.js                           # vue配置文件
```
## build 命令说明
package.json scripts 中几个build命令的说明 打包结果输出到 dist 目录
 - build 先index 然后并行打包 console dashboard（仪表盘） application（应用框架） designer（设计器） 
 - build:self 打包 index 
 - build:self-ignore-copy 打包index 不复制 static-public中已经打包好的 console dashboard application designer
 - build:console 打包console 
 - build:application 打包application 应用框架
 - build:dashboard 打包仪表盘
 - build:designer 打包设计器

