
  export default {
    name: "jxd.ncdp.ext.widget.organType",
    title: "组织类型",
    type: "JXDNExtWidget",
    logo: {"type":"svg","data":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1Mi4xNzIiIGhlaWdodD0iNDgiIGNsYXNzPSJpY29uIiB2aWV3Qm94PSIwIDAgMTExMyAxMDI0Ij48cGF0aCBmaWxsPSIjNEQ0RDREIiBkPSJNMzgyLjIxOCAxNTUuNDc5aDY4NS43OXE0NS4zNDggMCA0NS4zNDggNDUuMzQ4IDAgNDUuMzQ3LTQ1LjM0OCA0NS4zNDdoLTY4NS43OXEtNDUuMzQ4IDAtNDUuMzQ4LTQ1LjM0NyAwLTQ1LjM0OCA0NS4zNDgtNDUuMzQ4Wk0zODIuMjE4IDUyNC43NGg2ODUuNzlxNDUuMzQ4IDAgNDUuMzQ4IDQ1LjM0OHQtNDUuMzQ4IDQ1LjM0OGgtNjg1Ljc5cS00NS4zNDggMC00NS4zNDgtNDUuMzQ4dDQ1LjM0OC00NS4zNDhaTTM4Mi4yMTggODk0LjAwMmg2ODUuNzlxNDUuMzQ4IDAgNDUuMzQ4IDQ1LjM0OHQtNDUuMzQ4IDQ1LjM0OGgtNjg1Ljc5cS00NS4zNDggMC00NS4zNDgtNDUuMzQ4dDQ1LjM0OC00NS4zNDhaTTE0Mi41MjIgMGExNDIuNTIyIDE0Mi41MjIgMCAxIDAgMTQyLjUyMiAxNDIuNTIyQTE0Mi41MjIgMTQyLjUyMiAwIDAgMCAxNDIuNTIyIDB6bTAgMjMzLjIxOGE5MC42OTYgOTAuNjk2IDAgMSAxIDkwLjY5Ni05MC42OTYgOTAuNjk2IDkwLjY5NiAwIDAgMS05MC42OTYgOTAuNjk2em0wIDEzNi4wNDRhMTQyLjUyMiAxNDIuNTIyIDAgMSAwIDE0Mi41MjIgMTQyLjUyMiAxNDIuNTIyIDE0Mi41MjIgMCAwIDAtMTQyLjUyMi0xNDIuNTIyem0wIDIzMy4yMThhOTAuNjk2IDkwLjY5NiAwIDEgMSA5MC42OTYtOTAuNjk2IDkwLjY5NiA5MC42OTYgMCAwIDEtOTAuNjk2IDkwLjY5NnptMCAxMzYuMDQzYTE0Mi41MjIgMTQyLjUyMiAwIDEgMCAxNDIuNTIyIDE0Mi41MjIgMTQyLjUyMiAxNDIuNTIyIDAgMCAwLTE0Mi41MjItMTQyLjUyMnptMCAyMzMuMjE4YTkwLjY5NiA5MC42OTYgMCAxIDEgOTAuNjk2LTkwLjY5NiA5MC42OTYgOTAuNjk2IDAgMCAxLTkwLjY5NiA5MC42OTZ6Ii8+PHBhdGggZmlsbD0iIzRENEQ0RCIgZD0iTTkwLjY5NiAxNDIuNTIyYTUxLjgyNiA1MS44MjYgMCAxIDAgMTAzLjY1MiAwIDUxLjgyNiA1MS44MjYgMCAxIDAtMTAzLjY1MiAwWiIvPjwvc3ZnPg=="},
    description: "组织类型选择器",
    author: "BWY",
    version: "0.0.1",
    __local: true,
    
    options: {
      icons: {
        widget: {"type":"svg","data":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"52.172\" height=\"48\" class=\"icon\" viewBox=\"0 0 1113 1024\"><path fill=\"#4D4D4D\" d=\"M382.218 155.479h685.79q45.348 0 45.348 45.348 0 45.347-45.348 45.347h-685.79q-45.348 0-45.348-45.347 0-45.348 45.348-45.348ZM382.218 524.74h685.79q45.348 0 45.348 45.348t-45.348 45.348h-685.79q-45.348 0-45.348-45.348t45.348-45.348ZM382.218 894.002h685.79q45.348 0 45.348 45.348t-45.348 45.348h-685.79q-45.348 0-45.348-45.348t45.348-45.348ZM142.522 0a142.522 142.522 0 1 0 142.522 142.522A142.522 142.522 0 0 0 142.522 0zm0 233.218a90.696 90.696 0 1 1 90.696-90.696 90.696 90.696 0 0 1-90.696 90.696zm0 136.044a142.522 142.522 0 1 0 142.522 142.522 142.522 142.522 0 0 0-142.522-142.522zm0 233.218a90.696 90.696 0 1 1 90.696-90.696 90.696 90.696 0 0 1-90.696 90.696zm0 136.043a142.522 142.522 0 1 0 142.522 142.522 142.522 142.522 0 0 0-142.522-142.522zm0 233.218a90.696 90.696 0 1 1 90.696-90.696 90.696 90.696 0 0 1-90.696 90.696z\"/><path fill=\"#4D4D4D\" d=\"M90.696 142.522a51.826 51.826 0 1 0 103.652 0 51.826 51.826 0 1 0-103.652 0Z\"/></svg>"},
        outline: {"type":"svg","data":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"32\" height=\"32\" class=\"icon\" viewBox=\"0 0 1024 1024\"><path fill=\"#707070\" d=\"M512 128a384 384 0 1 0 384 384 384.512 384.512 0 0 0-384-384zm0 716.8A332.8 332.8 0 1 1 844.8 512 333.312 333.312 0 0 1 512 844.8z\"/><path fill=\"#707070\" d=\"M358.4 512a153.6 153.6 0 1 0 307.2 0 153.6 153.6 0 1 0-307.2 0Z\"/></svg>"}
      },
      source: {
        preview: import("./preview.vue"),
        show: {
          pc: import("./show.vue"),
          h5: import("./show.vue"),
        },
        index: {
          pc: import("./index.vue"),
          h5: import("./index.vue"),
        }
      },
      schema: {"label":"组织类型","title":"组织类型","type":"JXDNExtWidget","titleHidden":false,"name":"","parentKey":"","isContainer":false,"isInChild":false,"isInTabs":false,"isInGroup":false,"dataType":"string","dbType":"text","isRealField":true,"virtualField":false,"col":0,"row":0,"size":12,"seq":0,"readOnly":false,"events":[],"props":{"width":260,"exegesis":"","references":{},"defaults":{"defaultValueType":"custom","value":"","isDefaultValue":true},"dataLinkage":null,"placeholder":"请输入","isClearable":true,"options":[],"extname":"jxd.ncdp.ext.widget.organType"}},
      property: [{"label":"属性","value":"base","children":[{"name":"标题","children":["title"]},{"name":"宽度","component":"widthGroup"},{"name":"拓展属性","children":["ext"]}]},{"label":"高级","value":"advance","children":[{"name":"字段标识","children":["name"]}]}],
      setting: {"no_form_item_title":false,"arrow_in_children_table":true,"arrow_children_table_brief":true}
    }
    
    
  }
  