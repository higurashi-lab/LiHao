<template>
    <div>
        <el-dialog v-model="formVisible" :title="formTitle" width="80%" destroy-on-close :fullscreen='false'>
            <el-form class="formModel_form" ref="formRef" :model="form" label-width="150px">
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="账号">
                            <el-input class="list_inp" v-model="form.zhanghao" placeholder="账号" type="text"
                                :readonly="true" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="姓名">
                            <el-input class="list_inp" v-model="form.xingming" placeholder="姓名" type="text"
                                :readonly="true" />
                        </el-form-item>
                    </el-col>

                    <el-col :span="12">
                        <el-form-item label="头像">
                            <div v-if="form.touxiang">
                                <el-image v-if="form.touxiang.substring(0, 4) == 'http'"
                                    :src="form.touxiang.split(',')[0]" style="width:100px;height:100px"
                                    :preview-src-list="[form.touxiang.split(',')[0]]" preview-teleported>
                                </el-image>
                                <el-image v-else :src="context?.$config.url + form.touxiang.split(',')[0]"
                                    style="width:100px;height:100px"
                                    :preview-src-list="[context?.$config.url + form.touxiang.split(',')[0]]"
                                    preview-teleported>
                                </el-image>
                            </div>
                            <div v-else>无头像</div>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="性别">
                            <el-input class="list_inp" v-model="form.xingbie" :readonly="true" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="手机">
                            <el-input class="list_inp" v-model="form.shouji" :readonly="true" />
                        </el-form-item>
                    </el-col>

                    <el-col :span="12">
                        <el-form-item label="生日">
                            <el-input class="list_inp" v-model="form.shengri" :readonly="true" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="所在城市">
                            <el-input class="list_inp" v-model="form.suozaichengshi" :readonly="true" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="我的宠物">
                            <el-input class="list_inp" v-model="form.wodechongwu" :readonly="true" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="个人标签">
                            <el-input class="list_inp" v-model="form.gerenbiaoqian" :readonly="true" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="申请状态">
                            <el-tag v-if="form.zhiyuanzheZhuangtai == '待审核'" type="warning">待审核</el-tag>
                            <el-tag v-else-if="form.zhiyuanzheZhuangtai == '已通过'" type="success">已通过</el-tag>
                            <el-tag v-else-if="form.zhiyuanzheZhuangtai == '已拒绝'" type="danger">已拒绝</el-tag>
                            <el-tag v-else type="info">{{ form.zhiyuanzheZhuangtai }}</el-tag>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="是否志愿者">
                            <el-tag v-if="form.shifozhiyuanzhe == '是'" type="success">是</el-tag>
                            <el-tag v-else type="info">否</el-tag>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="我的简介">
                            <el-input v-model="form.wodejianjie" type="textarea" :readonly="true" :rows="4" />
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <template #footer>
                <span class="formModel_btn_box">
                    <el-button class="formModel_cancel" @click="closeClick">关闭</el-button>
                    <el-button v-if="form.zhiyuanzheZhuangtai == '待审核'" class="formModel_approve" type="success"
                        @click="approve">
                        审核通过
                    </el-button>
                    <el-button v-if="form.zhiyuanzheZhuangtai == '待审核'" class="formModel_reject" type="warning"
                        @click="reject">
                        审核拒绝
                    </el-button>
                </span>
            </template>
        </el-dialog>
    </div>
</template>
<script setup>
import {
    reactive,
    ref,
    getCurrentInstance,
    nextTick,
    computed,
    defineEmits
} from 'vue'
import {
    ElMessageBox
} from 'element-plus'
const context = getCurrentInstance()?.appContext.config.globalProperties;
const emit = defineEmits(['formModelChange'])
//基础信息
const tableName = 'yonghu'
const formName = '志愿者申请审核'
//基础信息
//form表单
const form = ref({})
const formVisible = ref(false)
const formTitle = ref('')

const formRef = ref(null)
const id = ref(0)
const type = ref('')

//重置
const resetForm = () => {
    form.value = {
        zhanghao: '',
        xingming: '',
        touxiang: '',
        xingbie: '',
        shouji: '',
        shengri: '',
        suozaichengshi: '',
        wodechongwu: '',
        gerenbiaoqian: '',
        wodejianjie: '',
        zhiyuanzheZhuangtai: '',
        shifozhiyuanzhe: '',
    }
}
//获取info
const getInfo = () => {
    context?.$http({
        url: `${tableName}/info/${id.value}`,
        method: 'get'
    }).then(res => {
        let reg = new RegExp('../../../file', 'g')
        form.value = res.data.data
        formVisible.value = true
    })
}

