# BuildEnvironment

## Project setup

```
yarn install
```

### Compiles and hot-reloads for development

```
yarn run serve
```

### Compiles and minifies for production

```
yarn run build
```

### Run your tests

```
yarn run test
```

### Lints and fixes files

```
yarn run lint
```

### Run your unit tests

```
yarn run test:unit
```

### Customize configuration

See [Configuration Reference](https://cli.vuejs.org/config/).

### 发布库

yarn publish
shaomingteng
192.168.2.222

//设置淘宝源
yarn config set registry https://registry.npm.taobao.org

//设置公司的源
yarn config set registry http://192.168.2.222

//查看源，可以看到设置过的所有的源
yarn config get registry

增加运行时内存
node_modules\.bin\vue-cli-service.cmd 在 node 后面增加 --max-old-space-size=4096
