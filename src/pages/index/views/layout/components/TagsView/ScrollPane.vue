<template>
  <el-scrollbar ref="scrollContainer" :vertical="false" class="scroll-container" @wheel.native.prevent="handleScroll">
    <slot />
  </el-scrollbar>
</template>

<script>
const tagAndTagSpacing = 4; // tagAndTagSpacing

export default {
  name: 'ScrollPane',
  data() {
    return {
      left: 0
    };
  },
  computed: {
    scrollWrapper() {
      return this.$refs.scrollContainer.$refs.wrap;
    }
  },
  mounted() {
    this.scrollWrapper.addEventListener('scroll', this.emitScroll, true);
  },
  beforeDestroy() {
    this.scrollWrapper.removeEventListener('scroll', this.emitScroll);
  },
  methods: {
    handleScroll(e) {
      const eventDelta = e.wheelDelta || -e.deltaY * 40;
      const $scrollWrapper = this.scrollWrapper;
      $scrollWrapper.scrollLeft = $scrollWrapper.scrollLeft + eventDelta / 4;
    },
    emitScroll() {
      this.$emit('scroll');
    },
    /**
     *  @click 移动过程中触发的事件，滚动条跟随移动的页签移动
     *  e.relatedContext.index是拖拽标签前的标签个数；
     *  3（1+2）：1是本身，2是拖拽时left多出两个标签的宽度，为往后拖拽标签做准备；
     */
    moveDraggable(e) {
      const $scrollWrapper = this.scrollWrapper;
      let activeTagsBeforeWidth = 0;
      const homePageWidth = document.querySelector('.tags-index-item').clientWidth; // index(首页)的宽度
      const tags = document.querySelectorAll('.tags-view-item');
      activeTagsBeforeWidth += homePageWidth;
      for (let i = 0; i < tags.length; i++) {
        if (i < (e.relatedContext.index + 3)) {
          activeTagsBeforeWidth = activeTagsBeforeWidth + tags[i].clientWidth;
        }
      }
      const tagsVisibleWidth = document.getElementById('paneTag').clientWidth; // 标签页容器宽度
      if (tagsVisibleWidth > activeTagsBeforeWidth) {
        $scrollWrapper.scrollLeft = 0;
      } else {
        $scrollWrapper.scrollLeft = activeTagsBeforeWidth - tagsVisibleWidth;
      }
    },
    moveToTarget(currentTag) {
      const $container = this.$refs.scrollContainer.$el;
      const $containerWidth = $container.offsetWidth;
      const $scrollWrapper = this.scrollWrapper;

      const homePage = document.querySelector('.tags-index-item').__vue__; // 首页
      const oldTagsList = document.querySelectorAll('.tags-view-item');
      const tagsList = [];
      oldTagsList.forEach(item => tagsList.push(item.__vue__));

      let firstTag = null;
      let lastTag = null;

      // find first tag and last tag
      if (tagsList.length > 0) {
        firstTag = tagsList[0];
        lastTag = tagsList[tagsList.length - 1];
      }

      if (firstTag === currentTag || homePage === currentTag) {
        $scrollWrapper.scrollLeft = 0;
      } else if (lastTag === currentTag) {
        $scrollWrapper.scrollLeft = $scrollWrapper.scrollWidth - $containerWidth;
      } else {
        // find preTag and nextTag
        const currentIndex = tagsList.findIndex(item => item === currentTag);
        const prevTag = tagsList[currentIndex - 1];
        const nextTag = tagsList[currentIndex + 1];

        // the tag's offsetLeft after of nextTag
        const afterNextTagOffsetLeft = nextTag.$el.offsetLeft + nextTag.$el.offsetWidth + tagAndTagSpacing;

        // the tag's offsetLeft before of prevTag
        const beforePrevTagOffsetLeft = prevTag.$el.offsetLeft - tagAndTagSpacing;

        if (afterNextTagOffsetLeft > $scrollWrapper.scrollLeft + $containerWidth) {
          $scrollWrapper.scrollLeft = afterNextTagOffsetLeft - $containerWidth;
        } else if (beforePrevTagOffsetLeft < $scrollWrapper.scrollLeft) {
          $scrollWrapper.scrollLeft = beforePrevTagOffsetLeft;
        }
      }
      /**
       * 功能：更新滚动条
       * 解决页签收缩菜单时，滚动条长度不变化的问题
       */
      this.$refs.scrollContainer.update();
    }
  }
};
</script>

<style lang="scss" scoped>
.scroll-container {
  white-space: nowrap;
  position: relative;
  overflow: hidden;
  width: 100%;
  :deep() {
    .el-scrollbar__bar {
      bottom: 0px;
    }
    .el-scrollbar__wrap {
      height: 32px;
    }
  }
}
</style>