//初始化
const init = (formId = null, formType = 'info') => {
    resetForm()
    if (formId) {
        id.value = formId
        type.value = formType
    }
    formTitle.value = '志愿者申请详情'
    getInfo()
}
//初始化
//声明父级调用
defineExpose({
    init
})
//关闭
const closeClick = () => {
    formVisible.value = false
}

// 审核通过
const approve = () => {
    ElMessageBox.confirm('确认通过该志愿者申请吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
    }).then(() => {
        reviewVolunteer('approved')
    })
}

// 审核拒绝
const reject = () => {
    ElMessageBox.confirm('确认拒绝该志愿者申请吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
    }).then(() => {
        reviewVolunteer('rejected')
    })
}

// 调用审核接口
const reviewVolunteer = (status) => {
    context?.$http({
        url: `${tableName}/reviewVolunteer`,
        method: 'get',
        params: {
            id: id.value,
            status: status
        }
    }).then(res => {
        const msg = status === 'approved' ? '审核通过' : '审核拒绝'
        context?.$toolUtil.message(msg + '成功', 'success', () => {
            formVisible.value = false
            emit('formModelChange')
        })
    })
}
</script>
<style lang="scss" scoped>
// 表单
.formModel_form {
    border: 0px solid rgba(254, 182, 203, 0.5);
    border-radius: 0px;
    padding: 40px 30px;
    margin: 0;
    background: #fff;

    // form item
    :deep(.el-form-item) {
        margin: 0 150px 20px 0;
        background: none;
        display: flex;

        //label
        .el-form-item__label {
            color: #666;
            background: none;
            font-weight: 500;
            display: block;
            width: 150px;
            text-align: right;
            min-width: 150px;
        }

        // 内容盒子
        .el-form-item__content {
            display: flex;
            width: calc(100% - 120px);
            justify-content: flex-start;
            align-items: center;
            flex-wrap: wrap;

            // 输入框
            .list_inp {
                border: 1px solid rgba(255, 255, 255, 0.25);
                border-radius: 0px;
                padding: 0 10px;
                color: #666;
                background: rgba(0, 0, 0, 0.1);
                width: auto;
                line-height: 36px;
                box-sizing: border-box;
                min-width: 350px;
                height: 36px;

                //去掉默认样式
                .el-input__wrapper {
                    border: none;
                    box-shadow: none;
                    background: none;
                    border-radius: 0;
                    height: 100%;
                    padding: 0;
                }

                .is-focus {
                    box-shadow: none !important;
                }
            }

            // 长文本
            .el-textarea__inner {
                border: 1px solid rgba(255, 255, 255, 0.25);
                border-radius: 0;
                padding: 12px;
                color: #666;
                background: rgba(0, 0, 0, 0.1);
                width: auto;
                font-size: 14px;
                min-height: 120px;
                min-width: 450px;
            }
        }
    }
}

// 按钮盒子
.formModel_btn_box {
    display: flex;
    width: 100%;
    justify-content: center;
    align-items: center;

    .formModel_cancel {
        border: 1px solid #d43f3a;
        cursor: pointer;
        border-radius: 3px;
        padding: 0 24px;
        margin: 0 20px 0 0;
        outline: none;
        color: #fff;
        background: rgba(217, 83, 79, 0.45);
        width: auto;
        font-size: 14px;
        min-width: 100px;
        height: 36px;
    }

    .formModel_cancel:hover {}

    .formModel_approve {
        border: 1px solid #4cae4c;
        cursor: pointer;
        border-radius: 3px;
        padding: 0 24px;
        margin: 0 20px 0 0;
        outline: none;
        color: #fff;
        background: rgba(92, 184, 92, 0.55);
        width: auto;
        font-size: 14px;
        min-width: 100px;
        height: 36px;
    }

    .formModel_approve:hover {}

    .formModel_reject {
        border: 1px solid #eea236;
        cursor: pointer;
        border-radius: 3px;
        padding: 0 24px;
        margin: 0 20px 0 0;
        outline: none;
        color: #fff;
        background: rgba(240, 173, 78, 0.55);
        width: auto;
        font-size: 14px;
        min-width: 100px;
        height: 36px;
    }

    .formModel_reject:hover {}
}
</style>