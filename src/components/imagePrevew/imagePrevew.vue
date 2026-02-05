
<template>
  <ul id="viewerImagePrevewShow">
    <li v-for="(item, index) in images" :key="item.srcUrl">
      <img
        :src="item.srcUrl"
        :alt="item.disc || ''"
        @load="imageLoaded(index)"
        :key="item.key"
      >
    </li>
  </ul>
</template>
<script>
import 'viewerjs/dist/viewer.css';
import Viewer from 'viewerjs';
import { v1 as uuid } from 'uuid';

export default {
  data() {
    return {
      images: [],
      viewer: null,
      file: null,
      options: {}
    };
  },
  methods: {
    async open(imageList, file = null, options = {}) {
      this.viewer = null;
      this.images = imageList || [];
      this.images?.forEach((item) => {
        item.key = uuid();
      });
      this.file = file;
      this.options = options;
      this.$forceUpdate();
    },
    imageLoaded(index) {
      if (index !== 0) return;
      if (this.images.length === 0) return;
      this.$nextTick(() => {
        console.log('viewerjs 初始化');
        const viewer = new Viewer(document.getElementById('viewerImagePrevewShow'), {
          className: 'viewer-image-class',
          navbar: false,
          toolbar: {
            zoomIn: true,
            zoomOut: true,
            oneToOne: true,
            reset: true,
            prev: false,
            play: false,
            next: false,
            rotateLeft: true,
            rotateRight: true,
            flipHorizontal: true,
            flipVertical: true,
          },
          title: () => {
            return this.file ? this.file.name : '';
          },
          ...this.options,
        });
        this.viewer = viewer;
        this.viewer.show();
      });
      this.$el.addEventListener('hidden', function () {
        if (this.viewer) {
          this.images = [];
          this.file = null;
          this.options = {};
          this.viewer.destroy();
          this.viewer = null;
        }
      });
    }
  }
};
</script>

<style>
#viewerImagePrevewShow {
  display: none;
}
.viewer-container.viewer-image-class .viewer-canvas img {
  background-color: #fff;
}
</style>
