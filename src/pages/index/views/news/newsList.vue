<template>
  <div class="lcdp_axe_main" v-show="alreadyLoad">
    <div
      class="lcdp_axe jxd_ins_elBaseWebPage jxd_additional NewsNews hussar_0 default"
    >
      <!-- 区域 -->
      <div
        :disabled="container_15Disabled"
        ref="container_15Ref"
        v-show="!container_15Hidden"
        class="container_15 jxd_ins_elContainer lay-container default"
      >
        <!-- Tab页 -->
        <!--        <h-tabs v-model="tab_17Active" :props="tab_17Props" :disabled="tab_17Disabled" v-show="!tab_17Hidden" class="tab_17 jxd_ins_elHTabs lay-tabs default">-->
        <!--          <el-tab-pane name="tab1" key="tab1">-->
        <div
          style="width: calc(100% + 0px); height: calc(100% + 0px)"
          class="tabContainer"
        >
          <!-- 区域 -->
          <div
            :disabled="container_71Disabled"
            ref="container_71Ref"
            v-show="!container_71Hidden"
            class="container_71 jxd_ins_elContainer lay-container default"
          >
            <!-- 标签 -->
            <!--                <span :class="{ isFlex: !label_72Hidden }" id="NewsNewslabel_72" :disabled="label_72Disabled"
                      @mouseover="selectStyle('label_72', 'NewsNewslabel_72')" v-show="!label_72Hidden"
                      class="label_72 jxd_ins_format jxd-format-element default">
                  <el-tooltip :disabled="label_72tooltip" :open-delay="500" class="item" effect="dark"
                              :visible-arrow="false" popper-class="el-prompt el-prompt-position el-format-tooltip">
                    <div slot="content" class="el-title">
                      {{ label_72Data | label_72format(label_72that) }}
                    </div>
                    <span class="isShear">
                      <span>{{ label_72Data | label_72format(label_72that) }}</span>
                    </span>
                  </el-tooltip>
                </span>-->
            <!-- 单行文本 -->
            <div class="btn-search">
              <span
                v-for="(item, index) in commonAppList"
                :key="index"
                @click="getTypeNews(item, index)"
                :class="
                  newsTypeId === item.newsTypeId ? 'is-clicked1' : 'btn-span1'
                "
              >{{ item.newsType }}</span>
            </div>
            <div class="line-news" />
            <el-input
              :placeholder="isNotInter ? '输入关键字进行过滤' : hussar_t({ key: 'common.query', fallbackStr: '输入关键字进行过滤' })"
              clearable
              :disabled="input_73Disabled"
              ref="input_73Ref"
              :type="input_73Type"
              v-show="!input_73Hidden"
              v-model="input_73Data"
              class="inline-input"
              @input="searchNews"
              @clear="searchNews"
            >
              <i
                slot="prefix"
                class="el-input__icon el-icon-search"
              />
            </el-input>
          </div>
          <!-- 区域 -->
          <div
            :disabled="container_78Disabled"
            ref="container_78Ref"
            v-show="!container_78Hidden"
            class="container_78 jxd_ins_elContainer lay-container default"
            :style="{height: '100%'}"
          >
            <!-- 数据表格 -->
            <div v-if="table_79Data.length > 0" class="news-list-main">
              <div
                class="content-div"
              >
                <div
                  v-for="(item, index) in table_79Data"
                  :key="'newsId' + index"
                >
                  <div
                    class="news-main-list"
                    style="margin-left: 20px"
                    @click="openNewsDetail(item)"
                  >
                    <div class="img-main">
                      <blob-img
                        v-if="item.coverImage !== '' && item.coverImage !== null"
                        class="img-view-news"
                        :src="item.urlimg"
                      />
                    </div>
                    <div>
                      <div class="news-title-list">
                        {{ item.newsTitle }}
                      </div>
                      <div class="news-detail-list">{{ item.newsSubtitle }}</div>
                      <div class="news-main-list">
                        <div class="news-brower">{{ item.readCount }}{{ isNotInter ? '次浏览' : hussar_t({ key: 'newsList.views', fallbackStr: '次浏览' }) }}</div>
                        <div class="news-source-type">{{ item.source }}</div>
                        <div class="news-source-type" v-if="item.creatorDeptName">
                          {{ item.creatorDeptName }}
                        </div>
                        <div class="news-source-type">{{ item.creatorName }}</div>
                        <div class="news-source-type">
                          {{ item.publishTime }}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="line-news1" />
                </div>
              </div>
              <pagination
                :total="table_79TableTotal"
                :current-page.sync="table_79ListQuery.current"
                :page-size="table_79ListQuery.size"
                @size-change="table_79HandleSizeChange"
                @current-change="table_79HandleCurrentChange"
              />
              <!--<div class="page">-->
              <!--  <el-pagination-->
              <!--    :page-sizes="sizes"-->
              <!--    @size-change="table_79HandleSizeChange"-->
              <!--    @current-change="table_79HandleCurrentChange"-->
              <!--    :page-size="table_79ListQuery.size"-->
              <!--    :key="table_79UpdateKey"-->
              <!--    layout="total, prev, pager, next, sizes"-->
              <!--    :total="table_79TableTotal"-->
              <!--    :current-page="table_79ListQuery.current"-->
              <!--  />-->
              <!--</div>-->
            </div>
            <div v-else class="zwzx-news">{{ isNotInter ? '暂无资讯' : hussar_t({ key: 'newsList.noInformation', fallbackStr: '暂无资讯' }) }}</div>
          </div>
        </div>
        <!--          </el-tab-pane>-->

        <!--        </h-tabs>-->
      </div>
      <!-- 弹出层 -->
      <el-dialog
        ref="dialog_34Ref"
        @opened="dialog_34OpenedDialog"
        :visible.sync="dialog_34Show"
        :show-close="dialog_34ShowClose"
        :modal="dialog_34IsModal"
        :modal-append-to-body="true"
        :append-to-body="true"
        :close-on-click-modal="dialog_34IsClickClose"
        top="0"
        :class="{
          NewsNews_dialog_34: true,
          lcdp_axe: true,
          jxd_additional: true,
          NewsNews: true
        }"
        class="dialog_34 jxd_ins_elDialog default"
      >
        <div slot="title" class="dialog-header">
          <span>{{ dialog_34() }}</span>
        </div>
        <div class="dialog-body">
          <!-- 标签 -->
          <span
            :class="{ isFlex: !label_36Hidden }"
            id="NewsNewslabel_36"
            :disabled="label_36Disabled"
            @mouseover="selectStyle('label_36', 'NewsNewslabel_36')"
            v-show="!label_36Hidden"
            class="label_36 jxd_ins_format jxd-format-element default"
          >
            <span class="required">*</span>
            <el-tooltip
              :disabled="label_36tooltip"
              :open-delay="500"
              class="item"
              effect="dark"
              :visible-arrow="false"
              popper-class="el-prompt el-prompt-position el-format-tooltip"
            >
              <div slot="content" class="el-title">
                {{ label_36Data | label_36format(label_36that) }}
              </div>
              <span class="isShear">
                <span>{{ label_36Data | label_36format(label_36that) }}</span>
              </span>
            </el-tooltip>
          </span>
          <!-- 单行文本 -->
          <el-input
            style="display: flex"
            :placeholder="isNotInter ? '请输入' : hussar_t({ key: 'common.placeholder', fallbackStr: '请输入' })"
            clearable
            :disabled="input_37Disabled"
            ref="input_37Ref"
            :type="input_37Type"
            v-show="!input_37Hidden"
            v-model="form_35FormData.newsType"
            class="input_37 jxd_ins_elInput lay-input default"
          />
          <!-- 按钮 -->
          <el-button
            tabindex=""
            :disabled="button_38Disabled"
            ref="button_38Ref"
            v-show="!button_38Hidden"
            class="button_38 jxd_ins_elButton lay-btn button_additional default"
            @click="button_38Click"
          >
            <i class="" />
            <span>{{ isNotInter ? '保存' : hussar_t({ key: 'common.save', fallbackStr: '保存'}) }}</span>
          </el-button>
          <!-- 按钮 -->
          <el-button
            tabindex=""
            :disabled="button_39Disabled"
            ref="button_39Ref"
            v-show="!button_39Hidden"
            class="button_39 jxd_ins_elButton lay-btn button_additional default"
            @click="button_39Click"
          >
            <i class="" />
            <span>{{ isNotInter ? '取消' : hussar_t({ key: 'common.cancel', fallbackStr: '取消'}) }}</span>
          </el-button>
          <!-- 隐藏域 -->
          <input
            type="hidden"
            v-model="form_35FormData.newsTypeId"
            class="hidden_40 jxd_ins_elHidden lay-hidden default"
          >
        </div>
      </el-dialog>
      <!-- 弹出层 -->
      <el-dialog
        ref="dialog_59Ref"
        @opened="dialog_59OpenedDialog"
        :visible.sync="dialog_59Show"
        :show-close="dialog_59ShowClose"
        :modal="dialog_59IsModal"
        :modal-append-to-body="true"
        :append-to-body="true"
        :close-on-click-modal="dialog_59IsClickClose"
        top="0"
        :class="{
          NewsNews_dialog_59: true,
          lcdp_axe: true,
          jxd_additional: true,
          NewsNews: true
        }"
        class="dialog_59 jxd_ins_elDialog default"
      >
        <div slot="title" class="dialog-header">
          <span>{{ dialog_59() }}</span>
        </div>
        <div class="dialog-body">
          <!-- 标签 -->
          <span
            :class="{ isFlex: !label_60Hidden }"
            id="NewsNewslabel_60"
            :disabled="label_60Disabled"
            @mouseover="selectStyle('label_60', 'NewsNewslabel_60')"
            v-show="!label_60Hidden"
            class="label_60 jxd_ins_format jxd-format-element default"
          >
            <span class="required">*</span>
            <el-tooltip
              :disabled="label_60tooltip"
              :open-delay="500"
              class="item"
              effect="dark"
              :visible-arrow="false"
              popper-class="el-prompt el-prompt-position el-format-tooltip"
            >
              <div slot="content" class="el-title">
                {{ label_60Data | label_60format(label_60that) }}
              </div>
              <span class="isShear">
                <span>{{ label_60Data | label_60format(label_60that) }}</span>
              </span>
            </el-tooltip>
          </span>
          <!-- 单行文本 -->
          <el-input
            style="display: flex"
            :placeholder="isNotInter ? '请输入' : hussar_t({ key: 'common.placeholder', fallbackStr: '请输入' })"
            clearable
            :disabled="input_61Disabled"
            ref="input_61Ref"
            :type="input_61Type"
            v-show="!input_61Hidden"
            v-model="form_42FormData.sourceName"
            class="input_61 jxd_ins_elInput lay-input default"
          />
          <!-- 标签 -->
          <span
            :class="{ isFlex: !label_62Hidden }"
            id="NewsNewslabel_62"
            :disabled="label_62Disabled"
            @mouseover="selectStyle('label_62', 'NewsNewslabel_62')"
            v-show="!label_62Hidden"
            class="label_62 jxd_ins_format jxd-format-element default"
          >
            <el-tooltip
              :disabled="label_62tooltip"
              :open-delay="500"
              class="item"
              effect="dark"
              :visible-arrow="false"
              popper-class="el-prompt el-prompt-position el-format-tooltip"
            >
              <div slot="content" class="el-title">
                {{ label_62Data | label_62format(label_62that) }}
              </div>
              <span class="isShear">
                <span>{{ label_62Data | label_62format(label_62that) }}</span>
              </span>
            </el-tooltip>
          </span>
          <!-- 单行文本 -->
          <el-input
            style="display: flex"
            :placeholder="isNotInter ? '请输入' : hussar_t({ key: 'common.placeholder', fallbackStr: '请输入' })"
            clearable
            :disabled="input_63Disabled"
            ref="input_63Ref"
            :type="input_63Type"
            v-show="!input_63Hidden"
            v-model="form_42FormData.sourceUrl"
            class="input_63 jxd_ins_elInput lay-input default"
          />
          <!-- 标签 -->
          <span
            :class="{ isFlex: !label_64Hidden }"
            id="NewsNewslabel_64"
            :disabled="label_64Disabled"
            @mouseover="selectStyle('label_64', 'NewsNewslabel_64')"
            v-show="!label_64Hidden"
            class="label_64 jxd_ins_format jxd-format-element default"
          >
            <el-tooltip
              :disabled="label_64tooltip"
              :open-delay="500"
              class="item"
              effect="dark"
              :visible-arrow="false"
              popper-class="el-prompt el-prompt-position el-format-tooltip"
            >
              <div slot="content" class="el-title">
                {{ label_64Data | label_64format(label_64that) }}
              </div>
              <span class="isShear">
                <span>{{ label_64Data | label_64format(label_64that) }}</span>
              </span>
            </el-tooltip>
          </span>
          <!-- 多行文本 -->
          <el-input
            type="textarea"
            class="jxd-textareaicon-item textarea_65 jxd_ins_elTextArea lay-textarea default"
            :placeholder="isNotInter ? '请输入' : hussar_t({ key: 'common.placeholder', fallbackStr: '请输入' })"
            :disabled="textarea_65Disabled"
            ref="textarea_65Ref"
            v-show="!textarea_65Hidden"
            v-model="form_42FormData.depict"
          />
          <!-- 单图片上传 -->
          <div
            :class="{ disabled: imgUpload_66Disabled }"
            ref="imgUpload_66Ref"
            :disabled="imgUpload_66Disabled"
            v-show="!imgUpload_66Hidden"
            class="imgUpload_66 jxd_ins_elSingleImgUpload lay-singleImg-upload default"
          >
            <div
              class="el-upload-list el-upload-list--picture-card"
              v-if="imgUpload_66AuthSrcData"
            >
              <div class="el-upload-list__item is-success">
                <blob-img
                  class="flex-img__image"
                  :src="imgUpload_66AuthSrcData"
                />
                <span v-if="!imgUpload_66Disabled">
                  <label class="el-upload-list__item-status-label"><i class="el-icon-upload-success el-icon-check" /></label>
                </span>
                <span class="el-upload-list__item-actions">
                  <span v-if="!imgUpload_66Disabled">
                    <span class="el-upload-list__item-delete"><i
                      class="el-icon-delete"
                      @click.stop="imgUpload_66HandleRemove()"
                    /></span>
                    <span class="el-upload-list__item-preview"><i
                      class="el-icon-zoom-in"
                      @click.stop="imgUpload_66HandlePreview()"
                    /></span>
                  </span>
                </span>
              </div>
            </div>
            <el-upload
              v-else
              class="jxd-upload-item"
              :http-request="imgUpload_66UploadMethod"
              :action="imgUpload_66UploadApi"
              :headers="Headers"
              :show-file-list="false"
              accept="image/jpeg,image/jpg,image/png"
              :on-success="imgUpload_66UploadSuccess"
              :before-upload="imgUpload_66BeforeUpload"
              :disabled="imgUpload_66Disabled"
            >
              <i class="jxd-uploader-icon el-icon-plus" />
            </el-upload>
            <input type="hidden" v-model="form_42FormData.sourceHead">
            <el-dialog
              class="jxd_ins_elDialog upload-img-dialog"
              :visible.sync="imgUpload_66DialogVisible"
              :append-to-body="true"
            >
              <blob-img
                class="flex-img__image"
                :src="imgUpload_66AuthSrcData"
              />
            </el-dialog>
          </div>
          <!-- 标签 -->
          <span
            :class="{ isFlex: !label_67Hidden }"
            id="NewsNewslabel_67"
            :disabled="label_67Disabled"
            @mouseover="selectStyle('label_67', 'NewsNewslabel_67')"
            v-show="!label_67Hidden"
            class="label_67 jxd_ins_format jxd-format-element default"
          >
            <el-tooltip
              :disabled="label_67tooltip"
              :open-delay="500"
              class="item"
              effect="dark"
              :visible-arrow="false"
              popper-class="el-prompt el-prompt-position el-format-tooltip"
            >
              <div slot="content" class="el-title">
                {{ label_67Data | label_67format(label_67that) }}
              </div>
              <span class="isShear">
                <span>{{ label_67Data | label_67format(label_67that) }}</span>
              </span>
            </el-tooltip>
          </span>
          <!-- 按钮 -->
          <el-button
            tabindex=""
            :disabled="button_68Disabled"
            ref="button_68Ref"
            v-show="!button_68Hidden"
            class="button_68 jxd_ins_elButton lay-btn button_additional default"
            @click="button_68Click"
          >
            <i class="" />
            <span>{{ isNotInter ? '保存' : hussar_t({ key: 'common.save', fallbackStr: '保存'}) }}</span>
          </el-button>
          <!-- 按钮 -->
          <el-button
            tabindex=""
            :disabled="button_69Disabled"
            ref="button_69Ref"
            v-show="!button_69Hidden"
            class="button_69 jxd_ins_elButton lay-btn button_additional default"
            @click="button_69Click"
          >
            <i class="" />
            <span>{{ isNotInter ? '取消' : hussar_t({ key: 'common.cancel', fallbackStr: '取消'}) }}</span>
          </el-button>
          <!-- 隐藏域 -->
          <input
            type="hidden"
            v-model="form_42FormData.newsSourceId"
            class="hidden_70 jxd_ins_elHidden lay-hidden default"
          >
        </div>
      </el-dialog>
    </div>
    <news-grid-detail ref="newsGridDetail" />
    <video-detail ref="videoDetail" />
    <rich-text-detail ref="richTextDetail" />
  </div>
