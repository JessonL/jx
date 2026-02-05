<template>
  <div class="lcdp_axe_main" v-show="alreadyLoad">
    <div class="lcdp_axe jxd_ins_elBaseWebPage jxd_additional NewsAddNews hussar_0 default">
      <!-- 区域 -->
      <div :disabled="container_20Disabled" ref="container_20Ref" v-show="!container_20Hidden" class="container_20 jxd_ins_elContainer lay-container default">
        <!-- 区域 -->
        <div :disabled="container_28Disabled" ref="container_28Ref" v-show="!container_28Hidden" class="container_28 jxd_ins_elContainer lay-container default">
          <!-- 标签 -->
          <span :class="{ isFlex: !label_5Hidden }" id="NewsAddNewslabel_5" :disabled="label_5Disabled" @mouseover="selectStyle('label_5', 'NewsAddNewslabel_5')" v-show="!label_5Hidden" class="label_5 jxd_ins_format jxd-format-element default">
            <span style="margin-right: 4px;font-size: 14px;color: #f56c6c;">*</span>
            <el-tooltip :disabled="label_5tooltip" :open-delay="500" class="item" effect="dark" :visible-arrow="false" popper-class="el-prompt el-prompt-position el-format-tooltip">
              <div slot="content" class="el-title">
                {{ label_5Data | label_5format(label_5that) }}
              </div>
              <span class="isShear">
                <span>{{ label_5Data | label_5format(label_5that) }}</span>
              </span>
            </el-tooltip>
          </span>
          <!-- 单行文本 -->
          <el-input style="display: flex" :placeholder="isNotInter ? '请输入' : hussar_t({ key: 'common.placeholder', fallbackStr: '请输入' })" clearable :disabled="input_6Disabled" ref="input_6Ref" :type="input_6Type" v-show="!input_6Hidden" v-model="form_20FormData.newsTitle" class="input_6 jxd_ins_elInput lay-input default" @keyup.native="searchEvent" />
          <!-- 标签 -->
          <span :class="{ isFlex: !label_7Hidden }" id="NewsAddNewslabel_7" :disabled="label_7Disabled" @mouseover="selectStyle('label_7', 'NewsAddNewslabel_7')" v-show="!label_7Hidden" class="label_7 jxd_ins_format jxd-format-element default">
            <el-tooltip :disabled="label_7tooltip" :open-delay="500" class="item" effect="dark" :visible-arrow="false" popper-class="el-prompt el-prompt-position el-format-tooltip">
              <div slot="content" class="el-title">
                {{ label_7Data | label_7format(label_7that) }}
              </div>
              <span class="isShear">
                <span>{{ label_7Data | label_7format(label_7that) }}</span>
              </span>
            </el-tooltip>
          </span>
          <!-- 单行文本 -->
          <el-input style="display: flex" :placeholder="isNotInter ? '请输入' : hussar_t({ key: 'common.placeholder', fallbackStr: '请输入' })" clearable :disabled="select_8Disabled" ref="select_8Ref" :type="select_8Type" v-show="!select_8Hidden" v-model="form_20FormData.newsSubtitle" class="select_8 jxd_ins_elInput lay-input default" @keyup.native="searchEvent3" />
          <!-- 标签 -->
          <!--          <span :class="{ isFlex: !label_9Hidden }" id="NewsAddNewslabel_9" :disabled="label_9Disabled" @mouseover="selectStyle('label_9', 'NewsAddNewslabel_9')" v-show="!label_9Hidden" class="label_9 jxd_ins_format jxd-format-element default">-->
          <!--            <el-tooltip :disabled="label_9tooltip" :open-delay="500" class="item" effect="dark" :visible-arrow="false" popper-class="el-prompt el-prompt-position el-format-tooltip">-->
          <!--              <div slot="content" class="el-title">-->
          <!--                {{ label_9Data | label_9format(label_9that) }}-->
          <!--              </div>-->
          <!--              <span class="isShear">-->
          <!--                <span>{{ label_9Data | label_9format(label_9that) }}</span>-->
          <!--              </span>-->
          <!--            </el-tooltip>-->
          <!--          </span>-->
          <!-- 单选框组 -->
          <!--          <h-radio-group :disabled="dateTime_10Disabled" :class="{ disabled: dateTime_10Disabled }" :options="dateTime_10Options" :props="dateTime_10PropsData" ref="dateTime_10Ref" :theme-name="'default'" :readonly="dateTime_10Readonly" v-model="form_20FormData.showType" v-show="!dateTime_10Hidden" class="dateTime_10 jxd_ins_hRadioGroup jxd-h-radio-group default" />-->
          <!-- 标签 -->
          <span :class="{ isFlex: !label_11Hidden }" id="NewsAddNewslabel_11" :disabled="label_11Disabled" @mouseover="selectStyle('label_11', 'NewsAddNewslabel_11')" v-show="!label_11Hidden" class="label_11 jxd_ins_format jxd-format-element default">
            <span style="margin-right: 4px;font-size: 14px;color: #f56c6c;">*</span>
            <el-tooltip :disabled="label_11tooltip" :open-delay="500" class="item" effect="dark" :visible-arrow="false" popper-class="el-prompt el-prompt-position el-format-tooltip">
              <div slot="content" class="el-title">
                {{ label_11Data | label_11format(label_11that) }}
              </div>
              <span class="isShear">
                <span>{{ label_11Data | label_11format(label_11that) }}</span>
              </span>
            </el-tooltip>
          </span>
          <!-- 下拉框 -->
          <el-select
            clearable
            :placeholder="isNotInter ? '请选择' : hussar_t({ key: 'unifiedLog.choose', fallbackStr: '请选择' })"
            :disabled="checkGroup_12Disabled"
            ref="checkGroup_12Ref"
            popper-class="checkGroup_12d6a18c6f-2ac1-468a-a558-fde8e36cd0b1 element-ins-select default"
            @visible-change="checkGroup_12OnShowDrop" v-show="!checkGroup_12Hidden"
            v-model="form_20FormData.typeId"
            class="checkGroup_12 jxd_ins_elSelect lay-select default"
            @change="searchEvent1"
          >
            <el-option v-for="(option, index) in checkGroup_12Options" :ref="'checkGroup_12OptionRef' + index" :label="option.label" :key="option.value" :value="option.value" />
          </el-select>
          <!-- 按钮 -->
          <!-- 标签 -->
          <span :class="{ isFlex: !label_22Hidden }" id="NewsAddNewslabel_22" :disabled="label_22Disabled" @mouseover="selectStyle('label_22', 'NewsAddNewslabel_22')" v-show="!label_22Hidden" class="label_22 jxd_ins_format jxd-format-element default">
            <span style="margin-right: 4px;font-size: 14px;color: #f56c6c;">*</span>
            <el-tooltip :disabled="label_22tooltip" :open-delay="500" class="item" effect="dark" :visible-arrow="false" popper-class="el-prompt el-prompt-position el-format-tooltip">
              <div slot="content" class="el-title">
                {{ label_22Data | label_22format(label_22that) }}
              </div>
              <span class="isShear">
                <span>{{ label_22Data | label_22format(label_22that) }}</span>
              </span>
            </el-tooltip>
          </span>
          <!-- 下拉框 -->
          <el-select clearable :placeholder="isNotInter ? '请选择' : hussar_t({ key: 'unifiedLog.choose', fallbackStr: '请选择' })" :disabled="select_23Disabled" ref="select_23Ref" popper-class="select_23d6a18c6f-2ac1-468a-a558-fde8e36cd0b1 element-ins-select default" @visible-change="select_23OnShowDrop" v-show="!select_23Hidden" v-model="form_20FormData.fromResource" class="select_23 jxd_ins_elSelect lay-select default" @change="searchEvent2">
            <el-option v-for="(option, index) in select_23Options" :ref="'select_23OptionRef' + index" :label="option.label" :key="option.value" :value="option.value" />
          </el-select>
          <!-- 标签 -->
          <span :class="{ isFlex: !label_24Hidden }" id="NewsAddNewslabel_24" :disabled="label_24Disabled" @mouseover="selectStyle('label_24', 'NewsAddNewslabel_24')" v-show="!label_24Hidden" class="label_24 jxd_ins_format jxd-format-element default">
            <el-tooltip :disabled="label_24tooltip" :open-delay="500" class="item" effect="dark" :visible-arrow="false" popper-class="el-prompt el-prompt-position el-format-tooltip">
              <div slot="content" class="el-title">
                {{ label_24Data | label_24format(label_24that) }}
              </div>
              <span class="isShear">
                <span>{{ label_24Data | label_24format(label_24that) }}</span>
              </span>
            </el-tooltip>
          </span>
          <!-- 下拉框 -->
          <el-select clearable :placeholder="isNotInter ? '请选择' : hussar_t({ key: 'unifiedLog.choose', fallbackStr: '请选择' })" :disabled="select_25Disabled" ref="select_25Ref" popper-class="select_25d6a18c6f-2ac1-468a-a558-fde8e36cd0b1 element-ins-select default" @visible-change="select_25OnShowDrop" v-show="!select_25Hidden" v-model="form_20FormData.newsType" class="select_25 jxd_ins_elSelect lay-select default" @change="select_25Change">
            <el-option v-for="(option, index) in select_25Options" :ref="'select_25OptionRef' + index" :label="option.label" :key="option.value" :value="option.value" />
          </el-select>
          <!-- 标签 -->
          <span :class="{ isFlex: !label_26Hidden }" id="NewsAddNewslabel_26" :disabled="label_26Disabled" @mouseover="selectStyle('label_26', 'NewsAddNewslabel_26')" v-show="!label_26Hidden" class="label_26 jxd_ins_format jxd-format-element default">
            <el-tooltip :disabled="label_26tooltip" :open-delay="500" class="item" effect="dark" :visible-arrow="false" popper-class="el-prompt el-prompt-position el-format-tooltip">
              <div slot="content" class="el-title">
                {{ label_26Data | label_26format(label_26that) }}
              </div>
              <span class="isShear">
                <span>{{ label_26Data | label_26format(label_26that) }}</span>
              </span>
            </el-tooltip>
          </span>
          <!-- 下拉框 -->
          <el-select clearable :placeholder="isNotInter ? '请选择' : hussar_t({ key: 'unifiedLog.choose', fallbackStr: '请选择' })" :disabled="select_27Disabled" ref="select_27Ref" popper-class="select_27d6a18c6f-2ac1-468a-a558-fde8e36cd0b1 element-ins-select default" @visible-change="select_27OnShowDrop" v-show="!select_27Hidden" v-model="form_20FormData.top" class="select_27 jxd_ins_elSelect lay-select default">
            <el-option v-for="(option, index) in select_27Options" :ref="'select_27OptionRef' + index" :label="option.label" :key="option.value" :value="option.value" />
          </el-select>
          <!-- 隐藏域 -->
          <input type="hidden" v-model="form_20FormData.newsId" class="hidden_41 jxd_ins_elHidden lay-hidden default">
          <!-- 标签 -->
          <span :class="{ isFlex: !label_42Hidden }" id="NewsAddNewslabel_42" :disabled="label_42Disabled" @mouseover="selectStyle('label_42', 'NewsAddNewslabel_42')" v-show="!label_42Hidden" class="label_42 jxd_ins_format jxd-format-element default">
            <span style="margin-right: 4px;font-size: 14px;color: #f56c6c;">*</span>
            <el-tooltip :disabled="label_42tooltip" :open-delay="500" class="item" effect="dark" :visible-arrow="false" popper-class="el-prompt el-prompt-position el-format-tooltip">
              <div slot="content" class="el-title">
                {{ label_42Data | label_42format(label_42that) }}
              </div>
              <span class="isShear">
                <span>{{ label_42Data | label_42format(label_42that) }}</span>
              </span>
            </el-tooltip>
          </span>
          <!-- 单图片上传 -->
          <div :class="{ disabled: imgUpload_43Disabled }" ref="imgUpload_43Ref" :disabled="imgUpload_43Disabled" v-show="!imgUpload_43Hidden" class="imgUpload_43 jxd_ins_elSingleImgUpload lay-singleImg-upload default">
            <div class="el-upload-list el-upload-list--picture-card" v-if="imgUpload_43AuthSrcData">
              <div class="el-upload-list__item is-success">
                <blob-img class="flex-img__image" :src="imgUpload_43AuthSrcData" />
                <span v-if="!imgUpload_43Disabled">
                  <label class="el-upload-list__item-status-label"><i class="el-icon-upload-success el-icon-check" /></label>
                </span>
                <span class="el-upload-list__item-actions">
                  <span v-if="!imgUpload_43Disabled">
                    <span class="el-upload-list__item-delete"><i class="el-icon-delete" @click.stop="imgUpload_43HandleRemove()" /></span>
                    <span class="el-upload-list__item-preview"><i class="el-icon-zoom-in" @click.stop="imgUpload_43HandlePreview()" /></span>
                  </span>
                </span>
              </div>
            </div>
            <el-upload v-else class="jxd-upload-item" :http-request="imgUpload_43UploadMethod" :action="imgUpload_43UploadApi" :headers="Headers" :show-file-list="false" accept="image/jpeg,image/jpg,image/png" :on-success="imgUpload_43UploadSuccess" :before-upload="imgUpload_43BeforeUpload" :disabled="imgUpload_43Disabled" ref="coverImage_43Ref">
              <i class="jxd-uploader-icon el-icon-plus" />
            </el-upload>
            <input type="hidden" v-model="form_20FormData.coverImage">
            <el-dialog class="jxd_ins_elDialog upload-img-dialog" :visible.sync="imgUpload_43DialogVisible" :append-to-body="true">
              <blob-img class="flex-img__image" :src="imgUpload_43AuthSrcData" />
            </el-dialog>
          </div>
          <!-- 按钮 -->
        </div>
        <!-- 区域 -->
        <div :disabled="container_34Disabled" ref="container_34Ref" v-show="!container_34Hidden" class="container_34 jxd_ins_elContainer lay-container default">
          <!-- 多图片上传 -->
          <div style="width: 400px;" :class="{ disabled: mImgUpload_29Disabled }" ref="mImgUpload_29ImgUpload" :disabled="mImgUpload_29Disabled" v-show="!mImgUpload_29Hidden" class="mImgUpload_29 jxd_ins_elMultipleUpload lay-multipleImg-upload default">
            <!--            图片上传测试开始-->
            <div class="config-item" style="width: 400px;">
              <div class="bannerPictureList-class" v-for="(item,index) in form_20FormData.sysEimNewsFile" :key="index">
                <el-card class="box-card">
                  <div slot="header" class="clearfix" style="display:flex;float: right;cursor: pointer">
                    <i
                      class="el-icon-delete"
                      @click="deleteModule(index)"
                    />
                  </div>
                  <div class="login-layout">
                    <div prop="innerBackground" class="login-layout-style el-form-item" style="display: contents">
                      <div class="el-upload-list el-upload-list--picture-card" v-if="item.fileId">
                        <div class="el-upload-list__item is-success">
                          <blob-img class="flex-img__image" v-if="item.fileId" :src="`/attachment/showPicture?image=` + item.fileId" />
                          <span v-if="item.fileId">
                            <label class="el-upload-list__item-status-label"><i class="el-icon-upload-success el-icon-check" /></label>
                          </span>
                          <span class="el-upload-list__item-actions">
                            <span v-if="item.fileId">
                              <span class="el-upload-list__item-delete"><i class="el-icon-delete" @click.stop="delImg(item,index)" /></span>
                              <span class="el-upload-list__item-preview"><i class="el-icon-zoom-in" @click.stop="imgUploadHandlePreview(item,index)" /></span>
                            </span>
                          </span>
                        </div>
                      </div>
                      <el-upload
                        v-else
                        ref="uploadRef"
                        :disabled="imgUploadDisabled"
                        class="jxd-upload-item"
                        accept="image/jpeg,image/jpg,image/png"
                        action=""
                        :show-file-list="false"
                        :before-upload="imgUpload_43BeforeUpload"
                        :on-success="imgUploadSuccess"
                        :http-request="(param) =>imgUploadMethod(param,item)"
                      >
                        <i class="jxd-uploader-icon el-icon-plus" style="margin-top: 50px" />
                      </el-upload>
                      <el-dialog class="jxd_ins_elDialog upload-img-dialog" :visible.sync="imgUploadDialogVisible" :append-to-body="true" @close="cleanImg">
                        <blob-img class="flex-img__image" v-if="selectedImg" :src="selectedImg" />
                      </el-dialog>
                    </div>
                  </div>
                  <div style="margin-left: 10px;width: 100%;">
                    <el-input :placeholder="hussar_t({ key: 'common.pictureDesc', fallbackStr: '图片描述'})" maxlength="1000" type="textarea" v-model="item.depict" class="jxd-textareaicon-item video-input jxd_ins_elTextArea lay-textarea default" />
                  </div>
                </el-card>
              </div>
              <div class="schedule-save-btn" style="font-size: 14px" @click="addPicture()">{{ hussar_t({ key: 'common.addPicture', fallbackStr: '添加图片'}) }}</div>
              <!--              <el-button class="el-button drawer-btn-cancel picture-add" @click="addPicture()">-->
              <!--                <div class="icon-add"></div><div class="picture-add-span">添加图片</div>-->
              <!--              </el-button>-->
            </div>
            <!--            图片上传测试结束-->

          </div>
          <!-- 标签 -->
          <span :class="{ isFlex: !label_30Hidden }" id="NewsAddNewslabel_30" :disabled="label_30Disabled" @mouseover="selectStyle('label_30', 'NewsAddNewslabel_30')" v-show="!label_30Hidden" class="label_30 jxd_ins_format jxd-format-element default">
            <el-tooltip :disabled="label_30tooltip" :open-delay="500" class="item" effect="dark" :visible-arrow="false" popper-class="el-prompt el-prompt-position el-format-tooltip">
              <div slot="content" class="el-title">
                {{ label_30Data | label_30format(label_30that) }}
              </div>
              <span class="isShear">
                <span>{{ label_30Data | label_30format(label_30that) }}</span>
              </span>
            </el-tooltip>
          </span>
        </div>
        <!-- 区域 -->
        <div :disabled="container_35Disabled" ref="container_35Ref" v-show="!container_35Hidden" class="container_35 jxd_ins_elContainer lay-container default">
          <!-- 标签 -->
          <span :class="{ isFlex: !label_32Hidden }" id="NewsAddNewslabel_32" :disabled="label_32Disabled" @mouseover="selectStyle('label_32', 'NewsAddNewslabel_32')" v-show="!label_32Hidden" class="label_32 jxd_ins_format jxd-format-element default">
            <el-tooltip :disabled="label_32tooltip" :open-delay="500" class="item" effect="dark" :visible-arrow="false" popper-class="el-prompt el-prompt-position el-format-tooltip">
              <div slot="content" class="el-title">
                {{ label_32Data | label_32format(label_32that) }}
              </div>
              <span class="isShear">
                <span class="viodeo_required">*</span>
                <span>{{ label_32Data | label_32format(label_32that) }}</span>
              </span>
            </el-tooltip>
          </span>
          <!-- 单视频上传 -->
          <!--        视频上传测试-->
          <div class="imgUpload_46">
            <el-upload
              class="avatar-uploader"
              :on-progress="uploadVideoProcess"
              :on-success="handleVideoSuccess"
              :before-upload="beforeUploadVideo"
              :show-file-list="false"
              :action="imgUpload_46UploadApi"
              :headers="Headers"
            >
              <video
                v-if="videoForm.showVideoPath != '' && !videoFlag"
                class="avatar video-avatar"
                controls="controls"
                :autoplay="true"
                muted
                loop
                type="video/mp4"
                :src="videoForm.showVideoPath"
                :data-href="videoForm.showVideoPath"
              >
                <!--                <source :src="videoForm.showVideoPath" :data-href="videoForm.showVideoPath" type="video/mp4">-->
              </video>
              <i v-else-if="videoForm.showVideoPath == '' && !videoFlag" class="el-icon-plus avatar-uploader-icon" />
              <el-progress
                v-if="videoFlag == true"
                type="circle"
                :percentage="videoUploadPercent"
                style="margin-top: 7px"
              />
            </el-upload>
            <el-input type="textarea" style="margin-left: 60px;height: 178px;width: 300px" maxlength="1000" class="jxd-textareaicon-item video-input jxd_ins_elTextArea lay-textarea default" resize="none" v-model="videoForm.showVideoDesc" :placeholder="hussar_t({ key: 'common.videoDesc', fallbackStr: '请输入视频描述' })" />

          </div>
          <!--          视频上传测试结束-->
        </div>
        <!-- 区域 -->
        <div :disabled="container_36Disabled" ref="container_36Ref" v-show="!container_36Hidden" class="container_36 jxd_ins_elContainer lay-container default">
          <!-- 标签 -->
          <span :class="{ isFlex: !label_14Hidden }" id="NewsAddNewslabel_14" :disabled="label_14Disabled" @mouseover="selectStyle('label_14', 'NewsAddNewslabel_14')" v-show="!label_14Hidden" class="label_14 jxd_ins_format jxd-format-element default">
            <el-tooltip :disabled="label_14tooltip" :open-delay="500" class="item" effect="dark" :visible-arrow="false" popper-class="el-prompt el-prompt-position el-format-tooltip">
              <div slot="content" class="el-title">
                {{ label_14Data | label_14format(label_14that) }}
              </div>
              <span class="isShear">
                <span>{{ label_14Data | label_14format(label_14that) }}</span>
              </span>
            </el-tooltip>
          </span>
          <!-- 富文本 -->
          <h-rich-text :placeholder="hussar_t({ key: 'common.placeholder', fallbackStr: '请输入' })" :get-blob-src="richText_33GetBlobSrc" :headers="Headers" :theme-name="'default'" :disabled="richText_33Disabled" :hover-toolbar-text-menu-keys="richText_33HoverToolbarTextMenuKeys" ref="richText_33Ref" :text-content.sync="richText_33TextContent" :html-content.sync="form_20FormData.newsContent" :props="richText_33PropsData" v-show="!richText_33Hidden" class="richText_33 jxd_ins_hRichText lay-richText default" />
          <!-- 标签 -->
          <span :class="{ isFlex: !label_37Hidden }" id="NewsAddNewslabel_37" :disabled="label_37Disabled" @mouseover="selectStyle('label_37', 'NewsAddNewslabel_37')" v-show="!label_37Hidden" class="label_37 jxd_ins_format jxd-format-element default">
            <el-tooltip :disabled="label_37tooltip" :open-delay="500" class="item" effect="dark" :visible-arrow="false" popper-class="el-prompt el-prompt-position el-format-tooltip">
              <div slot="content" class="el-title">
                {{ label_37Data | label_37format(label_37that) }}
              </div>
              <span class="isShear">
                <span>{{ label_37Data | label_37format(label_37that) }}</span>
              </span>
            </el-tooltip>
          </span>
          <!-- 单行文本 -->
          <el-input style="display: flex" :placeholder="isNotInter ? '请输入' : hussar_t({ key: 'common.placeholder', fallbackStr: '请输入' })" clearable :disabled="input_38Disabled" ref="input_38Ref" :type="input_38Type" v-show="!input_38Hidden" v-model="form_20FormData.url" class="input_38 jxd_ins_elInput lay-input default" @keyup.native="searchEvent4" />
          <!-- 附件上传 -->
          <h-attachment-upload :before-upload="upload_39HandleBeforeUpload" :convert="upload_39FileListConvert" :btn-disabled="upload_39BtnDisabled" :file-ids.sync="upload_39FileIds" :file-list-datas="form_20FormData.sysEimNewsFile" :percentage="upload_39Percentage" @fileAdd="upload_39FileAdd" :disabled="upload_39Disabled" :http-request="upload_39UploadMethod" :max-number="upload_39MaxNumber" ref="upload_39Ref" :is-max-number="upload_39IsMaxNumber" :theme-name="'default'" :attach-down-load="upload_39AttachDownLoad" :on-progress="upload_39OnUploadProgress" :file-list.sync="upload_39FileList" :upload-api="upload_39UploadApi" :file-lists="upload_39FileLists" :is-load="upload_39IsLoad" :headers="upload_39Headers" model-type="mulitTable" :props="upload_39Props" :upload-success="upload_39UploadSuccess" :attach-delete="upload_39AttachDelete" :show-progress="upload_39ShowProgress" :pointer-events="upload_39EchoDisabled" v-show="!upload_39Hidden" class="upload_39 jxd_ins_hattachmentUpload lay-attachment-upload default" />
          <!-- 标签 -->
          <span :class="{ isFlex: !label_40Hidden }" id="NewsAddNewslabel_40" :disabled="label_40Disabled" @mouseover="selectStyle('label_40', 'NewsAddNewslabel_40')" v-show="!label_40Hidden" class="label_40 jxd_ins_format jxd-format-element default">
            <el-tooltip :disabled="label_40tooltip" :open-delay="500" class="item" effect="dark" :visible-arrow="false" popper-class="el-prompt el-prompt-position el-format-tooltip">
              <div slot="content" class="el-title">
                {{ label_40Data | label_40format(label_40that) }}
              </div>
              <span class="isShear">
                <span>{{ label_40Data | label_40format(label_40that) }}</span>
              </span>
            </el-tooltip>
          </span>
        </div>
        <!-- 按钮 -->
        <div style="display: flex;justify-content:center;margin-top: 110px;">
          <el-button tabindex="" :disabled="button_2Disabled" ref="button_2Ref" v-show="!button_2Hidden" class="button_2 jxd_ins_elButton lay-btn button_additional default" @click="button_2Click">
            <i class="" />
            <span>{{ isNotInter ? '保存' : hussar_t({ key: 'common.save', fallbackStr: '保存'}) }}</span>
          </el-button>
          <el-button tabindex="" :disabled="button_44Disabled" ref="button_44Ref" v-show="!button_44Hidden" class="button_44 jxd_ins_elButton lay-btn button_additional default" @click="button_44Click">
            <i class="" />
            <span>{{ isNotInter ? '发布' : hussar_t({ key: 'noticePage.publish', fallbackStr: '发布'}) }}</span>
          </el-button>
          <el-button tabindex="" :disabled="button_21Disabled" ref="button_21Ref" v-show="!button_21Hidden" class="button_21 jxd_ins_elButton lay-btn button_additional default" @click="button_21Click">
            <i class="" />
            <span>{{ isNotInter ? '取消' : hussar_t({ key: 'common.cancel', fallbackStr: '取消'}) }}</span>
          </el-button>
        </div>
        <div>
          <br>
          <br>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import * as HussarRouter from '@/utils/HussarRouter';
