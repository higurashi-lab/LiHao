<template>
    <el-dialog v-model="visible" :title="dialogTitle" @close="closeClick" width="70%">
        <el-form :model="form" :rules="rules" label-width="120px" ref="formRef">
            <el-row :gutter="20">
                <el-col :span="12">
                    <el-form-item label="宠物名称" prop="chongwumingcheng">
                        <el-input v-model="form.chongwumingcheng" placeholder="请输入宠物名称" :disabled="formType === 'info'"
                            clearable>
                        </el-input>
                    </el-form-item>
                </el-col>
                <el-col :span="12">
                    <el-form-item label="领养者" prop="lingyangzhe">
                        <el-input v-model="form.lingyangzhe" placeholder="请输入领养者姓名" :disabled="formType === 'info'"
                            clearable>
                        </el-input>
                    </el-form-item>
                </el-col>
            </el-row>

            <el-row :gutter="20">
                <el-col :span="12">
                    <el-form-item label="联系电话" prop="lianxidianhua">
                        <el-input v-model="form.lianxidianhua" placeholder="请输入联系电话" :disabled="formType === 'info'"
                            clearable>
                        </el-input>
                    </el-form-item>
                </el-col>
                <el-col :span="12">
                    <el-form-item label="追踪时间" prop="zhuizongshijian">
                        <el-date-picker v-model="form.zhuizongshijian" type="datetime" placeholder="选择追踪时间"
                            :disabled="formType === 'info'" value-format="YYYY-MM-DD HH:mm:ss" style="width: 100%">
                        </el-date-picker>
                    </el-form-item>
                </el-col>
            </el-row>

            <el-row :gutter="20">
                <el-col :span="12">
                    <el-form-item label="追踪方式" prop="zhuizongfangshi">
                        <el-select v-model="form.zhuizongfangshi" placeholder="请选择追踪方式" :disabled="formType === 'info'"
                            clearable style="width: 100%">
                            <el-option label="电话回访" value="电话回访"></el-option>
                            <el-option label="上门回访" value="上门回访"></el-option>
                            <el-option label="视频回访" value="视频回访"></el-option>
                            <el-option label="微信回访" value="微信回访"></el-option>
                        </el-select>
                    </el-form-item>
                </el-col>
                <el-col :span="12">
                    <el-form-item label="评价" prop="pingjia">
                        <el-select v-model="form.pingjia" placeholder="请选择评价" :disabled="formType === 'info'" clearable
                            style="width: 100%">
                            <el-option label="优秀" value="优秀"></el-option>
                            <el-option label="良好" value="良好"></el-option>
                            <el-option label="一般" value="一般"></el-option>
                            <el-option label="较差" value="较差"></el-option>
                        </el-select>
                    </el-form-item>
                </el-col>
            </el-row>

            <el-form-item label="宠物状况" prop="chongwuzhuangkuang">
                <el-input v-model="form.chongwuzhuangkuang" type="textarea" :rows="3" placeholder="请描述宠物的健康状况、行为表现等"
                    :disabled="formType === 'info'">
                </el-input>
            </el-form-item>

            <el-form-item label="环境状况" prop="huanjingzhuangkuang">
                <el-input v-model="form.huanjingzhuangkuang" type="textarea" :rows="3" placeholder="请描述领养家庭的生活环境、空间大小等"
                    :disabled="formType === 'info'">
                </el-input>
            </el-form-item>

            <el-form-item label="养护情况" prop="yanghuqingkuang">
                <el-input v-model="form.yanghuqingkuang" type="textarea" :rows="3" placeholder="请描述喂养方式、护理情况等"
                    :disabled="formType === 'info'">
                </el-input>
            </el-form-item>

            <el-form-item label="存在问题" prop="wenti">
                <el-input v-model="form.wenti" type="textarea" :rows="2" placeholder="如有问题请填写，无则留空"
                    :disabled="formType === 'info'">
                </el-input>
            </el-form-item>

            <el-form-item label="改进建议" prop="jianyi">
                <el-input v-model="form.jianyi" type="textarea" :rows="2" placeholder="请填写改进建议"
                    :disabled="formType === 'info'">
                </el-input>
            </el-form-item>

            <el-form-item label="备注" prop="beizhu">
                <el-input v-model="form.beizhu" type="textarea" :rows="2" placeholder="其他需要说明的信息"
                    :disabled="formType === 'info'">
                </el-input>
            </el-form-item>

            <el-row :gutter="20">
                <el-col :span="12">
                    <el-form-item label="图片" prop="tupian">
                        <el-upload v-if="formType !== 'info'" class="upload-demo" :action="uploadUrl"
                            :on-success="handleUploadSuccess" :on-remove="handleRemove" :file-list="fileList"
                            list-type="picture-card" :limit="3">
                            <el-icon>
                                <Plus />
                            </el-icon>
                        </el-upload>
                        <div v-else>
                            <el-image v-if="form.tupian" :src="getImageUrl(form.tupian)"
                                style="width: 200px; height: 200px" :preview-src-list="getImageList(form.tupian)"
                                preview-teleported>
                            </el-image>
                            <span v-else>无图片</span>
                        </div>
                    </el-form-item>
                </el-col>
                <el-col :span="12">
                    <el-form-item label="视频" prop="shipin">
                        <el-upload v-if="formType !== 'info'" class="upload-demo" :action="uploadUrl"
                            :on-success="handleVideoUploadSuccess" :on-remove="handleVideoRemove" :file-list="videoList"
                            :limit="1" accept="video/*">
                            <el-button type="primary">上传视频</el-button>
                        </el-upload>
                        <div v-else>
                            <video v-if="form.shipin" :src="getVideoUrl(form.shipin)" controls
                                style="width: 300px; height: 200px"></video>
                            <span v-else>无视频</span>
                        </div>
                    </el-form-item>
                </el-col>
            </el-row>
        </el-form>

        <template #footer>
            <el-button @click="closeClick">{{ formType === 'info' ? '关闭' : '取消' }}</el-button>
            <el-button type="primary" @click="save" v-if="formType !== 'info'">提交</el-button>
        </template>
    </el-dialog>
