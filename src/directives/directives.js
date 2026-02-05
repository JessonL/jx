import vScrollbar from './scrollbar';
import '@/directives/drag_dialog';
import '@/directives/click_outside';
import vClickOutside from 'v-click-outside';

const install = (Vue) => {
  Vue.directive('scrollbar', vScrollbar);
  Vue.use(vClickOutside);
};

export default install;
