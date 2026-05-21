<template>
    <el-dialog v-model="visible" :title="dialogTitle" @close="closeClick" width="60%">
        <el-form :model="form" :rules="rules" label-width="120px" ref="formRef">
            <el-form-item label="站长账号" prop="zhanzhanghao">
                <el-input v-model="form.zhanzhanghao" placeholder="请输入站长账号" :disabled="formType === 'info'" clearable>
                </el-input>
            </el-form-item>

            <el-form-item label="站名称" prop="zhanmingcheng">
                <el-input v-model="form.zhanmingcheng" placeholder="请输入站名称" :disabled="formType === 'info'" clearable>
                </el-input>
            </el-form-item>

            <el-form-item label="负责人" prop="fuzeren">
                <el-input v-model="form.fuzeren" placeholder="请输入负责人" :disabled="formType === 'info'" clearable>
                </el-input>
            </el-form-item>

            <el-form-item label="联系电话" prop="lianxidianhua">
                <el-input v-model="form.lianxidianhua" placeholder="请输入联系电话" :disabled="formType === 'info'" clearable>
                </el-input>
            </el-form-item>

            <el-form-item label="地址" prop="dizhi">
                <el-input v-model="form.dizhi" placeholder="请输入地址" :disabled="formType === 'info'" clearable>
                </el-input>
            </el-form-item>

            <el-form-item label="成立时间" prop="chengli_shijian">
                <el-date-picker v-model="form.chengli_shijian" type="date" placeholder="选择成立时间"
                    :disabled="formType === 'info'" value-format="YYYY-MM-DD" style="width: 100%">
                </el-date-picker>
            </el-form-item>

            <el-form-item label="救助数量" prop="jiuzhushu">
                <el-input-number v-model="form.jiuzhushu" :min="0" :disabled="formType === 'info'" style="width: 100%">
                </el-input-number>
            </el-form-item>

            <el-form-item label="图片" prop="tupian">
                <el-upload v-if="formType !== 'info'" class="upload-demo" :action="uploadUrl"
                    :on-success="handleUploadSuccess" :on-remove="handleRemove" :file-list="fileList"
                    list-type="picture-card" :limit="1">
                    <el-icon>
                        <Plus />
                    </el-icon>
                </el-upload>
                <div v-else>
                    <el-image v-if="form.tupian" :src="getImageUrl(form.tupian)" style="width: 200px; height: 200px"
                        :preview-src-list="[getImageUrl(form.tupian)]" preview-teleported>
                    </el-image>
                    <span v-else>无图片</span>
                </div>
            </el-form-item>

            <el-form-item label="审核状态" prop="sfsh" v-if="formType === 'info'">
                <el-tag :type="form.sfsh === '是' ? 'success' : (form.sfsh === '否' ? 'danger' : 'warning')">
                    {{ form.sfsh || '待审核' }}
                </el-tag>
            </el-form-item>

            <el-form-item label="审核回复" prop="shhf" v-if="formType === 'info' && form.shhf">
                <el-input v-model="form.shhf" type="textarea" :rows="3" disabled>
                </el-input>
            </el-form-item>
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

const tableName = 'jiuzhuzhan'
const visible = ref(false)
const formRef = ref(null)
const currentId = ref(null)
const formType = ref('add') // add, edit, info
const fileList = ref([])

const form = ref({
    zhanzhanghao: '',
    zhanmingcheng: '',
    fuzeren: '',
    lianxidianhua: '',
    dizhi: '',
    chengli_shijian: '',
    jiuzhushu: 0,
    tupian: '',
    sfsh: '待审核',
    shhf: ''
})

// 表单验证规则
const rules = {
    zhanzhanghao: [
        { required: true, message: '请输入站长账号', trigger: 'blur' }
    ],
    zhanmingcheng: [
        { required: true, message: '请输入站名称', trigger: 'blur' }
    ],
    fuzeren: [
        { required: true, message: '请输入负责人', trigger: 'blur' }
    ],
    lianxidianhua: [
        { required: true, message: '请输入联系电话', trigger: 'blur' },
        { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur' }
    ]
}

// 对话框标题
const dialogTitle = computed(() => {
    const titles = {
        add: '新增救助站',
        edit: '修改救助站',
        info: '救助站详情'
    }
    return titles[formType.value] || '救助站'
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

// 上传成功
const handleUploadSuccess = (response, file, fileList) => {
    if (response && response.file) {
        form.value.tupian = response.file
    }
}

// 删除图片
const handleRemove = () => {
    form.value.tupian = ''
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
    form.value = {
        zhanzhanghao: '',
        zhanmingcheng: '',
        fuzeren: '',
        lianxidianhua: '',
        dizhi: '',
        chengli_shijian: '',
        jiuzhushu: 0,
        tupian: '',
        sfsh: '待审核',
        shhf: ''
    }
}

// 初始化
const init = (id = null, type = 'add') => {
    currentId.value = id
    formType.value = type
    visible.value = true
    fileList.value = []

    if (id) {
        // 获取当前数据
        context?.$http({
            url: `${tableName}/info/${id}`,
            method: 'get'
        }).then(res => {
            form.value = { ...res.data.data }

            // 处理图片文件列表
            if (form.value.tupian) {
                fileList.value = [{
                    name: 'image',
                    url: getImageUrl(form.value.tupian)
                }]
            }
        })
    } else {
        // 新增时重置表单
        form.value = {
            zhanzhanghao: '',
            zhanmingcheng: '',
            fuzeren: '',
            lianxidianhua: '',
            dizhi: '',
            chengli_shijian: '',
            jiuzhushu: 0,
            tupian: '',
            sfsh: '待审核',
            shhf: ''
        }
    }
}

defineExpose({
    init
})
</script>

<style scoped>
:deep(.el-input-number) {
    width: 100%;
}

:deep(.el-date-picker) {
    width: 100%;
}

.upload-demo {
    width: 100%;
}
</style>