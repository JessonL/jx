<script>
function replaceAll(str, substr, replacement) {
  if (!str) {
    return str;
  }
  return str.replace(new RegExp(substr, 'gm'), replacement);
}
export default {
  name: 'Redirect',
  mounted() {
    const { path } = this.$route;
    const newPath = replaceAll(path, '/redirect', '');
    this.$router.replace(newPath);
  },
  render: (h) => h(),
};
</script>