</template>
<script>
import * as HussarRouter from '@/utils/HussarRouter';
import * as _ from 'lodash';
import * as dict from '../../api/common_model/dict';
import * as flowAuth from '@/api/bpm/flowAuth';
import * as sysEimNews from '../../api/news/syseimnews';
import * as sysEimNewsFromresource from '../../api/news/syseimnewsfromresource';
import * as sysEimNewsType from '../../api/news/syseimnewstype';
import { PREFIX } from '../../api/news/prefixCommon';
import { TabTooltipHiddenPublic } from '@/pages/index/utils/lowcode/tabTooltipUtil';
import { formatSelectStyle } from '@/pages/index/utils/lowcode/formatUtil';
import { getQueryConditionsResult } from '@/pages/index/utils/lowcode/queryConditionUtils';
import { uploadHeaders } from '@/pages/index/utils/lowcode/AttachmentUploadUtil';
import { validate, hussarRequest, BlobImg } from 'hussar-base';
/* @begin definitions # 页面局部定义 */
import { newsGridDetail, videoDetail, richTextDetail } from 'hussar-workstation-config';
import { Pagination } from 'hussar-common';
import { hussar_t } from 'hussar-i18n';
/* @end definitions */
export default {
  name: 'NewsNews',
  components: {
    BlobImg,
    newsGridDetail,
    videoDetail,
    richTextDetail,
    Pagination
  },
  props: {
    isNotInter: {
      type: Boolean,
      default: false,
    }
  },
  data() {
    return {
      sizes: [5, 10, 15, 20, 25, 30, 35],
      commonAppList: [],
      alreadyLoad: true, // 页面的alreadyLoad属性
      button_10Disabled: false, // 按钮的禁用属性
      button_10Hidden: false, // 按钮的隐藏属性
      button_11Disabled: false, // 按钮的禁用属性
      button_11Hidden: false, // 按钮的隐藏属性
      button_12Disabled: false, // 按钮的禁用属性
      button_12Hidden: false, // 按钮的隐藏属性
      button_13Disabled: false, // 按钮的禁用属性
      button_13Hidden: false, // 按钮的隐藏属性
      button_21Disabled: false, // 按钮的禁用属性
      button_21Hidden: false, // 按钮的隐藏属性
      button_22Disabled: false, // 按钮的禁用属性
      button_22Hidden: false, // 按钮的隐藏属性
      button_23Disabled: false, // 按钮的禁用属性
      button_23Hidden: false, // 按钮的隐藏属性
      button_24Disabled: false, // 按钮的禁用属性
      button_24Hidden: false, // 按钮的隐藏属性
      button_38Disabled: false, // 按钮的禁用属性
      button_38Hidden: false, // 按钮的隐藏属性
      button_39Disabled: false, // 按钮的禁用属性
      button_39Hidden: false, // 按钮的隐藏属性
      button_68Disabled: false, // 按钮的禁用属性
      button_68Hidden: false, // 按钮的隐藏属性
      button_69Disabled: false, // 按钮的禁用属性
      button_69Hidden: false, // 按钮的隐藏属性
      button_74Disabled: false, // 按钮的禁用属性
      button_74Hidden: false, // 按钮的隐藏属性
      button_75Disabled: false, // 按钮的禁用属性
      button_75Hidden: false, // 按钮的隐藏属性
      button_76Disabled: false, // 按钮的禁用属性
      button_76Hidden: false, // 按钮的隐藏属性
      button_77Disabled: false, // 按钮的禁用属性
      button_77Hidden: false, // 按钮的隐藏属性
      container_2Disabled: false, // 区域的禁用属性
      container_2Hidden: false, // 区域的隐藏属性
      container_14Disabled: false, // 区域的禁用属性
      container_14Hidden: false, // 区域的隐藏属性
      container_15Disabled: false, // 区域的禁用属性
      container_15Hidden: false, // 区域的隐藏属性
      container_18Disabled: false, // 区域的禁用属性
      container_18Hidden: false, // 区域的隐藏属性
      container_25Disabled: false, // 区域的禁用属性
      container_25Hidden: false, // 区域的隐藏属性
      container_71Disabled: false, // 区域的禁用属性
      container_71Hidden: false, // 区域的隐藏属性
      container_78Disabled: false, // 区域的禁用属性
      container_78Hidden: false, // 区域的隐藏属性
      dialog_34IsClickClose: false,
      dialog_34IsModal: true,
      dialog_34Show: false,
      dialog_34ShowClose: true,
      dialog_59IsClickClose: false,
      dialog_59IsModal: true,
      dialog_59Show: false,
      dialog_59ShowClose: true,
      form_35FormCheck: {
        newsType: true,
        newsTypeId: true
      }, // 表单验证属性
      form_35FormData: {
        newsType: '',
        newsTypeId: ''
      }, // 新闻类型表的data变量
      form_35FormDataOLD: {}, // 表单的验证所需变量
      form_42FormCheck: {
        newsSourceId: true,
        sourceName: true,
        sourceUrl: true,
        sourceHead: true,
        depict: true
      }, // 表单验证属性
      form_42FormData: {
        newsSourceId: '',
        sourceName: '',
        sourceUrl: '',
        sourceHead: '',
        depict: ''
      }, // 新闻来源表的data变量
      form_42FormDataOLD: {}, // 表单的验证所需变量
      httpApi: process.env.VUE_APP_HUSSAR_DEFAULT_API,
      imgUpload_66AuthSrcData: '',
      imgUpload_66Data: '', // 单图片上传的value变量
      imgUpload_66DialogVisible: false,
      imgUpload_66Disabled: false, // 单图片上传的禁用属性
      imgUpload_66FileName: '', // 单图片上传的fileName变量
      imgUpload_66Hidden: false, // 单图片上传的隐藏属性
      imgUpload_66UploadApi:
        process.env.VUE_APP_HUSSAR_DEFAULT_API +
        '/attachment/uploadfilewithdrag',
      input_5Data: '', // 单行文本的value变量
      input_5Disabled: false, // 单行文本的禁用属性
      input_5Hidden: false, // 单行文本的隐藏属性
      input_5Type: 'text', // 单行文本的type属性
      input_20Data: '', // 单行文本的value变量
      input_20Disabled: false, // 单行文本的禁用属性
      input_20Hidden: false, // 单行文本的隐藏属性
      input_20Type: 'text', // 单行文本的type属性
      input_37Disabled: false, // 单行文本的禁用属性
      input_37Hidden: false, // 单行文本的隐藏属性
      input_37Type: 'text', // 单行文本的type属性
      input_61Disabled: false, // 单行文本的禁用属性
      input_61Hidden: false, // 单行文本的隐藏属性
      input_61Type: 'text', // 单行文本的type属性
      input_63Disabled: false, // 单行文本的禁用属性
      input_63Hidden: false, // 单行文本的隐藏属性
      input_63Type: 'text', // 单行文本的type属性
      input_73Data: '', // 单行文本的value变量
      input_73Disabled: false, // 单行文本的禁用属性
      input_73Hidden: false, // 单行文本的隐藏属性
      input_73Type: 'text', // 单行文本的type属性
      isFirstCreate: true, // 页面的isFirstCreate属性
      label_4Data: '来源名称', // 标签的value变量
      label_4Disabled: false, // 标签的禁用属性
      label_4Hidden: false, // 标签的隐藏属性
      label_4that: this,
      label_4tooltip: false,
      label_19Data: '类型名称', // 标签的value变量
      label_19Disabled: false, // 标签的禁用属性
      label_19Hidden: false, // 标签的隐藏属性
      label_19that: this,
      label_19tooltip: false,
      label_36Data: '新闻类型', // 标签的value变量
      label_36Disabled: false, // 标签的禁用属性
      label_36Hidden: false, // 标签的隐藏属性
      label_36that: this,
      label_36tooltip: false,
      label_60Data: '来源名称', // 标签的value变量
      label_60Disabled: false, // 标签的禁用属性
      label_60Hidden: false, // 标签的隐藏属性
      label_60that: this,
      label_60tooltip: false,
      label_62Data: '链接地址', // 标签的value变量
      label_62Disabled: false, // 标签的禁用属性
      label_62Hidden: false, // 标签的隐藏属性
      label_62that: this,
      label_62tooltip: false,
      label_64Data: '简介', // 标签的value变量
      label_64Disabled: false, // 标签的禁用属性
      label_64Hidden: false, // 标签的隐藏属性
      label_64that: this,
      label_64tooltip: false,
      label_67Data: '头像', // 标签的value变量
      label_67Disabled: false, // 标签的禁用属性
      label_67Hidden: false, // 标签的隐藏属性
      label_67that: this,
      label_67tooltip: false,
      label_72Data: '主标题', // 标签的value变量
      label_72Disabled: false, // 标签的禁用属性
      label_72Hidden: false, // 标签的隐藏属性
      label_72that: this,
      label_72tooltip: false,
      tab_17Active: 'tab1',
      tab_17Disabled: false, // Tab页的禁用属性
      tab_17Hidden: false, // Tab页的隐藏属性
      tab_17Props: {
        tabList: [
          {
            slotName: 'tab1',
            tabName: '新闻资讯维护',
            isDefault: true,
            changedField: 'tabName',
            lazy: false,
            iconClassName: '',
            outLink: '',
            isActive: '1',
            url: '',
            isDisplay: false
          },
          {
            slotName: 'tab2',
            tabName: '新闻资讯来源',
            isDefault: false,
            changedField: 'tabName',
            lazy: false,
            iconClassName: '',
            outLink: '',
            isActive: '0',
            url: '',
            isDisplay: false
          },
          {
            slotName: 'tab3',
            tabName: '新闻资讯分类',
            isDefault: false,
            changedField: 'tabName',
            lazy: false,
            iconClassName: '',
            outLink: '',
            isActive: '0',
            url: '',
            isDisplay: false
          }
        ],
        hidden: false,
        scrollList: [
          {
            slotName: 'tab1',
            tabName: '新闻资讯维护',
            scrollHeight: '926px',
            scrollWidth: '1680px'
          },
          {
            slotName: 'tab2',
            tabName: '新闻资讯来源',
            scrollHeight: '926px',
            scrollWidth: '1680px'
          },
          {
            slotName: 'tab3',
            tabName: '新闻资讯分类',
            scrollHeight: '926px',
            scrollWidth: '1680px'
          }
        ],
        themeColor: '#CB001F',
        defaultTab: 'tab1',
        refresh: false,
        exegesis: '',
        defaultActiveTab: 'tab1',
        text: 'tab页',
        cloable: true
      },
      tab_17TabTooltipDisabled: { tab1: true, tab2: true, tab3: true },
      table_3Data: [], // 数据表格的value变量
      table_3Disabled: false, // 数据表格的禁用属性
      table_3Hidden: false,
      table_3Layout: 'total,prev,pager,next',
      table_3CurrentPage: 1,
      table_3UpdateKey: 0,
      table_3IsUserCustom: false,
      table_3CustomOptions: { customList: [] },
      table_3TableLoading: false,
      table_3Refresh: 0,
      table_3ListQuery: {
        current: 1,
        size: 5
      }, // 数据表格的pagination变量
      table_3PropsData: {
        showIndex: true,
        indexWidth: 60,
        fixOperaColumn: true,
        needOperation: false,
        needOperations: [
          {
            borderColor: '#2794F8',
            color: '#2794F8',
            bg: '#fff',
            eventName: 'needOperation1',
            label: '修改'
          },
          {
            borderColor: '#F77E5C',
            color: '#F77E5C',
            bg: '#fff',
            eventName: 'needOperation2',
            label: '删除'
          },
          {
            borderColor: '#E6A23C',
            color: '#E6A23C',
            bg: '#fff',
            eventName: 'needOperation3',
            label: '流程图'
          },
          {
            borderColor: '#2794F8',
            color: '#2794F8',
            bg: '#fff',
            eventName: 'needOperation4',
            label: '流程修改'
          },
          {
            borderColor: '#F77E5C',
            color: '#F77E5C',
            bg: '#fff',
            eventName: 'needOperation5',
            label: '流程删除'
          }
        ],
        needOperationAutoWidth: false,
        needOperationWidth: 390,
        needOperationFixed: false,
        showSelection: true
      },
      table_3InnerStyles: {},
      table_3ReturnData: [], // 表格动作返回值
      table_3TableDataChecked: [], // 数据表格的data变量
      table_3TableTotal: 0, // 数据表格的total变量
      table_26Data: [], // 数据表格的value变量
      table_26Disabled: false, // 数据表格的禁用属性
      table_26Hidden: false,
      table_26Layout: 'total,prev,pager,next',
      table_26CurrentPage: 1,
      table_26UpdateKey: 0,
      table_26IsUserCustom: false,
      table_26CustomOptions: { customList: [] },
      table_26TableLoading: false,
      table_26Refresh: 0,
      table_26ListQuery: {
        current: 1,
        size: 10
      }, // 数据表格的pagination变量
      table_26PropsData: {
        showIndex: true,
        indexWidth: 60,
        fixOperaColumn: true,
        needOperation: false,
        needOperations: [
          {
            borderColor: '#2794F8',
            color: '#2794F8',
            bg: '#fff',
            eventName: 'needOperation1',
            label: '修改'
          },
          {
            borderColor: '#F77E5C',
            color: '#F77E5C',
            bg: '#fff',
            eventName: 'needOperation2',
            label: '删除'
          },
          {
            borderColor: '#E6A23C',
            color: '#E6A23C',
            bg: '#fff',
            eventName: 'needOperation3',
            label: '流程图'
          },
          {
            borderColor: '#2794F8',
            color: '#2794F8',
            bg: '#fff',
            eventName: 'needOperation4',
            label: '流程修改'
          },
          {
            borderColor: '#F77E5C',
            color: '#F77E5C',
            bg: '#fff',
            eventName: 'needOperation5',
            label: '流程删除'
          }
        ],
        needOperationAutoWidth: false,
        needOperationWidth: 390,
        needOperationFixed: false,
        showSelection: true
      },
      table_26InnerStyles: {},
      table_26ReturnData: [], // 表格动作返回值
      table_26TableDataChecked: [], // 数据表格的data变量
      table_26TableTotal: 0, // 数据表格的total变量
      table_79Data: [], // 数据表格的value变量
      table_79Disabled: false, // 数据表格的禁用属性
      table_79Hidden: false,
      table_79Layout: 'total,prev,pager,next',
      table_79CurrentPage: 1,
      table_79UpdateKey: 0,
      table_79IsUserCustom: false,
      table_79CustomOptions: { customList: [] },
      table_79TableLoading: false,
      table_79Refresh: 0,
      table_79ListQuery: {
        current: 1,
        size: 5
      }, // 数据表格的pagination变量
      table_79PropsData: {
        showIndex: true,
        indexWidth: 60,
        fixOperaColumn: true,
        needOperation: false,
        needOperations: [
          {
            borderColor: '#2794F8',
            color: '#2794F8',
            bg: '#fff',
            eventName: 'needOperation1',
            label: '修改'
          },
          {
            borderColor: '#F77E5C',
            color: '#F77E5C',
            bg: '#fff',
            eventName: 'needOperation2',
            label: '删除'
          },
          {
            borderColor: '#E6A23C',
            color: '#E6A23C',
            bg: '#fff',
            eventName: 'needOperation3',
            label: '流程图'
          },
          {
            borderColor: '#2794F8',
            color: '#2794F8',
            bg: '#fff',
            eventName: 'needOperation4',
            label: '流程修改'
          },
          {
            borderColor: '#F77E5C',
            color: '#F77E5C',
            bg: '#fff',
            eventName: 'needOperation5',
            label: '流程删除'
          }
        ],
        needOperationAutoWidth: false,
        needOperationWidth: 390,
        needOperationFixed: false,
        showSelection: true
      },
      table_79InnerStyles: {},
      table_79ReturnData: [], // 表格动作返回值
      table_79TableDataChecked: [], // 数据表格的data变量
      table_79TableTotal: 0, // 数据表格的total变量
      textarea_65Disabled: false, // 多行文本的禁用属性
      textarea_65Hidden: false, // 多行文本的隐藏属性
      /* @begin data # 自定义数据属性 */
      /* @end data */
      newsTypeId: '',
      result: null
    };
  },
  computed: {
    /**
     * 单图片上传的取值
     */
    Headers() {
      const self = this;
      return uploadHeaders();
    },
    /**
     * Tab页的取值
     */
    url() {
      const self = this;
      return window.location.origin + '/#';
    },
    tableDataRequestFailLable() {
      return this.isNotInter ? '表格数据请求失败' : hussar_t({ key: 'vfg.TheRequestForTableDataIsFailed', fallbackStr: '表格数据请求失败' });
    },
    tableDataRequestErrorLable() {
      return this.isNotInter ? '表格数据请求异常' : hussar_t({ key: 'common.tabelRequestError', fallbackStr: '表格数据请求异常' });
    },
    dataDisplayRequestFailLabel() {
      return this.isNotInter ? '数据展示数据请求失败' : hussar_t({ key: 'vfg.DatadisplayFailed', fallbackStr: '数据展示数据请求失败' });
    },
    dataRquestErrorLabel() {
      return this.isNotInter ? '数据请求异常' : hussar_t({ key: 'vfg.dataRequestAbnormal', fallbackStr: '数据请求异常' });
    },
    formRequestFailLable() {
      return this.isNotInter ? '表单数据请求失败' : hussar_t({ key: 'common.formRequestFail', fallbackStr: '表单数据请求失败' });
    },
    chooseOneLable() {
      return this.isNotInter ? '请选中一条数据' : hussar_t({ key: 'vfg.PleaseSelectaPieceOfData', fallbackStr: '请选中一条数据' });
    },
    saveOperateLable() {
      return {
        SUCCESS: this.isNotInter ? '保存成功' : hussar_t({ key: 'common.saveSuccessful', fallbackStr: '保存成功' }),
        FAIL: this.isNotInter ? '保存失败' : hussar_t({ key: 'common.saveUnsSuccessful', fallbackStr: '保存失败' }),
        VALIDATE: this.isNotInter ? '校验失败' : hussar_t({ key: 'migration.verificationFailed', fallbackStr: '校验失败' }),
        CANCELDELETE: this.isNotInter ? '已取消删除' : hussar_t({ key: 'common.cancelDel', fallbackStr: '已取消删除' }),
        CHOOSEONE: this.isNotInter ? '请至少选择一条数据' : hussar_t({ key: 'common.selectOneRecord', fallbackStr: '请至少选择一条数据' }),
        UPLOADIMGSUCCESS: this.isNotInter ? '上传图片成功' : hussar_t({ key: 'common.imgUploadSuccess', fallbackStr: '上传图片成功' }),
        UPLOADFAIL: this.isNotInter ? '上传图片失败' : hussar_t({ key: 'common.imgUploadFail', fallbackStr: '上传图片失败' })
      };
    },
    requestFailLable() {
      return this.isNotInter ? '数据请求失败' : hussar_t({ key: 'license.dataFailed', fallbackStr: '数据请求失败' });
    },
    confirmDeleteIntro() {
      return {
        title: this.isNotInter ? '确定要删除吗?' : hussar_t({ key: 'common.confirmedToDelete', fallbackStr: '确定要删除吗?' }),
        intro: this.isNotInter ? '提示' : hussar_t({ key: 'common.notice', fallbackStr: '提示' }),
        confirmButtonText: this.isNotInter ? '确定' : hussar_t({ key: 'common.confirm', fallbackStr: '确定' }),
        cancelButtonText: this.isNotInter ? '取消' : hussar_t({ key: 'common.cancel', fallbackStr: '取消' })
      };
    },
    deleteMsgIntro() {
      return {
        SUCCESS: this.isNotInter ? '删除成功！' : hussar_t({ key: 'common.deleteSuccessful', fallbackStr: '删除成功！' }),
        FAIL: this.isNotInter ? '删除失败！' : hussar_t({ key: 'common.deleteUnSuccessful', fallbackStr: '删除失败！' })
      };
    }
    /* @begin computed # 自定义计算属性 */
    /* @end computed */
  },
  watch: {
    /**
     * 单图片上传的监听
     */
    'form_42FormData.sourceHead': {
      handler() {
        const self = this;
        if (!self.form_42FormData.sourceHead) {
          self.imgUpload_66FileName = '';
        }
      },
      deep: true
    }
    /* @begin watch # 自定义侦听器 */
    /* @end watch */
  },
  methods: {
    /**
     * 文本框输入搜索事件
     */
    searchNews: _.debounce(function () {
      this.button_74Click();
    }, 150),
    /**
     * 根据类型选择
     */
    getTypeNews(item, index) {
      this.newsTypeId = item.newsTypeId;
      // 调用接口获取数据
      this.button_74Click();
    },
    /**
     * 获取新闻类型
     */
    queryCommonAppList() {
      const self = this;
      self.table_26TableLoading = true;
      const sysEimNewsTypeObj = {
        ...self.table_26ListQuery,
        sysEimNewsTypenewsTypeFullLike: self.input_20Data
      };
      self.table_26UpdateKey++;
      const taskId = HussarRouter.query(self, 'taskId');
      sysEimNewsTypeObj.taskId = taskId;
      const importMethod =
        'hussarQuerysysEimNewsTypeCondition_1sysEimNewsTypeSort_1Page';
      sysEimNewsType[importMethod](sysEimNewsTypeObj)
        .then(async (res) => {
          const data = res.data;
          if ((res.code === 200 || res.code === 10000) && data) {
            this.commonAppList = res.data.data;
            this.commonAppList.unshift({
              newsTypeId: '',
              newsType: self.isNotInter ? '全部' : hussar_t({ key: 'todoList.allNode', fallbackStr: '全部' }),
              creator: null,
              creatorName: '',
              createTime: '',
              lastEditor: null,
              lastTime: '',
              delFlag: '',
              seq: null
            });
          } else {
            HussarRouter.showMsg(self, self.tableDataRequestFailLable, 'error');
            self.table_26TableLoading = false;
          }
        })
        .catch(function () {
          HussarRouter.showMsg(self, self.tableDataRequestErrorLable, 'error');
          self.table_26TableLoading = false;
        });
    },
    /**
     * 打开详情
     */
    getTreeItem(data, value, label) {
      const self = this;
      data.forEach((item) => {
        if (item.value == value) {
          if (label) {
            self.result = label + '-' + item.label;
          } else {
            self.result = item.label;
          }
        } else {
          if (item.childrenList) {
            if (label) {
              self.getTreeItem(
                item.childrenList,
                value,
                label + '-' + item.label
              );
            } else {
              self.getTreeItem(item.childrenList, value, item.label);
            }
          }
        }
      });
    },
    openNewsDetail(item) {
      const newsId = item.newsId;
      let path = '';
      switch (item.newsType) {
        // 普通稿件
        case 0:
          path = '/newsGrid/richTextDetailOpen';
          break;
        // 图片稿件
        case 1:
          path = '/newsGrid/newsGridDetailOpen';
          break;
        // 视频稿件
        case 2:
          path = '/newsGrid/videoDetailOpen';
          break;
      }
      const routeData = {
        path: `${PREFIX.pathName}` + path,
        query: {
          tablePageTitle: item.newsTitle,
          newsId
        }
      };
      HussarRouter.push(this, routeData, false);
    },
    TabTooltipHidden(key, tabRef, tabName) {
      const self = this;
      TabTooltipHiddenPublic(key, tabRef, tabName, self);
    },
    async form_35FormCheck1(value) {
      const self = this;
      if (value === null || value === undefined || !/[\S]+/.test(value)) {
        return { result: false, errorMsg: self.isNotInter ? '请输入新闻类型' : hussar_t({ key: 'common.newTypeInputMsg', fallbackStr: '请输入新闻类型' }), field: 'newsType' };
      }
      return { result: true, errorMsg: '', field: 'newsType' };
    },
    async form_42FormCheck1(value) {
      const self = this;
      if (value === null || value === undefined || !/[\S]+/.test(value)) {
        return {
          result: false,
          errorMsg: self.isNotInter ? '请输入来源名称' : hussar_t({ key: 'common.resourceNameMsg', fallbackStr: '请输入来源名称' }),
          field: 'sourceName'
        };
      }
      return { result: true, errorMsg: '', field: 'sourceName' };
    },
    /**
     * 数据字典替换
     */
    async table_79ReplaceData(convert) {
      const self = this;
      {
        let sysEimNewsTypeInValues0 = [];
        convert.forEach((v) => {
          if (v.typeId && v.typeId.toString().indexOf(',') > -1) {
            sysEimNewsTypeInValues0 = sysEimNewsTypeInValues0.concat(
              v.typeId
                .toString()
                .split(',')
                .filter(function (item) {
                  return sysEimNewsTypeInValues0.indexOf(item) < 0;
                })
            );
          } else {
            sysEimNewsTypeInValues0.push(v.typeId || '');
          }
        });
        const sysEimNewsTypeObj0 = {
          inValues: sysEimNewsTypeInValues0.join(',')
        };
        await sysEimNewsType
          .typeIdnewsTypeId(sysEimNewsTypeObj0)
          .then((res) => {
            const data = res.data;
            if ((res.code === 200 || res.code === 10000) && data) {
              if (data.data && data.data.length > 0) {
                convert.forEach((v) => {
                  const typeIdresult = [];
                  let fieldType = [];
                  if (v.typeId && v.typeId.toString().indexOf(',') > -1) {
                    fieldType = v.typeId.toString().split(',');
                    if (fieldType.length > 0) {
                      for (let j = 0; j < fieldType.length; j++) {
                        const item = data.data.find(
                          (item) => item.newsTypeId == fieldType[j]
                        );
                        if (item) {
                          typeIdresult.push(item.newsType);
                        } else {
                          typeIdresult.push(fieldType[j]);
                        }
                      }
                      self.$set(v, 'typeId', typeIdresult.join(','));
                    }
                  } else {
                    self.$set(v, 'typeId', v.typeId);
                    for (const index in data.data) {
                      if (data.data[index].newsTypeId == v.typeId) {
                        self.$set(v, 'typeId', data.data[index].newsType);
                        break;
                      }
                    }
                  }
                });
              }
              self.table_79Data = convert;
              self.table_79Data.forEach((item) => {
                if (item.coverImage != null && item.coverImage != '') {
                  item.urlimg = `/attachment/showPicture?image=${item.coverImage}`;
                }
              });
            } else {
              HussarRouter.showMsg(self, self.dataDisplayRequestFailLabel, 'error');
              self.table_79TableLoading = false;
            }
          })
          .catch(function () {
            HussarRouter.showMsg(self, self.dataRquestErrorLabel, 'error');
            self.table_79TableLoading = false;
          });
      }
      {
        const dictObj1 = {
          typeName: 'yes_no'
        };
        self.result = null;
        await dict
          .GET_LEVEL_DICT_BY_TYPE(dictObj1)
          .then((res) => {
            if (res.code === 200 || res.code === 10000) {
              convert.forEach((v) => {
                self.$set(v, 'top', v.top);
                if (res.data) {
                  if (v.top && v.top.toString().indexOf(',') > -1) {
                    const topResult = [];
                    v.top
                      .toString()
                      .split(',')
                      .forEach((item) => {
                        self.getTreeItem(res.data, item);
                        if (self.result) {
                          topResult.push(self.result);
                          self.result = null;
                        } else {
                          topResult.push(item);
                        }
                      });
                    if (topResult.length > 0) {
                      self.$set(v, 'top', topResult.join(','));
                    }
                  } else {
                    self.result = null;
                    self.getTreeItem(res.data, v.top);
                    if (!self.result) {
                      self.result = v.top;
                    }
                    self.$set(v, 'top', self.result);
                  }
                }
              });
              self.table_79Data = convert;
              self.table_79TableLoading = false;
            } else {
              HussarRouter.showMsg(self, self.dataDisplayRequestFailLabel, 'error');
              self.table_79TableLoading = false;
            }
          })
          .catch(function () {
            HussarRouter.showMsg(self, self.dataRquestErrorLabel, 'error');
            self.table_79TableLoading = false;
          });
      }
    },
    /**
     * 按钮的点击事件
     */
    button_10Click() {
      const self = this;
      // 数据表格查询
      self.$nextTick(() => {
        self.table_3CurrentPage = 1;
        if (self.table_3ListQuery) {
          self.table_3ListQuery.current = 1;
        }
      });
      self.$nextTick(() => {
        self.table_3TableLoad(() => {
          // 此处生成了空方法体
        });
      });
    },
    /**
     * 按钮的点击事件
     */
    button_11Click() {
      const self = this;
      // 打开或关闭弹出层
      self.dialog_59Show = !self.dialog_59Show;
      // 清除值
      self.imgUpload_66Url = '';
      self.imgUpload_66AuthSrcData = '';
      self.form_42FormData.sourceHead = '';
      self.form_42FormData.sourceUrl = '';
      self.form_42FormData.depict = '';
      self.form_42FormData.sourceName = '';
      self.form_42FormData.newsSourceId = '';
    },
    /**
     * 按钮的点击事件
     */
    button_12Click() {
      const self = this;
      {
        // 'updateTable'方法的块级作用域
        // 数据表格修改
        // 拿到选中的数据
        const fromData = self.table_3TableDataChecked;
        // 如果选中数据存在
        if (fromData.length === 1) {
          self.form_42FormData.sourceName = fromData[0].sourceName;
          self.form_42FormData.sourceUrl = fromData[0].sourceUrl;
          self.form_42FormData.newsSourceId = fromData[0].newsSourceId;
          self.form_42FormData.sourceHead = fromData[0].sourceHead;
          self.imgUpload_66AuthSrcData =
            `/attachment/showPicture?image=` + fromData[0].sourceHead;
          self.form_42FormData.depict = fromData[0].depict;
          // 打开或关闭弹出层
          self.dialog_59Show = !self.dialog_59Show;
        } else {
          HussarRouter.showMsg(self, self.chooseOneLable, 'warning');
        }
      }
    },
    /**
     * 按钮的点击事件
     */
    button_13Click() {
      const self = this;
      // 数据表格删除
      // 拿到选中的数据
      const val = self.table_3TableDataChecked;
      // 如果选中数据存在
      if (val.length > 0) {
        const deleteRowIds = [];
        // 将选中数据遍历
        val.forEach((item) => {
          deleteRowIds.push(item.newsSourceId);
        });
        const tableFlagDelete = {
          ids: deleteRowIds.join(',')
        };
        let success = false;
        self
          .$confirm(self.confirmDeleteIntro.title, self.confirmDeleteIntro.intro, {
            confirmButtonText: self.confirmDeleteIntro.confirmButtonText,
            cancelButtonText: self.confirmDeleteIntro.cancelButtonText,
            type: 'warning'
          })
          .then(() => {
            const loading = self.$loading({
              lock: true,
              text: 'Loading',
              spinner: 'el-icon-loading',
              background: 'rgba(0, 0, 0, 0.7)'
            });
            sysEimNewsFromresource
              .flagDelete(tableFlagDelete)
              .then((res) => {
                success = res.success;
                if (success) {
                  HussarRouter.showMsg(self, self.deleteMsgIntro.SUCCESS, 'success', false);
                  if (
                    self.table_3ListQuery &&
                    Math.ceil(
                      (self.table_3TableTotal -
                        self.table_3TableDataChecked.length) /
                        self.table_3ListQuery.size
                    ) < self.table_3ListQuery.current
                  ) {
                    self.table_3ListQuery.current = Math.ceil(
                      (self.table_3TableTotal -
                        self.table_3TableDataChecked.length) /
                        self.table_3ListQuery.size
                    );
                  }
                  self.table_3TableLoad();
                } else {
                  HussarRouter.showMsg(
                    self,
                    res.msg || self.deleteMsgIntro.FAIL,
                    'error',
                    false
                  );
                }
                loading.close();
              })
              .catch(function () {
                HussarRouter.showMsg(self, self.tableDataRequestErrorLable, 'error', false);
                loading.close();
              });
          })
          .catch(() => {
          });
      } else {
        HussarRouter.showMsg(self, self.saveOperateLable.CHOOSEONE, 'warning', false);
      }
    },
    /**
     * 按钮的点击事件
     */
    button_21Click() {
      const self = this;
      // 数据表格查询
      self.$nextTick(() => {
        self.table_26CurrentPage = 1;
        if (self.table_26ListQuery) {
          self.table_26ListQuery.current = 1;
        }
      });
      self.$nextTick(() => {
        self.table_26TableLoad(() => {
          // 此处生成了空方法体
        });
      });
    },
    /**
     * 按钮的点击事件
     */
    button_22Click() {
      const self = this;
      // 打开或关闭弹出层
      self.dialog_34Show = !self.dialog_34Show;
      // 清除值
      self.form_35FormData.newsTypeId = '';
      self.form_35FormData.newsType = '';
    },
    /**
     * 按钮的点击事件
     */
    button_23Click() {
      const self = this;
      {
        // 'updateTable'方法的块级作用域
        // 数据表格修改
        // 拿到选中的数据
        const fromData = self.table_26TableDataChecked;
        // 如果选中数据存在
        if (fromData.length === 1) {
          self.form_35FormData.newsType = fromData[0].newsType;
          self.form_35FormData.newsTypeId = fromData[0].newsTypeId;
          // 打开或关闭弹出层
          self.dialog_34Show = !self.dialog_34Show;
        } else {
          HussarRouter.showMsg(self, self.chooseOneLable, 'warning');
        }
      }
    },
    /**
     * 按钮的点击事件
     */
    button_24Click() {
      const self = this;
      // 数据表格删除
      // 拿到选中的数据
      const val = self.table_26TableDataChecked;
      // 如果选中数据存在
      if (val.length > 0) {
        const deleteRowIds = [];
        // 将选中数据遍历
        val.forEach((item) => {
          deleteRowIds.push(item.newsTypeId);
        });
        const tableFlagDelete = {
          ids: deleteRowIds.join(',')
        };
        let success = false;
        self
          .$confirm(self.confirmDeleteIntro.title, self.confirmDeleteIntro.intro, {
            confirmButtonText: self.confirmDeleteIntro.confirmButtonText,
            cancelButtonText: self.confirmDeleteIntro.cancelButtonText,
            type: 'warning'
          })
          .then(() => {
            const loading = self.$loading({
              lock: true,
              text: 'Loading',
              spinner: 'el-icon-loading',
              background: 'rgba(0, 0, 0, 0.7)'
            });
            sysEimNewsType
              .flagDelete(tableFlagDelete)
              .then((res) => {
                success = res.success;
                if (success) {
                  HussarRouter.showMsg(self, self.deleteMsgIntro.SUCCESS, 'success', false);
                  if (
                    self.table_26ListQuery &&
                    Math.ceil(
                      (self.table_26TableTotal -
                        self.table_26TableDataChecked.length) /
                        self.table_26ListQuery.size
                    ) < self.table_26ListQuery.current
                  ) {
                    self.table_26ListQuery.current = Math.ceil(
                      (self.table_26TableTotal -
                        self.table_26TableDataChecked.length) /
                        self.table_26ListQuery.size
                    );
                  }
                  self.table_26TableLoad();
                } else {
                  HussarRouter.showMsg(
                    self,
                    res.msg || self.deleteMsgIntro.FAIL,
                    'error',
                    false
                  );
                }
                loading.close();
              })
              .catch(function () {
                HussarRouter.showMsg(self, self.tableDataRequestErrorLable, 'error', false);
                loading.close();
              });
          })
          .catch(() => {
          });
      } else {
        HussarRouter.showMsg(self, self.saveOperateLable.CHOOSEONE, 'warning', false);
      }
    },
    /**
     * 按钮的点击事件
     */
    button_38Click() {
      const self = this;
      // 保存表单
      if (self.form_35_FORM_VERIFY && self.form_35FormVerify) {
        self
          .form_35_FORM_VERIFY()
          .then((checkResult) => {
            let isPassCheck = true;
            checkResult.forEach((result) => {
              self.form_35FormVerify(
                result.field,
                result.result,
                result.errorMsg
              );
              if (!result.result) {
                isPassCheck = false;
              }
            });
            if (!isPassCheck) {
              return;
            }
            const taskId = HussarRouter.query(self, 'taskId');
            self.form_35FormData.bpmId = taskId;
            const loading = self.$loading({
              lock: true,
              text: 'Loading',
              spinner: 'el-icon-loading',
              background: 'rgba(0, 0, 0, 0.7)'
            });
            sysEimNewsType
              .insertOrUpdate(self.form_35FormData)
              .then((res) => {
                if (res.code === 200 || res.code === 10000) {
                  self.form_35FormLoad(() => {
                    // 此处生成了空方法体
                  }, res.data);
                  HussarRouter.showMsg(self, self.saveOperateLable.SUCCESS, 'success');
                  {
                    // 'render_router'方法的块级作用域
                    const pathObj = {
                      path: ``,
                      query: {
                        refresh: true
                      }
                    };
                    HussarRouter.returnPage(self, pathObj, 2, false);
                  }
                  // 打开或关闭弹出层
                  self.dialog_34Show = !self.dialog_34Show;
                  // 数据表格查询
                  self.$nextTick(() => {
                    self.table_26CurrentPage = 1;
                    if (self.table_26ListQuery) {
                      self.table_26ListQuery.current = 1;
                    }
                  });
                  self.$nextTick(() => {
                    self.table_26TableLoad(() => {
                      // 此处生成了空方法体
                    });
                  });
                } else {
                  HussarRouter.showMsg(self, self.saveOperateLable.FAIL, 'error');
                }
                loading.close();
              })
              .catch((res) => {
                HussarRouter.showMsg(self, self.requestFailLable, 'error');
                loading.close();
              });
          })
          .catch((err) => {
            self.$message.error(err.errorMsg || self.saveOperateLable.VALIDATE);
          });
      } else {
        console.warn('未配置表单验证规则！');
        const taskId = HussarRouter.query(self, 'taskId');
        self.form_35FormData.bpmId = taskId;
        const loading = self.$loading({
          lock: true,
          text: 'Loading',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
        });
        sysEimNewsType
          .insertOrUpdate(self.form_35FormData)
          .then((res) => {
            if (res.code === 200 || res.code === 10000) {
              self.form_35FormLoad(() => {
                // 此处生成了空方法体
              }, res.data);
              HussarRouter.showMsg(self, self.saveOperateLable.SUCCESS, 'success');
              {
                // 'render_router'方法的块级作用域
                const pathObj = {
                  path: ``,
                  query: {
                    refresh: true
                  }
                };
                HussarRouter.returnPage(self, pathObj, 2, false);
              }
              // 打开或关闭弹出层
              self.dialog_34Show = !self.dialog_34Show;
              // 数据表格查询
              self.$nextTick(() => {
                self.table_26CurrentPage = 1;
                if (self.table_26ListQuery) {
                  self.table_26ListQuery.current = 1;
                }
              });
              self.$nextTick(() => {
                self.table_26TableLoad(() => {
                  // 此处生成了空方法体
                });
              });
            } else {
              HussarRouter.showMsg(self, self.saveOperateLable.FAIL, 'error');
            }
            loading.close();
          })
          .catch((res) => {
            HussarRouter.showMsg(self, self.requestFailLable, 'error');
            loading.close();
          });
      }
    },
    /**
     * 按钮的点击事件
     */
    button_39Click() {
      const self = this;
      // 打开或关闭弹出层
      self.dialog_34Show = !self.dialog_34Show;
    },
    /**
     * 按钮的点击事件
     */
    button_68Click() {
      const self = this;
      // 保存表单
      if (self.form_42_FORM_VERIFY && self.form_42FormVerify) {
        self
          .form_42_FORM_VERIFY()
          .then((checkResult) => {
            let isPassCheck = true;
            checkResult.forEach((result) => {
              self.form_42FormVerify(
                result.field,
                result.result,
                result.errorMsg
              );
              if (!result.result) {
                isPassCheck = false;
              }
            });
            if (!isPassCheck) {
              return;
            }
            const taskId = HussarRouter.query(self, 'taskId');
            self.form_42FormData.bpmId = taskId;
            const loading = self.$loading({
              lock: true,
              text: 'Loading',
              spinner: 'el-icon-loading',
              background: 'rgba(0, 0, 0, 0.7)'
            });
            sysEimNewsFromresource
              .insertOrUpdate(self.form_42FormData)
              .then((res) => {
                if (res.code === 200 || res.code === 10000) {
                  self.form_42FormLoad(() => {
                    // 此处生成了空方法体
                  }, res.data);
                  HussarRouter.showMsg(self, self.saveOperateLable.SUCCESS, 'success');
                  {
                    // 'render_router'方法的块级作用域
                    const pathObj = {
                      path: ``,
                      query: {
                        refresh: true
                      }
                    };
                    HussarRouter.returnPage(self, pathObj, 2, false);
                  }
                  // 打开或关闭弹出层
                  self.dialog_59Show = !self.dialog_59Show;
                  // 数据表格查询
                  self.$nextTick(() => {
                    self.table_3CurrentPage = 1;
                    if (self.table_3ListQuery) {
                      self.table_3ListQuery.current = 1;
                    }
                  });
                  self.$nextTick(() => {
                    self.table_3TableLoad(() => {
                      // 此处生成了空方法体
                    });
                  });
                } else {
                  HussarRouter.showMsg(self, self.saveOperateLable.FAIL, 'error');
                }
                loading.close();
              })
              .catch((res) => {
                HussarRouter.showMsg(self, self.requestFailLable, 'error');
                loading.close();
              });
          })
          .catch((err) => {
            self.$message.error(err.errorMsg || self.saveOperateLable.VALIDATE);
          });
      } else {
        console.warn('未配置表单验证规则！');
        const taskId = HussarRouter.query(self, 'taskId');
        self.form_42FormData.bpmId = taskId;
        const loading = self.$loading({
          lock: true,
          text: 'Loading',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
        });
        sysEimNewsFromresource
          .insertOrUpdate(self.form_42FormData)
          .then((res) => {
            if (res.code === 200 || res.code === 10000) {
              self.form_42FormLoad(() => {
                // 此处生成了空方法体
              }, res.data);
              HussarRouter.showMsg(self, self.saveOperateLable.SUCCESS, 'success');
              {
                // 'render_router'方法的块级作用域
                const pathObj = {
                  path: ``,
                  query: {
                    refresh: true
                  }
                };
                HussarRouter.returnPage(self, pathObj, 2, false);
              }
              // 打开或关闭弹出层
              self.dialog_59Show = !self.dialog_59Show;
              // 数据表格查询
              self.$nextTick(() => {
                self.table_3CurrentPage = 1;
                if (self.table_3ListQuery) {
                  self.table_3ListQuery.current = 1;
                }
              });
              self.$nextTick(() => {
                self.table_3TableLoad(() => {
                  // 此处生成了空方法体
                });
              });
            } else {
              HussarRouter.showMsg(self, self.saveOperateLable.FAIL, 'error');
            }
            loading.close();
          })
          .catch((res) => {
            HussarRouter.showMsg(self, self.requestFailLable, 'error');
            loading.close();
          });
      }
    },
    /**
     * 按钮的点击事件
     */
    button_69Click() {
      const self = this;
      // 打开或关闭弹出层
      self.dialog_59Show = !self.dialog_59Show;
      // 清除值
      self.imgUpload_66Url = '';
      self.imgUpload_66AuthSrcData = '';
      self.form_42FormData.sourceHead = '';
      self.form_42FormData.sourceUrl = '';
      self.form_42FormData.depict = '';
      self.form_42FormData.sourceName = '';
      self.form_42FormData.newsSourceId = '';
    },
    /**
     * 按钮的点击事件
     */
    button_74Click() {
      const self = this;
      // 数据表格查询
      self.$nextTick(() => {
        self.table_79CurrentPage = 1;
        if (self.table_79ListQuery) {
          self.table_79ListQuery.current = 1;
        }
      });
      self.$nextTick(() => {
        self.table_79TableLoad(() => {
          // 此处生成了空方法体
        });
      });
    },
    /**
     * 按钮的点击事件
     */
    button_75Click() {
      const self = this;
      {
        // 'addForm'方法的块级作用域
        // 新增表单
        const pathObj = {
          path: `${PREFIX.pathName}/news/addNews`,
          query: {
            notCached: true
          }
        };
        HussarRouter.push(self, pathObj, false);
      }
    },
    /**
     * 按钮的点击事件
     */
    button_76Click() {
      const self = this;
      {
        // 'updateTable'方法的块级作用域
        // 数据表格修改
        // 拿到选中的数据
        const val = self.table_79TableDataChecked;
        // 如果选中数据存在
        if (val.length === 1) {
          const updateRowId = val[0].newsId;
          const pathObj = {
            path: `${PREFIX.pathName}/news/addNews`,
            query: {
              businessId: updateRowId,
              tablePageTitle: self.isNotInter ? '新闻资讯' : hussar_t({ key: 'newsList.news', fallbackStr: '新闻资讯' }),
              notCached: true
            }
          };
          HussarRouter.push(self, pathObj, false);
        } else {
          HussarRouter.showMsg(self, self.chooseOneLable, 'warning');
        }
      }
    },
    /**
     * 按钮的点击事件
     */
    button_77Click() {
      const self = this;
      // 数据表格删除
      // 拿到选中的数据
      const val = self.table_79TableDataChecked;
      // 如果选中数据存在
      if (val.length > 0) {
        const deleteRowIds = [];
        // 将选中数据遍历
        val.forEach((item) => {
          deleteRowIds.push(item.newsId);
        });
        const tableFlagDelete = {
          ids: deleteRowIds.join(',')
        };
        let success = false;
        self
          .$confirm(self.confirmDeleteIntro.title, self.confirmDeleteIntro.intro, {
            confirmButtonText: self.confirmDeleteIntro.confirmButtonText,
            cancelButtonText: self.confirmDeleteIntro.cancelButtonText,
            type: 'warning'
          })
          .then(() => {
            const loading = self.$loading({
              lock: true,
              text: 'Loading',
              spinner: 'el-icon-loading',
              background: 'rgba(0, 0, 0, 0.7)'
            });
            sysEimNews
              .flagDelete(tableFlagDelete)
              .then((res) => {
                success = res.success;
                if (success) {
                  HussarRouter.showMsg(self, self.deleteMsgIntro.SUCCESS, 'success', false);
                  if (
                    self.table_79ListQuery &&
                    Math.ceil(
                      (self.table_79TableTotal -
                        self.table_79TableDataChecked.length) /
                        self.table_79ListQuery.size
                    ) < self.table_79ListQuery.current
                  ) {
                    self.table_79ListQuery.current = Math.ceil(
                      (self.table_79TableTotal -
                        self.table_79TableDataChecked.length) /
                        self.table_79ListQuery.size
                    );
                  }
                  self.table_79TableLoad();
                } else {
                  HussarRouter.showMsg(
                    self,
                    res.msg || self.deleteMsgIntro.FAIL,
                    'error',
                    false
                  );
                }
                loading.close();
              })
              .catch(function () {
                HussarRouter.showMsg(self, self.tableDataRequestErrorLable, 'error', false);
                loading.close();
              });
          })
          .catch(() => {
          });
      } else {
        HussarRouter.showMsg(self, self.saveOperateLable.CHOOSEONE, 'warning', false);
      }
    },
    dialog_34() {
      const self = this;
      const title = self.isNotInter ? '标题' : hussar_t({ key: 'scheduleComponent.title', fallbackStr: '标题' });
      return title;
    },
    dialog_34OpenedDialog() {
      const self = this;
      if (0 + 0 > document.body.clientHeight && self.$refs.dialog_34Ref) {
        self.$refs.dialog_34Ref.$el.style.top = 'unset';
      }
    },
    dialog_59() {
      const self = this;
      const title = self.isNotInter ? '新闻资讯来源' : hussar_t({ key: 'newsList.newsResource', fallbackStr: '新闻资讯来源' });
      return title;
    },
    dialog_59OpenedDialog() {
      const self = this;
      if (0 + 0 > document.body.clientHeight && self.$refs.dialog_59Ref) {
        self.$refs.dialog_59Ref.$el.style.top = 'unset';
      }
    },
    /**
     * 表单加载
     */
    form_35FormLoad(callback, formId) {
      const self = this;
      // 路由id
      const routerId = formId || HussarRouter.query(self, 'businessId');
      const data = {
        id: routerId
      };
      if (self.form_35FormDataOLD !== undefined) {
        self.form_35FormDataOLD = _.cloneDeep(self.form_35FormData);
      }
      if (routerId && routerId !== '') {
        let convert = [];
        sysEimNewsType
          .formQuery(data)
          .then(async (res) => {
            if ((res.code === 200 || res.code === 10000) && res.data) {
              convert = res.data;
              self.form_35FormData = convert;
              if (self.form_35FormDataOLD !== undefined) {
                self.form_35FormDataOLD = _.cloneDeep(self.form_35FormData);
              }
              if (callback && typeof callback === 'function') {
                callback();
              }
            } else {
              HussarRouter.showMsg(self, self.formRequestFailLable, 'error');
            }
          })
          .catch(function () {
            HussarRouter.showMsg(self, self.isNotInter ? '表单数据请求异常' : hussar_t({ key: 'common.formRequestError', fallbackStr: '表单数据请求异常' }), 'error');
          });
      } else {
        if (callback && typeof callback === 'function') {
          callback();
        }
      }
    },
    /**
     * 新闻类型表的表单验证
     */
    form_35FormVerify(field, result, errorMsg) {
      const self = this;
      if (field === 'newsType') {
        // null
        if (result === false) {
          // null
          {
            // 'ErrorCheck'方法的块级作用域
            //
            const styleId = 'NewsNews_input_37';
            const css = '.NewsNews .input_37:after{content:"' + errorMsg + '"}';
            this.$refs.input_37Ref.$el.classList.add('checkBad');
            // 创建css链接
            validate.createLink(css, styleId);
          }
        }
        if (result === true) {
          // null
          {
            // 'SuccessCheck'方法的块级作用域
            //
            const styleId = 'NewsNews_input_37';
            this.$refs.input_37Ref.$el.classList.remove('checkBad');
            // 取消css链接
            validate.removeLink(styleId);
          }
        }
      }
    },
    form_35_FORM_VERIFY(name) {
      const self = this;
      const returnArray = [];
      if (
        !self.input_37Hidden &&
        !self.input_37Disabled &&
        self.form_35FormCheck.newsType &&
        (name === undefined || name === 'newsType')
      ) {
        returnArray.push(self.form_35FormCheck1(self.form_35FormData.newsType));
      }
      return Promise.all(returnArray);
    },
    /**
     * 表单加载
     */
    form_42FormLoad(callback, formId) {
      const self = this;
      // 路由id
      const routerId = formId || HussarRouter.query(self, 'businessId');
      const data = {
        id: routerId
      };
      if (self.form_42FormDataOLD !== undefined) {
        self.form_42FormDataOLD = _.cloneDeep(self.form_42FormData);
      }
      if (routerId && routerId !== '') {
        let convert = [];
        sysEimNewsFromresource
          .formQuery(data)
          .then(async (res) => {
            if ((res.code === 200 || res.code === 10000) && res.data) {
              convert = res.data;
              self.form_42FormData = convert;
              if (self.form_42FormDataOLD !== undefined) {
                self.form_42FormDataOLD = _.cloneDeep(self.form_42FormData);
              }
              if (callback && typeof callback === 'function') {
                callback();
              }
            } else {
              HussarRouter.showMsg(self, self.formRequestFailLable, 'error');
            }
          })
          .catch(function () {
            HussarRouter.showMsg(self, self.isNotInter ? '表单数据请求异常' : hussar_t({ key: 'common.formRequestError', fallbackStr: '表单数据请求异常' }), 'error');
          });
      } else {
        if (callback && typeof callback === 'function') {
          callback();
        }
      }
    },
    /**
     * 新闻来源表的表单验证
     */
    form_42FormVerify(field, result, errorMsg) {
      const self = this;
      if (field === 'sourceName') {
        // null
        if (result === false) {
          // null
          {
            // 'ErrorCheck'方法的块级作用域
            //
            const styleId = 'NewsNews_input_61';
            const css = '.NewsNews .input_61:after{content:"' + errorMsg + '"}';
            this.$refs.input_61Ref.$el.classList.add('checkBad');
            // 创建css链接
            validate.createLink(css, styleId);
          }
        }
        if (result === true) {
          // null
          {
            // 'SuccessCheck'方法的块级作用域
            //
            const styleId = 'NewsNews_input_61';
            this.$refs.input_61Ref.$el.classList.remove('checkBad');
            // 取消css链接
            validate.removeLink(styleId);
          }
        }
      }
    },
    form_42_FORM_VERIFY(name) {
      const self = this;
      const returnArray = [];
      if (
        !self.input_61Hidden &&
        !self.input_61Disabled &&
        self.form_42FormCheck.sourceName &&
        (name === undefined || name === 'sourceName')
      ) {
        returnArray.push(
          self.form_42FormCheck1(self.form_42FormData.sourceName)
        );
      }
      return Promise.all(returnArray);
    },
    /**
     * 页面的页面激活事件
     */
    hussar_0Activated() {
      const self = this;
      // 数据表格查询
      self.$nextTick(() => {
        self.table_3CurrentPage = 1;
        if (self.table_3ListQuery) {
          self.table_3ListQuery.current = 1;
        }
      });
      self.$nextTick(() => {
        self.table_3TableLoad(() => {
          // 数据表格查询
          self.$nextTick(() => {
            self.table_26CurrentPage = 1;
            if (self.table_26ListQuery) {
              self.table_26ListQuery.current = 1;
            }
          });
          self.$nextTick(() => {
            self.table_26TableLoad(() => {
              // 数据表格查询
              self.$nextTick(() => {
                self.table_79CurrentPage = 1;
                if (self.table_79ListQuery) {
                  self.table_79ListQuery.current = 1;
                }
              });
              self.$nextTick(() => {
                self.table_79TableLoad(() => {
                  // 表单查询
                  self.form_35FormLoad(() => {
                    // 表单查询
                    self.form_42FormLoad(() => {
                      // 此处生成了空方法体
                    });
                  });
                });
              });
            });
          });
        });
      });
    },
    /**
     * 页面的页面加载完成事件
     */
    hussar_0Onload() {
      const self = this;
      // 数据表格查询
      self.$nextTick(() => {
        self.table_3CurrentPage = 1;
        if (self.table_3ListQuery) {
          self.table_3ListQuery.current = 1;
        }
      });
      self.$nextTick(() => {
        self.table_79TableLoad(() => {
          // 表单查询
          self.form_35FormLoad(() => {
            // 表单查询
            self.form_42FormLoad(() => {
              // 此处生成了空方法体
            });
          });
        });
      });
    },
    /**
     * 页面状态方法
     */
    hussar_0PageAllStateMe() {
      const self = this;
      if (self.hussar_0PageCommonStateMe) {
        self.hussar_0PageCommonStateMe();
      }
      if (self.hussar_0BpmStateHandler) {
        self.hussar_0BpmStateHandler();
      }
    },
    /**
     * 工作流表单权限方法
     */
    hussar_0PageRenderAllState(callBack) {
      const self = this;
      const failButContinue = true;
      flowAuth
        .getOnlineConfig()
        .then((res) => {
          if (res && res.msg === 'true') {
            // 权限查询条件
            if (
              self.$options.name &&
              HussarRouter.query(self, 'processDefinitionKey')
            ) {
              const condition = {
                formName: self.$options.name,
                processKey: HussarRouter.query(self, 'processDefinitionKey'),
                formType: HussarRouter.query(self, 'doneListIdentification'),
                taskDefinitionKey: HussarRouter.query(self, 'taskDefinitionKey')
              };
              if (HussarRouter.query(self, 'doneListIdentification') === 3) {
                // 此处生成了空方法体
              }
              // 获取该工作流相应的表单权限配置
              if (flowAuth.getAllAuthConfigs) {
                flowAuth.getAllAuthConfigs(condition).then((res) => {
                  if (res && res.data && res.data.length > 0) {
                    // 循环权限配置，查到符合当前流程节点的权限
                    res.data.forEach((auth) => {
                      if (
                        auth.taskDefinitionKey ===
                        HussarRouter.query(self, 'taskDefinitionKey')
                      ) {
                        // 获取禁用组件
                        if (auth.insDisabled) {
                          const insDisabled = JSON.parse(auth.insDisabled);
                          if (insDisabled && insDisabled.length > 0) {
                            insDisabled.forEach((ins) => {
                              const curIns = `${ins}Disabled`;
                              self[curIns] = true;
                            });
                          }
                        }
                        // 获取隐藏组件
                        if (auth.insHidden) {
                          const insHidden = JSON.parse(auth.insHidden);
                          if (insHidden && insHidden.length > 0) {
                            insHidden.forEach((ins) => {
                              const curIns = `${ins}Hidden`;
                              self[curIns] = true;
                            });
                          }
                        }
                        // 获取无需校验组件
                        if (auth.insNotCheck) {
                          const insNotCheck = JSON.parse(auth.insNotCheck);
                          if (insNotCheck && insNotCheck.length > 0) {
                            const formCheckParam = JSON.parse(
                              auth.formCheckParam
                            );
                            insNotCheck.forEach((ins) => {
                              if (
                                formCheckParam[ins] &&
                                formCheckParam[ins].formKey
                              ) {
                                const formCheckData = `${formCheckParam[ins].formKey}FormCheck`;
                                if (
                                  formCheckParam[ins].field &&
                                  self[formCheckData]
                                ) {
                                  self[formCheckData][
                                    formCheckParam[ins].field
                                  ] = false;
                                }
                              }
                            });
                          }
                        }
                        // 获取隐藏插槽
                        if (auth.slotHidden) {
                          const colSlotHidden = JSON.parse(auth.slotHidden);
                          if (
                            colSlotHidden &&
                            Object.keys(colSlotHidden).length > 0
                          ) {
                            const slotHiddenParam = `${Object.keys(
                              colSlotHidden
                            )}SlotHidden`;
                            self[slotHiddenParam] =
                              Object.values(colSlotHidden);
                          }
                        }
                      }
                    });
                  }
                  self.alreadyLoad = true;
                });
              }
            } else {
              // 当前页面不是工作流表单
              self.alreadyLoad = true;
            }
          } else {
            self.alreadyLoad = true;
            if (callBack && typeof callBack === 'function') {
              callBack();
            }
          }
        })
        .catch(() => {
          self.$message.error(self.dataRquestErrorLabel);
        });
    },
    imgUpload_66BeforeUpload(file) {
      const self = this;
      return true;
    },
    imgUpload_66HandlePreview() {
      const self = this;
      self.imgUpload_66DialogVisible = true;
    },
    imgUpload_66HandleRemove() {
      const self = this;
      self.imgUpload_66AuthSrcData = '';
      self.form_42FormData.sourceHead = '';
    },
    imgUpload_66ImgQuery(fileId) {
      const self = this;
      self.imgUpload_66FileId = fileId;
      if (!fileId) {
        self.form_42FormData.sourceHead = '';
        self.imgUpload_66FileName = '';
        return;
      }
      const routerId = HussarRouter.query(self, 'businessId');
      if (routerId !== null || routerId !== '') {
        const obj = {
          fileId
        };
        hussarRequest.get('attachment/uploadFileQuery', obj).then((res) => {
          self.form_42FormData.sourceHead = res.data.id;
          self.imgUpload_66FileName = res.data.fileName;
        });
      }
    },
    imgUpload_66UploadMethod(params) {
      const self = this;
      const file = params.file;
      const formData = new FormData();
      formData.append('file', file);
      hussarRequest
        .postFile('/attachment/uploadfilewithdrag', formData)
        .then((res) => {
          this.imgUpload_66UploadSuccess(res);
        })
        .catch((response) => {
          console.log('文件上传失败');
        });
    },
    imgUpload_66UploadSuccess(res, file) {
      const self = this;
      if ((res.code === 10000 || res.code === 200) && res.data) {
        self.form_42FormData.sourceHead = res.data.id;
        self.imgUpload_66AuthSrcData = `/attachment/showPicture?image=${res.data.id}`;
        self.imgUpload_66FileName = res.data.fileName;
        HussarRouter.showMsg(self, self.saveOperateLable.UPLOADIMGSUCCESS, 'success');
      } else {
        HussarRouter.showMsg(self, self.saveOperateLable.UPLOADFAIL, 'error');
      }
    },
    selectStyle(key, insId) {
      const self = this;
      formatSelectStyle(key, self, insId);
    },
    tab_17tab1() {
      const self = this;
      const tabName = '新闻资讯维护';
      return tabName;
    },
    tab_17tab2() {
      const self = this;
      const tabName = '新闻资讯来源';
      return tabName;
    },
    tab_17tab3() {
      const self = this;
      const tabName = '新闻资讯分类';
      return tabName;
    },
    /**
     * 数据表格的表格单元格样式方法
     */
    table_3CellStyle(row) {
      const self = this;
      if (row.column.property === 'sourceName') {
        return 'background: null;border-color: null;color: null;';
      }
      if (row.column.property === 'sourceUrl') {
        return 'background: null;border-color: null;color: null;';
      }
      if (row.column.property === 'creatorName') {
        return 'background: null;border-color: null;color: null;';
      }
      if (row.column.property === 'createTime') {
        return 'background: null;border-color: null;color: null;';
      }
      if (row.column.property === 'lastTime') {
        return 'background: null;border-color: null;color: null;';
      }
      if (row.column.property === 'depict') {
        return 'background: null;border-color: null;color: null;';
      }
    },
    table_3ExcelDownloadForArea(colIndex) {
      const self = this;
      const ordA = 'A'.charCodeAt(0);
      const ordZ = 'Z'.charCodeAt(0);
      const len = ordZ - ordA + 1;
      let str = '';
      while (colIndex >= 0) {
        str = String.fromCharCode((colIndex % len) + ordA) + str;
        colIndex = Math.floor(colIndex / len) - 1;
      }
      return str;
    },
    table_3ExcelExportForArea(colIndex) {
      const self = this;
      const ordA = 'A'.charCodeAt(0);
      const ordZ = 'Z'.charCodeAt(0);
      const len = ordZ - ordA + 1;
      let str = '';
      while (colIndex >= 0) {
        str = String.fromCharCode((colIndex % len) + ordA) + str;
        colIndex = Math.floor(colIndex / len) - 1;
      }
      return str;
    },
    /**
     * 数据表格的获取筛选参数方法
     */
    table_3GetQueryConditions(params) {
      const self = this;
      const queryConditionsFields = [
        {
          name: 'sourceName',
          symbol: 'full_like',
          queryAttrName: 'sysEimNewsFromresourcesourceNameFullLike',
          match: 'and'
        }
      ];
      return getQueryConditionsResult({
        queryConditionsFields,
        params,
        filterConfig: self.table_3PropsData.filterConfig
      });
    },
    /**
     * 数据表格的处理当前更改方法
     */
    table_3HandleCurrentChange(currentPage) {
      const self = this;
      self.table_3ListQuery.current = currentPage;
      const { orders } = self.table_3ListQuery;
      if (orders && orders.length > 0) {
        self.table_3TableLoadByOrderDy();
      } else {
        self.table_3TableLoad();
      }
    },
    /**
     * 数据表格的处理大小更改方法
     */
    table_3HandleSizeChange(pageSize) {
      const self = this;
      self.table_3ListQuery.size = pageSize;
      const { orders } = self.table_3ListQuery;
      const totalNum =
        self.table_3ListQuery.current * self.table_3ListQuery.size;
      if (self.table_3TableTotal && self.table_3TableTotal < totalNum) {
        self.table_3ListQuery.current =
          Math.floor(self.table_3TableTotal / self.table_3ListQuery.size) + 1;
      }
      if (orders && orders.length > 0) {
        self.table_3TableLoadByOrderDy();
      } else {
        self.table_3TableLoad();
      }
    },
    table_3SaveCustomOptions(customOptions) {
      const self = this;
      this.table_3IsUserCustom = true;
      const oldPageType = this.table_3CustomOptions.pageType;
      const newPageType = customOptions.pageType;
      this.table_3CustomOptions = customOptions;
    },
    /**
     * 数据表格的选择行数据方法
     */
    table_3SelectRow(data) {
      const self = this;
      self.table_3TableDataChecked = [];
      data.forEach((item) => {
        self.table_3TableDataChecked.push(item);
      });
    },
    /**
     * 数据表格的全局排序方法
     */
    table_3SortChange(val) {
      const self = this;
      self.table_3ListQuery.orders = [];
      const isNull = val.order === null;
      if (!isNull) {
        const orders = [];
        const isAsc = val.order === 'ascending';
        const order = {};
        // order.column = self.table_3ToLine(val.prop);
        order.column = val.prop;
        order.asc = isAsc;
        orders.push(order);
        this.table_3ListQuery.orders = orders;
      }
      const columns = self.$refs.table_3TableRef.$refs.hTable.columns;
      const { order } = val;
      columns.forEach((column) => {
        column.order = null;
        if (column.property === val.prop) {
          column.order = order;
        }
      });
      self.table_3TableLoadByOrderDy();
    },
    /**
     * 数据表格的表格初始化方法
     */
    table_3TableInit() {
      const self = this;
      self.table_3TableLoad();
    },
    /**
     * 数据表格的表格加载方法
     */
    table_3TableLoad(callback) {
      const self = this;
      self.table_3TableLoading = true;
      const sysEimNewsFromresourceObj = {
        ...self.table_3ListQuery,
        sysEimNewsFromresourcesourceNameFullLike: self.input_5Data
      };
      self.table_3UpdateKey++;
      const taskId = HussarRouter.query(self, 'taskId');
      sysEimNewsFromresourceObj.taskId = taskId;
      let importMethod =
        'hussarQuerysysEimNewsFromresourceCondition_1sysEimNewsFromresourceSort_1Page';
      if (
        sysEimNewsFromresourceObj.orders &&
        sysEimNewsFromresourceObj.orders.length > 0
      ) {
        importMethod =
          'hussarQuerysysEimNewsFromresourceCondition_1sysEimNewsFromresourceSort_1Page_order_custom';
      }
      sysEimNewsFromresource[importMethod](sysEimNewsFromresourceObj)
        .then(async (res) => {
          const data = res.data;
          if ((res.code === 200 || res.code === 10000) && data) {
            const convert = [];
            data.data.forEach((item) => {
              const flowRouteParamCopy = {};
              flowRouteParamCopy.businessId = item.newsSourceId
                ? item.newsSourceId
                : '';
              flowRouteParamCopy.taskId = item.taskId ? item.taskId : '';
              flowRouteParamCopy.definitionKey = item.processDefinitionKey
                ? item.processDefinitionKey
                : '';
              flowRouteParamCopy.taskDefinitionKey = item.taskDefinitionKey
                ? item.taskDefinitionKey
                : '';
              convert.push({
                flowRouteParam: flowRouteParamCopy,
                ...item
              });
            });
            self.table_3TableTotal = data.count || 0;
            self.table_3ReturnData = data.data;
            self.table_3Data = convert;
            self.table_3TableLoading = false;
            if (callback && typeof callback === 'function') {
              callback();
            }
          } else {
            HussarRouter.showMsg(self, self.tableDataRequestFailLable, 'error');
            self.table_3TableLoading = false;
          }
        })
        .catch(function () {
          HussarRouter.showMsg(self, self.tableDataRequestErrorLable, 'error');
          self.table_3TableLoading = false;
        });
    },
    /**
     * 数据表格的表格排序加载方法
     */
    table_3TableLoadByOrderDy(callback) {
      const self = this;
      self.table_3TableLoading = true;
      const sysEimNewsFromresourceObj = {
        ...self.table_3ListQuery,
        sysEimNewsFromresourcesourceNameFullLike: self.input_5Data
      };
      self.table_3UpdateKey++;
      const taskId = HussarRouter.query(self, 'taskId');
      sysEimNewsFromresourceObj.taskId = taskId;
      let importMethod =
        'hussarQuerysysEimNewsFromresourceCondition_1sysEimNewsFromresourceSort_1Page_order_custom';
      if (
        sysEimNewsFromresourceObj.orders &&
        sysEimNewsFromresourceObj.orders.length > 0
      ) {
        importMethod =
          'hussarQuerysysEimNewsFromresourceCondition_1sysEimNewsFromresourceSort_1Page_order_custom';
      }
      sysEimNewsFromresource[importMethod](sysEimNewsFromresourceObj)
        .then(async (res) => {
          const data = res.data;
          if ((res.code === 200 || res.code === 10000) && data) {
            const convert = [];
            data.data.forEach((item) => {
              const flowRouteParamCopy = {};
              flowRouteParamCopy.businessId = item.newsSourceId
                ? item.newsSourceId
                : '';
              flowRouteParamCopy.taskId = item.taskId ? item.taskId : '';
              flowRouteParamCopy.definitionKey = item.processDefinitionKey
                ? item.processDefinitionKey
                : '';
              flowRouteParamCopy.taskDefinitionKey = item.taskDefinitionKey
                ? item.taskDefinitionKey
                : '';
              convert.push({
                flowRouteParam: flowRouteParamCopy,
                ...item
              });
            });
            self.table_3TableTotal = data.count || 0;
            self.table_3ReturnData = data.data;
            self.table_3Data = convert;
            self.table_3TableLoading = false;
            if (callback && typeof callback === 'function') {
              callback();
            }
          } else {
            HussarRouter.showMsg(self, self.tableDataRequestFailLable, 'error');
            self.table_3TableLoading = false;
          }
        })
        .catch(function () {
          HussarRouter.showMsg(self, self.tableDataRequestErrorLable, 'error');
          self.table_3TableLoading = false;
        });
    },
    /**
     * 数据表格的表格单元格样式方法
     */
    table_26CellStyle(row) {
      const self = this;
      if (row.column.property === 'newsType') {
        return 'background: null;border-color: null;color: null;';
      }
      if (row.column.property === 'creatorName') {
        return 'background: null;border-color: null;color: null;';
      }
      if (row.column.property === 'createTime') {
        return 'background: null;border-color: null;color: null;';
      }
      if (row.column.property === 'lastTime') {
        return 'background: null;border-color: null;color: null;';
      }
    },
    table_26ExcelDownloadForArea(colIndex) {
      const self = this;
      const ordA = 'A'.charCodeAt(0);
      const ordZ = 'Z'.charCodeAt(0);
      const len = ordZ - ordA + 1;
      let str = '';
      while (colIndex >= 0) {
        str = String.fromCharCode((colIndex % len) + ordA) + str;
        colIndex = Math.floor(colIndex / len) - 1;
      }
      return str;
    },
    table_26ExcelExportForArea(colIndex) {
      const self = this;
      const ordA = 'A'.charCodeAt(0);
      const ordZ = 'Z'.charCodeAt(0);
      const len = ordZ - ordA + 1;
      let str = '';
      while (colIndex >= 0) {
        str = String.fromCharCode((colIndex % len) + ordA) + str;
        colIndex = Math.floor(colIndex / len) - 1;
      }
      return str;
    },
    /**
     * 数据表格的获取筛选参数方法
     */
    table_26GetQueryConditions(params) {
      const self = this;
      const queryConditionsFields = [
        {
          name: 'newsType',
          symbol: 'full_like',
          queryAttrName: 'sysEimNewsTypenewsTypeFullLike',
          match: 'and'
        }
      ];
      return getQueryConditionsResult({
        queryConditionsFields,
        params,
        filterConfig: self.table_26PropsData.filterConfig
      });
    },
    /**
     * 数据表格的处理当前更改方法
     */
    table_26HandleCurrentChange(currentPage) {
      const self = this;
      self.table_26ListQuery.current = currentPage;
      const { orders } = self.table_26ListQuery;
      if (orders && orders.length > 0) {
        self.table_26TableLoadByOrderDy();
      } else {
        self.table_26TableLoad();
      }
    },
    /**
     * 数据表格的处理大小更改方法
     */
    table_26HandleSizeChange(pageSize) {
      const self = this;
      self.table_26ListQuery.size = pageSize;
      const { orders } = self.table_26ListQuery;
      const totalNum =
        self.table_26ListQuery.current * self.table_26ListQuery.size;
      if (self.table_26TableTotal && self.table_26TableTotal < totalNum) {
        self.table_26ListQuery.current =
          Math.floor(self.table_26TableTotal / self.table_26ListQuery.size) + 1;
      }
      if (orders && orders.length > 0) {
        self.table_26TableLoadByOrderDy();
      } else {
        self.table_26TableLoad();
      }
    },
    table_26SaveCustomOptions(customOptions) {
      const self = this;
      this.table_26IsUserCustom = true;
      const oldPageType = this.table_26CustomOptions.pageType;
      const newPageType = customOptions.pageType;
      this.table_26CustomOptions = customOptions;
    },
    /**
     * 数据表格的选择行数据方法
     */
    table_26SelectRow(data) {
      const self = this;
      self.table_26TableDataChecked = [];
      data.forEach((item) => {
        self.table_26TableDataChecked.push(item);
      });
    },
    /**
     * 数据表格的全局排序方法
     */
    table_26SortChange(val) {
      const self = this;
      self.table_26ListQuery.orders = [];
      const isNull = val.order === null;
      if (!isNull) {
        const orders = [];
        const isAsc = val.order === 'ascending';
        const order = {};
        // order.column = self.table_26ToLine(val.prop);
        order.column = val.prop;
        order.asc = isAsc;
        orders.push(order);
        this.table_26ListQuery.orders = orders;
      }
      const columns = self.$refs.table_26TableRef.$refs.hTable.columns;
      const { order } = val;
      columns.forEach((column) => {
        column.order = null;
        if (column.property === val.prop) {
          column.order = order;
        }
      });
      self.table_26TableLoadByOrderDy();
    },
    /**
     * 数据表格的表格初始化方法
     */
    table_26TableInit() {
      const self = this;
      self.table_26TableLoad();
    },
    /**
     * 数据表格的表格加载方法
     */
    table_26TableLoad(callback) {
      const self = this;
      self.table_26TableLoading = true;
      const sysEimNewsTypeObj = {
        ...self.table_26ListQuery,
        sysEimNewsTypenewsTypeFullLike: self.input_20Data
      };
      self.table_26UpdateKey++;
      const taskId = HussarRouter.query(self, 'taskId');
      sysEimNewsTypeObj.taskId = taskId;
      let importMethod =
        'hussarQuerysysEimNewsTypeCondition_1sysEimNewsTypeSort_1Page';
      if (sysEimNewsTypeObj.orders && sysEimNewsTypeObj.orders.length > 0) {
        importMethod =
          'hussarQuerysysEimNewsTypeCondition_1sysEimNewsTypeSort_1Page_order_custom';
      }
      sysEimNewsType[importMethod](sysEimNewsTypeObj)
        .then(async (res) => {
          const data = res.data;
          if ((res.code === 200 || res.code === 10000) && data) {
            const convert = [];
            data.data.forEach((item) => {
              const flowRouteParamCopy = {};
              flowRouteParamCopy.businessId = item.newsTypeId
                ? item.newsTypeId
                : '';
              flowRouteParamCopy.taskId = item.taskId ? item.taskId : '';
              flowRouteParamCopy.definitionKey = item.processDefinitionKey
                ? item.processDefinitionKey
                : '';
              flowRouteParamCopy.taskDefinitionKey = item.taskDefinitionKey
                ? item.taskDefinitionKey
                : '';
              convert.push({
                flowRouteParam: flowRouteParamCopy,
                ...item
              });
            });
            self.table_26TableTotal = data.count || 0;
            self.table_26ReturnData = data.data;
            self.table_26Data = convert;
            self.table_26TableLoading = false;
            if (callback && typeof callback === 'function') {
              callback();
            }
          } else {
            HussarRouter.showMsg(self, self.tableDataRequestFailLable, 'error');
            self.table_26TableLoading = false;
          }
        })
        .catch(function () {
          HussarRouter.showMsg(self, self.tableDataRequestErrorLable, 'error');
          self.table_26TableLoading = false;
        });
    },
    /**
     * 数据表格的表格排序加载方法
     */
    table_26TableLoadByOrderDy(callback) {
      const self = this;
      self.table_26TableLoading = true;
      const sysEimNewsTypeObj = {
        ...self.table_26ListQuery,
        sysEimNewsTypenewsTypeFullLike: self.input_20Data
      };
      self.table_26UpdateKey++;
      const taskId = HussarRouter.query(self, 'taskId');
      sysEimNewsTypeObj.taskId = taskId;
      let importMethod =
        'hussarQuerysysEimNewsTypeCondition_1sysEimNewsTypeSort_1Page_order_custom';
      if (sysEimNewsTypeObj.orders && sysEimNewsTypeObj.orders.length > 0) {
        importMethod =
          'hussarQuerysysEimNewsTypeCondition_1sysEimNewsTypeSort_1Page_order_custom';
      }
      sysEimNewsType[importMethod](sysEimNewsTypeObj)
        .then(async (res) => {
          const data = res.data;
          if ((res.code === 200 || res.code === 10000) && data) {
            const convert = [];
            data.data.forEach((item) => {
              const flowRouteParamCopy = {};
              flowRouteParamCopy.businessId = item.newsTypeId
                ? item.newsTypeId
                : '';
              flowRouteParamCopy.taskId = item.taskId ? item.taskId : '';
              flowRouteParamCopy.definitionKey = item.processDefinitionKey
                ? item.processDefinitionKey
                : '';
              flowRouteParamCopy.taskDefinitionKey = item.taskDefinitionKey
                ? item.taskDefinitionKey
                : '';
              convert.push({
                flowRouteParam: flowRouteParamCopy,
                ...item
              });
            });
            self.table_26TableTotal = data.count || 0;
            self.table_26ReturnData = data.data;
            self.table_26Data = convert;
            self.table_26TableLoading = false;
            if (callback && typeof callback === 'function') {
              callback();
            }
          } else {
            HussarRouter.showMsg(self, self.tableDataRequestFailLable, 'error');
            self.table_26TableLoading = false;
          }
        })
        .catch(function () {
          HussarRouter.showMsg(self, self.tableDataRequestErrorLable, 'error');
          self.table_26TableLoading = false;
        });
    },
    /**
     * 数据表格的表格单元格样式方法
     */
    table_79CellStyle(row) {
      const self = this;
      if (row.column.property === 'newsTitle') {
        return 'background: null;border-color: null;color: null;';
      }
      if (row.column.property === 'creatorName') {
        return 'background: null;border-color: null;color: null;';
      }
      if (row.column.property === 'createTime') {
        return 'background: null;border-color: null;color: null;';
      }
      if (row.column.property === 'typeId') {
        return 'background: null;border-color: null;color: null;';
      }
      if (row.column.property === 'top') {
        return 'background: null;border-color: null;color: null;';
      }
      if (row.column.property === 'readCount') {
        return 'background: null;border-color: null;color: null;';
      }
      if (row.column.property === 'publishTime') {
        return 'background: null;border-color: null;color: null;';
      }
      if (row.column.property === 'publishStatus') {
        return 'background: null;border-color: null;color: null;';
      }
    },
    table_79ExcelDownloadForArea(colIndex) {
      const self = this;
      const ordA = 'A'.charCodeAt(0);
      const ordZ = 'Z'.charCodeAt(0);
      const len = ordZ - ordA + 1;
      let str = '';
      while (colIndex >= 0) {
        str = String.fromCharCode((colIndex % len) + ordA) + str;
        colIndex = Math.floor(colIndex / len) - 1;
      }
      return str;
    },
    table_79ExcelExportForArea(colIndex) {
      const self = this;
      const ordA = 'A'.charCodeAt(0);
      const ordZ = 'Z'.charCodeAt(0);
      const len = ordZ - ordA + 1;
      let str = '';
      while (colIndex >= 0) {
        str = String.fromCharCode((colIndex % len) + ordA) + str;
        colIndex = Math.floor(colIndex / len) - 1;
      }
      return str;
    },
    /**
     * 数据表格的获取筛选参数方法
     */
    table_79GetQueryConditions(params) {
      const self = this;
      const queryConditionsFields = [
        {
          name: 'newsTitle',
          symbol: 'full_like',
          queryAttrName: 'sysEimNewsnewsTitleFullLike',
          match: 'and'
        }
      ];
      return getQueryConditionsResult({
        queryConditionsFields,
        params,
        filterConfig: self.table_79PropsData.filterConfig
      });
    },
    /**
     * 数据表格的处理当前更改方法
     */
    table_79HandleCurrentChange(currentPage) {
      const self = this;
      self.table_79ListQuery.current = currentPage;
      const { orders } = self.table_79ListQuery;
      if (orders && orders.length > 0) {
        self.table_79TableLoadByOrderDy();
      } else {
        self.table_79TableLoad();
      }
    },
    /**
     * 数据表格的处理大小更改方法
     */
    table_79HandleSizeChange(pageSize) {
      const self = this;
      self.table_79ListQuery.size = pageSize;
      const { orders } = self.table_79ListQuery;
      const totalNum =
        self.table_79ListQuery.current * self.table_79ListQuery.size;
      if (self.table_79TableTotal && self.table_79TableTotal < totalNum) {
        self.table_79ListQuery.current =
          Math.floor(self.table_79TableTotal / self.table_79ListQuery.size) + 1;
      }
      if (orders && orders.length > 0) {
        self.table_79TableLoadByOrderDy();
      } else {
        self.table_79TableLoad();
      }
    },
    table_79SaveCustomOptions(customOptions) {
      const self = this;
      this.table_79IsUserCustom = true;
      const oldPageType = this.table_79CustomOptions.pageType;
      const newPageType = customOptions.pageType;
      this.table_79CustomOptions = customOptions;
    },
    /**
     * 数据表格的选择行数据方法
     */
    table_79SelectRow(data) {
      const self = this;
      self.table_79TableDataChecked = [];
      data.forEach((item) => {
        self.table_79TableDataChecked.push(item);
      });
    },
    /**
     * 数据表格的全局排序方法
     */
    table_79SortChange(val) {
      const self = this;
      self.table_79ListQuery.orders = [];
      const isNull = val.order === null;
      if (!isNull) {
        const orders = [];
        const isAsc = val.order === 'ascending';
        const order = {};
        // order.column = self.table_79ToLine(val.prop);
        order.column = val.prop;
        order.asc = isAsc;
        orders.push(order);
        this.table_79ListQuery.orders = orders;
      }
      const columns = self.$refs.table_79TableRef.$refs.hTable.columns;
      const { order } = val;
      columns.forEach((column) => {
        column.order = null;
        if (column.property === val.prop) {
          column.order = order;
        }
      });
      self.table_79TableLoadByOrderDy();
    },
    /**
     * 数据表格的表格初始化方法
     */
    table_79TableInit() {
      const self = this;
      self.table_79TableLoad();
      self.table_79TableLoading = true;
      self.table_79ReplaceData(self.table_79Data);
    },
    /**
     * 数据表格的表格加载方法
     */
    table_79TableLoad(callback) {
      const self = this;
      self.table_79TableLoading = true;
      const sysEimNewsObj = {
        ...self.table_79ListQuery,
        sysEimNewsnewsTitleFullLike: self.input_73Data,
        typeId: this.newsTypeId
      };
      self.table_79UpdateKey++;
      const taskId = HussarRouter.query(self, 'taskId');
      sysEimNewsObj.taskId = taskId;
      const importMethod = 'getHomeNewsList';
      // if (sysEimNewsObj.orders && sysEimNewsObj.orders.length > 0) {
      //   importMethod = 'hussarQuerysysEimNewsCondition_1sysEimNewsSort_1Page_order_custom';
      // }
      sysEimNews[importMethod](sysEimNewsObj)
        .then(async (res) => {
          const data = res.data;
          if ((res.code === 200 || res.code === 10000) && data) {
            const convert = [];
            data.data.forEach((item) => {
              const flowRouteParamCopy = {};
              flowRouteParamCopy.businessId = item.newsId ? item.newsId : '';
              flowRouteParamCopy.taskId = item.taskId ? item.taskId : '';
              flowRouteParamCopy.definitionKey = item.processDefinitionKey
                ? item.processDefinitionKey
                : '';
              flowRouteParamCopy.taskDefinitionKey = item.taskDefinitionKey
                ? item.taskDefinitionKey
                : '';
              convert.push({
                flowRouteParam: flowRouteParamCopy,
                ...item
              });
            });
            self.table_79TableTotal = data.count || 0;
            self.table_79ReturnData = data.data;
            await self.table_79ReplaceData(convert);
            if (callback && typeof callback === 'function') {
              callback();
            }
          } else {
            HussarRouter.showMsg(self, self.tableDataRequestFailLable, 'error');
            self.table_79TableLoading = false;
          }
        })
        .catch(function () {
          HussarRouter.showMsg(self, self.tableDataRequestErrorLable, 'error');
          self.table_79TableLoading = false;
        });
    },
    /**
     * 数据表格的表格排序加载方法
     */
    table_79TableLoadByOrderDy(callback) {
      const self = this;
      self.table_79TableLoading = true;
      const sysEimNewsObj = {
        ...self.table_79ListQuery,
        sysEimNewsnewsTitleFullLike: self.input_73Data
      };
      self.table_79UpdateKey++;
      const taskId = HussarRouter.query(self, 'taskId');
      sysEimNewsObj.taskId = taskId;
      let importMethod =
        'hussarQuerysysEimNewsCondition_1sysEimNewsSort_1Page_order_custom';
      if (sysEimNewsObj.orders && sysEimNewsObj.orders.length > 0) {
        importMethod =
          'hussarQuerysysEimNewsCondition_1sysEimNewsSort_1Page_order_custom';
      }
      sysEimNews[importMethod](sysEimNewsObj)
        .then(async (res) => {
          const data = res.data;
          if ((res.code === 200 || res.code === 10000) && data) {
            const convert = [];
            data.data.forEach((item) => {
              const flowRouteParamCopy = {};
              flowRouteParamCopy.businessId = item.newsId ? item.newsId : '';
              flowRouteParamCopy.taskId = item.taskId ? item.taskId : '';
              flowRouteParamCopy.definitionKey = item.processDefinitionKey
                ? item.processDefinitionKey
                : '';
              flowRouteParamCopy.taskDefinitionKey = item.taskDefinitionKey
                ? item.taskDefinitionKey
                : '';
              convert.push({
                flowRouteParam: flowRouteParamCopy,
                ...item
              });
            });
            self.table_79TableTotal = data.count || 0;
            self.table_79ReturnData = data.data;
            await self.table_79ReplaceData(convert);
            if (callback && typeof callback === 'function') {
              callback();
            }
          } else {
            HussarRouter.showMsg(self, self.tableDataRequestFailLable, 'error');
            self.table_79TableLoading = false;
          }
        })
        .catch(function () {
          HussarRouter.showMsg(self, self.tableDataRequestErrorLable, 'error');
          self.table_79TableLoading = false;
        });
    }
    /* @begin methods # 自定义方法 */
    /* @end methods */
  },
  created() {
    const self = this;
    // @begin created:before # 自定义创建钩子头部
    // @end created:before
    self.hussar_0PageRenderAllState();
    // @begin created:after # 自定义创建钩子尾部
    // @end created:after
    this.queryCommonAppList();
  },
  async mounted() {
    const self = this;
    // @begin mounted:before # 自定义挂载钩子头部
    // @end mounted:before
    self.hussar_0Onload();
    if (self.$compilationMetadata.strategy) {
      window.curPageSelfFresh = function () {
        if (self.hussar_0Activated) {
          self.hussar_0Activated && self.hussar_0Activated();
        }
      };
    }
    // @begin mounted:after # 自定义挂载钩子尾部
    // @end mounted:after
  },
  filters: {
    /**
     * 标签的过滤器
     */
    label_4format(value, that) {
      if (value === undefined || value === '') {
        return '来源名称';
      }
      return value;
    },
    /**
     * 标签的过滤器
     */
    label_19format(value, that) {
      if (value === undefined || value === '') {
        return '类型名称';
      }
      return value;
    },
    /**
     * 标签的过滤器
     */
    label_36format(value, that) {
      if (value === undefined || value === '') {
        return this.isNotInter ? '新闻类型' : hussar_t({ key: 'newsList.newsType', fallbackStr: '新闻类型' });
      }
      return value;
    },
    /**
     * 标签的过滤器
     */
    label_60format(value, that) {
      if (value === undefined || value === '') {
        return this.isNotInter ? '来源名称' : hussar_t({ key: 'newsList.sourceName', fallbackStr: '来源名称' });
      }
      return value;
    },
    /**
     * 标签的过滤器
     */
    label_62format(value, that) {
      if (value === undefined || value === '') {
        return this.isNotInter ? '链接地址' : hussar_t({ key: 'personalizedConfig.linkAddress', fallbackStr: '链接地址' });
      }
      return value;
    },
    /**
     * 标签的过滤器
     */
    label_64format(value, that) {
      if (value === undefined || value === '') {
        return this.isNotInter ? '简介' : hussar_t({ key: 'newsList.intro', fallbackStr: '简介' });
      }
      return value;
    },
    /**
     * 标签的过滤器
     */
    label_67format(value, that) {
      if (value === undefined || value === '') {
        return this.isNotInter ? '头像' : hussar_t({ key: 'newsList.avatar', fallbackStr: '头像' });
      }
      return value;
    },
    /**
     * 标签的过滤器
     */
    label_72format(value, that) {
      if (value === undefined || value === '') {
        return this.isNotInter ? '主标题' : hussar_t({ key: 'newsList.mainTitle', fallbackStr: '主标题' });
      }
      return value;
    }
  },
  destroyed() {
    const self = this;
    // @begin destroyed:before # 自定义销毁钩子头部
    // @end destroyed:before
    validate.removeLink('NewsNews_input_37');
    validate.removeLink('NewsNews_input_61');
    // @begin destroyed:after # 自定义销毁钩子尾部
    // @end destroyed:after
  },
  activated() {
    const self = this;
    // @begin activated:before # 自定义组件激活钩子头部
    // @end activated:before
    if (!self.isFirstCreate && HussarRouter.query(self, 'refresh')) {
      self.hussar_0Activated();
    }
    if (
      !self.isFirstCreate &&
      HussarRouter.query(self, 'systemParams') &&
      JSON.parse(HussarRouter.query(self, 'systemParams')).refresh === 1
    ) {
      self.hussar_0Activated();
    }
    self.isFirstCreate = false;
    // @begin activated:after # 自定义组件激活钩子尾部
    // @end activated:after
  },
  beforeRouteUpdate(to, from, next) {
    const self = this;
    next();
    if (
      to.query &&
      to.query.systemParams &&
      JSON.parse(to.query.systemParams).refresh === 1
    ) {
      if (self.hussar_0Activated) {
        self.hussar_0Activated && self.hussar_0Activated();
      }
    }
  },
  deactivated() {
    const self = this;
    // @begin deactivated:before # 自定义组件失活钩子头部
    // @end deactivated:before
    self.hussar_0firstCreated = false;
    // @begin deactivated:after # 自定义组件失活钩子尾部
    // @end deactivated:after
  }
  /* @begin options # 自定义页面组件创建选项 */
  /* @end options */
};
</script>
<!-- @begin style:before # 自定义 style 代码块（较低优先级） -->
<!-- @end style:before -->
<style scoped>
.zwzx-news {
  line-height: 60px;
  color: #909399;
  width: 100%;
  height: 100%;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
}
/*::v-deep .el-input__inner:hover {*/
/*  border: 1px solid var(--c-themeColor);*/
/*}*/
.news-list-main {
  width: calc(100% - 0px - 0px);
  height: 100%;
}
.is-clicked {
  background-color: var(--c-themeColor);
  font-weight: 400;
  font-size: 14px;
  color: #ffffff;
  text-align: center;
  display: inline-block;
  height: 24px;
  border-radius: 4px;
  font-size: 14px;
  margin-right: 8px;
  cursor: pointer;
  padding: 2px 8px;
}
.is-clicked1 {
  display: inline-block;
  height: 35px;
  line-height: 35px;
  font-weight: 400;
  font-size: 14px;
  color: var(--c-themeColor);
  /*margin-right: 8px;*/
  margin: 0 10px;
  border-bottom: 1px solid var(--c-themeColor);
}
.btn-span1 {
  display: inline-block;
  height: 35px;
  line-height: 35px;
  font-weight: 400;
  font-size: 14px;
  /*margin-right: 8px;*/
  padding: 0 10px;
  color: #505960;
  &:hover {
    cursor: pointer;
    color: var(--c-themeColor);
  }
}
.btn-span {
  display: inline-block;
  height: 24px;
  background: #f1f2f3;
  border-radius: 4px;
  font-weight: 400;
  font-size: 14px;
  color: #505960;
  text-align: center;
  margin-right: 8px;
  cursor: pointer;
  padding: 2px 8px;
  &:hover {
    background-color: var(--c-themeColor);
    color: white;
  }
}
.img-main {
}
.img-view-news {
  width: 120px;
  height: 90px;
  border-radius: 3px;
  border: 1px solid #eaeaea;
  margin-right: 16px;
}
.news-fbr {
  margin: 0 6px;
  white-space: nowrap;
  text-overflow: ellipsis;
  -o-text-overflow: ellipsis;
  overflow: hidden;
  font-size: 12px;
  font-weight: 400;
  color: #4e5969;
  line-height: 17px;
}
.news-brower {
  margin-right: 24px;
  white-space: nowrap;
  text-overflow: ellipsis;
  -o-text-overflow: ellipsis;
  overflow: hidden;
  font-size: 14px;
  font-weight: 400;
  color: #999999;
  line-height: 20px;
}
.news-source {
  white-space: nowrap;
  text-overflow: ellipsis;
  -o-text-overflow: ellipsis;
  overflow: hidden;
  font-size: 12px;
  font-weight: 400;
  color: #4e5969;
  line-height: 17px;
}
.news-source-type {
  font-size: 14px;
  font-weight: 400;
  color: #999999;
  line-height: 20px;
  margin-right: 24px;
}
.next-btn {
  font-size: 12px;
  color: #ff762d;
  line-height: 16px;
  margin-right: 16px;
}
.news-detail-list {
  width: calc(100%);
  height: 40px;
  font-size: 14px;
  font-weight: 400;
  color: #595959;
  line-height: 20px;
  margin-top: 5px;
  text-overflow: ellipsis;
  -o-text-overflow: ellipsis;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
.news-title-list {
  font-size: 14px;
  font-weight: 500;
  color: #262626;
  line-height: 20px;
}
.news-main-list {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  margin-top: 10px;
  margin-right: 20px;
  cursor: pointer;
}
.line-news {
  width: 100%;
  height: 1px;
  margin: 0;
  background: #EAEAEA;
}
.line-news1 {
  height: 1px;
  margin: 16px 20px;
  border: 1px dashed #eaeaea;
}
/*公共，用于固定*/
.lcdp_axe_main {
  transform: scale(1);
  height: calc(100vh - 130px);
  margin: 16px 20px;
  overflow: auto;
}
/*公共，用于设置文字提示的最大宽度*/
.el-tooltip__popper {
  max-width: 500px;
}
.NewsNews.hussar_0 {
  width: calc(100% - 0px - 0px);
  top: 0;
  position: absolute;
  left: 0;
  height: 100%;
  display: block;
}
.NewsNews_dialog_34 {
  top: 0;
  right: 0;
  position: absolute;
  left: 0;
  display: block;
  bottom: 0;
}
.NewsNews_dialog_34 /deep/ .el-dialog {
  width: 450px;
}
.NewsNews_dialog_34 /deep/ .el-dialog {
  top: 261px;
}
.NewsNews_dialog_34 /deep/ .dialog-body {
  width: 450px;
}
.NewsNews_dialog_34 /deep/ .dialog-body {
  height: 305px;
}
.NewsNews_dialog_59 {
  top: 0;
  right: 0;
  position: absolute;
  left: 0;
  height: calc(100% - 0px - 0px);
  display: block;
  bottom: 0;
}
.NewsNews_dialog_59 /deep/ .el-dialog {
  width: 450px;
}
.NewsNews_dialog_59 /deep/ .el-dialog {
  top: 245px;
}
.NewsNews_dialog_59 /deep/ .el-dialog {
  margin-top: 0px !important;
}
.NewsNews_dialog_59 /deep/ .el-dialog {
  height: calc(100% - 490px);
}
.NewsNews_dialog_59 /deep/ .el-dialog {
  height: 491px;
}
.NewsNews_dialog_59 /deep/ .dialog-body {
  width: 450px;
}
.NewsNews_dialog_59 /deep/ .dialog-body {
  height: calc(100% + -45px) !important;
}
.NewsNews_dialog_59 /deep/ .dialog-body {
  height: 446px;
}
.flex-img__image {
  width: 100%;
}
.lcdp_axe.NewsNews .button_10 {
  width: 60px;
  top: 60px;
  position: absolute;
  line-height: 30px;
  left: 266px;
  height: 30px;
  display: block;
}
.lcdp_axe.NewsNews .button_11 {
  width: 60px;
  top: 60px;
  right: 160px;
  position: absolute;
  line-height: 30px;
  height: 30px;
  display: block;
}
.lcdp_axe.NewsNews .button_12 {
  width: 60px;
  top: 60px;
  right: 90px;
  position: absolute;
  line-height: 30px;
  height: 30px;
  display: block;
}
.lcdp_axe.NewsNews .button_13 {
  width: 60px;
  top: 60px;
  right: 20px;
  position: absolute;
  line-height: 30px;
  height: 30px;
  display: block;
}
.lcdp_axe.NewsNews .button_21 {
  width: 60px;
  top: 60px;
  position: absolute;
  line-height: 30px;
  left: 266px;
  height: 30px;
  display: block;
}
.lcdp_axe.NewsNews .button_22 {
  width: 60px;
  top: 60px;
  right: 160px;
  position: absolute;
  line-height: 30px;
  height: 30px;
  display: block;
}
.lcdp_axe.NewsNews .button_23 {
  width: 60px;
  top: 60px;
  right: 90px;
  position: absolute;
  line-height: 30px;
  height: 30px;
  display: block;
}
.lcdp_axe.NewsNews .button_24 {
  width: 60px;
  top: 60px;
  right: 20px;
  position: absolute;
  line-height: 30px;
  height: 30px;
  display: block;
}
.lcdp_axe.NewsNews .button_38 {
  top: 170px;
  position: absolute;
  left: 135px;
  display: block;
}
.lcdp_axe.NewsNews .button_39 {
  top: 170px;
  position: absolute;
  left: 247px;
  display: block;
}
.lcdp_axe.NewsNews .button_68 {
  top: 384px;
  position: absolute;
  left: 137px;
  display: block;
}
.lcdp_axe.NewsNews .button_69 {
  top: 384px;
  position: absolute;
  left: 259px;
  display: block;
}
.lcdp_axe.NewsNews .button_74 {
  width: 60px;
  top: 60px;
  position: absolute;
  line-height: 30px;
  left: 220px;
  height: 30px;
  display: block;
}
.lcdp_axe.NewsNews .button_75 {
  width: 60px;
  top: 60px;
  right: 160px;
  position: absolute;
  line-height: 30px;
  height: 30px;
  display: block;
}
.lcdp_axe.NewsNews .button_76 {
  width: 60px;
  top: 60px;
  right: 90px;
  position: absolute;
  line-height: 30px;
  height: 30px;
  display: block;
}
.lcdp_axe.NewsNews .button_77 {
  width: 60px;
  top: 60px;
  right: 20px;
  position: absolute;
  line-height: 30px;
  height: 30px;
  display: block;
}
.lcdp_axe.NewsNews .container_2 {
  width: calc(100% - 10px - 10px);
  top: 5px;
  right: 10px;
  position: absolute;
  overflow-x: auto;
  left: 10px;
  height: 70px;
  display: block;
  border-radius: 4px;
}
.lcdp_axe.NewsNews .container_14 {
  width: calc(100% - 10px - 10px);
  top: 95px;
  right: 10px;
  position: absolute;
  overflow-y: auto;
  left: 10px;
  height: calc(100% - 95px - 10px);
  display: block;
  bottom: 10px;
  border-radius: 4px;
}
.lcdp_axe.NewsNews .container_15 {
  width: calc(100%);
  position: absolute;
  overflow-y: hidden;
  box-shadow: 0px 1px 5px 0px rgba(18, 29, 106, 0.2);
  height: calc(100%);
  display: block;
}
.lcdp_axe.NewsNews .container_18 {
  width: calc(100% - 10px - 10px);
  top: 5px;
  right: 10px;
  position: absolute;
  overflow-x: auto;
  left: 10px;
  height: 70px;
  display: block;
  border-radius: 4px;
}
.lcdp_axe.NewsNews .container_25 {
  width: calc(100% - 10px - 10px);
  top: 95px;
  right: 10px;
  position: absolute;
  overflow-y: auto;
  left: 10px;
  height: calc(100% - 95px - 10px);
  display: block;
  bottom: 10px;
  border-radius: 4px;
}
.lcdp_axe.NewsNews .container_71 {
  width: 100%;
  top: 8px;
  /*right: 10px;*/
  position: absolute;
  overflow-x: auto;
  /*left: 20px;*/
  height: 107px;
  display: block;
  border-radius: 4px;
}
.lcdp_axe.NewsNews .container_78 {
  width: 100%;
  top: 100px;
  position: absolute;
  overflow-y: auto;
  height: calc(100% - 60px - 10px);
  display: block;
  bottom: 10px;
  border-radius: 4px;
  border: none !important;
}
.lcdp_axe.NewsNews .form_35 {
  top: 581px;
  position: absolute;
  left: 1320px;
  display: block;
}
.lcdp_axe.NewsNews .form_42 {
  top: 576px;
  position: absolute;
  left: 1260px;
  display: block;
}
.lcdp_axe.NewsNews .hidden_40 {
  top: 113px;
  position: absolute;
  left: 101px;
  display: block;
}
.lcdp_axe.NewsNews .hidden_70 {
  top: 254px;
  position: absolute;
  left: 173px;
  display: block;
}
.lcdp_axe.NewsNews .imgUpload_66 {
  top: 222px;
  position: absolute;
  line-height: 120px;
  left: 122px;
  display: block;
}
.lcdp_axe.NewsNews .imgUpload_66 {
  line-height: 120px;
}
.lcdp_axe.NewsNews
  .imgUpload_66.disabled
  /deep/
  .el-upload.el-upload--text:hover {
  cursor: not-allowed;
}
.lcdp_axe.NewsNews .input_5 {
  width: 160px;
  top: 60px;
  position: absolute;
  left: 86px;
  height: 30px;
  display: block;
}
.lcdp_axe.NewsNews .input_5 /deep/ .el-input__suffix .el-input__suffix-inner {
  flex-direction: row-reverse;
}
.lcdp_axe.NewsNews .input_5 /deep/ .el-input__clear {
  position: absolute;
}
.lcdp_axe.NewsNews .input_5 /deep/ .el-input__clear {
  left: -15px;
}
.lcdp_axe.NewsNews .input_20 {
  width: 160px;
  top: 60px;
  position: absolute;
  left: 86px;
  height: 30px;
  display: block;
}
.lcdp_axe.NewsNews .input_20 /deep/ .el-input__suffix .el-input__suffix-inner {
  flex-direction: row-reverse;
}
.lcdp_axe.NewsNews .input_20 /deep/ .el-input__clear {
  position: absolute;
}
.lcdp_axe.NewsNews .input_20 /deep/ .el-input__clear {
  left: -15px;
}
.lcdp_axe.NewsNews .input_37 {
  top: 100px;
  position: absolute;
  left: 152px;
  display: block;
}
.lcdp_axe.NewsNews .input_37 /deep/ .el-input__suffix .el-input__suffix-inner {
  flex-direction: row-reverse;
}
.lcdp_axe.NewsNews .input_37 /deep/ .el-input__clear {
  position: absolute;
}
.lcdp_axe.NewsNews .input_37 /deep/ .el-input__clear {
  left: -15px;
}
.lcdp_axe.NewsNews .input_61 {
  top: 24px;
  position: absolute;
  left: 122px;
  display: block;
}
.lcdp_axe.NewsNews .input_61 /deep/ .el-input__suffix .el-input__suffix-inner {
  flex-direction: row-reverse;
}
.lcdp_axe.NewsNews .input_61 /deep/ .el-input__clear {
  position: absolute;
}
.lcdp_axe.NewsNews .input_61 /deep/ .el-input__clear {
  left: -15px;
}
.lcdp_axe.NewsNews .input_63 {
  top: 70px;
  position: absolute;
  left: 122px;
  display: block;
}
.lcdp_axe.NewsNews .input_63 /deep/ .el-input__suffix .el-input__suffix-inner {
  flex-direction: row-reverse;
}
.lcdp_axe.NewsNews .input_63 /deep/ .el-input__clear {
  position: absolute;
}
.lcdp_axe.NewsNews .input_63 /deep/ .el-input__clear {
  left: -15px;
}
.lcdp_axe.NewsNews .input_73 {
  width: 200px;
  top: 60px;
  position: absolute;
  left: 5px;
  height: 30px;
  display: block;
}
.lcdp_axe.NewsNews .input_73 /deep/ .el-input__suffix .el-input__suffix-inner {
  flex-direction: row-reverse;
}
.lcdp_axe.NewsNews .input_73 /deep/ .el-input__clear {
  position: absolute;
}
.lcdp_axe.NewsNews .input_73 /deep/ .el-input__clear {
  left: -15px;
}
.lcdp_axe.NewsNews .label_4 {
  width: 56px;
  top: 60px;
  position: absolute;
  padding: 0 0 0 0;
  line-height: 30px;
  left: 20px;
  height: 30px;
  display: inline-flex;
  border-top: 0px solid rgb(220, 223, 230);
  border-right: 0px solid rgb(220, 223, 230);
  border-left: 0px solid rgb(220, 223, 230);
  border-bottom: 0px solid rgb(220, 223, 230);
}
.lcdp_axe.NewsNews .label_4 /deep/ .isShear {
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  display: block;
}
.lcdp_axe.NewsNews .label_19 {
  width: 56px;
  top: 60px;
  position: absolute;
  padding: 0 0 0 0;
  line-height: 30px;
  left: 20px;
  height: 30px;
  display: inline-flex;
  border-top: 0px solid rgb(220, 223, 230);
  border-right: 0px solid rgb(220, 223, 230);
  border-left: 0px solid rgb(220, 223, 230);
  border-bottom: 0px solid rgb(220, 223, 230);
}
.lcdp_axe.NewsNews .label_19 /deep/ .isShear {
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  display: block;
}
.lcdp_axe.NewsNews .label_36 {
  top: 100px;
  position: absolute;
  left: 62px;
  display: block;
}
.lcdp_axe.NewsNews .label_60 {
  top: 24px;
  position: absolute;
  left: 32px;
  display: block;
}
.lcdp_axe.NewsNews .label_62 {
  top: 70px;
  position: absolute;
  left: 32px;
  display: block;
}
.lcdp_axe.NewsNews .label_64 {
  top: 116px;
  position: absolute;
  left: 32px;
  display: block;
}
.lcdp_axe.NewsNews .label_67 {
  top: 222px;
  position: absolute;
  left: 34px;
  display: flex;
}
.lcdp_axe.NewsNews .label_67 /deep/ .isShear {
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  display: block;
}
.lcdp_axe.NewsNews .label_72 {
  width: 56px;
  top: 60px;
  position: absolute;
  padding: 0 0 0 0;
  line-height: 30px;
  left: 20px;
  height: 30px;
  display: inline-flex;
  border-top: 0px solid rgb(220, 223, 230);
  border-right: 0px solid rgb(220, 223, 230);
  border-left: 0px solid rgb(220, 223, 230);
  border-bottom: 0px solid rgb(220, 223, 230);
}
.lcdp_axe.NewsNews .label_72 /deep/ .isShear {
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  display: block;
}
.lcdp_axe.NewsNews .tab_17 {
  width: calc(100% - 0px - 0px);
  top: 0;
  right: 0;
  position: absolute;
  left: 0;
  height: calc(100% - 0px - 0px);
  display: block;
  bottom: 0;
}
.lcdp_axe.NewsNews .tab_17 /deep/ .el-tabs__item {
  overflow: hidden;
}
.lcdp_axe.NewsNews .tab_17 /deep/ .el-tabs__header {
  margin: 0;
  border: none;
}
.lcdp_axe.NewsNews .tab_17 /deep/ .el-tabs__header .el-tabs__item .el-tooltip {
  text-overflow: clip;
}
.lcdp_axe.NewsNews .tab_17 /deep/ .el-tabs__header .el-tabs__item .el-tooltip {
  overflow: visible;
}
.lcdp_axe.NewsNews .table_3 {
  width: calc(100% - 0px - 0px);
  top: 0;
  right: 0;
  position: absolute;
  left: 0;
  height: calc(100% - 0px - 0px);
  display: block;
  bottom: 0;
}
::v-deep .el-pagination {
  position: fixed;
  bottom: 10px;
  right: 20px;
  font-weight: normal;
}
.lcdp_axe.NewsNews .table_3 /deep/ .page .el-pagination {
  text-align: right;
  padding: 0 20px;
}
.lcdp_axe.NewsNews .table_26 {
  width: calc(100% - 0px - 0px);
  top: 0;
  right: 0;
  position: absolute;
  left: 0;
  height: calc(100% - 0px - 0px);
  display: block;
  bottom: 0;
}
.lcdp_axe.NewsNews .table_26 /deep/ .page .el-pagination {
  text-align: right;
  padding: 0 20px;
}
.lcdp_axe.NewsNews .table_79 {
  width: calc(100% - 0px - 0px);
  top: 0;
  right: 0;
  position: absolute;
  left: 0;
  height: calc(100% - 0px - 0px);
  display: block;
  bottom: 0;
}
.lcdp_axe.NewsNews .table_79 /deep/ .page .el-pagination {
  text-align: right;
  padding: 0 20px;
}
.lcdp_axe.NewsNews .textarea_65 {
  top: 116px;
  position: absolute;
  left: 122px;
  display: block;
}
.lcdp_axe.NewsNews .textarea_65 /deep/ textarea::-webkit-input-placeholder {
  font-family: element-icons;
}
.lcdp_axe.NewsNews .textarea_65 /deep/ textarea {
  height: 90px;
}
.jxd_hyperlinks_span {
  color: rgb(58, 142, 230);
  cursor: pointer;
}
::v-deep .el-tabs__active-bar {
  width: 0px !important;
  background: transparent !important;
}

/*去掉切换时el-tab-pane底部的蓝色下划线*/
::v-deep .el-tabs__active-bar {
  background-color: transparent !important;
}

/*去掉tabs底部的下划线*/
::v-deep .el-tabs__nav-wrap::after {
  position: static !important;
}
::v-deep .el-tabs__header {
  padding: 12px !important;
  background: #fff;
  margin: 0px !important;
}
::v-deep .el-tabs.el-tabs--top {
  margin: 15px !important;
}
::v-deep .el-tabs__content {
  background: #fff;
  border-top: 1px solid #e1e1e1;
}
::v-deep .el-pagination.is-background .el-pager li:not(.disabled).active {
  background-color: var(--c-themeColor);
  color: #ffffff !important;
}
::v-deep .el-pagination.is-background .el-pager li:not(.disabled):hover {
  color: var(--c-themeColor);
}
::v-deep .number.active:not(.disabled).active {
  color: var(--c-themeColor) !important;
}
::v-deep .el-pagination__sizes .el-input .el-input__inner:hover {
  border-color: var(--c-themeColor);
}
.jxd_additional.lcdp_axe .jxd_ins_elButton.default:hover {
  width: 60px;
  top: 60px;
  position: absolute;
  line-height: 30px;
  left: 220px;
  height: 30px;
  display: block;
  background: var(--c-mouseEnterColor) !important;
}
::v-deep .el-pager li:hover {
  color: var(--c-themeColor);
}
.btn-search {
  width: 100% !important;
  margin-top: -10px;
  padding: 0 8px;
  height: 35px;
}
</style>
<style></style>
<!-- @begin style:after # 自定义 style 代码块（较高优先级） -->
<style lang="scss" scoped>
.jxd_ins_hTableV1 {
  border: none !important;
}
.inline-input {
  // 搜索
  width: 500px;
  color: #c2c7cc;
  margin-left: 20px;
  margin-top: 16px;
  border-radius: 18px;
  :deep(.el-input__inner) {
    width: 500px;
    height: 32px;
    background: #F5F5F5;
    border: none;
    border-radius: 18px;
  }
  .el-icon-search {
    line-height: 32px;
  }
}
.content-div {
  height: calc(100% - 150px);
  overflow: auto;
  &:hover {
    overflow: auto;
  }
}
.jxd_ins_elContainer ::v-deep {
  padding: 0!important;
}
</style>
<!-- @end style:after -->