import * as _ from 'lodash';
import * as flowAuth from '@/api/bpm/flowAuth';
import * as sysEimNews from '../../api/news/syseimnews';
import * as sysEimNewsFromresource from '../../api/news/syseimnewsfromresource';
import * as sysEimNewsType from '../../api/news/syseimnewstype';
import { PREFIX } from '../../api/news/prefixCommon';
import { formatSelectStyle } from '@/pages/index/utils/lowcode/formatUtil';
import { uploadHeaders } from '@/pages/index/utils/lowcode/AttachmentUploadUtil';
import { validate, hussarXssUtils, hussarRequest, BlobImg, hussarAxiosRequestUtils, caching } from 'hussar-base';
import { hussar_t } from 'hussar-i18n';
/* @begin definitions # 页面局部定义 */
/* @end definitions */
export default {
  name: 'NewsAddNews',
  components: {
    BlobImg
  },
  props: {
    isNotInter: {
      type: Boolean,
      default: false,
    }
  },
  data() {
    return {
      bgUpDisable: false,
      videoFlag: false,
      videoUploadPercent: '',
      isShowUploadVideo: false,
      videoForm: {
        showVideoPath: '',
        showVideoDesc: ''
      },

      alreadyLoad: false, // 页面的alreadyLoad属性
      button_2Disabled: false, // 按钮的禁用属性
      button_2Hidden: false, // 按钮的隐藏属性
      button_21Disabled: false, // 按钮的禁用属性
      button_21Hidden: false, // 按钮的隐藏属性
      button_44Disabled: false, // 按钮的禁用属性
      button_44Hidden: false, // 按钮的隐藏属性
      checkGroup_12Disabled: false, // 下拉框的禁用属性
      checkGroup_12Hidden: false, // 下拉框的隐藏属性
      checkGroup_12OptionLoadReturnValue: {},
      checkGroup_12Options: [
        {
          label: '选项1',
          value: '1'
        },
        {
          label: '选项2',
          value: '2'
        },
        {
          label: '选项3',
          value: '3'
        },
        {
          label: '选项4',
          value: '4'
        }
      ], // 下拉框的data变量
      container_20Disabled: false, // 区域的禁用属性
      container_20Hidden: false, // 区域的隐藏属性
      container_28Disabled: false, // 区域的禁用属性
      container_28Hidden: false, // 区域的隐藏属性
      container_34Disabled: false, // 区域的禁用属性
      container_34Hidden: true, // 区域的隐藏属性
      container_35Disabled: false, // 区域的禁用属性
      container_35Hidden: true, // 区域的隐藏属性
      container_36Disabled: false, // 区域的禁用属性
      container_36Hidden: true, // 区域的隐藏属性
      dateTime_10Disabled: false, // 单选框组的禁用属性
      dateTime_10Hidden: false, // 单选框组的隐藏属性
      dateTime_10Options: [
        { name: '上下布局', value: '1' },
        { name: '左右布局', value: '2' }
      ], // 单选框组的data变量
      dateTime_10PropsData: {
        select: 'yyyy-MM-dd',
        cusValue: '',
        isStyleOver: false,
        isBorder: false,
        reference: [{ componentQuote: { isGetLength: false, mapping: [], configData: '', dataType: 'string', calData: [], formula: '', implementFunction: [], type: 'instance', instanceKey: 'form_20', instanceData: ['data', '601df680-22b7-11ee-9db8-07f26cb50d99'] }, name: '', specialQuote: { isGetLength: false, mapping: [], configData: '', dataType: 'string', calData: [], formula: '', implementFunction: [], type: '', instanceKey: '', instanceData: [] }, currentData: ['value'] }],
        styleType: 'default',
        default: { defaultActive: false, defaultValue: '', defaultType: 1 },
        readonly: false,
        cusLabel: '',
        valueType: 'date',
        startPlaceholder: '开始日期',
        showWordLimit: false,
        options: [
          { changedField: 'name', name: '上下布局', value: '1', isDisplay: false },
          { changedField: 'name', name: '左右布局', value: '2', isDisplay: false }
        ],
        disabled: false,
        exegesis: '',
        placeholder: this.isNotInter ? '请选择' : hussar_t({ key: 'unifiedLog.choose', fallbackStr: '请选择' }),
        endPlaceholder: '结束日期',
        rangeSeparator: '-',
        linkPanels: false,
        isBorderRadius: true,
        isPlaceholderFontSize: false,
        maxlength: 1,
        format: 'yyyy-MM-dd',
        isRange: false,
        isShadow: false,
        isOptionAutoWidth: false
      },
      dateTime_10Readonly: false, // 单选框组的只读属性
      form_20FormCheck: {
        newsId: true,
        newsTitle: true,
        newsSubtitle: true,
        typeId: true,
        top: true,
        newsContent: true,
        url: true,
        fromResource: true,
        newsType: true,
        showType: true,
        coverImage: true,
        pictureId: true,
        sysEimNewsFile: true,
        fileId: true
      }, // 表单验证属性
      form_20FormData: {
        newsId: '',
        newsTitle: '',
        newsSubtitle: '',
        typeId: '',
        top: '0',
        newsContent: '',
        url: '',
        fromResource: '',
        newsType: '0',
        showType: '1',
        coverImage: '',
        pictureId: '',
        sysEimNewsFile: [],
        fileId: '',
        videoId: ''
      }, // 新闻资讯表-附件表的data变量
      form_20FormDataOLD: {}, // 表单的验证所需变量
      httpApi: process.env.VUE_APP_HUSSAR_DEFAULT_API,
      imgUpload_43AuthSrcData: '',
      imgUpload_43Data: '', // 单图片上传的value变量
      imgUpload_43DialogVisible: false,
      imgUploadDialogVisible: false,
      imgUpload_43Disabled: false, // 单图片上传的禁用属性
      imgUploadDisabled: false,
      imgUpload_43FileName: '', // 单图片上传的fileName变量
      imgUpload_43Hidden: false, // 单图片上传的隐藏属性
      imgUpload_43UploadApi: process.env.VUE_APP_HUSSAR_DEFAULT_API + '/attachment/uploadfilewithdrag',
      imgUpload_46AuthSrcData: '',
      imgUpload_46Data: '', // 单图片上传的value变量
      imgUpload_46DialogVisible: false,
      imgUpload_46Disabled: false, // 单图片上传的禁用属性
      imgUpload_46FileId: '', // 单图片上传的fileId变量
      imgUpload_46FileName: '', // 单图片上传的fileName变量
      imgUpload_46Hidden: false, // 单图片上传的隐藏属性
      imgUpload_46UploadApi: process.env.VUE_APP_HUSSAR_DEFAULT_API + '/attachment/uploadfilewithdrag',
      input_6Disabled: false, // 单行文本的禁用属性
      input_6Hidden: false, // 单行文本的隐藏属性
      input_6Type: 'text', // 单行文本的type属性
      input_38Disabled: false, // 单行文本的禁用属性
      input_38Hidden: false, // 单行文本的隐藏属性
      input_38Type: 'text', // 单行文本的type属性
      isFirstCreate: true, // 页面的isFirstCreate属性
      label_5Data: this.isNotInter ? '主标题' : hussar_t({ key: 'newsList.mainTitle', fallbackStr: '主标题' }), // 标签的value变量
      label_5Disabled: false, // 标签的禁用属性
      label_5Hidden: false, // 标签的隐藏属性
      label_5that: this,
      label_5tooltip: false,
      label_7Data: this.isNotInter ? '副标题' : hussar_t({ key: 'newsList.subTitle', fallbackStr: '副标题' }), // 标签的value变量
      label_7Disabled: false, // 标签的禁用属性
      label_7Hidden: false, // 标签的隐藏属性
      label_7that: this,
      label_7tooltip: false,
      label_9Data: '封面图展示', // 标签的value变量
      label_9Disabled: false, // 标签的禁用属性
      label_9Hidden: false, // 标签的隐藏属性
      label_9that: this,
      label_9tooltip: false,
      label_11Data: this.isNotInter ? '新闻分类' : hussar_t({ key: 'newsList.newsClassification', fallbackStr: '新闻分类' }), // 标签的value变量
      label_11Disabled: false, // 标签的禁用属性
      label_11Hidden: false, // 标签的隐藏属性
      label_11that: this,
      label_11tooltip: false,
      label_14Data: this.isNotInter ? '文本编辑' : hussar_t({ key: 'newsList.textEditing', fallbackStr: '文本编辑' }), // 标签的value变量
      label_14Disabled: false, // 标签的禁用属性
      label_14Hidden: false, // 标签的隐藏属性
      label_14that: this,
      label_14tooltip: false,
      label_22Data: this.isNotInter ? '新闻来源' : hussar_t({ key: 'newsList.newsSource', fallbackStr: '新闻来源' }), // 标签的value变量
      label_22Disabled: false, // 标签的禁用属性
      label_22Hidden: false, // 标签的隐藏属性
      label_22that: this,
      label_22tooltip: false,
      label_24Data: this.isNotInter ? '新闻类型' : hussar_t({ key: 'newsList.newsType', fallbackStr: '新闻类型' }), // 标签的value变量
      label_24Disabled: false, // 标签的禁用属性
      label_24Hidden: false, // 标签的隐藏属性
      label_24that: this,
      label_24tooltip: false,
      label_26Data: this.isNotInter ? '是否置顶' : hussar_t({ key: 'newsList.isTop', fallbackStr: '是否置顶' }), // 标签的value变量
      label_26Disabled: false, // 标签的禁用属性
      label_26Hidden: false, // 标签的隐藏属性
      label_26that: this,
      label_26tooltip: false,
      label_30Data: hussar_t({ key: 'common.chooseImgMsg', fallbackStr: '选择图片' }), // 标签的value变量
      label_30Disabled: false, // 标签的禁用属性
      label_30Hidden: false, // 标签的隐藏属性
      label_30that: this,
      label_30tooltip: false,
      label_32Data: hussar_t({ key: 'common.videoLabel', fallbackStr: '视频' }), // 标签的value变量
      label_32Disabled: false, // 标签的禁用属性
      label_32Hidden: false, // 标签的隐藏属性
      label_32that: this,
      label_32tooltip: false,
      label_37Data: 'URL', // 标签的value变量
      label_37Disabled: false, // 标签的禁用属性
      label_37Hidden: false, // 标签的隐藏属性
      label_37that: this,
      label_37tooltip: false,
      label_40Data: this.isNotInter ? '附件' : hussar_t({ key: 'newsList.attachments', fallbackStr: '附件' }), // 标签的value变量
      label_40Disabled: false, // 标签的禁用属性
      label_40Hidden: false, // 标签的隐藏属性
      label_40that: this,
      label_40tooltip: false,
      label_42Data: this.isNotInter ? '封面图' : hussar_t({ key: 'newsList.coverImg', fallbackStr: '封面图' }), // 标签的value变量
      label_42Disabled: false, // 标签的禁用属性
      label_42Hidden: false, // 标签的隐藏属性
      label_42that: this,
      label_42tooltip: false,
      mImgUpload_29AuthSrcData: '',
      mImgUpload_29Disabled: false, // 多图片上传的禁用属性
      mImgUpload_29Files: [],
      mImgUpload_29Hidden: false, // 多图片上传的隐藏属性
      mImgUpload_29UploadApi: process.env.VUE_APP_HUSSAR_DEFAULT_API + '/attachment/uploadfilewithdrag',
      multipleImgUploadNotify: Promise.resolve(),
      richText_33Disabled: false, // 富文本的禁用属性
      richText_33Hidden: false, // 富文本的隐藏属性
      richText_33HoverToolbarTextMenuKeys: { menuKeys: ['headerSelect', 'insertCustomLink', 'bulletedList', '|', 'bold', 'through', 'color', 'bgColor', 'clearStyle'] }, // 富文本的悬浮文字菜单属性
      richText_33PropsData: { toolbarConfig: { toolbarKeys: ['headerSelect', 'blockquote', '|', 'bold', 'underline', 'italic', { title: hussar_t({ key: 'common.more', fallbackStr: '更多' }), menuKeys: ['through', 'code', 'sup', 'sub', 'clearStyle'], key: 'group-more-style' }, 'color', 'bgColor', '|', 'fontSize', 'fontFamily', 'lineHeight', '|', 'bulletedList', 'numberedList', 'todo', { title: hussar_t({ key: 'common.align', fallbackStr: '对齐' }), menuKeys: ['justifyLeft', 'justifyRight', 'justifyCenter', 'justifyJustify'], key: 'group-justify' }, { title: hussar_t({ key: 'common.indent', fallbackStr: '缩进' }), menuKeys: ['indent', 'delIndent'], key: 'group-indent' }, '|', 'emotion', 'insertCustomLink', 'uploadImage', 'uploadVideo', 'insertTable', 'codeBlock', 'divider', '|', 'undo', 'redo', '|', 'fullScreen'] }}, // 富文本的工具栏分组属性
      richText_33ShowValue: '', // 富文本的ShowValue属性
      richText_33TextContent: '', // 富文本的TextContent属性
      richText_33XssConfig: { whiteList: { sub: [], strong: [], img: ['src', 'alt', 'data-href', 'style'], code: ['class'], tbody: [], h1: ['style'], h2: ['style'], hr: [], h3: ['style'], video: ['poster', 'controls', 'width', 'height'], source: ['src', 'data-href', 'type'], h4: ['style'], h5: ['style'], sup: [], br: [], div: ['data-w-e-type', 'style', 'data-w-e-is-void'], ul: [], ol: [], table: ['style'], a: ['href', 'target'], blockquote: [], pre: [], em: [], p: ['style'], td: ['colSpan', 'rowSpan', 'width'], input: ['type', 'disabled', 'checked'], s: [], th: ['colSpan', 'rowSpan', 'width'], u: [], li: ['style'], tr: [], span: ['style'] }}, // 富文本的工具栏白名单属性
      select_8Disabled: false, // 单行文本的禁用属性
      select_8Hidden: false, // 单行文本的隐藏属性
      select_8Type: 'text', // 单行文本的type属性
      select_23Disabled: false, // 下拉框的禁用属性
      select_23Hidden: false, // 下拉框的隐藏属性
      select_23OptionLoadReturnValue: {},
      select_23Options: [
        {
          label: '选项1',
          value: '1'
        },
        {
          label: '选项2',
          value: '2'
        },
        {
          label: '选项3',
          value: '3'
        },
        {
          label: '选项4',
          value: '4'
        }
      ], // 下拉框的data变量
      select_25Disabled: false, // 下拉框的禁用属性
      select_25Hidden: false, // 下拉框的隐藏属性
      select_25Options: [
        {
          label: this.isNotInter ? '富文本' : hussar_t({ key: 'common.richTextLable', fallbackStr: '富文本' }),
          value: '0'
        },
        {
          label: this.isNotInter ? '图片' : hussar_t({ key: 'common.imgLabel', fallbackStr: '图片' }),
          value: '1'
        },
        {
          label: this.isNotInter ? '视频' : hussar_t({ key: 'common.videoLabel', fallbackStr: '视频' }),
          value: '2'
        }
      ], // 下拉框的data变量
      select_27Disabled: false, // 下拉框的禁用属性
      select_27Hidden: false, // 下拉框的隐藏属性
      select_27Options: [
        {
          label: this.isNotInter ? '是' : hussar_t({ key: 'common.yes', fallbackStr: '是' }),
          value: '1'
        },
        {
          label: this.isNotInter ? '否' : hussar_t({ key: 'common.no1', fallbackStr: '否' }),
          value: '0'
        }
      ], // 下拉框的data变量
      upload_39Disabled: false, // 附件上传的禁用属性
      upload_39FileIds: '',
      upload_39FileList: [],
      upload_39FileUploading: false,
      upload_39IsMaxNumber: false,
      upload_39CloseDisabled: false,
      upload_39MaxNumber: 1,
      upload_39IsNowUpload: true,
      upload_39FileIndex: 0,
      upload_39ReplaceList: [],
      upload_39IsShowTooltip: false,
      upload_39IsLoad: false,
      upload_39CheckBad: false,
      upload_39BtnDisabled: false,
      upload_39EchoDisabled: false,
      upload_39FileLists: [],
      upload_39Hidden: false, // 附件上传的隐藏属性
      upload_39Percentage: 0,
      upload_39Props: {
        isUploadSize: false,
        uploadApi: '/attachment/uploadfilewithdrag',
        hidden: false,
        uploadTimeParam: '',
        isCommBoxShadow: false,
        showProgress: false,
        vmIconClassName: 'el-icon-upload',
        queryApi: 'attachment/uploadFileQuery',
        isDragText: false,
        isUploadType: false,
        interface: true,
        fileNameParam: '',
        isBorder: false,
        reference: [
          {
            isSpecial: true,
            componentQuote: { mapping: [], configData: '', data: {}, dataType: 'array', configDataType: '', type: 'instance', instanceDataType: '', isGetLength: false, eventParamData: [], formulaEditor: {}, calData: [], formula: '', implementFunction: [], eventParamType: '', instanceKey: 'form_20', instanceData: ['data', '75a45e90-22b7-11ee-9db8-07f26cb50d99'] },
            name: '附件信息',
            specialQuote: {
              mapping: [
                { toDataItem: 'id', fromDataItem: 'fileId' },
                { toDataItem: 'businessId', fromDataItem: 'newsId' },
                { toDataItem: 'attachmentName', fromDataItem: 'fileName' },
                { toDataItem: 'attachmentType', fromDataItem: 'fileType' },
                { toDataItem: 'lastEditor', fromDataItem: 'lastEditor' },
                { toDataItem: 'lastTime', fromDataItem: 'lastTime' }
              ],
              configData: '',
              data: {},
              dataType: 'array',
              configDataType: '',
              type: 'instance',
              instanceDataType: '',
              isGetLength: false,
              eventParamData: [],
              formulaEditor: {},
              calData: [],
              formula: '',
              implementFunction: [],
              eventParamType: '',
              instanceKey: 'form_20',
              instanceData: ['data', '75a45e90-22b7-11ee-9db8-07f26cb50d99']
            },
            currentData: ['fileData']
          }
        ],
        maxNumber: 1,
        calculateRefer: '',
        percentage: 0,
        uploadType: '*',
        isNowUpload: true,
        exegesis: '',
        disabled: false,
        text: this.isNotInter ? '点击上传' : hussar_t({ key: 'plugins.uploadButtonText', fallbackStr: '点击上传' }),
        fileUploadUnit: 'KB',
        multiFile: true,
        vmMessage: '将文件拖拽到此处，或点击上传',
        fileList: [
          { name: '附件名称附件附件.doc', id: '1', url: '' },
          { name: '附件名称附件名称.doc', id: '2', url: '' },
          { name: '附件名称附件名称.doc', id: '3', url: '' }
        ],
        isMaxNumber: false,
        isMessage: true,
        isBorderRadius: true,
        overFlow: 'auto',
        fileUploadSize: 500,
        isNowUploadStore: '',
        multiHeight: '82px',
        multiNullHeight: '80px',
        iconClassName: 'el-icon-upload',
        message: '',
        singleHeight: '82px',
        isElsp: true,
        isRightActive: false,
        invoiceContentRadius: '2px',
        isCommBorder: false,
        isUploadText: false,
        isCommBorderRadius: false,
        isShadow: false,
        fileType: ''
      },
      upload_39ShowProgress: false,
      upload_39UploadApi: process.env.VUE_APP_HUSSAR_DEFAULT_API + '/attachment/uploadfilewithdrag',
      selectedImg: ''
      /* @begin data # 自定义数据属性 */
      /* @end data */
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
    upload_39DivWidth() {
      const self = this;
      return this.$refs.upload_39Ref.offsetWidth + 'px';
    },
    upload_39Headers() {
      const self = this;
      return uploadHeaders();
    },
    publicFailLable () {
      return this.isNotInter ? '发布失败' : hussar_t({ key: 'axeLogo.publishFail', fallbackStr: '发布失败' });
    },
    publicSuccessLable() {
      return this.isNotInter ? '发布成功' : hussar_t({ key: 'axeLogo.publishSuccess', fallbackStr: '发布成功' });
    },
    requiredLable() {
      return this.isNotInter ? '此项为必填项' : hussar_t({ key: 'common.required', fallbackStr: '此项为必填项' });
    },
    uploadVideoLable() {
      return this.isNotInter ? '请上传视频' : hussar_t({ key: 'common.uploadVideoMsg', fallbackStr: '请上传视频' });
    },
    uploadImgLable() {
      return this.isNotInter ? '请上传图片' : hussar_t({ key: 'common.uploadImgMsg', fallbackStr: '请上传图片' });
    },
    saveFailLable() {
      return this.isNotInter ? '保存失败' : hussar_t({ key: 'common.saveUnsSuccessful', fallbackStr: '保存失败' });
    },
    requestFailLable() {
      return this.isNotInter ? '数据请求失败' : hussar_t({ key: 'license.dataFailed', fallbackStr: '数据请求失败' });
    },
    selectRequestFailLable() {
      return this.isNotInter ? '下拉框数据请求失败' : hussar_t({ key: 'vfg.selectDataFaild', fallbackStr: '下拉框数据请求失败' });
    },
    formRequestFailLable() {
      return this.isNotInter ? '表单数据请求失败' : hussar_t({ key: 'common.formRequestFail', fallbackStr: '表单数据请求失败' });
    },
    imgUploadSuccessLable() {
      return this.isNotInter ? '上传图片成功' : hussar_t({ key: 'common.imgUploadSuccess', fallbackStr: '上传图片成功' });
    },
    imgUploadFailLable() {
      return this.isNotInter ? '上传图片失败' : hussar_t({ key: 'common.imgUploadFail', fallbackStr: '上传图片失败' });
    },
    validateFailLable() {
      return this.isNotInter ? '校验失败' : hussar_t({ key: 'vfg.verificationFailed', fallbackStr: '校验失败' });
    },
    /* @begin computed # 自定义计算属性 */
    /* @end computed */
  },
  watch: {
    /**
     * 单图片上传的监听
     */
    'form_20FormData.coverImage': {
      handler() {
        const self = this;
        if (!self.form_20FormData.coverImage) {
          self.imgUpload_43FileName = '';
        }
      },
      deep: true
    },
    upload_39Disabled: {
      handler(newValue, oldValue) {
        const self = this;
        self.upload_39BtnDisabled = newValue;
        self.upload_39EchoDisabled = newValue;
      },
      deep: true
    },
    'upload_39FileList.length': {
      handler(newValue, oldValue) {
        const self = this;
        if (newValue !== oldValue) {
          if (self.upload_39IsMaxNumber && self.upload_39FileList.length >= self.upload_39MaxNumber) {
            self.upload_39BtnDisabled = true;
            self.$refs.upload_39Ref.$refs.uploadHover.classList.add('is-disabled');
          } else if (self.upload_39IsMaxNumber && self.upload_39FileList.length < self.upload_39MaxNumber) {
            self.upload_39BtnDisabled = false;
            self.$refs.upload_39Ref.$refs.uploadHover.classList.remove('is-disabled');
          }
        }
      },
      deep: true
    }
    /* @begin watch # 自定义侦听器 */
    /* @end watch */
  },
  methods: {
    // 标题必填校验
    searchEvent: _.debounce(function () {
      const self = this;
      if (self.newsTitle_FORM_VERIFY && self.form_20FormVerify) {
        self
          .newsTitle_FORM_VERIFY()
          .then((checkResult) => {
            let isPassCheck = true;
            checkResult.forEach((result) => {
              self.form_20FormVerify(result.field, result.result, result.errorMsg);
              if (!result.result) {
                isPassCheck = false;
              }
            });
          })
          .catch((err) => {
            self.$message.error(err.errorMsg || this.validateFailLable);
          });
      }
    }, 300, { leading: false, trailing: true }),
    // 副标题校验
    searchEvent3: _.debounce(function () {
      const self = this;
      if (self.newsSubtitle_FORM_VERIFY && self.form_20FormVerify) {
        self
          .newsSubtitle_FORM_VERIFY()
          .then((checkResult) => {
            let isPassCheck = true;
            checkResult.forEach((result) => {
              self.form_20FormVerify(result.field, result.result, result.errorMsg);
              if (!result.result) {
                isPassCheck = false;
              }
            });
          })
          .catch((err) => {
            self.$message.error(err.errorMsg || this.validateFailLable);
          });
      }
    }, 300, { leading: false, trailing: true }),
    // url校验
    searchEvent4: _.debounce(function () {
      const self = this;
      if (self.url_FORM_VERIFY && self.form_20FormVerify) {
        self
          .url_FORM_VERIFY()
          .then((checkResult) => {
            let isPassCheck = true;
            checkResult.forEach((result) => {
              self.form_20FormVerify(result.field, result.result, result.errorMsg);
              if (!result.result) {
                isPassCheck = false;
              }
            });
          })
          .catch((err) => {
            self.$message.error(err.errorMsg || this.validateFailLable);
          });
      }
    }, 300, { leading: false, trailing: true }),

    // 分类必填校验
    searchEvent1: _.debounce(function () {
      const self = this;
      if (self.typeId_FORM_VERIFY && self.form_20FormVerify) {
        self
          .typeId_FORM_VERIFY()
          .then((checkResult) => {
            let isPassCheck = true;
            checkResult.forEach((result) => {
              self.form_20FormVerify(result.field, result.result, result.errorMsg);
              if (!result.result) {
                isPassCheck = false;
              }
            });
          })
          .catch((err) => {
            self.$message.error(err.errorMsg || this.validateFailLable);
          });
      }
    }, 300, { leading: false, trailing: true }),
    // 来源必填校验
    searchEvent2: _.debounce(function () {
      const self = this;
      if (self.fromResource_FORM_VERIFY && self.form_20FormVerify) {
        self
          .fromResource_FORM_VERIFY()
          .then((checkResult) => {
            let isPassCheck = true;
            checkResult.forEach((result) => {
              self.form_20FormVerify(result.field, result.result, result.errorMsg);
              if (!result.result) {
                isPassCheck = false;
              }
            });
          })
          .catch((err) => {
            self.$message.error(err.errorMsg || this.validateFailLable);
          });
      }
    }, 300, { leading: false, trailing: true }),
    // 封面图必填校验
    searchEvent43: _.debounce(function () {
      const self = this;
      if (self.coverImage_FORM_VERIFY && self.form_20FormVerify) {
        self
          .coverImage_FORM_VERIFY()
          .then((checkResult) => {
            let isPassCheck = true;
            checkResult.forEach((result) => {
              self.form_20FormVerify(result.field, result.result, result.errorMsg);
              if (!result.result) {
                isPassCheck = false;
              }
            });
          })
          .catch((err) => {
            self.$message.error(err.errorMsg || this.validateFailLable);
          });
      }
    }, 300, { leading: false, trailing: true }),
    beforeUploadVideo(file) {
      const fileSize = file.size / 1024 / 1024 < 50;
      if (
        [
          'video/mp4',
          'video/ogg',
          'video/flv',
          'video/avi',
          'video/wmv',
          'video/rmvb',
          'video/quicktime'
        ].indexOf(file.type) == -1 // 控制格式
      ) {
        this.$message.error(this.isNotInter ? '请上传正确的视频格式' : hussar_t({ key: 'common.videoTypeMsg', fallbackStr: '请上传正确的视频格式' }));
        return false;
      }
      if (!fileSize) {
        this.$message.error(this.isNotInter ? '视频大小不能超过50MB' : hussar_t({ key: 'common.videoSizeMsg', fallbackStr: '视频大小不能超过50MB' }));
        return false;
      }
      this.isShowUploadVideo = false;
    },
    uploadVideoProcess(event, file, fileList) {
      this.videoFlag = true;
      this.videoUploadPercent = file.percentage.toFixed(0) * 1;
    },
    handleVideoSuccess(res, file) {
      this.isShowUploadVideo = true;
      this.videoFlag = false;
      this.videoUploadPercent = 0;
      if (res.success == true) {
        hussarAxiosRequestUtils
          .getImg('/attachment/fileDownload?fileId=' + res.data.id, '')
          .then((res) => {
            const content = res;
            const blob = new Blob([content], { type: 'video/mp4' });
            this.videoForm.showVideoPath = window.URL.createObjectURL(blob);
          });
        const videoFileData = {
          fileId: res.data.id,
          newsId: this.form_20FormData.newsId,
          fileName: res.data.attachmentName,
          fileType: res.data.attachmentType,
          lastEditor: res.data.lastEditor,
          lastTime: res.data.lastTime
        };
        this.form_20FormData.sysEimNewsFile.push(videoFileData);
      } else {
        this.$message.error(this.isNotInter ? '上传失败' : hussar_t({ key: 'vfg.uploadFailed', fallbackStr: '上传失败' }) + res.msg);
      }
    },

    async form_20FormCheck1(value) {
      const self = this;
      if (value === null || value === undefined || !/[\S]+/.test(value)) {
        return { result: false, errorMsg: this.requiredLable, field: 'newsTitle' };
      }
      const reg1 = /^\S{0,100}$/;
      const trimValue = value.replace(/\s+/g, ''); // 去除空格再进行字符串长度验证校验
      if ((value || value === 0) && !reg1.test(trimValue)) {
        return { result: false, errorMsg: '主标题最多可输入100个字符', field: 'newsTitle' };
      }
      return { result: true, errorMsg: '', field: 'newsTitle' };
    },
    async form_20FormCheck11(value) {
      const self = this;
      const reg1 = /^\S{0,100}$/;
      const trimValue = value.replace(/\s+/g, ''); // 去除空格再进行字符串长度验证校验
      if ((value || value === 0) && !reg1.test(trimValue)) {
        return { result: false, errorMsg: '副标题最多可输入100个字符', field: 'newsSubtitle' };
      }
      return { result: true, errorMsg: '', field: 'newsSubtitle' };
    },
    async form_20FormCheck12(value) {
      const self = this;
      const reg1 = /^\S{0,255}$/;
      if ((value || value === 0) && !reg1.test(value)) {
        return { result: false, errorMsg: this.isNotInter ? 'url最多可输入250个字符' : hussar_t({ key: 'common.urlCanEterUp50', fallbackStr: 'url最多可输入250个字符' }), field: 'url' };
      }
      return { result: true, errorMsg: '', field: 'url' };
    },
    async form_20FormCheck2(value) {
      const self = this;
      if (value === null || value === undefined || !/[\S]+/.test(value)) {
        return { result: false, errorMsg: this.requiredLable, field: 'typeId' };
      }
      return { result: true, errorMsg: '', field: 'typeId' };
    },
    async form_20FormCheck3(value) {
      const self = this;
      if (value === null || value === undefined || !/[\S]+/.test(value)) {
        return { result: false, errorMsg: this.requiredLable, field: 'fromResource' };
      }
      return { result: true, errorMsg: '', field: 'fromResource' };
    },
    async form_20FormCheck43(value) {
      const self = this;
      if (value === null || value === undefined || !/[\S]+/.test(value)) {
        return { result: false, errorMsg: this.requiredLable, field: 'coverImage' };
      }
      return { result: true, errorMsg: '', field: 'coverImage' };
    },
    /**
     * 按钮的点击事件
     */
    button_2Click() {
      const self = this;
      // 保存表单
      if (self.form_20_FORM_VERIFY && self.form_20FormVerify) {
        self
          .form_20_FORM_VERIFY()
          .then((checkResult) => {
            let isPassCheck = true;
            checkResult.forEach((result) => {
              self.form_20FormVerify(result.field, result.result, result.errorMsg);
              if (!result.result) {
                isPassCheck = false;
              }
            });
            if (!isPassCheck) {
              return;
            }
            const taskId = HussarRouter.query(self, 'taskId');
            self.form_20FormData.bpmId = taskId;
            // 判断视频是否上传
            if (self.form_20FormData.newsType === '2' && (!self.form_20FormData.sysEimNewsFile.length || !self.form_20FormData.sysEimNewsFile[0].fileId)) {
              this.$message.error(this.uploadVideoLable);
              return;
            }
            if (self.form_20FormData.newsType === '2' && self.form_20FormData.sysEimNewsFile != '') {
              self.form_20FormData.sysEimNewsFile[0].depict = this.videoForm.showVideoDesc;
            }
            // 图片类型判断图片是否上传完毕
            if (self.form_20FormData.newsType === '1') {
              for (let i = 0; i < self.form_20FormData.sysEimNewsFile.length; i++) {
                if (!self.form_20FormData.sysEimNewsFile[i].fileId) {
                  this.$message.error(this.uploadImgLable);
                  return;
                }
              }
            }
            const loading = self.$loading({
              lock: true,
              text: 'Loading',
              spinner: 'el-icon-loading',
              background: 'rgba(0, 0, 0, 0.7)'
            });
            sysEimNews
              .insertOrUpdate(self.form_20FormData)
              .then((res) => {
                if (res.code === 200 || res.code === 10000) {
                  HussarRouter.showMsg(self, this.isNotInter ? '保存成功' : hussar_t({ key: 'common.saveSuccessful', fallbackStr: '保存成功' }), 'success');
                  {
                    // 'render_router'方法的块级作用域
                    const pathObj = {
                      path: `${PREFIX.pathName}/news/news`,
                      query: {
                        refresh: true
                      }
                    };
                    HussarRouter.returnPage(self, pathObj, 2, true);
                  }
                } else {
                  HussarRouter.showMsg(self, this.saveFailLable, 'error');
                }
                loading.close();
              })
              .catch((res) => {
                HussarRouter.showMsg(self, this.requestFailLable, 'error');
                loading.close();
              });
          })
          .catch((err) => {
            self.$message.error(err.errorMsg || this.validateFailLable);
          });
      } else {
        console.warn('未配置表单验证规则！');
        const taskId = HussarRouter.query(self, 'taskId');
        self.form_20FormData.bpmId = taskId;
        const loading = self.$loading({
          lock: true,
          text: 'Loading',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
        });
        sysEimNews
          .insertOrUpdate(self.form_20FormData)
          .then((res) => {
            if (res.code === 200 || res.code === 10000) {
              HussarRouter.showMsg(self, this.isNotInter ? '保存成功' : hussar_t({ key: 'common.saveSuccessful', fallbackStr: '保存成功' }), 'success');
              {
                // 'render_router'方法的块级作用域
                const pathObj = {
                  path: `${PREFIX.pathName}/news/news`,
                  query: {
                    refresh: true
                  }
                };
                HussarRouter.returnPage(self, pathObj, 2, true);
              }
            } else {
              HussarRouter.showMsg(self, this.saveFailLable, 'error');
            }
            loading.close();
          })
          .catch((res) => {
            HussarRouter.showMsg(self, this.requestFailLable, 'error');
            loading.close();
          });
      }
    },
    /**
     * 按钮的点击事件
     */
    button_21Click() {
      const self = this;
      this.$router.go(-1);
      // {
      //   // 'CloseCurrPage'方法的块级作用域
      //   // 关闭当前页
      //   const closeCurrPageObj = {
      //     path: '',
      //     query: {
      //       refresh: true
      //     }
      //   };
      //   HussarRouter.returnPage(self, closeCurrPageObj, 2, true);
      // }
    },
    /**
     * 按钮的点击事件
     */
    button_44Click() {
      const self = this;
      // 保存表单
      if (self.form_20_FORM_VERIFY && self.form_20FormVerify) {
        self
          .form_20_FORM_VERIFY()
          .then((checkResult) => {
            let isPassCheck = true;
            checkResult.forEach((result) => {
              self.form_20FormVerify(result.field, result.result, result.errorMsg);
              if (!result.result) {
                isPassCheck = false;
              }
            });
            if (!isPassCheck) {
              return;
            }
            const taskId = HussarRouter.query(self, 'taskId');
            self.form_20FormData.bpmId = taskId;
            // 判断视频是否上传
            if (self.form_20FormData.newsType === '2' && (!self.form_20FormData.sysEimNewsFile.length || !self.form_20FormData.sysEimNewsFile[0].fileId)) {
              this.$message.error(this.uploadVideoLable);
              return;
            }
            if (self.form_20FormData.newsType === '2' && self.form_20FormData.sysEimNewsFile != '') {
              self.form_20FormData.sysEimNewsFile[0].depict = this.videoForm.showVideoDesc;
            }
            // 图片类型判断图片是否上传完毕
            if (self.form_20FormData.newsType === '1') {
              for (let i = 0; i < self.form_20FormData.sysEimNewsFile.length; i++) {
                if (!self.form_20FormData.sysEimNewsFile[i].fileId) {
                  this.$message.error(this.uploadImgLable);
                  return;
                }
              }
            }
            const loading = self.$loading({
              lock: true,
              text: 'Loading',
              spinner: 'el-icon-loading',
              background: 'rgba(0, 0, 0, 0.7)'
            });
            sysEimNews
              .publish(self.form_20FormData)
              .then((res) => {
                if (res.code === 200 || res.code === 10000) {
                  HussarRouter.showMsg(self, this.publicSuccessLable, 'success');
                  {
                    // 'render_router'方法的块级作用域
                    const pathObj = {
                      path: `${PREFIX.pathName}/news/news`,
                      query: {
                        refresh: true
                      }
                    };
                    HussarRouter.returnPage(self, pathObj, 2, true);
                  }
                } else {
                  HussarRouter.showMsg(self, this.publicFailLable, 'error');
                }
                loading.close();
              })
              .catch((res) => {
                HussarRouter.showMsg(self, this.requestFailLable, 'error');
                loading.close();
              });
          })
          .catch((err) => {
            self.$message.error(err.errorMsg || this.validateFailLable);
          });
      } else {
        console.warn('未配置表单验证规则！');
        const taskId = HussarRouter.query(self, 'taskId');
        self.form_20FormData.bpmId = taskId;
        const loading = self.$loading({
          lock: true,
          text: 'Loading',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
        });
        sysEimNews
          .insertOrUpdate(self.form_20FormData)
          .then((res) => {
            if (res.code === 200 || res.code === 10000) {
              HussarRouter.showMsg(self, this.publicSuccessLable, 'success');
              {
                // 'render_router'方法的块级作用域
                const pathObj = {
                  path: `${PREFIX.pathName}/news/news`,
                  query: {
                    refresh: true
                  }
                };
                HussarRouter.returnPage(self, pathObj, 2, true);
              }
            } else {
              HussarRouter.showMsg(self, this.publicFailLable, 'error');
            }
            loading.close();
          })
          .catch((res) => {
            HussarRouter.showMsg(self, this.requestFailLable, 'error');
            loading.close();
          });
      }
    },
    checkGroup_12OnShowDrop(val) {
      const self = this;
      if (val) {
        for (let i = 0; i < this.checkGroup_12Options.length; i++) {
          this.$refs['checkGroup_12OptionRef' + i][0].hover = false;
        }
      }
    },
    checkGroup_12OptionLoad(callback) {
      const self = this;
      const sysEimNewsTypeObj = {};
      sysEimNewsType
        .hussarQuerysysEimNewsTypeSort_2(sysEimNewsTypeObj)
        .then((res) => {
          const data = res.data;
          if ((res.code === 10000 || res.code === 200) && data) {
            self.checkGroup_12Options = [];
            self.checkGroup_12OptionLoadReturnValue.data = data.data;
            self.checkGroup_12OptionLoadReturnValue.count = data.count;
            data.data.forEach((item) => {
              self.checkGroup_12Options.push({ label: item.newsType, value: item.newsTypeId });
            });
            if (callback && typeof callback === 'function') {
              callback();
            }
          } else {
            HussarRouter.showMsg(self, this.selectRequestFailLable, 'error');
          }
        })
        .catch(function () {
          HussarRouter.showMsg(self, this.selectRequestFailLable, 'error');
        });
    },
    /**
     * 表单加载
     */
    form_20FormLoad(callback, formId) {
      const self = this;
      // 路由id
      const routerId = formId || HussarRouter.query(self, 'businessId');
      const data = {
        id: routerId
      };
      if (self.form_20FormDataOLD !== undefined) {
        self.form_20FormDataOLD = _.cloneDeep(self.form_20FormData);
      }
      if (routerId && routerId !== '') {
        let convert = [];
        sysEimNews
          .formQuery(data)
          .then(async (res) => {
            if ((res.code === 200 || res.code === 10000) && res.data) {
              convert = res.data;
              self.form_20FormData = convert;
              self.form_20FormData.showType = String(self.form_20FormData.showType);
              self.form_20FormData.newsType = String(self.form_20FormData.newsType);
              self.form_20FormData.top = String(self.form_20FormData.top);
              if (self.form_20FormDataOLD !== undefined) {
                self.form_20FormDataOLD = _.cloneDeep(self.form_20FormData);
              }
              if (callback && typeof callback === 'function') {
                callback();
              }
            } else {
              HussarRouter.showMsg(self, this.formRequestFailLable, 'error');
            }
          })
          .catch(function () {
            HussarRouter.showMsg(self, this.formRequestFailLable, 'error');
          });
      } else {
        if (callback && typeof callback === 'function') {
          callback();
        }
      }
    },
    /**
     * 新闻资讯表-附件表的表单验证
     */
    form_20FormVerify(field, result, errorMsg) {
      const self = this;
      if (field === 'newsTitle') {
        // 事件参数：field === 手动输入：newsTitle
        if (result === false) {
          // 事件参数：result === 常 量：false
          {
            // 'ErrorCheck'方法的块级作用域
            // 设置错误状态
            const styleId = 'NewsAddNews_input_6';
            const css = '.NewsAddNews .input_6:after{content:"' + errorMsg + '"}';
            this.$refs.input_6Ref.$el.classList.add('checkBad');
            // 创建css链接
            validate.createLink(css, styleId);
          }
        }
        if (result === true) {
          // 事件参数：result === 常 量：true
          {
            // 'SuccessCheck'方法的块级作用域
            // 取消错误状态
            const styleId = 'NewsAddNews_input_6';
            this.$refs.input_6Ref.$el.classList.remove('checkBad');
            // 取消css链接
            validate.removeLink(styleId);
          }
        }
      }
      if (field === 'newsSubtitle') {
        // 事件参数：field === 手动输入：newsTitle
        if (result === false) {
          // 事件参数：result === 常 量：false
          {
            // 'ErrorCheck'方法的块级作用域
            // 设置错误状态
            const styleId = 'NewsAddNews_select_8';
            const css = '.NewsAddNews .select_8:after{content:"' + errorMsg + '"}';
            this.$refs.select_8Ref.$el.classList.add('checkBad');
            // 创建css链接
            validate.createLink(css, styleId);
          }
        }
        if (result === true) {
          // 事件参数：result === 常 量：true
          {
            // 'SuccessCheck'方法的块级作用域
            // 取消错误状态
            const styleId = 'NewsAddNews_select_8';
            this.$refs.select_8Ref.$el.classList.remove('checkBad');
            // 取消css链接
            validate.removeLink(styleId);
          }
        }
      }
      if (field === 'typeId') {
        // 事件参数：field === 手动输入：typeId
        if (result === false) {
          // 事件参数：result === 常 量：false
          {
            // 'ErrorCheck'方法的块级作用域
            // 设置错误状态
            const styleId = 'NewsAddNews_checkGroup_12';
            const css = '.NewsAddNews .checkGroup_12:after{content:"' + errorMsg + '"}';
            this.$refs.checkGroup_12Ref.$el.classList.add('checkBad');
            // 创建css链接
            validate.createLink(css, styleId);
          }
        }
        if (result === true) {
          // 事件参数：result === 常 量：true
          {
            // 'SuccessCheck'方法的块级作用域
            // 取消错误状态
            const styleId = 'NewsAddNews_checkGroup_12';
            this.$refs.checkGroup_12Ref.$el.classList.remove('checkBad');
            // 取消css链接
            validate.removeLink(styleId);
          }
        }
      }
      if (field === 'fromResource') {
        // 事件参数：field === 手动输入：fromResource
        if (result === false) {
          // 事件参数：result === 常 量：false
          {
            // 'ErrorCheck'方法的块级作用域
            // 设置错误状态
            const styleId = 'NewsAddNews_select_23';
            const css = '.NewsAddNews .select_23:after{content:"' + errorMsg + '"}';
            this.$refs.select_23Ref.$el.classList.add('checkBad');
            // 创建css链接
            validate.createLink(css, styleId);
          }
        }
        if (result === true) {
          // 事件参数：result === 常 量：true
          {
            // 'SuccessCheck'方法的块级作用域
            // 取消错误状态
            const styleId = 'NewsAddNews_select_23';
            this.$refs.select_23Ref.$el.classList.remove('checkBad');
            // 取消css链接
            validate.removeLink(styleId);
          }
        }
      }
      if (field === 'url') {
        // 事件参数：field === 手动输入：newsTitle
        if (result === false) {
          // 事件参数：result === 常 量：false
          {
            // 'ErrorCheck'方法的块级作用域
            // 设置错误状态
            const styleId = 'NewsAddNews_input_38';
            const css = '.NewsAddNews .input_38:after{content:"' + errorMsg + '"}';
            this.$refs.input_38Ref.$el.classList.add('checkBad');
            // 创建css链接
            validate.createLink(css, styleId);
          }
        }
        if (result === true) {
          // 事件参数：result === 常 量：true
          {
            // 'SuccessCheck'方法的块级作用域
            // 取消错误状态
            const styleId = 'NewsAddNews_input_38';
            this.$refs.input_38Ref.$el.classList.remove('checkBad');
            // 取消css链接
            validate.removeLink(styleId);
          }
        }
      }
      if (field === 'coverImage') {
        // 事件参数：field === 手动输入：newsTitle
        if (result === false) {
          // 事件参数：result === 常 量：false
          {
            // 'ErrorCheck'方法的块级作用域
            // 设置错误状态
            const styleId = 'NewsAddNews_input_43';
            const css = '.NewsAddNews .imgUpload_43:after{content:"' + errorMsg + '"}';
            this.$refs.imgUpload_43Ref.classList.add('checkBad');
            // 创建css链接
            validate.createLink(css, styleId);
          }
        }
        if (result === true) {
          // 事件参数：result === 常 量：true
          {
            // 'SuccessCheck'方法的块级作用域
            // 取消错误状态
            const styleId = 'NewsAddNews_input_43';
            this.$refs.imgUpload_43Ref.classList.remove('checkBad');
            // 取消css链接
            validate.removeLink(styleId);
          }
        }
      }
    },
    form_20_FORM_VERIFY(name) {
      const self = this;
      const returnArray = [];
      if (!self.input_6Hidden && !self.input_6Disabled && self.form_20FormCheck.newsTitle && (name === undefined || name === 'newsTitle')) {
        returnArray.push(self.form_20FormCheck1(self.form_20FormData.newsTitle));
      }
      if (!self.select_8Hidden && !self.select_8Disabled && self.form_20FormCheck.newsSubtitle && (name === undefined || name === 'newsSubtitle')) {
        returnArray.push(self.form_20FormCheck11(self.form_20FormData.newsSubtitle));
      }
      if (!self.input_38Hidden && !self.input_38Disabled && self.form_20FormCheck.url && (name === undefined || name === 'url')) {
        returnArray.push(self.form_20FormCheck12(self.form_20FormData.url));
      }
      if (!self.checkGroup_12Hidden && !self.checkGroup_12Disabled && self.form_20FormCheck.typeId && (name === undefined || name === 'typeId')) {
        returnArray.push(self.form_20FormCheck2(self.form_20FormData.typeId));
      }
      if (!self.select_23Hidden && !self.select_23Disabled && self.form_20FormCheck.fromResource && (name === undefined || name === 'fromreSource')) {
        returnArray.push(self.form_20FormCheck3(self.form_20FormData.fromResource));
      }
      if (!self.imgUpload_43Hidden && !self.imgUpload_43Disabled && self.form_20FormCheck.coverImage && (name === undefined || name === 'coverImage')) {
        returnArray.push(self.form_20FormCheck43(self.form_20FormData.coverImage));
      }
      return Promise.all(returnArray);
    },
    newsTitle_FORM_VERIFY(name) {
      const self = this;
      const returnArray = [];
      if (!self.input_6Hidden && !self.input_6Disabled && self.form_20FormCheck.newsTitle && (name === undefined || name === 'newsTitle')) {
        returnArray.push(self.form_20FormCheck1(self.form_20FormData.newsTitle));
      }
      return Promise.all(returnArray);
    },
    newsSubtitle_FORM_VERIFY(name) {
      const self = this;
      const returnArray = [];
      if (!self.select_8Hidden && !self.select_8Disabled && self.form_20FormCheck.newsSubtitle && (name === undefined || name === 'newsSubtitle')) {
        returnArray.push(self.form_20FormCheck11(self.form_20FormData.newsSubtitle));
      }
      return Promise.all(returnArray);
    },
    url_FORM_VERIFY(name) {
      const self = this;
      const returnArray = [];
      if (!self.input_38Hidden && !self.input_38Disabled && self.form_20FormCheck.url && (name === undefined || name === 'url')) {
        returnArray.push(self.form_20FormCheck12(self.form_20FormData.url));
      }
      return Promise.all(returnArray);
    },
    typeId_FORM_VERIFY(name) {
      const self = this;
      const returnArray = [];
      if (!self.checkGroup_12Hidden && !self.checkGroup_12Disabled && self.form_20FormCheck.typeId && (name === undefined || name === 'typeId')) {
        returnArray.push(self.form_20FormCheck2(self.form_20FormData.typeId));
      }
      return Promise.all(returnArray);
    },
    fromResource_FORM_VERIFY(name) {
      const self = this;
      const returnArray = [];
      if (!self.select_23Hidden && !self.select_23Disabled && self.form_20FormCheck.fromResource && (name === undefined || name === 'fromreSource')) {
        returnArray.push(self.form_20FormCheck3(self.form_20FormData.fromResource));
      }
      return Promise.all(returnArray);
    },
    coverImage_FORM_VERIFY(name) {
      const self = this;
      const returnArray = [];
      if (!self.imgUpload_43Hidden && !self.imgUpload_43Disabled && self.form_20FormCheck.coverImage && (name === undefined || name === 'coverImage')) {
        returnArray.push(self.form_20FormCheck43(self.form_20FormData.coverImage));
      }
      return Promise.all(returnArray);
    },
    /**
     * 页面激活事件
     */
    hussar_0Activated() {
      const self = this;
      // 表单查询
      self.form_20FormLoad(() => {
        // 此处生成了空方法体
      });
    },
    /**
     * 页面加载完成事件
     */
    hussar_0Onload() {
      const self = this;
      // 表单查询
      self.form_20FormLoad(() => {
        // 单图片上传回显
        const imgUpload_43AuthSrc = `/attachment/showPicture?image=${self.form_20FormData.coverImage}`;
        self.imgUpload_43AuthSrcData = self.form_20FormData.coverImage ? imgUpload_43AuthSrc : '';

        if (self.form_20FormData.newsType === '0') {
          // 组件select_25 === 组件select_25
          // 组件隐藏
          self.container_34Hidden = true;
          // 组件隐藏
          self.container_35Hidden = true;
          // 组件正常
          if (self.container_36Disabled) {
            self.container_36Disabled = false;
          }
          if (self.container_36Readonly) {
            self.container_36Readonly = false;
          }
          if (self.container_36Hidden) {
            self.container_36Hidden = false;
          }
          // 富文本回显
          self.$nextTick(() => {
            self.richText_33Echo(() => {
            });
          });
        }
        if (self.form_20FormData.newsType === '1') {
          // 组件select_25 === 组件select_25
          // 组件隐藏
          self.container_35Hidden = true;
          // 组件隐藏
          self.container_36Hidden = true;
          // 组件正常
          if (self.container_34Disabled) {
            self.container_34Disabled = false;
          }
          if (self.container_34Readonly) {
            self.container_34Readonly = false;
          }
          if (self.container_34Hidden) {
            self.container_34Hidden = false;
          }
          // 多图片上传回显
          self.mImgUpload_29Files = self.mImgUpload_29GetFileList(self.form_20FormData.pictureId);
        }
        if (self.form_20FormData.newsType === '2') {
          // 组件select_25 === 组件select_25
          // 组件隐藏
          self.container_34Hidden = true;
          // 组件隐藏
          self.container_36Hidden = true;
          // 组件正常
          if (self.container_35Disabled) {
            self.container_35Disabled = false;
          }
          if (self.container_35Readonly) {
            self.container_35Readonly = false;
          }
          if (self.container_35Hidden) {
            self.container_35Hidden = false;
          }
          // 视频回显
          if (self.form_20FormData.sysEimNewsFile != '') {
            hussarAxiosRequestUtils
              .getImg(`/attachment/fileDownload?fileId=` + self.form_20FormData.sysEimNewsFile[0].fileId, '')
              .then((res) => {
                const content = res;
                const blob = new Blob([content], { type: 'video/mp4' });
                this.videoForm.showVideoPath = window.URL.createObjectURL(blob);
                this.videoForm.showVideoDesc = self.form_20FormData.sysEimNewsFile[0].depict;
              })
              .catch((res) => {
                console.error(res.msg);
              });
          }
        }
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
            if (self.$options.name && HussarRouter.query(self, 'processDefinitionKey')) {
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
                      if (auth.taskDefinitionKey === HussarRouter.query(self, 'taskDefinitionKey')) {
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
                            const formCheckParam = JSON.parse(auth.formCheckParam);
                            insNotCheck.forEach((ins) => {
                              if (formCheckParam[ins] && formCheckParam[ins].formKey) {
                                const formCheckData = `${formCheckParam[ins].formKey}FormCheck`;
                                if (formCheckParam[ins].field && self[formCheckData]) {
                                  self[formCheckData][formCheckParam[ins].field] = false;
                                }
                              }
                            });
                          }
                        }
                        // 获取隐藏插槽
                        if (auth.slotHidden) {
                          const colSlotHidden = JSON.parse(auth.slotHidden);
                          if (colSlotHidden && Object.keys(colSlotHidden).length > 0) {
                            const slotHiddenParam = `${Object.keys(colSlotHidden)}SlotHidden`;
                            self[slotHiddenParam] = Object.values(colSlotHidden);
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
          self.$message.error(this.isNotInter ? '数据请求异常' : hussar_t({ key: 'newsList.dataRequestFail1', fallbackStr: '数据请求异常' }));
        });
    },
    imgUpload_43BeforeUpload(file) {
      const self = this;
      return true;
    },
    imgUpload_43HandlePreview() {
      const self = this;
      self.imgUpload_43DialogVisible = true;
    },
    imgUpload_43HandleRemove() {
      const self = this;
      self.imgUpload_43AuthSrcData = '';
      self.form_20FormData.coverImage = '';
    },
    imgUpload_43ImgQuery(fileId) {
      const self = this;
      self.imgUpload_43FileId = fileId;
      if (!fileId) {
        self.form_20FormData.coverImage = '';
        self.imgUpload_43FileName = '';
        return;
      }
      const routerId = HussarRouter.query(self, 'businessId');
      if (routerId !== null || routerId !== '') {
        const obj = {
          fileId
        };
        hussarRequest.get('attachment/uploadFileQuery', obj).then((res) => {
          self.form_20FormData.coverImage = res.data.id;
          self.imgUpload_43FileName = res.data.fileName;
        });
      }
    },
    imgUpload_43UploadMethod(params) {
      const self = this;
      const file = params.file;
      const formData = new FormData();
      formData.append('file', file);
      hussarRequest
        .postFile('/attachment/uploadfilewithdrag', formData)
        .then((res) => {
          this.imgUpload_43UploadSuccess(res);
        })
        .catch((response) => {
          console.log('文件上传失败');
        });
    },
    imgUpload_43UploadSuccess(res, file) {
      const self = this;
      if ((res.code === 10000 || res.code === 200) && res.data) {
        self.form_20FormData.coverImage = res.data.id;
        self.imgUpload_43AuthSrcData = `/attachment/showPicture?image=${res.data.id}`;
        self.imgUpload_43FileName = res.data.fileName;
        self.searchEvent43();
        HussarRouter.showMsg(self, this.imgUploadSuccessLable, 'success');
      } else {
        HussarRouter.showMsg(self, this.imgUploadFailLable, 'error');
      }
    },
    imgUpload_46BeforeUpload(file) {
      const self = this;
      return true;
    },
    imgUpload_46HandlePreview() {
      const self = this;
      self.imgUpload_46DialogVisible = true;
    },
    imgUpload_46HandleRemove() {
      const self = this;
      self.imgUpload_46AuthSrcData = '';
      self.imgUpload_46FileId = '';
    },
    imgUpload_46UploadMethod(params) {
      const self = this;
      const file = params.file;
      const formData = new FormData();
      formData.append('file', file);
      hussarRequest
        .postFile('/attachment/uploadfilewithdrag', formData)
        .then((res) => {
          this.imgUpload_46UploadSuccess(res);
        })
        .catch((response) => {
          console.log('文件上传失败');
        });
    },
    imgUpload_46UploadSuccess(res, file) {
      const self = this;
      if ((res.code === 10000 || res.code === 200) && res.data) {
        self.imgUpload_46FileId = res.data.id;
        self.imgUpload_46AuthSrcData = `/attachment/showPicture?image=${res.data.id}`;
        self.imgUpload_46FileName = res.data.fileName;
        HussarRouter.showMsg(self, this.imgUploadSuccessLable, 'success');
      } else {
        HussarRouter.showMsg(self, this.imgUploadFailLable, 'error');
      }
    },
    mImgUpload_29BeforeUpload(file) {
      const self = this;
      return true;
    },
    mImgUpload_29GetFileList(arr) {
      const self = this;
      if (!arr) {
        return [];
      }
      let arrCopy = [];
      if (arr.indexOf(',') > 0) {
        arrCopy = arr.split(',');
      } else {
        arrCopy.push(arr);
      }
      return Array.from(arrCopy, (id) => {
        return {
          url: `/attachment/fileDownload/?fileId=${id}`
        };
      });
    },
    mImgUpload_29HandleRemove(file) {
      const self = this;
      const id = file.response ? file.response.data.id : file.url.substring(file.url.indexOf('=') + 1, file.url.length);
      if (id === self.form_20FormData.pictureId) {
        self.form_20FormData.pictureId = '';
      } else if (self.form_20FormData.pictureId.indexOf(id) === 0) {
        self.form_20FormData.pictureId = self.form_20FormData.pictureId.replace(`${id},`, '');
      } else {
        self.form_20FormData.pictureId = self.form_20FormData.pictureId.replace(`,${id}`, '');
      }
      const index = this.mImgUpload_29Files.findIndex((it) => it.url.includes(id));
      if (index > -1) {
        self.mImgUpload_29Files.splice(index, 1);
      }
      self.mImgUpload_29AuthSrcData = self.form_20FormData.pictureId;
      const addPictureCard = document.getElementsByClassName('mImgUpload_29')[0].getElementsByClassName('el-upload--picture-card')[0];
      addPictureCard.style.cssText = "display: 'inline-block'";
      this.$refs.mImgUpload_29Ref.handleRemove(file, false);
    },
    mImgUpload_29UploadMethod(params) {
      const self = this;
      const file = params.file;
      const formData = new FormData();
      formData.append('file', file);
      if (this.$refs.mImgUpload_29Ref.uploadFiles && this.$refs.mImgUpload_29Ref.uploadFiles.length > 0) {
        const fileLength = this.$refs.mImgUpload_29Ref.uploadFiles.length;
        this.$refs.mImgUpload_29Ref.handleRemove(this.$refs.mImgUpload_29Ref.uploadFiles[fileLength - 1], false);
      }
      hussarRequest
        .postFile('/attachment/uploadfilewithdrag', formData)
        .then((res) => {
          this.mImgUpload_29UploadSuccess(res);
        })
        .catch((response) => {
          console.log('文件上传失败');
        });
    },
    mImgUpload_29UploadSuccess(res, file, fileList) {
      const self = this;
      if ((res.code === 10000 || res.code === 200) && res.data) {
        if (!self.form_20FormData.pictureId) {
          self.form_20FormData.pictureId += `${res.data.id}`;
        } else {
          self.form_20FormData.pictureId += `,${res.data.id}`;
        }
        self.mImgUpload_29AuthSrcData = res.data.id;
        self.mImgUpload_29Files.push({ url: `/attachment/showPicture?image=${res.data.id}` });
      } else {
        HussarRouter.showMsg(self, this.imgUploadFailLable, 'error');
      }
    },
    /**
     * 富文本的回显方法
     */
    async richText_33Echo(callback) {
      const self = this;
      hussarXssUtils.initXssUtils(self.richText_33XssConfig);
      self.richText_33ShowValue = hussarXssUtils.$xss(self.form_20FormData.newsContent);
      const arr = self.richText_33ShowValue.match(/<(img|source)[^>]*>/gi);
      if (arr) {
        let loadNum = arr.length;
        for (const item of arr) {
          if (item.match(/(data-href=")[^"]*/gi)) {
            const url = item.match(/(data-href=")[^"]*/gi)[0].substring(11);
            await hussarAxiosRequestUtils.getImg(url, undefined).then((res) => {
              const blobSrc = URL.createObjectURL(res);
              self.richText_33ShowValue = self.richText_33ShowValue.replace(item, item.replace(item.match(/src/gi)[0], 'src="' + blobSrc + '"'));
              loadNum -= 1;
            });
          } else {
            loadNum -= 1;
          }
          if (loadNum === 0) {
            self.$refs.richText_33Ref.loadHtml(self.richText_33ShowValue);
            if (callback && typeof callback === 'function') {
              callback();
            }
          }
        }
      } else {
        self.$refs.richText_33Ref.loadHtml(self.richText_33ShowValue);
        if (callback && typeof callback === 'function') {
          callback();
        }
      }
    },
    /**
     * 富文本的上传图片和视频的回显方法
     */
    richText_33GetBlobSrc(url, params) {
      const self = this;
      return hussarAxiosRequestUtils.getImg(url, params);
    },
    selectStyle(key, insId) {
      const self = this;
      formatSelectStyle(key, self, insId);
    },
    select_23OnShowDrop(val) {
      const self = this;
      if (val) {
        for (let i = 0; i < this.select_23Options.length; i++) {
          this.$refs['select_23OptionRef' + i][0].hover = false;
        }
      }
    },
    select_23OptionLoad(callback) {
      const self = this;
      const sysEimNewsFromresourceObj = {};
      sysEimNewsFromresource
        .hussarQuerysysEimNewsFromresourceSort_2(sysEimNewsFromresourceObj)
        .then((res) => {
          const data = res.data;
          if ((res.code === 10000 || res.code === 200) && data) {
            self.select_23Options = [];
            self.select_23OptionLoadReturnValue.data = data.data;
            self.select_23OptionLoadReturnValue.count = data.count;
            data.data.forEach((item) => {
              self.select_23Options.push({ label: item.sourceName, value: item.newsSourceId });
            });
            if (callback && typeof callback === 'function') {
              callback();
            }
          } else {
            HussarRouter.showMsg(self, this.selectRequestFailLable, 'error');
          }
        })
        .catch(function () {
          HussarRouter.showMsg(self, this.selectRequestFailLable, 'error');
        });
    },
    /**
     * 下拉框的值改变
     */
    select_25Change(value) {
      const self = this;
      if (self.select_25Disabled && self.select_25Disabled === true) {
        // null
        // eslint-disable-next-line
        return;
      }
      if (self.form_20FormData.newsType === '0') {
        // 组件select_25 === 组件select_25
        // 组件隐藏
        self.container_34Hidden = true;
        // 组件隐藏
        self.container_35Hidden = true;
        // 组件正常
        if (self.container_36Disabled) {
          self.container_36Disabled = false;
        }
        if (self.container_36Readonly) {
          self.container_36Readonly = false;
        }
        if (self.container_36Hidden) {
          self.container_36Hidden = false;
        }
      }
      if (self.form_20FormData.newsType === '1') {
        // 组件select_25 === 组件select_25
        // 组件隐藏
        self.container_35Hidden = true;
        // 组件隐藏
        self.container_36Hidden = true;
        // 组件正常
        if (self.container_34Disabled) {
          self.container_34Disabled = false;
        }
        if (self.container_34Readonly) {
          self.container_34Readonly = false;
        }
        if (self.container_34Hidden) {
          self.container_34Hidden = false;
        }
      }
      if (self.form_20FormData.newsType === '2') {
        // 组件select_25 === 组件select_25
        // 组件隐藏
        self.container_34Hidden = true;
        // 组件隐藏
        self.container_36Hidden = true;
        // 组件正常
        if (self.container_35Disabled) {
          self.container_35Disabled = false;
        }
        if (self.container_35Readonly) {
          self.container_35Readonly = false;
        }
        if (self.container_35Hidden) {
          self.container_35Hidden = false;
        }
      }
      // eslint-disable-next-line no-array-constructor
      self.form_20FormData.sysEimNewsFile = new Array();
    },
    select_25OnShowDrop(val) {
      const self = this;
      if (val) {
        for (let i = 0; i < this.select_25Options.length; i++) {
          this.$refs['select_25OptionRef' + i][0].hover = false;
        }
      }
    },
    select_27OnShowDrop(val) {
      const self = this;
      if (val) {
        for (let i = 0; i < this.select_27Options.length; i++) {
          this.$refs['select_27OptionRef' + i][0].hover = false;
        }
      }
    },
    upload_39AttachDelete(index) {
      const self = this;
      self.upload_39FileIds = '';
      // eslint-disable-next-line no-array-constructor
      self.form_20FormData.sysEimNewsFile = new Array();
      self.upload_39FileList.splice(index, 1);
      self.upload_39FileLists.splice(index, 1);
      self.upload_39FileList.forEach((item) => {
        if (item.id) {
          if (!self.upload_39FileIds) {
            self.upload_39FileIds = self.upload_39FileIds + item.id;
          } else {
            self.upload_39FileIds = self.upload_39FileIds + ',' + item.id;
          }
          const fileData = {
            fileId: item.id,
            newsId: item.businessId,
            fileName: item.attachmentName,
            fileType: item.attachmentType,
            lastEditor: item.lastEditor,
            lastTime: item.lastTime
          };
          self.form_20FormData.sysEimNewsFile.push(fileData);
        }
      });
    },
    upload_39AttachDownLoad(fileId, fileName) {
      const self = this;
      if (!fileId || fileId.length === 0) {
        HussarRouter.showMsg(self, this.isNotInter ? '无可下载文件' : hussar_t({ key: 'vfg.noDownloadableFiles', fallbackStr: '无可下载文件' }), 'warning', false);
        return;
      }
      // 如果选中数据存在
      const obj = {
        fileId
      };
      hussarRequest
        .download('/attachment/fileDownload?fileId=' + fileId, obj)
        .then((res) => {
          const content = res;
          const blob = new Blob([content], { type: 'video/mp4' });
          const elink = document.createElement('a');
          if ('download' in elink) {
            elink.download = fileName;
            elink.style.display = 'none';
            elink.href = URL.createObjectURL(blob);
            document.body.appendChild(elink);
            elink.click();
            URL.revokeObjectURL(elink.href); // 释放URL 对象
            document.body.removeChild(elink);
          } else {
            // IE10+下载
            navigator.msSaveBlob(blob, fileName);
          }
        })
        .catch((res) => {
          console.error(res.msg);
        });
    },
    upload_39FileAdd(addObj) {
      const self = this;
      const obj = {
        fileIds: Object.values(addObj).join(',')
      };
      hussarRequest.get('attachment/uploadFilesQuery', obj).then((res) => {
        Object.keys(addObj).forEach((item, index) => {
          this.upload_39FileList.splice(item, 0, res.data[index]);
        });
        // 去重
        const fileIdMap = {};
        this.upload_39FileList = this.upload_39FileList.filter((item) => item && !fileIdMap[item.id] && (fileIdMap[item.id] = true));
      });
    },
    upload_39FileListConvert() {
      const self = this;
      const computedRes = [];
      const fromData = self.form_20FormData.sysEimNewsFile;
      if ((fromData || fromData === 0) && fromData.length > 0) {
        const fromLength = fromData.length;
        for (let i = 0; i < fromLength; i++) {
          computedRes.push({
            id: fromData[i].fileId,
            businessId: fromData[i].newsId,
            attachmentName: fromData[i].fileName,
            attachmentType: fromData[i].fileType,
            lastEditor: fromData[i].lastEditor,
            lastTime: fromData[i].lastTime
          });
        }
      }
      self.upload_39FileList = computedRes;
      self.upload_39FileList.forEach((item) => {
        if (item.id) {
          self.upload_39FileIds = self.upload_39FileIds + item.id + ',';
        }
        if (item.seq && self.upload_39FileIndex < item.seq) {
          self.upload_39FileIndex = item.seq;
        }
      });
      self.upload_39IsLoad = true;
    },
    upload_39HandleBeforeUpload(file) {
      const self = this;
      const fileEntity = file;
      const isUploadType = false;
      const isUploadSize = false;
      const idx = file.name.lastIndexOf('.');
    },
    upload_39OnMouseOver(id) {
      const self = this;
      const tag = this.$refs[id][0];
      const parentWidth = tag.parentNode.offsetWidth;
      const contentWidth = tag.offsetWidth;
      self.upload_39IsShowTooltip = contentWidth <= parentWidth;
    },
    upload_39OnUploadProgress(event) {
      const self = this;
      self.upload_39ShowProgress = true;
      self.upload_39FileUploading = true;
      self.upload_39Percentage = parseInt(event.percent);
      if (self.upload_39Percentage >= 100) {
        self.upload_39Percentage = 100;
        self.upload_39ShowProgress = false;
        self.upload_39FileUploading = false;
      }
    },
    upload_39UploadMethod(params) {
      const self = this;
      const file = params.file;
      const formData = new FormData();
      this.upload_39FileLists.push(file);
      formData.append('file', file);
      hussarRequest
        .postFile('/attachment/uploadfilewithdrag', formData)
        .then((res) => {
          this.upload_39UploadSuccess(res, file, this.upload_39FileLists);
        })
        .catch((response) => {
          self.upload_39FileLists.splice(self.upload_39FileLists.length - 1);
          console.log('文件上传失败');
        });
    },
    upload_39UploadSuccess(res, file, fileList) {
      const self = this;
      self.upload_39IsLoad = true;
      if (self.upload_39IsMaxNumber && self.upload_39MaxNumber === 1) {
        self.upload_39FileList = [];
        self.form_20FormData.sysEimNewsFile = [];
        self.upload_39FileIds = '';
        self.upload_39FileIndex = 0;
      }
      if (self.upload_39IsMaxNumber && self.upload_39FileList.length >= self.upload_39MaxNumber) {
        HussarRouter.showMsg(self, this.isNotInter ? '上传文件已到最大上传个数' : hussar_t({ key: 'vfg.uploadedFilesMaximum', fallbackStr: '上传文件已到最大上传个数' }), 'error', false);
        self.upload_39BtnDisabled = true;
        self.$refs.upload_39Ref.classList.add('is-disabled');
        return;
      }
      self.upload_39FileIndex = self.upload_39FileIndex + 1;
      if ((res.code === 10000 || res.code === 200) && res.data) {
        const newData = {
          id: res.data.id,
          attachmentName: file.name,
          seq: self.upload_39FileIndex,
          attachmentType: file.name.substring(file.name.lastIndexOf('.')).replace('.', ''),
          createTime: this.$dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss'),
          creator: caching.session.get(process.env.VUE_APP_USERID),
          creatorName: caching.session.get(process.env.VUE_APP_USERNAME),
          lastEditor: caching.session.get(process.env.VUE_APP_USERID),
          lastTime: this.$dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss')
        };
        const fileData = {
          fileId: newData.id,
          newsId: newData.businessId,
          fileName: newData.attachmentName,
          fileType: newData.attachmentType,
          lastEditor: newData.lastEditor,
          lastTime: newData.lastTime
        };
        self.upload_39FileList.push(newData);
        if (!self.upload_39FileIds) {
          self.upload_39FileIds = self.upload_39FileIds + res.data.id;
        } else {
          self.upload_39FileIds = self.upload_39FileIds + ',' + res.data.id;
        }
        self.form_20FormData.sysEimNewsFile.push(fileData);
        if (fileList[fileList.length - 1].uid === file.uid) {
          HussarRouter.showMsg(self, this.isNotInter ? '上传成功' : hussar_t({ key: 'menu.smsManage.uploadSuccess', fallbackStr: '上传成功' }), 'success', false);
        }
      } else {
        HussarRouter.showMsg(self, res.msg, 'error', false);
      }
    },
    /* @begin methods # 自定义方法 */
    deleteModule(index) {
      this.form_20FormData.sysEimNewsFile.splice(index, 1);
    },
    beforeUpload(file) {
      const isIco = file.type === 'image/png' || file.type === 'image/jpeg';
      const isLt2M = file.size / 1024 / 1024 < 2;
      if (!isIco) {
        this.$message.warning(this.isNotInter ? '上传背景图片只能是PNG或JPG、JPEG格式!' : hussar_t({ key: 'personalizedConfig.uploadErrorTip1', fallbackStr: '上传背景图片只能是PNG或JPG、JPEG格式!' }));
      }
      // else if (!isLt2M) {
      //   this.$message.warning('上传背景图片大小不能超过2M!');
      // }
      return isIco && isLt2M;
    },
    imgUploadMethod(params, item) {
      const self = this;
      const file = params.file;
      const formData = new FormData();
      formData.append('file', file);
      hussarRequest
        .postFile('/attachment/uploadfilewithdrag', formData)
        .then((res) => {
          this.imgUploadSuccess(res, item);
        })
        .catch((response) => {
          console.log('文件上传失败');
        });
    },
    imgUploadSuccess(res, item) {
      const self = this;
      if ((res.code === 10000 || res.code === 200) && res.data) {
        item.fileId = res.data.id;
        item.fileName = res.data.attachmentName;
        item.fileType = res.data.attachmentType;
        item.lastEditor = res.data.lastEditor;
        item.lastTime = res.data.lastTime;
        // self.imgUpload_43FileName = res.data.fileName;
        HussarRouter.showMsg(self, this.imgUploadSuccessLable, 'success');
      } else {
        HussarRouter.showMsg(self, this.imgUploadFailLable, 'error');
      }
    },
    imgUploadHandlePreview(item, index) {
      const self = this;
      self.selectedImg = '/attachment/showPicture?image=' + item.fileId;
      self.imgUploadDialogVisible = true;
    },
    cleanImg() {
      this.selectedImg = '';
    },
    delImg(item, index) {
      item.fileId = '';
      this.bgUpDisable = true;
      this.$refs.uploadRef[index].clearFiles();
      setTimeout(() => {
        this.bgUpDisable = false;
      });
    },
    addPicture() {
      this.form_20FormData.sysEimNewsFile.push({
        fileId: '',
        bgUpDisable: false
      });
    }
    /* @end methods */
  },
  created() {
    const self = this;
    // @begin created:before # 自定义创建钩子头部
    // @end created:before
    self.hussar_0PageRenderAllState();
    // @begin created:after # 自定义创建钩子尾部
    // @end created:after
  },
  async mounted() {
    const self = this;
    // @begin mounted:before # 自定义挂载钩子头部
    // @end mounted:before
    self.checkGroup_12OptionLoad();
    self.select_23OptionLoad();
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
    label_5format(value, that) {
      if (value === undefined || value === '') {
        return this.isNotInter ? '主标题' : hussar_t({ key: 'newsList.mainTitle', fallbackStr: '主标题' });
      }
      return value;
    },
    /**
     * 标签的过滤器
     */
    label_7format(value, that) {
      if (value === undefined || value === '') {
        return this.isNotInter ? '副标题' : hussar_t({ key: 'newsList.subTitle', fallbackStr: '副标题' });
      }
      return value;
    },
    /**
     * 标签的过滤器
     */
    label_9format(value, that) {
      if (value === undefined || value === '') {
        return '封面图展示';
      }
      return value;
    },
    /**
     * 标签的过滤器
     */
    label_11format(value, that) {
      if (value === undefined || value === '') {
        return this.isNotInter ? '新闻分类' : hussar_t({ key: 'newsList.newsClassification', fallbackStr: '新闻分类' });
      }
      return value;
    },
    /**
     * 标签的过滤器
     */
    label_14format(value, that) {
      if (value === undefined || value === '') {
        return this.isNotInter ? '文本编辑' : hussar_t({ key: 'newsList.textEditing', fallbackStr: '文本编辑' });
      }
      return value;
    },
    /**
     * 标签的过滤器
     */
    label_22format(value, that) {
      if (value === undefined || value === '') {
        return this.isNotInter ? '新闻来源' : hussar_t({ key: 'newsList.newsSource', fallbackStr: '新闻来源' });
      }
      return value;
    },
    /**
     * 标签的过滤器
     */
    label_24format(value, that) {
      if (value === undefined || value === '') {
        return this.isNotInter ? '新闻类型' : hussar_t({ key: 'newsList.newsType', fallbackStr: '新闻类型' });
      }
      return value;
    },
    /**
     * 标签的过滤器
     */
    label_26format(value, that) {
      if (value === undefined || value === '') {
        return this.isNotInter ? '是否置顶' : hussar_t({ key: 'newsList.isTop', fallbackStr: '是否置顶' });
      }
      return value;
    },
    /**
     * 标签的过滤器
     */
    label_30format(value, that) {
      if (value === undefined || value === '') {
        return this.isNotInter ? '选择图片' : hussar_t({ key: 'common.chooseImgMsg', fallbackStr: '选择图片' });
      }
      return value;
    },
    /**
     * 标签的过滤器
     */
    label_32format(value, that) {
      if (value === undefined || value === '') {
        return this.isNotInter ? '视频' : hussar_t({ key: 'common.videoLabel', fallbackStr: '视频' });
      }
      return value;
    },
    /**
     * 标签的过滤器
     */
    label_37format(value, that) {
      if (value === undefined || value === '') {
        return 'URL';
      }
      return value;
    },
    /**
     * 标签的过滤器
     */
    label_40format(value, that) {
      if (value === undefined || value === '') {
        return this.isNotInter ? '附件' : hussar_t({ key: 'newsList.attachments', fallbackStr: '附件' });
      }
      return value;
    },
    /**
     * 标签的过滤器
     */
    label_42format(value, that) {
      if (value === undefined || value === '') {
        return this.isNotInter ? '封面图' : hussar_t({ key: 'newsList.coverImg', fallbackStr: '封面图' });
      }
      return value;
    }
  },
  destroyed() {
    const self = this;
    // @begin destroyed:before # 自定义销毁钩子头部
    // @end destroyed:before
    validate.removeLink('NewsAddNews_input_6');
    validate.removeLink('NewsAddNews_checkGroup_12');
    validate.removeLink('NewsAddNews_select_23');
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
    if (!self.isFirstCreate && HussarRouter.query(self, 'systemParams') && JSON.parse(HussarRouter.query(self, 'systemParams')).refresh === 1) {
      self.hussar_0Activated();
    }
    self.isFirstCreate = false;
    // @begin activated:after # 自定义组件激活钩子尾部
    // @end activated:after
  },
  beforeRouteUpdate(to, from, next) {
    const self = this;
    next();
    if (to.query && to.query.systemParams && JSON.parse(to.query.systemParams).refresh === 1) {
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
/*公共，用于固定*/
.lcdp_axe_main {
  transform: scale(1);
  height: 100%;
  margin: 0 12px;
  overflow: auto;
}
/*公共，用于设置文字提示的最大宽度*/
.el-tooltip__popper {
  max-width: 500px;
}
.NewsAddNews.hussar_0 {
  width: 100%;
  min-width: 1250px;
  top: 25px;
  position: absolute;
  left: 0;
  height: calc(100% - 50px);
  display: block;
}
.flex-img__image {
  width: 100%;
}
.flex-img__image {
  width: 100%;
}
.lcdp_axe.NewsAddNews .button_2 {
  /*width: 60px;*/
  /*top: 14px;*/
  /*position: absolute;*/
  /*line-height: 30px;*/
  /*left: 1186px;*/
  /*height: 30px;*/
  /*display: block;*/
}
.lcdp_axe.NewsAddNews .button_21 {
  background-color: #fff;
  color: var(--c-themeColor);
  border: 1px solid var(--c-themeColor);
  /*width: 60px;*/
  /*top: 14px;*/
  /*position: absolute;*/
  /*line-height: 30px;*/
  /*left: 1340px;*/
  /*height: 30px;*/
  /*display: block;*/
}
.lcdp_axe.NewsAddNews .button_44 {
  /*top: 14px;*/
  /*position: absolute;*/
  /*left: 1264px;*/
  /*display: block;*/
}
.lcdp_axe.NewsAddNews .checkGroup_12 {
  width: 180px;
  top: 292px;
  position: absolute;
  left: 176px;
  height: 30px;
  display: block;
}
.lcdp_axe.NewsAddNews .container_20 {
  width: 1250px;
  transform: translateX(-55%);
  top: 20px;
  right: unset;
  position: absolute;
//overflow-y: auto;
  left: 50%;
  height: calc(100% - 20px - 0px);
  display: block;
  bottom: 0;
}
.lcdp_axe.NewsAddNews .container_28 {
  width: calc(100% - 0px - 0px);
  position: relative;
  margin-top: 0px;
  margin-right: 0px;
  margin-left: 0px;
  margin-bottom: 0px;
  height: 328px;
  display: block;
}
.lcdp_axe.NewsAddNews .container_34 {
  width: calc(100% - 0px - 0px);
  position: relative;
  margin-top: 0px;
  margin-right: 0px;
  margin-left: 0px;
  margin-bottom: 0px;
  height: auto;
  display: block;
}
.lcdp_axe.NewsAddNews .container_35 {
  width: calc(100% - 0px - 0px);
  position: relative;
  margin-top: 0px;
  margin-right: 0px;
  margin-left: 0px;
  margin-bottom: 0px;
  height: 150px;
  display: block;
}
.lcdp_axe.NewsAddNews .container_36 {
  width: calc(100% - 0px - 0px);
  position: relative;
  margin-top: 0px;
  margin-right: 0px;
  margin-left: 0px;
  margin-bottom: 0px;
  height: 644px;
  display: block;
}
.lcdp_axe.NewsAddNews .dateTime_10 {
  width: 540px;
  top: 154px;
  position: absolute;
  left: 176px;
  height: 30px;
  display: block;
}
.lcdp_axe.NewsAddNews .dateTime_10 /deep/ .el-radio,
.lcdp_axe.NewsAddNews .dateTime_10 /deep/ span.el-radio-button__inner {
  border-radius: 2px;
}
.lcdp_axe.NewsAddNews .dateTime_10 /deep/ .el-radio,
.lcdp_axe.NewsAddNews .dateTime_10 /deep/ .el-radio-button .el-radio-button__inner {
  width: 80px;
  line-height: 30px;
  height: 30px;
}
/deep/ .el-radio {
  line-height: 30px;
}
/deep/ .el-radio__input.is-checked .el-radio__inner{
  background: var(--c-themeColor);
}
.lcdp_axe.NewsAddNews .form_20 {
  width: 72px;
  top: 698px;
  position: absolute;
  left: -92px;
  height: 72px;
  display: block;
}
.lcdp_axe.NewsAddNews .hidden_41 {
  top: 8px;
  position: absolute;
  left: 95px;
  display: block;
}
.lcdp_axe.NewsAddNews .imgUpload_43 {
  top: 154px;
  position: absolute;
  line-height: 120px;
  left: 178px;
  display: block;
}
.lcdp_axe.NewsAddNews .imgUpload_43 {
  line-height: 120px;
}
.lcdp_axe.NewsAddNews .imgUpload_43.disabled /deep/ .el-upload.el-upload--text:hover {
  cursor: not-allowed;
}
.lcdp_axe.NewsAddNews .imgUpload_46 {
  top: 24px;
  position: absolute;
  line-height: 120px;
  left: 177px;
  display: flex;
  flex-direction: row;
  align-content: center;
}
.lcdp_axe.NewsAddNews .imgUpload_46 {
  line-height: 120px;
}
.lcdp_axe.NewsAddNews .imgUpload_46.disabled /deep/ .el-upload.el-upload--text:hover {
  cursor: not-allowed;
}
.lcdp_axe.NewsAddNews .input_6 {
  width: 1061px;
  top: 54px;
  position: absolute;
  left: 176px;
  height: 30px;
  display: block;
}
.lcdp_axe.NewsAddNews .input_6 /deep/ .el-input__suffix .el-input__suffix-inner {
  flex-direction: row-reverse;
}
.lcdp_axe.NewsAddNews .input_6 /deep/ .el-input__clear {
  position: absolute;
}
.lcdp_axe.NewsAddNews .input_6 /deep/ .el-input__clear {
  left: -15px;
}
.lcdp_axe.NewsAddNews .input_6,
.lcdp_axe.NewsAddNews .input_6 /deep/ input {
  border-radius: 2px;
}
.lcdp_axe.NewsAddNews .input_38 {
  width: 1061px;
  top: 431px;
  position: absolute;
  left: 176px;
  display: block;
}
.lcdp_axe.NewsAddNews .input_38 /deep/ .el-input__suffix .el-input__suffix-inner {
  flex-direction: row-reverse;
}
.lcdp_axe.NewsAddNews .input_38 /deep/ .el-input__clear {
  position: absolute;
}
.lcdp_axe.NewsAddNews .input_38 /deep/ .el-input__clear {
  left: -15px;
}
.lcdp_axe.NewsAddNews .label_5 {
  width: 80px;
  top: 54px;
  position: absolute;
  padding: 0 0 0 0;
  line-height: 30px;
  left: 86px;
  height: 30px;
  display: inline-flex;
}
.lcdp_axe.NewsAddNews .label_5 /deep/ .isShear {
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  display: block;
}
.lcdp_axe.NewsAddNews .label_7 {
  width: 80px;
  top: 104px;
  position: absolute;
  padding: 0 0 0 0;
  line-height: 30px;
  left: 86px;
  height: 30px;
  display: inline-flex;
}
.lcdp_axe.NewsAddNews .label_7 /deep/ .isShear {
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  display: block;
}
.lcdp_axe.NewsAddNews .label_9 {
  width: 80px;
  top: 154px;
  position: absolute;
  padding: 0 0 0 0;
  line-height: 30px;
  left: 86px;
  height: 30px;
  display: inline-flex;
}
.lcdp_axe.NewsAddNews .label_9 /deep/ .isShear {
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  display: block;
}
.lcdp_axe.NewsAddNews .label_11 {
  width: 130px;
  top: 292px;
  position: absolute;
  padding: 0 0 0 0;
  line-height: 30px;
  left: 37px;
  height: 30px;
  display: inline-flex;
}
.lcdp_axe.NewsAddNews .label_11 /deep/ .isShear {
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  display: block;
}
.lcdp_axe.NewsAddNews .label_14 {
  width: 80px;
  top: 24px;
  position: absolute;
  padding: 0 0 0 0;
  line-height: 30px;
  left: 86px;
  height: 30px;
  display: inline-flex;
}
.lcdp_axe.NewsAddNews .label_14 /deep/ .isShear {
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  display: block;
}
.lcdp_axe.NewsAddNews .label_22 {
  width: 90px;
  top: 292px;
  position: absolute;
  padding: 0 0 0 0;
  line-height: 30px;
  left: 370px;
  height: 30px;
  display: inline-flex;
}
.lcdp_axe.NewsAddNews .label_22 /deep/ .isShear {
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  display: block;
}
.lcdp_axe.NewsAddNews .label_24 {
  width: 80px;
  top: 292px;
  position: absolute;
  padding: 0 0 0 0;
  line-height: 30px;
  left: 674px;
  height: 30px;
  display: inline-flex;
}
.lcdp_axe.NewsAddNews .label_24 /deep/ .isShear {
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  display: block;
}
.lcdp_axe.NewsAddNews .label_26 {
  width: 80px;
  top: 292px;
  position: absolute;
  padding: 0 0 0 0;
  line-height: 30px;
  left: 968px;
  height: 30px;
  display: inline-flex;
}
.lcdp_axe.NewsAddNews .label_26 /deep/ .isShear {
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  display: block;
}
.lcdp_axe.NewsAddNews .label_30 {
  top: 24px;
  position: absolute;
  left: 67px;
  display: flex;
  width: 100px;
}
.lcdp_axe.NewsAddNews .label_30 /deep/ .isShear {
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  display: block;
}
.lcdp_axe.NewsAddNews .label_32 {
  top: 24px;
  position: absolute;
  left: 87px;
  display: flex;
}
.lcdp_axe.NewsAddNews .label_32 /deep/ .isShear {
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  display: block;
}
.lcdp_axe.NewsAddNews .label_37 {
  top: 431px;
  position: absolute;
  left: 86px;
  display: block;
  line-height: 30px;
}
.lcdp_axe.NewsAddNews .label_40 {
  top: 485px;
  position: absolute;
  left: 66px;
  display: flex;
  width: 100px;
}
.lcdp_axe.NewsAddNews .label_40 /deep/ .isShear {
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  display: block;
}
.lcdp_axe.NewsAddNews .label_42 {
  top: 154px;
  position: absolute;
  left: 67px;
  display: flex;
  width: 100px;
}
.lcdp_axe.NewsAddNews .label_42 /deep/ .isShear {
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  display: block;
}
.lcdp_axe.NewsAddNews .mImgUpload_29 {
  /*top: 24px;*/
  /*position: absolute;*/
  line-height: 40px;
  /*left: 177px;*/
  height: auto;
  display: inline-block;
  margin-top: 24px;
  margin-left: 177px;
}
.lcdp_axe.NewsAddNews .mImgUpload_29 /deep/ .el-upload {
  width: 120px;
  height: 120px;
}
.lcdp_axe.NewsAddNews .mImgUpload_29 /deep/ .el-upload.el-upload--picture-card {
  line-height: 40px;
}
.lcdp_axe.NewsAddNews .mImgUpload_29 /deep/ .el-upload-list__item,
.lcdp_axe.NewsAddNews .mImgUpload_29 /deep/ .el-upload.el-upload--picture-card {
  width: 120px;
  height: 120px;
  transition: none !important;
  min-width: 120px;
}
.lcdp_axe.NewsAddNews .richText_33 {
  width: 1061px;
  top: 24px;
  position: absolute;
  left: 176px;
  display: block;
}
.lcdp_axe.NewsAddNews .richText_33:not(.w-e-full-screen-container) /deep/ .rich-text-editor .w-e-scroll {
  height: 300px;
}
.lcdp_axe.NewsAddNews .richText_33.is-disabled /deep/ .rich-text-editor .w-e-scroll {
  height: 381px;
}
.lcdp_axe.NewsAddNews .select_8 {
  width: 1061px;
  top: 104px;
  position: absolute;
  left: 176px;
  height: 30px;
  display: block;
}
.lcdp_axe.NewsAddNews .select_8 /deep/ .el-input__suffix .el-input__suffix-inner {
  flex-direction: row-reverse;
}
.lcdp_axe.NewsAddNews .select_8 /deep/ .el-input__clear {
  position: absolute;
}
.lcdp_axe.NewsAddNews .select_8 /deep/ .el-input__clear {
  left: -15px;
}
.lcdp_axe.NewsAddNews .select_8,
.lcdp_axe.NewsAddNews .select_8 /deep/ input {
  border-radius: 2px;
}
.lcdp_axe.NewsAddNews .select_23 {
  width: 180px;
  top: 292px;
  position: absolute;
  left: 470px;
  height: 30px;
  display: block;
}
.lcdp_axe.NewsAddNews .select_25 {
  width: 180px;
  top: 292px;
  position: absolute;
  left: 764px;
  height: 30px;
  display: block;
}
.lcdp_axe.NewsAddNews .select_27 {
  width: 180px;
  top: 292px;
  position: absolute;
  left: 1058px;
  height: 30px;
  display: block;
}
.lcdp_axe.NewsAddNews .upload_39 {
  top: 485px;
  position: absolute;
  left: 178px;
  display: block;
  height: 200px;
  width: 1061px;
}
.lcdp_axe.NewsAddNews .upload_39.is-disabled /deep/ .invoice-content .el-upload {
  cursor: no-drop;
}
.jxd_hyperlinks_span {
  color: rgb(58, 142, 230);
  cursor: pointer;
}

.avatar-uploader-icon {
  border: 1px dashed #d9d9d9 !important;
}
.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9 !important;
  border-radius: 6px !important;
  position: relative !important;
  overflow: hidden !important;
}
.avatar-uploader .el-upload:hover {
  border: 1px dashed #d9d9d9 !important;
  border-color: #409eff;
}
.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 300px;
  height: 178px;
  line-height: 178px;
  text-align: center;
}
.avatar {
  width: 300px;
  height: 178px;
  display: block;
}

</style>
<style>
.checkGroup_12d6a18c6f-2ac1-468a-a558-fde8e36cd0b1 .el-scrollbar__bar.is-vertical {
  width: 0px;
}
.select_23d6a18c6f-2ac1-468a-a558-fde8e36cd0b1 .el-scrollbar__bar.is-vertical {
  width: 0px;
}
.select_25d6a18c6f-2ac1-468a-a558-fde8e36cd0b1 .el-scrollbar__bar.is-vertical {
  width: 0px;
}
.select_27d6a18c6f-2ac1-468a-a558-fde8e36cd0b1 .el-scrollbar__bar.is-vertical {
  width: 0px;
}
.video-input /deep/ textarea{
  margin-left: 60px;
  height: 178px;
}

</style>
<!-- @begin style:after # 自定义 style 代码块（较高优先级） -->
<style  scoped lang="scss">
.common-config.list-container {
  background: #E6EAF0;
}

.config-container {
  height: 100%;
  margin: 0;
  position: relative;
  border-radius: 4px;
  box-shadow: 0px 1px 5px 0px rgba(18, 29, 106, 0.20);
  background: #fff;
  /*标题*/
  .config-title {
    height: 43px;
    line-height: 43px;
    border-bottom: 1px solid #EAEAEA;
    padding-left: 24px;
    font-size: 14px;
    font-weight: 500;
    text-align: left;
    color: #878787;
  }

  /*左侧折叠面板*/
  .scroller-container {
    height: calc(100% - 65px);
    position: absolute;
    width: 404px;
    overflow: auto;
    right: 0;
    border-right: 1px solid #e0e0e0;
    background: #F6FBFF;

    .config-form {
      padding-top: 8px;

      .config-item {
        .el-form-item {
          margin-bottom: 16px;

          &.is-required {
            .el-form-item__label {
              margin-left: 0;
            }
          }

          .el-form-item__error {
            display: none;
          }

          .sys-name {
            /*width: calc(100% - 66px);*/
            width: 330px;
            padding-left: 10px;
          }

          .el-form-item__label {
            /*width: 60px;*/
            width: 100%;
            height: 32px;
            line-height: 32px;
            opacity: 1;
            font-size: 14px;
            font-weight: 400;
            text-align: left;
            color: #545672;
            margin-right: 6px;
            padding: 0;
            margin-left: 10px;
          }

          .el-form-item__label::before {
            /*content: none;*/
          }

          .el-input .el-input__inner {
            height: 32px;
            line-height: 32px;
            opacity: 1;
            background: #ffffff;
            border: 1px solid #d9d9d9;
            border-radius: 3px;
            padding: 0 8px;
            color: #333651;
          }

          .config-info {
            width: 135px;
            height: 17px;
            opacity: 1;
            font-size: 14px;
            font-weight: 400;
            text-align: left;
            color: #A7A7A7;
            line-height: 17px;
            margin-left: 68px;
          }
        }
        .target-address-name{
          margin-top: 15px;
        }
        .el-form-item:last-child {
          margin-bottom: 0;
        }

        .el-form-item.is-error {
          .el-input__inner {
            border-color: #F56C6C;
          }
        }
        .picture-add{
          width: 340px;
          height: 36px;
          // background: #FFFFFF;
          border-radius: 2px;
          // border: 1px solid #D9D9D9;
          margin-top: 20px;
          text-align: center;

          .picture-add-span{
            width: 56px;
            height: 20px;
            // font-size: 14px;
            // font-weight: 400;
            // color: #333651;
            margin-top: -17px;
            margin-left: 45%;
          }
          .icon-add{
            background-image :url('./img/icon-add.png');
            width: 18px;
            height: 18px;
            margin-left: 38%;
            background-repeat: no-repeat;
            margin-top: 3px;
          }

          &:active {
            .icon-add{
              background-image :url('./img/icon-add-click.png');
              width: 18px;
              height: 18px;
              margin-left: 38%;
              background-repeat: no-repeat;
              margin-top: 3px;
            }
          }
        }
        .picture-add:hover .icon-add{
          background-image :url('./img/icon-add-click.png');
          width: 18px;
          height: 18px;
          margin-left: 38%;
          background-repeat: no-repeat;
          margin-top: 3px;
        }
        .bannerPictureList-class{
          width: 100%;
          margin-bottom: 10px;
          height: calc(100% - 20px - 20px);
        }
      }

      /*配置项中开关和多行文本样式*/
      .config-item.switch-conf {
        margin-left: 0px;
        margin-right: 0px;

        .el-form-item__label {
          color: #4a4c66;
          width: 80px;
        }

        .el-input {
          width: calc(100% - 88px);
        }

        .el-switch.is-checked .el-switch__core::after {
          margin-left: -13px;
        }

        .el-switch {
          width: 100%;
          justify-content: space-between;
          display: block;

          .el-switch__label span {
            height: 20px;
            opacity: 1;
            font-size: 14px;
            font-weight: 400;
            text-align: left;
            color: #545672;
            line-height: 20px;
          }

          .el-switch__core {
            position: absolute;
            right: 0;
            top: 3px;
            width: 28px !important;
            height: 14px;
          }

          .el-switch__core::after {
            top: 0;
            width: 12px;
            height: 12px;
          }
        }

        .el-textarea {
          margin-left: 16px;

          .el-textarea__inner {
            width: 244px;
            height: 80px;
            opacity: 1;
            background: #ffffff;
            border: 1px solid #e7e7e7;
            border-radius: 0;
            margin-top: 8px;
            font-size: 12px;
            font-weight: 400;
          }
        }

      }

      /*图片上传样式*/
      .upload-config {
        /*background: #f0f2f5;*/
        /*border: 1px solid #d9d9d9;*/
        border-radius: 2px;

        .el-upload {
          position: relative;

          img {
            max-width: 100%;
            max-height: 100%;
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            margin: auto;
            text-align: center;
          }
        }
      }

      .bg-uploader {
        width: 124px;
        height: 104px;

        .el-upload {
          width: 100%;
          height: 100%;
          background: #f0f2f5;
          border: 1px solid #d9d9d9;
        }
      }

      .avatar-uploader {
        width: 80%;
        height: 60px;
        /*margin-left: 66px;*/
        margin-left: 10px;

        .el-upload {
          width: 50px;
          height: 50px;
          background: #f0f2f5;
          border: 1px solid #d9d9d9;
        }

      }

      .logo-uploader {
        .el-upload {
          img {
            width: 24px;
            height: 19px;
          }
        }
      }
    }
  }

  /*右侧预览展示区域*/
  .preview-config {
    height: calc(100% - 65px);
    width: calc(100% - 404px);
    position: absolute;
    right: 404px;
    padding: 66px 0 0 60px;

    .preview-area {
      width: calc(100% - 44px);
      height: calc(100% - 96px);
      opacity: 1;
      border: 1px solid #e0e0e0;
      pointer-events: none;
      position: relative;
      .el-carousel{
        width: 100%;
        height: 100%;
        :deep(){
          .el-carousel__container{
            width: 100%;
            height: 100%;
          }
          .img-view{
            object-fit: cover;
            // width: 100%;
          }
          // .el-carousel__indicator.is-active button {
          //   background-color: var(--c-themeColor);
          // }
        }
      }
    }
  }

  @media screen and (max-width: 1366px)  {
    /*右侧预览展示区域*/
    .preview-config {
      padding: 52px 0 0 42px;

      .preview-area {
        width: calc(100% - 55px);
        height: calc(100% - 46px);
      }
    }
  }

  /*底部确定和取消按钮*/
  .config-footer {
    width: 100%;
    height: 65px;
    line-height: 65px;
    position: absolute;
    bottom: 0;
    border-top: 1px solid #EAEAEA;
    text-align: right;
    padding: 0 16px;
  }
}

.el-collapse {
  border-top: 0px solid #ebeef5;
  border-bottom: 0px solid #ebeef5;
}

.base-config-collapse {
  border: 0;
  /*padding-left: 18px;*/
  /*布局配置样式*/
  .layout-list.layout-cls {
    width: 110px;
    height: 142px;
    opacity: 1;
    border: 1px solid transparent;
    border-radius: 4px;
    display: inline-block;
    cursor: pointer;
    margin-left: 0;
    position: relative;

    .list-img {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      margin: auto;
      height: 90px;
      text-align: center;

      .list-img-layout {
        width: 86px;
        height: 70px;
        margin-left: 16px;
        margin-top: 7px;
        background: #f0f2f5;
        border: 0px solid #d9d9d9 !important;
        border-radius: 3px;
      }

      img {
        width: 100%;
        height: 68px !important;
        margin-top: 0px;
        background: #f0f2f5;
        border: 0px solid #d9d9d9 !important;
        border-radius: 3px;
      }

      .desc {
        font-size: 14px;
        font-weight: 400;
        text-align: center;
        color: #333651;
        line-height: 20px;
        margin-top: 10px;
      }
    }
  }

  .layout-list.active {
    background: rgba(39, 148, 248, 0.10);
    border: 1px solid #2794f8;
  }
  /**轮播速度 */
  .carousel-speed{
    font-size: 14px;
    font-weight: 400;
    color: #545672;
    line-height: 20px;
    margin-top: 10px;

    .carousel-speed-span{
      width: 60px;
      height: 20px;
      padding-left: 4px;
      opacity: 1;
      text-align: left;

    }
    .carousel-speed-input.el-input-number{
      width: 130px;
      margin-left: 120px;
    }
    .carousel-speed-input{
      .el-input-number{
        width: 130px;
      }
      :deep(){
        .el-input-number__decrease{
          height: 15px;
          line-height: 15px;
          bottom: 4px;
          width: 30px;
        }
        .el-input-number__increase{
          height: 15px;
          line-height: 15px;
          top: 4px;
          width: 30px;
        }
        .el-input__inner{
          height: 32px;
          width: 130px;
        }
      }
    }

    .carousel-time-span{
      width: 15px;
      height: 20px;
      padding-left: 15px;
      opacity: 1;
      text-align: left;

    }
  }
  /**上传图片 */
  .box-card{
    margin-bottom: 20px;
    height: 50px;
    .clearfix{
      float: right;
      line-height: 38px;
      margin-right: 20px;
      height: 38px;
    }
    .target-address-url{
      margin-top: 5px;
    }
    .jump-way-name{
      margin-top: 15px;
    }
    .el-form-item.radioGroup{
      :deep(){
        .el-form-item__content {
          line-height: 22px;
        }
      }
    }
  }
}

.login-layout {
  display: flex;
  padding: 0;
  justify-content: space-between;

  .login-layout-style {
    display: inline-grid;
    text-align: center;
    margin: 0;

    .desc {
      height: 22px;
      opacity: 1;
      font-size: 12px;
      font-weight: 400;
      text-align: center;
      line-height: 22px;
    }

    .img-name {
      color: #333651;
      margin-top: 8px;
    }

    .img-size {
      color: #A7A7A7;
    }
  }

  img {
    img {
      width: 60px;
      height: 60px;
      cursor: pointer;
      display: block;
      object-fit: cover;
    }
  }
}

.config-info-nameCheck {
  margin: 0 0 10px 20px;
}

.welcomeConfInputContent {
  width: auto;
  height: 32px;
  opacity: 1;
  font-size: 14px;
  font-weight: 400;
  text-align: left;
  color: #4a4c66;
  line-height: 32px;
  padding-left: 8px;
}

.haveConfig {
  width: 44px;
  height: 32px;
  opacity: 1;
  font-size: 12px;
  font-weight: 400;
  text-align: left;
  color: #bcbdbf;
  line-height: 32px;
}

.welcomeConfTreeContent .roleHaveConfig {
  position: absolute !important;
  left: 242px !important;
  opacity: 1;
  width: 42px;
  height: 20px;
  font-size: 14px;
  font-weight: 400;
  text-align: left;
  color: #a7a7a7;
  line-height: 40px;
}

/* 折叠面板*/
.base-config-collapse .el-collapse-item {
  padding-left: 32px;
  border-bottom: 1px dashed #cccccc;
}

/*最后一项无虚线*/
.el-collapse-item:last-child {
  border-bottom: 0px !important;
}

.base-config-collapse .el-collapse-item .el-collapse-item__header {
  height: 52px;
  line-height: 52px;
  opacity: 1;
  font-size: 14px;
  font-weight: 600;
  text-align: left;
  color: #333651;
  border-bottom: 0px;
  background: #F6FBFF;
}

.base-config-collapse .el-collapse-item .el-collapse-item__header .el-icon-arrow-right:before {
  color: #545672;
}

.base-config-collapse .el-collapse-item .el-collapse-item__header .el-collapse-item__arrow {
  position: absolute;
  left: 220px !important;
}

.base-config-collapse .el-collapse-item .el-collapse-item__header.is-active {
  border-bottom-color: transparent;
}

.base-config-collapse .el-collapse-item .el-collapse-item__header .header-icon {
  color: #fff;
  font-size: 12px;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  background: #2794f8;
  line-height: 20px;
  display: inline-block;
  text-align: center;
  margin-right: 6px;
}

.base-config-collapse .el-collapse-item .el-collapse-item__content {
  padding: 0 20px 24px 0;
  background: #F6FBFF;
}

.base-config-collapse .el-collapse-item:last-child .el-collapse-item__wrap, .base-config-collapse .el-collapse-item:last-child .el-collapse-item__header {
  border: 0;
}

.base-config-collapse .el-collapse-item .el-collapse-item__content .config-explain {
  margin-bottom: 24px;
  opacity: 1;
  width: 340px;
  height: 20px;
  font-size: 14px;
  font-weight: 400;
  text-align: justify;
  color: #545672;
  line-height: 20px;
}

.base-config-collapse .el-collapse-item__wrap {
  background: #fafcfe;
  /*border-bottom: 1px dashed #cccccc;*/
  border: 0;
}

.config-form .el-form-item__content {
  flex-wrap: wrap;
  line-height: unset
}
.bannerPictureList-class {
  margin-bottom: 10px;
}
::v-deep .el-card__header{
  //background-color: #F0F2F5;
  height: 30px;
  padding: 10px;
}
::v-deep .el-card__body{
  //background-color: #F6FBFF;
  padding: 10px;
  display: flex;
  flex-direction: row;
  .jxd_ins_elTextArea {
    disable-background: #f5f5f5;
    width: 100%;
    height: 100%;
    border: 1px solid #d9d5dc;
    border-radius: 2px;
  }
  .el-textarea__inner {
    width: 100%;
    height: 100%;
  }
  .el-upload-list{
    height: 120px;
    width: 120px;
  }
  .flex-img__image{
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
.jxd_additional.lcdp_axe ::v-deep .el-card__body .jxd_ins_elTextArea textarea {
  border: none;
  border-radius: unset;
}
.schedule-save-btn{
  width: 100px;
  height: 32px;
  line-height: 32px;
  text-align: center;
  cursor: pointer;
  padding: 0;
  background: var(--c-themeColor);
  border-radius: 2px;
  color: #fff;
  &:hover{
    background: var(--c-mouseEnterColor);
  }
  &:active{
    background: var(--c-keyDownColor);
  }
}
.viodeo_required{
    margin-right: 4px;
    font-size: 14px;
    color: rgb(245, 108, 108);
}
.button_additional {
  border-radius: 2px!important;
  width: auto!important;
  padding: 0 12px!important;
  min-width: 60px;
}
::v-deep .jxd_additional.lcdp_axe .jxd_ins_hattachmentUpload.default .attach-btn {
  padding: 0 12px;
  width: fit-content;
}
</style>
<!-- @end style:after -->
