
  export default {
    name: "jxdNcdpExtJsSetBehavior.js",
    title: "显隐按钮",
    type: "JXDNExtScriptJS",
    logo: {"type":"svg","data":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0OCIgaGVpZ2h0PSI0OCIgY2xhc3M9Imljb24iIHZpZXdCb3g9IjAgMCAxMDI0IDEwMjQiPjxwYXRoIGZpbGw9IiNBOEE4QTgiIGQ9Ik05NDkuNjM5IDUwOS43NThjMC0yNDEuOC0xOTYuMDA2LTQzNy44MDUtNDM3LjgwNS00MzcuODA1LTI0MS44IDAtNDM3LjgwNiAxOTYuMDA2LTQzNy44MDYgNDM3LjgwNSAwIDI0MS44MTEgMTk2LjAwNiA0MzcuODE3IDQzNy44MDYgNDM3LjgxNyA5OS4yNjIgMCAxOTAuMTUtMzMuNzcgMjYzLjU5Mi04OS40MjUgMy4wMTYtMy40MjIgNS03Ljc5IDUtMTIuNjk5IDAtMTAuNzE3LTguNjkzLTE5LjQwNy0xOS40MDgtMTkuNDA3LTUuNTYzIDAtMTAuNTEzIDIuMjA4LTE0LjA0OSA1Ljk0NWgtLjI0N2MtNjUuNzIgNDguMzU4LTE0Ni42MSA3Ny4zMTQtMjM0LjQ2IDc3LjMxNC0yMTguOTQ3IDAtMzk2LjQ3LTE3Ny41NDUtMzk2LjQ3LTM5Ni40ODIgMC0yMTguOTcgMTc3LjUyMy0zOTYuNDcxIDM5Ni40Ny0zOTYuNDcxIDIxOC45NyAwIDM5Ni40NyAxNzcuNSAzOTYuNDcgMzk2LjQ3IDAgNjYuODY3LTE1LjY5MiAxMjkuODE1LTQ0Ljk2MiAxODUuMTEydi4zMjVjLS41MzggMS44NDUtMS4xMjMgMy42NDUtMS4xMjMgNS42MjcgMCAxMC43MiA4LjY4OSAxOS40MDcgMTkuNDA3IDE5LjQwNyA4LjM1MyAwIDE1LjMzLTUuMzU3IDE4LjA1NS0xMi43NDJ2LjEzNWMzMS4xODEtNjAuMjYgNDkuNTMtMTI4LjQzMyA0OS41My0yMDAuOTI2bS00NDIuODI2LTIzMy43NGMwLTExLjUyOC05LjM2Ny0yMC44OTMtMjAuOTE3LTIwLjg5My0xMS41MjggMC0yMC44OTMgOS4zNjUtMjAuODkzIDIwLjg5MnYyNDguNTFzLTIuNTIgNDIuMDEgNDEuNzg3IDQxLjc4NWgyMjUuMjA1Yy4wNjkgMCAuMTU3LjA0NS4yMjguMDQ1IDExLjU0NyAwIDIwLjkxNS05LjM2NCAyMC45MTUtMjAuODkycy05LjM2OC0yMC44OTMtMjAuODkzLTIwLjkzOUg1MDYuNzlWMjc2LjE1NGMwLS4wNDYuMDIyLS4wOTIuMDIyLS4xMzciLz48L3N2Zz4="},
    description: "undefined",
    author: "",
    version: "0.0.1",
    __local: true,
    source: import("./index.js"),

    code: "/**\r\n * @name 用户密集显隐\r\n * @description 用户密集显隐\r\n */\r\nexport function setBehavior() {\r\n  const url = '/public_release/hussarNoCode/sysConfiguration/configList';\r\n  const params = { sysBaseConfigId: '1141' };\r\n  this.utils.apiProxy.get(url, params).then((res) => {\r\n    if (res.code === 10000) {\r\n      const value = res.data?.[0]?.configValue === '3' || false;\r\n      if (!value) {\r\n        this.$form('SECURITY_LEVEL').setBehavior('HIDDEN');\r\n      }\r\n    }\r\n  });\r\n}\r\n\r\n",
  }
