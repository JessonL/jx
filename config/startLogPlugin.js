const os = require('os');

/**
 * 获取当前机器的ip地址
 */
function getIpAddress() {
  let ifaces = os.networkInterfaces()
  for (let dev in ifaces) {
    let iface = ifaces[dev]
    for (let i = 0; i < iface.length; i++) {
      let { family, address, internal } = iface[i]
      if (family === 'IPv4' && address !== '127.0.0.1' && !internal) {
        return address
      }
    }
  }
}

let ipAddress = getIpAddress()


class StartLogPlugin{
  apply(compiler){
    compiler.hooks.done.tap('vue-cli-service serve',()=>{
      const port = require('../vue.config.js').devServer.port
      console.log(` 控制台（console） running at:`)
      console.log(`   - Local:    http://localhost:${port}/console/index.html`);
      console.log(`   - Network:  http://${ipAddress}:${port}/console/index.html`);
    })
  }
}

module.exports =StartLogPlugin
