<script>
import { getMenuIcon } from '@/utils/getMenuIcon';

export default {
  name: 'MenuItem',
  functional: true,
  props: {
    deep: {
      type: Number,
      required: true
    },
    meta: {
      type: Object,
      default: () => {
        return {
          title: '',
          icon: ''
        };
      }
    },
    isSidebarOpened: {
      type: Boolean,
      default: false
    },
    unlimitIsShowIcon: {
      type: Boolean,
      default: false
    }

  },
  render(h, context) {
    const {
      icon,
      title
    } = context.props.meta;
    const vnodes = [];

    const svgIconClass = getMenuIcon(icon, context.props.deep);
    if (context.props.isSidebarOpened && window.unlimitedMenuOpen === 'yes' && context.props.deep > 2 && context.props.unlimitIsShowIcon) {
      if (svgIconClass !== '') {
        vnodes.push(<svg-icon class={ 'svg-display' } icon-class={ `${svgIconClass}` }/>);
        if (title) {
          vnodes.push(<span slot='title' class={'title-isShowIcon'}>{(title)}</span>);
        }
      } else {
        vnodes.push(<span class={ 'svg-display-zhanwei' }></span>);
        if (title) {
          vnodes.push(<span slot='title' class={'title-isShowIcon'}>{(title)}</span>);
        }
      }
    } else {
      vnodes.push(<svg-icon icon-class={ `${svgIconClass}` }/>);
      if (title) {
        if (context.props.isSidebarOpened && window.unlimitedMenuOpen === 'yes' && context.props.deep > 2) {
          vnodes.push(<span slot='title' class={'title-isShowIcon'}>{(title)}</span>);
        } else {
          vnodes.push(<span slot='title'>{(title)}</span>);
        }
      }
    }
    return vnodes;
  },
  methods: {
    getMenuIcon
  }
};
</script>
<style lang="scss" scoped>
.svg-display{
  display: block !important;
  margin-right: 0 !important;
}
.svg-display-zhanwei{
  width: 20px !important;
  height: 20px;
  position: relative;
  left: 0;
}
.title-isShowIcon{
  margin-left: 6px !important;
  padding-left: 0 !important;
  width: calc(100% - 12px) !important;
}
</style>
