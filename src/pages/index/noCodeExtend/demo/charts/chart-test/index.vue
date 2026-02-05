<template>
  <div class="extend-switch">
    <el-button type="warning" @click="update(1)">TYPE 1</el-button>
    <el-button type="warning" @click="update(2)">TYPE 2</el-button>
    <el-button type="warning" @click="update(3)">TYPE 3</el-button>
  </div>
</template>

<script>
import { emitChartChange } from '@hussar/board-common';

export default {
  name: "extend-switch",
  props: {
    widget: {
      type: Object,
      default: () => {},
    },
    board: {
      type: Object,
      default: () => {},
    },
  },
  setup(props) {
    const update = (value) => {
      emitChartChange( props, 'typeChange', value);
    };

    return {
      update,
    };
  },
}
</script>

<style scoped lang="scss">
.extend-switch {
  padding: 16px;
}
</style>
