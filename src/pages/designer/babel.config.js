module.exports = {
  presets: [['@vue/cli-plugin-babel/preset', { modules: 'auto', useBuiltIns: 'usage' }]],
  plugins: ['@babel/plugin-proposal-optional-chaining', '@babel/plugin-proposal-nullish-coalescing-operator'],
};
