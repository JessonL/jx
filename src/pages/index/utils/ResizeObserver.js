// 解决低版本浏览器不兼容ResizeObserver的API方案
import ResizeObserver from 'resize-observer-polyfill';

window.ResizeObserver = ResizeObserver;
