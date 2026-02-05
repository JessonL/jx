
  export default {
    name: "jxd.ncdp.ext.widget.timerange",
    title: "时间区间",
    type: "JXDNExtWidget",
    logo: {"type":"svg","data":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCI+PHBhdGggZmlsbD0iI0U1NUM2MSIgZD0iTTI0My41MzQgMjIyLjUxN3YzOS4xMmMwIDQxLjMxOCAzMS45MzUgNzUuMDY4IDcyLjIwNSA3Ny40NDVsNC41LjEyOGM0MC44NTggMCA3NC4yNS0zMi4yOTIgNzYuNTc2LTczLjAyMmwuMTI4LTQuNTUydi0zOS4xMTloMjQyLjg5OHYzOS4xMmMwIDQxLjMxOCAzMS45MzUgNzUuMDY4IDcyLjIwNCA3Ny40NDVsNC41LjEyOGM0MC44NTggMCA3NC4yNS0zMi4yOTIgNzYuNTc3LTczLjAyMmwuMTI4LTQuNTUydi0zOS4xMTlsNjMuMDI2LjAyNmMzNC4yMSAwIDYyLjA1NCAyNi45MjMgNjQuMjI3IDYxLjIxbC4xMjggNC4zMi40NiA1MjkuMzY0YzAgNjIuMjg1LTQ4LjkzOCAxMTMuNDQ3LTEwOS40NTcgMTE2LjMxbC01LjM3LjEyOEgyMTcuNzFjLTYxLjYyIDAtMTExLjg4Ni00OS4zNzItMTE0LjY5OS0xMTAuOTY2bC0uMTAyLTUuNDcxVjI4OC4wNzNjMC0zNC44NSAyNi40NjMtNjMuMjA1IDYwLjExLTY1LjQwNGw0LjI0NS0uMTI3aDc2LjI3ek01MzEuMSA2MDYuOTM1Yy05MS4wOTktODUuNDc1LTIzMy42NDItNzAuOS0yNzUuNjc2IDQ2Ljk0My01LjI2NyAxNC43NzggMi4zMDEgMzEuMDY1IDE2LjkyNiAzNi40MDlhMjguMDQ4IDI4LjA0OCAwIDAgMCAzNi0xNy4xM2MyNy4zMDctNzYuNTUyIDEyMy44NTMtODUuMDkyIDE4OC4wMDMtMjEuMTJsNC42MjggNC40NzRjOTAuNjY1IDg1LjA5MSAyMzYuMzc4IDcyLjQ2IDI2OS42NDItNDIuODI2YTI4LjQ4MyAyOC40ODMgMCAwIDAtMTkuMS0zNS4yODQgMjguMDc0IDI4LjA3NCAwIDAgMC0zNC44NzQgMTkuMzNjLTIwLjE0OCA2OS43MjQtMTE3LjUxMiA3Ni44ODMtMTgwLjc5MyAxMy44MDZ6TTMxOC45NiA5MC4xMjVjMjQuNyAwIDQ0Ljc0NSAyMC4wNDUgNDQuNzQ1IDQ0Ljc0NHYxMjQuMDU3YTQ0Ljc0NCA0NC43NDQgMCAwIDEtODkuNDkgMFYxMzQuODdjMC0yNC42OTkgMjAuMDQ2LTQ0Ljc0NCA0NC43NDUtNDQuNzQ0em0zOTYuMzA3IDBjMjQuNjk5IDAgNDQuNzQ0IDIwLjA0NSA0NC43NDQgNDQuNzQ0djEyNC4wNTdhNDQuNzQ0IDQ0Ljc0NCAwIDAgMS04OS40ODggMFYxMzQuODdjMC0yNC42OTkgMjAuMDQ1LTQ0Ljc0NCA0NC43NDQtNDQuNzQ0eiIvPjwvc3ZnPg=="},
    description: "时间区间选择器",
    author: "@HUSSAR-FE",
    version: "0.0.1",
    __local: true,
    
    options: {
      icons: {
        widget: {"type":"svg","data":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"200\" class=\"icon\" viewBox=\"0 0 1024 1024\"><path fill=\"#E55C61\" d=\"M243.534 222.517v39.12c0 41.318 31.935 75.068 72.205 77.445l4.5.128c40.858 0 74.25-32.292 76.576-73.022l.128-4.552v-39.119h242.898v39.12c0 41.318 31.935 75.068 72.204 77.445l4.5.128c40.858 0 74.25-32.292 76.577-73.022l.128-4.552v-39.119l63.026.026c34.21 0 62.054 26.923 64.227 61.21l.128 4.32.46 529.364c0 62.285-48.938 113.447-109.457 116.31l-5.37.128H217.71c-61.62 0-111.886-49.372-114.699-110.966l-.102-5.471V288.073c0-34.85 26.463-63.205 60.11-65.404l4.245-.127h76.27zM531.1 606.935c-91.099-85.475-233.642-70.9-275.676 46.943-5.267 14.778 2.301 31.065 16.926 36.409a28.048 28.048 0 0 0 36-17.13c27.307-76.552 123.853-85.092 188.003-21.12l4.628 4.474c90.665 85.091 236.378 72.46 269.642-42.826a28.483 28.483 0 0 0-19.1-35.284 28.074 28.074 0 0 0-34.874 19.33c-20.148 69.724-117.512 76.883-180.793 13.806zM318.96 90.125c24.7 0 44.745 20.045 44.745 44.744v124.057a44.744 44.744 0 0 1-89.49 0V134.87c0-24.699 20.046-44.744 44.745-44.744zm396.307 0c24.699 0 44.744 20.045 44.744 44.744v124.057a44.744 44.744 0 0 1-89.488 0V134.87c0-24.699 20.045-44.744 44.744-44.744z\"/></svg>"},
        outline: {"type":"svg","data":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"200\" class=\"icon\" viewBox=\"0 0 1114 1024\"><path fill=\"#8B8B8B\" d=\"M1008.509 933.875H90.125V164.528h137.148v61.978H149.57v645.468h799.415V226.506H871.36v-61.978h137.148z\"/><path fill=\"#8B8B8B\" d=\"M364.804 164.528h368.949v61.364H364.804zM268.616 90.125h61.364v198.511h-61.364zM768.577 90.125h61.363v198.511h-61.363zM273.91 662.418a161.08 161.08 0 0 1 44.718-107.387 151.798 151.798 0 0 1 110.07-40.5 260.795 260.795 0 0 1 130.399 43.875 254.122 254.122 0 0 0 115.056 46.023 75.707 75.707 0 0 0 60.904-27.384 109.61 109.61 0 0 0 23.011-63.28h66.35a166.91 166.91 0 0 1-44.642 107.386 148.807 148.807 0 0 1-109.458 40.423 293.395 293.395 0 0 1-146.659-54.307 198.128 198.128 0 0 0-94.04-34.977c-53.693 0-84.375 30.682-88.67 89.744z\"/></svg>"}
      },
      source: {
        preview: import("./widget-designer.vue"),
        show: {
          pc: import("./widget-table.vue"),
          h5: import("./widget-table.vue"),
        },
        index: {
          pc: import("./widget-form.vue"),
          h5: import("./widget-form.vue"),
        }
      },
      schema: {"label":"时间区间","title":"时间区间","type":"JXDNExtWidget","titleHidden":false,"name":"","parentKey":"","isContainer":false,"isInChild":false,"isInTabs":false,"isInGroup":false,"dataType":"string","dbType":"text","isRealField":true,"virtualField":false,"col":0,"row":0,"size":12,"seq":0,"readOnly":false,"events":[],"props":{"width":260,"exegesis":"","references":{},"defaults":{"defaultValueType":"custom","value":"","isDefaultValue":true},"dataLinkage":null,"placeholder":"请输入","isClearable":true,"extProps":"{\n  \"format\": \"HH:mm\",\n  \"separator\": \"~\"\n}","extname":"jxd.ncdp.ext.widget.timerange"}},
      property: [{"label":"属性","value":"base","children":[{"name":"标题","children":["title"]},{"name":"宽度","component":"widthGroup"},{"name":"字段说明","children":["exegesis"]},{"name":"拓展属性","children":["ext"]}]},{"label":"高级","value":"advance","children":[{"name":"字段标识","children":["name"]}]}],
      setting: {"no_form_item_title":false,"arrow_in_children_table":true,"arrow_children_table_brief":true}
    }
    
    
  }
  