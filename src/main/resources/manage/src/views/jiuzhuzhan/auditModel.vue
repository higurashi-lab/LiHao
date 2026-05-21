<template>
    <el-dialog v-model="visible" title="审核" @close="closeClick" width="50%">
        <el-form :model="form" label-width="100px" ref="formRef">
            <el-form-item label="审核状态" prop="sfsh">
                <el-radio-group v-model="form.sfsh">
                    <el-radio label="是">通过</el-radio>
                    <el-radio label="否">不通过</el-radio>
                </el-radio-group>
            </el-form-item>

            <el-form-item label="审核回复" prop="shhf">
                <el-input v-model="form.shhf" type="textarea" :rows="4" placeholder="请输入审核回复">
                </el-input>
            </el-form-item>
        </el-form>

        <template #footer>
            <el-button @click="closeClick">取消</el-button>
            <el-button type="primary" @click="save">提交</el-button>
        </template>
    </el-dialog>
</template>

<script setup>
import {
    ref,
    getCurrentInstance,
} from 'vue'

const context = getCurrentInstance()?.appContext.config.globalProperties;
const emit = defineEmits(['formModelChange'])

const tableName = 'jiuzhuzhan'
const visible = ref(false)
const formRef = ref(null)
const currentId = ref(null)

const form = ref({
    sfsh: '是',
    shhf: ''
})

// 保存
const save = () => {
    if (!form.value.sfsh) {
        context?.$toolUtil.message('请选择审核状态', 'error')
        return
    }

    context?.$http({
        url: `${tableName}/update`,
        method: 'post',
        data: {
            id: currentId.value,
            sfsh: form.value.sfsh,
            shhf: form.value.shhf
        }
    }).then(res => {
        context?.$toolUtil.message('审核成功', 'success', () => {
            emit('formModelChange')
            closeClick()
        })
    })
}

// 关闭
const closeClick = () => {
    visible.value = false
    form.value = {
        sfsh: '是',
        shhf: ''
    }
}

// 初始化
const init = (id) => {
    currentId.value = id
    visible.value = true

    // 获取当前数据
    context?.$http({
        url: `${tableName}/info/${id}`,
        method: 'get'
    }).then(res => {
        form.value.sfsh = res.data.data.sfsh || '是'
        form.value.shhf = res.data.data.shhf || ''
    })
}

defineExpose({
    init
})
</script>