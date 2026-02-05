export function getComponentRef(self, refs) {
  const selectRefs = Object.keys(self.$refs).filter(ref => ref.startsWith(refs));
  const targetRefs = selectRefs.filter(ref => {
    const numStr = ref.replace(refs, '');
    return !isNaN(Number(numStr));
  });
  // 获取到符合条件的组件实例
  return targetRefs.map(ref => self.$refs[ref]);
}
