import Vue from 'vue';
import { SvgIconComp } from 'ComponentCore';
// register globally
Vue.component('svg-icon-comp', SvgIconComp);

const req = require.context('./svgIcons', true, /\.svg$/);
const requireAll = (requireContext) => requireContext.keys().map(requireContext);
requireAll(req);

const req2 = require.context('./menu', true, /\.svg$/);
const requireAll2 = (requireContext) => requireContext.keys().map(requireContext);
requireAll2(req2);