</template>

<script setup>
import {
    ref,
    computed,
    getCurrentInstance,
} from 'vue'
import { Plus } from '@element-plus/icons-vue'

const context = getCurrentInstance()?.appContext.config.globalProperties;
const emit = defineEmits(['formModelChange'])

const tableName = 'lingyangzhuizong'
const visible = ref(false)
const formRef = ref(null)
const currentId = ref(null)
const formType = ref('add') // add, edit, info
const fileList = ref([])
const videoList = ref([])

const form = ref({
    lingyangid: '',
    chongwumingcheng: '',
    lingyangzhe: '',
    lianxidianhua: '',
    zhuizongshijian: '',
    zhuizongfangshi: '',
    chongwuzhuangkuang: '',
    huanjingzhuangkuang: '',
    yanghuqingkuang: '',
    tupian: '',
    shipin: '',
    pingjia: '',
    wenti: '',
    jianyi: '',
    beizhu: '',
    caozuoren: '',
    caozuorenid: ''
})

// 表单验证规则
const rules = {
    chongwumingcheng: [
        { required: true, message: '请输入宠物名称', trigger: 'blur' }
    ],
    lingyangzhe: [
        { required: true, message: '请输入领养者姓名', trigger: 'blur' }
    ],
    lianxidianhua: [
        { required: true, message: '请输入联系电话', trigger: 'blur' },
        { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur' }
    ],
    zhuizongshijian: [
        { required: true, message: '请选择追踪时间', trigger: 'change' }
    ],
    zhuizongfangshi: [
        { required: true, message: '请选择追踪方式', trigger: 'change' }
    ],
    chongwuzhuangkuang: [
        { required: true, message: '请描述宠物状况', trigger: 'blur' }
    ]
}

// 对话框标题
const dialogTitle = computed(() => {
    const titles = {
        add: '新增领养跟踪',
        edit: '修改领养跟踪',
        info: '领养跟踪详情'
    }
    return titles[formType.value] || '领养跟踪'
})

// 上传地址
const uploadUrl = computed(() => {
    return context?.$config.url + 'file/upload'
})

// 获取图片URL
const getImageUrl = (url) => {
    if (!url) return ''
    if (url.substring(0, 4) === 'http') {
        return url.split(',')[0]
    }
    return context?.$config.url + url.split(',')[0]
}

// 获取图片列表
const getImageList = (url) => {
    if (!url) return []
    const urls = url.split(',')
    return urls.map(u => {
        if (u.substring(0, 4) === 'http') {
            return u
        }
        return context?.$config.url + u
    })
}

// 获取视频URL
const getVideoUrl = (url) => {
    if (!url) return ''
    if (url.substring(0, 4) === 'http') {
        return url
    }
    return context?.$config.url + url
}

// 图片上传成功
const handleUploadSuccess = (response, file, fileList) => {
    if (response && response.file) {
        if (form.value.tupian) {
            form.value.tupian = form.value.tupian + ',' + response.file
        } else {
            form.value.tupian = response.file
        }
    }
}

// 删除图片
const handleRemove = (file, fileList) => {
    const urls = form.value.tupian.split(',')
    const newUrls = urls.filter(url => {
        const fullUrl = url.substring(0, 4) === 'http' ? url : context?.$config.url + url
        return fullUrl !== file.url
    })
    form.value.tupian = newUrls.join(',')
}

// 视频上传成功
const handleVideoUploadSuccess = (response, file, fileList) => {
    if (response && response.file) {
        form.value.shipin = response.file
    }
}

// 删除视频
const handleVideoRemove = () => {
    form.value.shipin = ''
}

// 保存
const save = () => {
    formRef.value.validate((valid) => {
        if (valid) {
            const url = formType.value === 'add' ? `${tableName}/add` : `${tableName}/update`
            const data = formType.value === 'add' ? form.value : { ...form.value, id: currentId.value }

            context?.$http({
                url: url,
                method: 'post',
                data: data
            }).then(res => {
                const message = formType.value === 'add' ? '新增成功' : '修改成功'
                context?.$toolUtil.message(message, 'success', () => {
                    emit('formModelChange')
                    closeClick()
                })
            })
        } else {
            context?.$toolUtil.message('请填写完整信息', 'error')
        }
    })
}

// 关闭
const closeClick = () => {
    visible.value = false
    formRef.value?.resetFields()
    fileList.value = []
    videoList.value = []
    form.value = {
        lingyangid: '',
        chongwumingcheng: '',
        lingyangzhe: '',
        lianxidianhua: '',
        zhuizongshijian: '',
        zhuizongfangshi: '',
        chongwuzhuangkuang: '',
        huanjingzhuangkuang: '',
        yanghuqingkuang: '',
        tupian: '',
        shipin: '',
        pingjia: '',
        wenti: '',
        jianyi: '',
        beizhu: '',
        caozuoren: '',
        caozuorenid: ''
    }
}

// 初始化
const init = (id = null, type = 'add') => {
    currentId.value = id
    formType.value = type
    visible.value = true
    fileList.value = []
    videoList.value = []

    if (id) {
        // 获取当前数据
        context?.$http({
            url: `${tableName}/info/${id}`,
            method: 'get'
        }).then(res => {
            form.value = { ...res.data.data }

            // 处理图片文件列表
            if (form.value.tupian) {
                const urls = form.value.tupian.split(',')
                fileList.value = urls.map((url, index) => ({
                    name: 'image_' + index,
                    url: getImageUrl(url)
                }))
            }

            // 处理视频文件列表
            if (form.value.shipin) {
                videoList.value = [{
                    name: 'video',
                    url: getVideoUrl(form.value.shipin)
                }]
            }
        })
    } else {
        // 新增时重置表单
        form.value = {
            lingyangid: '',
            chongwumingcheng: '',
            lingyangzhe: '',
            lianxidianhua: '',
            zhuizongshijian: '',
            zhuizongfangshi: '',
            chongwuzhuangkuang: '',
            huanjingzhuangkuang: '',
            yanghuqingkuang: '',
            tupian: '',
            shipin: '',
            pingjia: '',
            wenti: '',
            jianyi: '',
            beizhu: '',
            caozuoren: '',
            caozuorenid: ''
        }
    }
}

defineExpose({
    init
})
</script>

<style scoped>
:deep(.el-date-picker) {
    width: 100%;
}

.upload-demo {
    width: 100%;
}

:deep(.el-upload-list--picture-card) {
    display: flex;
    flex-wrap: wrap;
}
</style>