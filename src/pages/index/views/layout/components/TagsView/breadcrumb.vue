<template>
  <el-breadcrumb style="margin-left: 16px" separator="/">
    <el-breadcrumb-item v-for="item in routerList" :to="item.path" :key="item.path">{{ item.title }}</el-breadcrumb-item>
  </el-breadcrumb>
</template>

<script>

export default {
  data() {
    return {
      routerList: [{ title: this.hussar_t({ key: 'menu.workbench', fallbackStr: '工作台' }), path: '/index' }],
    };
  },
  watch: {

    $route: {
      handler(val) {
        if (val.path === '/index') {
          this.$emit('upDataClass');
        }
        const index = this.routerList.findIndex(item => item.path === val.path);
        if (index === -1) {
          this.routerList.push({
            title: val.meta.title,
            path: val.path
          });
        } else {
          this.routerList.splice(index + 1, this.routerList.length - index);
        }
      },
      immediate: true
    }
  }
};
</script>
