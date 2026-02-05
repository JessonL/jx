import { Loading } from 'element-ui';
import * as _ from 'lodash';

export default {
  instance: null,
  debounced: null,
  count: 0,
  /**
   *
   * @param {*} manual boolean 手动控制
   */
  show(manual) {
    this.count++;
    this.instance = Loading.service({
      fullscreen: true,
      lock: true,
      background: 'rgba(255, 255, 255, 0.2)',
    });
    if (!manual) {
      if (this.debounced) {
        this.debounced.cancel();
        this.debounced = null;
      }
      this.debounced = _.debounce(() => {
        this.count = 0;
        if (this.instance) {
          this.instance.close();
          this.instance = null;
        }
      }, 1000 * 60);
      this.debounced && this.debounced();
    }
  },
  hide() {
    this.count--;
    if (this.instance && this.count <= 0) {
      this.instance.close();
      this.instance = null;
    }
  },
};
