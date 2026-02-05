<template>
  <div
    class="icon-select icon-select-container"
    :style="{ '--n-form-type-color': selected.color }"
  >
    <j-tippy
      class="tippy-icon-select"
      placement="bottom-start"
      content-class="icon-select-popover"
      width="416"
      v-model="popoverVisible"
      popper-class=""
      trigger="click"
      v-if="!readOnly"
      :tippy-options="tippyOptions"
    >
      <div :class="['icon-select-reference', { 'is-active': popoverVisible }]">
        <h-icon
          v-if="selected.type === APP_ICON_TYPE.SYSTEM"
          :width="20"
          :height="20"
          color="#fff"
          class="reference-icon"
          :style="{ 'background-color': selected.color }"
          :data="menuIcons[selected.icon]"
        ></h-icon>
        <j-editor-readonly
          v-else
          class="reference-icon"
          :content="selectedCustomIcon"
        ></j-editor-readonly>
        <div class="mask">
          <h-icon
            :width="20"
            :height="20"
            color="#fff"
            class="mask-icon"
            :data="require('@hussar/icon-common/data/bianji1.json')"
          ></h-icon>
        </div>
      </div>
      <template v-slot:content="tippyInstance">
        <div :class="['icon-select-body', { 'not-select-color': !selectColor }]">
          <div
            class="header"
            v-if="selectColor"
          >
            <div
              v-for="item in tabs"
              :key="item.value"
            >
              <span
                @click="activeTab = item.value"
                :class="[{ 'is-active': activeTab === item.value }]"
              >
                {{ item.label }}
              </span>
            </div>
          </div>
          <div class="body">
            <template v-if="activeTab === APP_ICON_TYPE.SYSTEM">
              <div
                class="color-list"
                v-if="selectColor"
              >
                <div
                  v-for="item in colors"
                  :key="item"
                  :style="{ 'background-color': item }"
                  :class="['color-item', { 'is-active': item === selected.color }]"
                  @click="changeSelected('color', item, selected.type)"
                >
                  <h-icon
                    v-if="item === selected.color"
                    :width="16"
                    :height="16"
                    color="#fff"
                    :data="require('@hussar/icon-common/data/duihao.json')"
                  ></h-icon>
                </div>
              </div>
              <j-scrollbar
                tag="div"
                type="y"
                :original="false"
                class="icon-list-container"
              >
                <div class="icon-list">
                  <div
                    v-for="item in Object.keys(menuIcons)"
                    :class="['icon-item', { 'is-active': item === selected.icon }]"
                    :style="{ 'background-color': selected.color }"
                    :key="item.icon"
                    @click="changeSelected('icon', item, APP_ICON_TYPE.SYSTEM, tippyInstance)"
                  >
                    <h-icon
                      :key="item"
                      :width="16"
                      :height="16"
                      color="#fff"
                      :style="{ 'background-color': selected.color }"
                      :data="menuIcons[item]"
                    ></h-icon>
                  </div>
                </div>
              </j-scrollbar>
            </template>
            <div
              v-else
              class="custom-content"
            >
              <span class="sub">推荐上传尺寸小于60x60，格式为PNG</span>
              <div v-if="!customIcon">
                <el-upload
                  v-if="!customIcon"
                  :show-file-list="false"
                  :limit="1"
                  action=""
                  :before-upload="beforeUpload"
                  :http-request="(params) => httpRequest(params, tippyInstance)"
                >
                  <div class="custom-icon-empty">
                    <h-icon
                      color="#a7a7a7"
                      :width="16"
                      :height="16"
                      :data="require('@hussar/icon-common/data/tianjia1.json')"
                    ></h-icon>
                  </div>
                </el-upload>
              </div>
              <div
                v-else
                class="custom-icon-box"
              >
                <j-editor-readonly
                  :content="customIconContent"
                  @click="changeSelected('icon', customIcon, APP_ICON_TYPE.CUSTOM, tippyInstance)"
                ></j-editor-readonly>
              </div>
            </div>
          </div>
        </div>
      </template>
    </j-tippy>
    <div
      class="icon-select readOnly"
      v-else
    >
      <h-icon
        v-if="selected.type === APP_ICON_TYPE.SYSTEM"
        :width="20"
        :height="20"
        color="#fff"
        class="reference-icon sys"
        :style="{ 'background-color': selected.color }"
        :data="menuIcons[selected.icon]"
      ></h-icon>
      <j-editor-readonly
        v-else
        class="reference-icon custom"
        :content="selectedCustomIcon"
      ></j-editor-readonly>
    </div>
  </div>
