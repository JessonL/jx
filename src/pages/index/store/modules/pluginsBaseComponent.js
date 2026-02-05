const pluginsBaseComponent = {
  state: {
    baseComponents: {}
  },
  mutations: {
    addBaseComponents: (state, comp) => {
      state.baseComponents[comp.code] = comp.jsModule;
    }
  }
};
export default pluginsBaseComponent;
