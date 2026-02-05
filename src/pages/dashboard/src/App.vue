<template>
  <div id="app">
    <router-view />
  </div>
</template>

<style lang="scss">
html,
body {
  height: 100%;
  width: 100%;
  min-width: 1000px;
  overflow: hidden;
  padding: 0;
  margin: 0;
}

#app {
  width: 100%;
  height: 100%;
  min-width: 1000px;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #212121;
  overflow: hidden;
}
</style>
