module.exports = {
  proxies: {
    // 转发至 hussar-web 服务
    "^/(hussarApp|hussarNoCode|hussarAppFrame)/api/(themeConfig|frontLogin|vue|hussarBase|userFront|message|license|dicFront|support)/(.*)$":
      {
        target: process.env.VUE_APP_HUSSAR_BACK_PATH,
        changeOrigin: true,
        pathRewrite: {
          "^/(hussarApp|hussarNoCode|hussarAppFrame)/api/(themeConfig|frontLogin|vue|hussarBase|userFront|message|license|dicFront|support)/(.*)$":
            process.env.VUE_APP_LOGINMETHOD === "default"
              ? "/$2/$3"
              : "/hussar-web/$2/$3",
        },
      },
    // 国际化
    "^/public_release/hussarBase/(lang|langPack)/(.*)$": {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      changeOrigin: true,
      pathRewrite: {
        "^/public_release/hussarBase/(lang|langPack)/(.*)$":
          process.env.VUE_APP_LOGINMETHOD === "default"
            ? "/public_release/hussarBase/$1/$2"
            : "/hussar-web/public_release/hussarBase/$1/$2",
      },
    },
    // 文件下载
    "^/public_release/attachment/fileDownload$": {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      changeOrigin: true,
      pathRewrite: {
        "^/public_release/attachment/fileDownload$":
          process.env.VUE_APP_LOGINMETHOD === "default"
            ? "/public_release/attachment/fileDownload"
            : "/hussar-web/public_release/attachment/fileDownload",
      },
    },
    "^/(hussarApp|hussarNoCode|hussarAppFrame)/api/hussarApp/frame/(getUsersByOrganUser|lazyOrganUserTree|getAppRoleTree)$": {
        target: process.env.VUE_APP_HUSSAR_BACK_PATH,
        changeOrigin: true,
        pathRewrite: {
          "^/(hussarApp|hussarNoCode|hussarAppFrame)/api/hussarApp/frame/(.*)$":
            process.env.VUE_APP_LOGINMETHOD === "default"
              ? "/hussarApp/frame/$2"
              : "/hussar-web/hussarApp/frame/$2",
        },
      },

    // logo portal url tokenName 接口转发
    "^/public_release/logo$": {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      changeOrigin: true,
      pathRewrite: {
        "^/public_release/logo$":
          process.env.VUE_APP_LOGINMETHOD === "default"
            ? "/public_release/logo"
            : "/hussar-web/public_release/logo",
      },
    },
    "^/preview/proxy$": {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      changeOrigin: true,
      pathRewrite: {
        "^/preview/proxy$":
          process.env.VUE_APP_LOGINMETHOD === "default"
            ? "/preview/proxy"
            : "/hussar-web/preview/proxy",
      },
    },

    "^/hussarApi/public_release/hussarNoCode/(.*)$": {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      changeOrigin: true,
      pathRewrite: {
        "^/hussarApi/public_release/hussarNoCode/(.*)$":
          process.env.VUE_APP_LOGINMETHOD === "default"
            ? "/public_release/hussarNoCode/$1"
            : "/hussar-nocode/public_release/hussarNoCode/$1",
      },
    },
    //	# 转发至 auth 服务
    "^/(hussarApp|hussarNoCode|hussarAppFrame)/api/oauth2/(.*)$": {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      changeOrigin: true,
      pathRewrite: {
        "^/(hussarApp|hussarNoCode|hussarAppFrame)/api/oauth2/(.*)$":
          process.env.VUE_APP_LOGINMETHOD === "default"
            ? "/oauth2/$2"
            : "/auth/oauth2/$2",
      },
    },

    // # 转发至 unified 服务
    "^/hussarApp/api/unified/(.*)$": {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      changeOrigin: true,
      pathRewrite: {
        "^/hussarApp/api/unified/(.*)$":
          process.env.VUE_APP_LOGINMETHOD === "default"
            ? "/$1"
            : "/unified/unified/$1",
      },
    },
    //	# 转发至 OSS 服务
    "^/(hussarApp|hussarNoCode|hussarAppFrame)/api/attachment/(.*)$": {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      changeOrigin: true,
      pathRewrite: {
        "^/(hussarApp|hussarNoCode|hussarAppFrame)/api/attachment/(.*)$":
          process.env.VUE_APP_LOGINMETHOD === "default"
            ? "/attachment/$2"
            : "/hussarFile/attachment/$2",
      },
    },
    //# 转发至 workflow 服务
    "^/(hussarApp|hussarNoCode|hussarAppFrame)/api/bpm/(.*)$": {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      changeOrigin: true,
      pathRewrite: {
        "^/(hussarApp|hussarNoCode|hussarAppFrame)/api/bpm/(.*)$":
          process.env.VUE_APP_LOGINMETHOD === "default"
            ? "/bpm/$2"
            : "/workflow/bpm/$2",
      },
    },
    //转发至 hussar-nocode 服务
    "^/hussarApi/(formdesign|dashentry|dashentryRun|dashboardFeign|dashentrypub|hussarApp|hussarNoCode)/(.*)$":
      {
        target: process.env.VUE_APP_HUSSAR_BACK_PATH,
        changeOrigin: true,
        pathRewrite: {
          "^/hussarApi/(formdesign|dashentry|dashentryRun|dashboardFeign|dashentrypub|hussarApp|hussarNoCode)/(.*)$":
            process.env.VUE_APP_LOGINMETHOD === "default"
              ? "/$1/$2"
              : "/hussar-nocode/$1/$2",
        },
      },
    //常规转发
    "^/(hussarNoCode|hussarAppFrame|hussarApp)/api/(.*)$": {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      changeOrigin: true,
      pathRewrite: {
        "^/(hussarNoCode|hussarAppFrame|hussarApp)/api/(.*)$":
          process.env.VUE_APP_LOGINMETHOD === "default"
            ? "/$2"
            : "/hussar-nocode/$2",
      },
    },
    "^/(dash_public_release|public_release)/(.*)$": {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      changeOrigin: true,
      pathRewrite: {
        "^/(dash_public_release|public_release)/(.*)$":
          process.env.VUE_APP_LOGINMETHOD === "default"
        ? "/$1/$2"  // Keep the original path in default case
        : "/$1/$2"  // Keep the same path for non-default case too
      },
    },
    // '/hussarvfg/api/子应用标识/': {
    //   target: process.env.VUE_APP_HUSSAR_BACK_PATH,
    //   ws: true,
    //   changeOrigin: true,
    //   pathRewrite: {
    //     '/hussarvfg/api/子应用标识/': process.env.VUE_APP_LOGINMETHOD === 'default' ? '/' : '/子应用标识/'
    //   }
    // },
    // 代理应用框架, 本地用
    '/hussarAppFrame': {
      target: `http://localhost:${process.env.VUE_APP_HUSSAR_FRONT_PORT || 8081}/`,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '/hussarAppFrame': '/'
      }
    },
    '/hussarApi/hussar-example-dr': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '^/hussarApi/hussar-example-dr': process.env.VUE_APP_LOGINMETHOD === 'default' ? '' : '/hussar-example-dr'
      }
    },
    // },
    'file-preview/api/': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        'file-preview/api/': process.env.VUE_APP_LOGINMETHOD === 'default' ? '/' : 'hussar-web/'
      }
    },
    '/hussarvfg/api': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '/hussarvfg/api': process.env.VUE_APP_LOGINMETHOD === 'default' ? '' : ''
      }
    },
    '/hussarvfg/license': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '/hussarvfg': process.env.VUE_APP_LOGINMETHOD === 'default' ? '' : '/hussar-web'
      }
    },
    '/hussarbpm/license': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '/hussarbpm': process.env.VUE_APP_LOGINMETHOD === 'default' ? '' : '/hussar-web'
      }
    },
    '/hussarApi/bpmPublic': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '^/hussarApi': process.env.VUE_APP_LOGINMETHOD === 'default' ? '' : '/hussar-web'
      }
    },
    '/hussarApi/hussarApp/frame/(getUsersByOrganUser|lazyOrganUserTree|getAppRoleTree)': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '/hussarApi': process.env.VUE_APP_LOGINMETHOD === 'default' ? '/' : '/hussar-web'
      }
    },
    '/hussarbpm/api/bpm': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH, // 这里对应请求的后台服务，按项目情况修改
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '^/hussarbpm/api/bpm': process.env.VUE_APP_LOGINMETHOD === 'default' ? '/bpm' : '/workflow/bpm'  // 微服务相关转发
      }
    },
    '/hussarbpm/api': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH, // 这里对应请求的后台服务，按项目情况修改
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '/hussarbpm/api': process.env.VUE_APP_LOGINMETHOD === 'default' ? '' : '/hussar-web'  // 微服务相关转发
      }
    },

    '/hussartheme/api': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH, // 这里对应请求的后台服务，按项目情况修改
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '/hussartheme/api': process.env.VUE_APP_LOGINMETHOD === 'default' ? '' : '/hussar-web'  // 微服务相关转发
      }
    },
    '/hussarNoCode/api': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '/hussarNoCode/api': process.env.VUE_APP_LOGINMETHOD === 'default' ? '' : ''
      }
    },
    '/hussarApi/hussarUnifiedLog': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '^/hussarApi/hussarUnifiedLog': process.env.VUE_APP_LOGINMETHOD === 'default' ? '' : '/unifiedLog'
      }
    },
    '/hussarApi/logWarnRule': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '^/hussarApi/logWarnRule': process.env.VUE_APP_LOGINMETHOD === 'default' ? '/logWarnRule' : '/hussar-web/logWarnRule'
      }
    },
    '/hussarApi/hussarSchedule': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '^/hussarApi/hussarSchedule': process.env.VUE_APP_LOGINMETHOD === 'default' ? '' : '/schedule'
      }
    },
    '/hussarApi/public_release': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '^/hussarApi/public_release': '/public_release',
      },
    },
    '/hussarApi/dash_public_release': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '^/hussarApi/dash_public_release': '/dash_public_release',
      },
    },
    '/hussarApi/hussarAuth': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '^/hussarApi/hussarAuth': process.env.VUE_APP_LOGINMETHOD === 'default' ? '' : '/auth'
      }
    },
    '/hussarApi/bpm': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '^/hussarApi': process.env.VUE_APP_LOGINMETHOD === 'default' ? '' : '/workflow'
      }
    },
    '/hussarApi/unified': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '^/hussarApi': process.env.VUE_APP_LOGINMETHOD === 'default' ? '' : '/unified'
      }
    },
    '/hussarApi/attachment': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '^/hussarApi': process.env.VUE_APP_LOGINMETHOD === 'default' ? '' : '/hussarFile'
      }
    },
    '/hussarApi/msg': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '^/hussarApi': process.env.VUE_APP_LOGINMETHOD === 'default' ? '' : '/message'
      }
    },
    '/hussarApi/aiComponent': {
      target: process.env.VUE_APP_AI_PATH,
      pathRewrite: {
        '^/hussarApi/aiComponent': process.env.VUE_APP_LOGINMETHOD === 'default' ? '' : ''
      }
    },
    '/hussarApi': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '^/hussarApi': process.env.VUE_APP_LOGINMETHOD === 'default' ? '' : '/hussar-web'
      }
    },
    '/hussarApp/api': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '^/hussarApp/api': process.env.VUE_APP_LOGINMETHOD === 'default' ? '' : ''
      }
    },
    '/hussarlc/api': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '^/hussarlc/api': process.env.VUE_APP_LOGINMETHOD === 'default' ? '' : ''
      }
    },
    '/hussarNoCode': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '^/hussarNoCode': '',
      },
    },
    '/hussardf/license': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '/hussardf': process.env.VUE_APP_LOGINMETHOD === 'default' ? '' : '/hussarWeb'
      }
    },
    '/hussardf/api': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '/hussardf/api': process.env.VUE_APP_LOGINMETHOD === 'default' ? '' : ''
      }
    },
    '/codeFormat': {
      target: process.env.VUE_APP_MONACO_ESLINT,
      ws: true,
      changeOrigin: true,
    },
    '/attachment/fileDownload': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
    },
    '/preview/proxy': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
    },
    '/public_release': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '^/public_release': '/public_release',
      },
    },
    '/dash_public_release': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '^/dash_public_release': '/dash_public_release',
      },
    },
    // 零代码文件预览
    '/file-preview/api': {
      target: process.env.VUE_APP_HUSSAR_BACK_PATH,
      ws: true,
      changeOrigin: true,
      pathRewrite: {
        '^/file-preview/api': ''
      }
    },
  }
}
