
  export default {
    name: "jxdNcdpExtJsRecordsDialog.js",
    title: "导出导入记录",
    type: "JXDNExtScriptJS",
    logo: {"type":"svg","data":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0OCIgaGVpZ2h0PSI0OCIgY2xhc3M9Imljb24iIHZpZXdCb3g9IjAgMCAxMDI0IDEwMjQiPjxwYXRoIGZpbGw9IiNBOEE4QTgiIGQ9Ik05NDkuNjM5IDUwOS43NThjMC0yNDEuOC0xOTYuMDA2LTQzNy44MDUtNDM3LjgwNS00MzcuODA1LTI0MS44IDAtNDM3LjgwNiAxOTYuMDA2LTQzNy44MDYgNDM3LjgwNSAwIDI0MS44MTEgMTk2LjAwNiA0MzcuODE3IDQzNy44MDYgNDM3LjgxNyA5OS4yNjIgMCAxOTAuMTUtMzMuNzcgMjYzLjU5Mi04OS40MjUgMy4wMTYtMy40MjIgNS03Ljc5IDUtMTIuNjk5IDAtMTAuNzE3LTguNjkzLTE5LjQwNy0xOS40MDgtMTkuNDA3LTUuNTYzIDAtMTAuNTEzIDIuMjA4LTE0LjA0OSA1Ljk0NWgtLjI0N2MtNjUuNzIgNDguMzU4LTE0Ni42MSA3Ny4zMTQtMjM0LjQ2IDc3LjMxNC0yMTguOTQ3IDAtMzk2LjQ3LTE3Ny41NDUtMzk2LjQ3LTM5Ni40ODIgMC0yMTguOTcgMTc3LjUyMy0zOTYuNDcxIDM5Ni40Ny0zOTYuNDcxIDIxOC45NyAwIDM5Ni40NyAxNzcuNSAzOTYuNDcgMzk2LjQ3IDAgNjYuODY3LTE1LjY5MiAxMjkuODE1LTQ0Ljk2MiAxODUuMTEydi4zMjVjLS41MzggMS44NDUtMS4xMjMgMy42NDUtMS4xMjMgNS42MjcgMCAxMC43MiA4LjY4OSAxOS40MDcgMTkuNDA3IDE5LjQwNyA4LjM1MyAwIDE1LjMzLTUuMzU3IDE4LjA1NS0xMi43NDJ2LjEzNWMzMS4xODEtNjAuMjYgNDkuNTMtMTI4LjQzMyA0OS41My0yMDAuOTI2em0tNDQyLjgyNi0yMzMuNzRjMC0xMS41MjgtOS4zNjctMjAuODkzLTIwLjkxNy0yMC44OTMtMTEuNTI4IDAtMjAuODkzIDkuMzY1LTIwLjg5MyAyMC44OTJ2MjQ4LjUxcy0yLjUyIDQyLjAxIDQxLjc4NyA0MS43ODVoMjI1LjIwNWMuMDY5IDAgLjE1Ny4wNDUuMjI4LjA0NSAxMS41NDcgMCAyMC45MTUtOS4zNjQgMjAuOTE1LTIwLjg5MnMtOS4zNjgtMjAuODkzLTIwLjg5My0yMC45MzlINTA2Ljc5VjI3Ni4xNTRjMC0uMDQ2LjAyMi0uMDkyLjAyMi0uMTM3eiIvPjwvc3ZnPg=="},
    description: "",
    author: "",
    version: "0.0.1",
    __local: true,
    source: import("./index.js"),
    
    code: "\r\n/**\r\n * @name 导入\r\n * @description 导入\r\n */\r\nexport function openImportRecords() {\r\n  // 打开排序弹窗\r\n  this._vue.$emit('importRecordDialog');\r\n}\r\n\r\n/**\r\n * @name 导出\r\n * @description 导出\r\n */\r\nexport function openExportRecords() {\r\n  // 打开排序弹窗\r\n  this._vue.$emit('importRecordDialog');\r\n}\r\n\r\n",
  }
  