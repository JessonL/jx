<script lang="jsx">
import { defineComponent, computed, ref } from 'vue';
import IRadio from './components/IRadio.vue';

export default defineComponent({
  props: {
    widget: {
      type: Object,
      default: () => ({}),
    },
  },
  setup(props) {
    return {
    };
  },
  render() {
    return <IRadio/>;
  },
});
</script>
