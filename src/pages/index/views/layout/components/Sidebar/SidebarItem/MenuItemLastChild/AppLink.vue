<template>
  <!-- eslint-disable vue/require-component-is -->
  <component v-bind="linkProps(to, externalUrl, onlyOneChild)">
    <slot />
  </component>
</template>

<script>
import * as _ from 'lodash';
import { OPEN_MODE_EXTERNAL, OPEN_MODE_INTERNAL } from '@/utils/Constants';
import { HussarRouter } from 'hussar-base';
export default {
  name: 'AppLink',
  props: {
    to: {
      type: String,
      required: true
    },
    externalUrl: {
      type: String,
      required: true
    },
    onlyOneChild: {
      type: Object,
      required: true
    }
  },
  computed: {
    appId() {
      return this.$store.getters.appId;
    },
  },
  methods: {
    linkProps(url, externalUrl, onlyOneChild) {
      if (externalUrl === OPEN_MODE_INTERNAL) {
        let onlyOneChildObj = _.cloneDeep(onlyOneChild);
        onlyOneChildObj.query = {};
        const appIdMatch = url.match(/\/appId\/(\d+)/);
        // 是否是访问应用
        const isApp = appIdMatch && appIdMatch[1];
        // 判断appId，访问应用时点击菜单不需要携带页签参数
        if (!isApp) {
          onlyOneChildObj.query.tabName = url;
          onlyOneChildObj.query.tablePageTitle = onlyOneChildObj.meta.title;
          onlyOneChildObj.query.systemParams = JSON.stringify({
            openType: 0,
            tabName: url
          });
        }
        onlyOneChildObj = HussarRouter.stringifyQuery(onlyOneChildObj);
        return {
          is: 'router-link',
          to: onlyOneChildObj
        };
      } else {
        if (externalUrl === OPEN_MODE_EXTERNAL && onlyOneChild.meta.externalLinks) {
          return {
            is: 'a',
            href: onlyOneChild.meta.externalLinks,
            target: '_blank',
            rel: 'noopener'
          };
        } else {
          return {
            is: 'a',
            to: ''
          };
        }
      }
    }
  }
};
</script>