</template>
<script>
import { hussarAxiosRequestUtils } from 'hussar-base';
import { JScrollbar, JEditorReadonly, JTippy } from '@hussar/components';
import { HIcon } from '@hussar/icon-common';
import menuIcons from '@hussar/icon-app/entry/icons';
const APP_ICON_TYPE = {
  SYSTEM: '1',
  CUSTOM: '2',
};
export default {
  name: 'IconSelect',
  components: {
    HIcon,
    JScrollbar,
    JEditorReadonly,
    JTippy,
  },
  props: {
    // 默认图标
    options: {
      type: Object,
      default: () => ({
        icon: 'caidan-1Jmoren',
        color: '',
        type: APP_ICON_TYPE.SYSTEM,
      }),
    },
    // 菜单图标列表
    svgList: {
      type: Array,
      default: () => [],
    },
    // 是否只读
    readOnly: {
      type: Boolean,
      default: false,
    },
    // 是否可以选择图标的颜色
    selectColor: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      menuIcons,
      popoverVisible: false,
      tabs: [
        { label: '系统图标', value: APP_ICON_TYPE.SYSTEM },
        { label: '自定义图标', value: APP_ICON_TYPE.CUSTOM },
      ],
      colors: ['#4EBFF2', '#F07A75', '#FAB55A', '#74D4A9', '#5CC8CC', '#6491F5', '#AD85ED', '#EB96E5'],
      activeTab: APP_ICON_TYPE.SYSTEM,
      selected: {
        color: '#6491F5',
        icon: '',
        type: '',
      },
      customIcon: '',
      APP_ICON_TYPE,
      tippyOptions: {
        theme: 'j-tippy-icon-select',
        trigger: 'click',
        placement: 'bottom-end',
      },
    };
  },
  computed: {
    customIconContent() {
      if (this.customIcon) {
        const data = this.customIcon;
        const url = process.env.NODE_ENV === 'development' ? process.env.VUE_APP_HUSSAR_BACK_PATH : window.location.origin;
        return `<figure class="image"><img style="aspect-ratio:50/50;" src="${url}/public_release/file/attachment/showPicture?image=${data}" width="50" height="50"></figure>`;
      } else {
        return '';
      }
    },
    selectedCustomIcon() {
      const data = this.selected.icon;
      const url = process.env.NODE_ENV === 'development' ? process.env.VUE_APP_HUSSAR_BACK_PATH : window.location.origin;
      return `<figure class="image"><img style="aspect-ratio:20/20;" src="${url}/public_release/file/attachment/showPicture?image=${data}" width="20" height="20"></figure>`;
    },
  },
  methods: {
    changeSelected(label, value, type, instance) {
      if (type === APP_ICON_TYPE.SYSTEM) {
        this.customIcon = '';
      }
      this.selected[label] = value;
      this.selected.type = type;
      console.log(this.selected, 'this.selected');
      this.$emit('update:options', this.selected);
      // this.popoverVisible = false;
      if (label === 'icon') {
        instance.hide();
      }
    },
    sizeValid(file) {
      return new Promise((resolve, reject) => {
        const url = window.URL || window.webkitURL;
        const img = new Image();
        img.src = url.createObjectURL(file);
        img.onload = () => {
          const valid = img.width <= 60 && img.height <= 60;
          if (valid) {
            return resolve(true);
          } else {
            this.$message.error('上传的图标尺寸须小于等于60×60');
            return reject(false);
          }
        };
      });
    },
    beforeUpload(file) {
      return new Promise((resolve, reject) => {
        if (file.type === 'image/png') {
          this.sizeValid(file)
            .then(() => {
              return resolve(true);
            })
            .catch(() => {
              return reject(false);
            });
        } else {
          this.$message.error('上传图标只能是PNG格式!');
          return reject(false);
        }
      });
    },
    httpRequest(params) {
      const file = params.file;
      const formData = new FormData();
      formData.append('file', file);
      hussarAxiosRequestUtils
        .uploadFile('/attachment/uploadfilewithdrag', formData)
        .then((res) => {
          this.popoverVisible = false;
          this.customIcon = res.data.id;
          this.changeSelected('icon', this.customIcon, APP_ICON_TYPE.CUSTOM);
        })
        .catch((e) => {
          this.$message.error('上传图标失败!');
        });
    },
  },
  watch: {
    options: {
      handler(newVal, oldVal) {
        if (newVal) {
          this.selected.icon = newVal.icon || '';
          this.selected.color = newVal.color || '#2794F8';
          this.selected.type = newVal.type || APP_ICON_TYPE.SYSTEM;
          if (newVal.type === APP_ICON_TYPE.CUSTOM) {
            this.customIcon = newVal.icon;
            this.activeTab = APP_ICON_TYPE.CUSTOM;
          }
        }
      },
      immediate: true,
    },
  },
};
</script>
<style lang="scss">
.tippy-box[data-theme~='j-tippy-icon-select'] {
  color: #333;
  background: #ffffff;
  box-shadow: 0 0 8px 0 #00000033;
  border-radius: 2px;
  .tippy-content {
    padding: 0;
    font-size: 12px;
    word-break: break-all;
  }
}
.icon-select-popover {
  height: 281px;
  width: 324px;
  padding: 0;
  .icon-select-body {
    display: flex;
    flex-direction: column;
    height: 100%;
    .header {
      display: flex;
      justify-content: space-around;
      height: 33px;
      color: #545672;
      font-weight: 400;
      font-size: 14px;
      border-bottom: 1px solid #e7e7e7;
      span {
        line-height: 31px;
        &.is-active {
          color: #2794f8;
          border-bottom: 2px solid #2794f8;
          border-radius: 1px;
        }
        &:hover {
          cursor: pointer;
        }
      }
    }
    .body {
      display: flex;
      flex: 1;
      flex-direction: column;
      overflow: hidden;

      .color-list {
        display: flex;
        justify-content: space-between;
        padding: 12px 18px 16px 18px;
        .color-item {
          position: relative;
          width: 16px;
          height: 16px;
          border-radius: 8px;
          &.is-active .h-icon {
            position: absolute;
            top: 0px;
          }
          &:hover {
            cursor: pointer;
          }
        }
      }
      .icon-list-container {
        flex: 1;
        padding: 8px 0;
        overflow: hidden;
        .icon-list {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          justify-content: flex-start;
          // height: calc(100% + 79px);
          padding: 0 16px;

          .icon-item {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 28px;
            height: 28px;
            padding: 3px 0;
            text-align: center;
            border-radius: 2px;
            &:hover {
              outline: 8px solid #e9f4fe;
              cursor: pointer;
            }
          }
        }
      }
      .custom-content {
        padding: 12px 16px 5px 16px;
        .sub {
          margin-bottom: 8px;
          color: #a7a7a7;
          font-size: 14px;
          line-height: 18px;
        }
        .custom-icon-empty {
          width: 50px;
          height: 50px;
          padding: 13px;
          background-color: #f0f2f5;
          border: 1px dashed #d9d9d9;
          border-radius: 6px;
        }
        .custom-icon-box {
          width: 60px;
          height: 60px;
          figure.image {
            margin: 0 !important;
          }
        }
      }
    }
    &.not-select-color {
      .body {
        height: 100%;
        .icon-list-container {
          height: 100%;
          padding: 16px 0;
        }
      }
    }
  }
}
</style>
<style lang="scss" scoped>
.icon-select {
  display: flex;

  &.readOnly {
    background-color: transparent;
  }
  &-reference ::v-deep {
    position: relative;
    width: 32px;
    height: 32px;
    background: #f8fbfe;
    border: 1px solid #d9d9d9;
    border-radius: 2px;
    .reference-icon {
      position: absolute;
      top: 5px;
      left: 5px;
    }
    .j-editor-readonly {
      width: 20px;
      figure.image {
        min-width: 20px !important;
        margin: 0 !important;
      }
    }
    .mask {
      position: absolute;
      top: 5px;
      left: 5px;
      display: none;

      .h-icon {
        position: absolute;
        top: 0;
      }
    }
    &:hover {
      .mask {
        display: block;
      }
      background-color: rgb(0 0 0 / 40%);
      .reference-icon {
        opacity: 0.3;
      }
    }
  }
}
</style>
