import { iframe, messageComp, newsGrid, news, allApplications, quickAccess, schedule, todo, banner, workflowTask, beginnerGuide, recentlyUsed } from 'hussar-workstation-config';
import { noCodeTodo } from 'hussar-nocode-app';

/**
 * 注：!!!!!! 可视化画出的页面导出需要执行一下dyWarp函数 !!!!!!!!
 * 如：
 * import _KztbcHtabYm1 from '@/pages/index/views/kztbcHtab/ym1.vue';
 * const KztbcHtabYm1 = dyWarp(_KztbcHtabYm1);
 * export { KztbcHtabYm1 };
 * **/
import { loadDeps } from './dependenciesImport/loadDeps';
function dyWarp(component) {
  return {
    name: `${component.name}Warp`,
    data() {
      return {
        loading: true,
      };
    },
    async created() {
      try {
        await loadDeps();
      } catch (error) {
        console.error('Error loading profile picture:', error);
      } finally {
        this.loading = false;
      }
    },
    render: function (h) {
      if (this.loading) {
        return;
      }
      return h(component);
    }
  };
}

export {
  banner,
  todo,
  schedule,
  quickAccess,
  allApplications,
  news,
  newsGrid,
  messageComp,
  iframe,
  workflowTask,
  noCodeTodo,
  beginnerGuide,
  recentlyUsed
};
