<template>
    <div>
        <el-dialog v-model="formVisible" :title="formTitle" width="70%" destroy-on-close :fullscreen='false'>
            <el-form class="formModel_form" ref="formRef" :model="form" label-width="120px" :rules="rules">
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="活动ID" prop="activityId">
                            <el-input-number class="list_inp" v-model="form.activityId" :min="1" :step="1"
                                placeholder="活动ID" :disabled="!isAdd || disabledForm.activityId ? true : false"
                                controls-position="right" style="width: 100%;" />
                        </el-form-item>
                    </el-col>

                    <el-col :span="12">
                        <el-form-item label="用户ID" prop="userId">
                            <el-input-number class="list_inp" v-model="form.userId" :min="1" :step="1"
                                placeholder="用户ID" :disabled="!isAdd || disabledForm.userId ? true : false"
                                controls-position="right" style="width: 100%;" />
                        </el-form-item>
                    </el-col>

                    <el-col :span="12">
                        <el-form-item label="用户姓名" prop="username">
                            <el-input class="list_inp" v-model="form.username" placeholder="用户姓名" type="text"
                                :readonly="!isAdd || disabledForm.username ? true : false" />
                        </el-form-item>
                    </el-col>

                    <el-col :span="12">
                        <el-form-item label="联系电话" prop="userPhone">
                            <el-input class="list_inp" v-model="form.userPhone" placeholder="联系电话" type="text"
                                :readonly="!isAdd || disabledForm.userPhone ? true : false" />
                        </el-form-item>
                    </el-col>

                    <el-col :span="12">
                        <el-form-item label="报名状态" prop="status">
                            <el-select class="list_sel" v-model="form.status" placeholder="报名状态"
                                :disabled="!isAdd || disabledForm.status ? true : false">
                                <el-option label="待审核" value="pending"></el-option>
                                <el-option label="已通过" value="approved"></el-option>
                                <el-option label="已拒绝" value="rejected"></el-option>
                                <el-option label="用户取消" value="cancelled"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>

                    <el-col :span="12">
                        <el-form-item label="报名时间" prop="registrationTime">
                            <el-date-picker class="list_date" v-model="form.registrationTime"
                                format="YYYY-MM-DD HH:mm:ss" value-format="YYYY-MM-DD HH:mm:ss" type="datetime"
                                :readonly="!isAdd || disabledForm.registrationTime ? true : false" placeholder="请选择报名时间" />
                        </el-form-item>
                    </el-col>

                    <el-col :span="12" v-if="form.reviewTime">
                        <el-form-item label="审核时间" prop="reviewTime">
                            <el-date-picker class="list_date" v-model="form.reviewTime" format="YYYY-MM-DD HH:mm:ss"
                                value-format="YYYY-MM-DD HH:mm:ss" type="datetime" :readonly="true"
                                placeholder="审核时间" />
                        </el-form-item>
                    </el-col>

                    <el-col :span="12" v-if="form.reviewerId">
                        <el-form-item label="审核人ID" prop="reviewerId">
                            <el-input class="list_inp" v-model="form.reviewerId" placeholder="审核人ID" type="text"
                                :readonly="true" />
                        </el-form-item>
                    </el-col>

                    <el-col :span="24" v-if="form.reviewRemark">
                        <el-form-item label="审核备注" prop="reviewRemark">
                            <el-input v-model="form.reviewRemark" placeholder="审核备注" type="textarea" :rows="3"
                                :readonly="true" />
                        </el-form-item>
                    </el-col>

                    <el-col :span="24">
                        <el-form-item label="用户备注" prop="remark">
                            <el-input v-model="form.remark" placeholder="用户备注（可选）" type="textarea" :rows="3"
                                :readonly="!isAdd || disabledForm.remark ? true : false" />
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <template #footer v-if="isAdd || type == 'logistics' || type == 'reply'">
                <span class="formModel_btn_box">
                    <el-button class="formModel_cancel" @click="closeClick">取消</el-button>
                    <el-button class="formModel_confirm" type="primary" @click="save">
                        提交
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
const context = getCurrentInstance()?.appContext.config.globalProperties;
const emit = defineEmits(['formModelChange'])
//基础信息
const tableName = 'activityregistration'
const formName = '活动报名'
//基础信息
//form表单
const form = ref({})
const disabledForm = ref({
    activityId: false,
    userId: false,
    username: false,
    userPhone: false,
    status: false,
    registrationTime: false,
    reviewTime: false,
    reviewerId: false,
    reviewRemark: false,
    remark: false,
})
const formVisible = ref(false)
const isAdd = ref(false)
const formTitle = ref('')
//表单验证
//匹配整数
const validateIntNumber = (rule, value, callback) => {
    if (!value && value !== 0) {
        callback();
    } else if (!context?.$toolUtil.isIntNumer(value)) {
        callback(new Error("请输入整数"));
    } else {
        callback();
    }
}
//匹配数字
const validateNumber = (rule, value, callback) => {
    if (!value && value !== 0) {
        callback();
    } else if (!context?.$toolUtil.isNumber(value)) {
        callback(new Error("请输入数字"));
    } else {
        callback();
    }
}
//匹配手机号码
const validateMobile = (rule, value, callback) => {
    if (!value) {
        callback();
    } else if (!context?.$toolUtil.isMobile(value)) {
        callback(new Error("请输入正确的手机号码"));
    } else {
        callback();
    }
}
//匹配电话号码
const validatePhone = (rule, value, callback) => {
    if (!value) {
        callback();
    } else if (!context?.$toolUtil.isPhone(value)) {
        callback(new Error("请输入正确的电话号码"));
    } else {
        callback();
    }
}
//匹配邮箱
const validateEmail = (rule, value, callback) => {
    if (!value) {
        callback();
    } else if (!context?.$toolUtil.isEmail(value)) {
        callback(new Error("请输入正确的邮箱地址"));
    } else {
        callback();
    }
}
//匹配身份证
const validateIdCard = (rule, value, callback) => {
    if (!value) {
        callback();
    } else if (!context?.$toolUtil.checkIdCard(value)) {
        callback(new Error("请输入正确的身份证号码"));
    } else {
        callback();
    }
}
//匹配网站地址
const validateUrl = (rule, value, callback) => {
    if (!value) {
        callback();
    } else if (!context?.$toolUtil.isURL(value)) {
        callback(new Error("请输入正确的URL地址"));
    } else {
        callback();
    }
}
const rules = ref({
    activityId: [
        { required: true, message: '请输入活动ID', trigger: 'blur' },
        { validator: validateIntNumber, trigger: 'blur' },
    ],
    userId: [
        { required: true, message: '请输入用户ID', trigger: 'blur' },
        { validator: validateIntNumber, trigger: 'blur' },
    ],
    username: [
    ],
    userPhone: [
        { validator: validateMobile, trigger: 'blur' },
    ],
    status: [
    ],
    registrationTime: [
    ],
    reviewTime: [
    ],
    reviewerId: [
    ],
    reviewRemark: [
    ],
    remark: [
    ],
})
//表单验证

const formRef = ref(null)
const id = ref(0)
const type = ref('')
//methods

//获取唯一标识
const getUUID = () => {
    return new Date().getTime();
}
//重置
const resetForm = () => {
    form.value = {
        activityId: null,
        userId: null,
        username: '',
        userPhone: '',
        status: 'pending',
        registrationTime: '',
        reviewTime: null,
        reviewerId: null,
        reviewRemark: '',
        remark: '',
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
const crossRow = ref('')
const crossTable = ref('')
const crossTips = ref('')
const crossColumnName = ref('')
const crossColumnValue = ref('')
//初始化
const init = (formId = null, formType = 'add', formNames = '', row = null, table = null, statusColumnName = null, tips = null, statusColumnValue = null) => {
    resetForm()
    // 设置默认报名时间
    form.value.registrationTime = context?.$toolUtil.getCurDateTime()
    if (formId) {
        id.value = formId
        type.value = formType
    }
    if (formType == 'add') {
        isAdd.value = true
        formTitle.value = '新增' + formName
        formVisible.value = true
    } else if (formType == 'info') {
        isAdd.value = false
        formTitle.value = '查看' + formName
        getInfo()
    } else if (formType == 'edit') {
        isAdd.value = true
        formTitle.value = '修改' + formName
        getInfo()
    }
    else if (formType == 'cross') {
        isAdd.value = true
        formTitle.value = formNames
        for (let x in row) {
            if (x == 'activityId') {
                form.value.activityId = row[x];
                disabledForm.value.activityId = true;
                continue;
            }
            if (x == 'userId') {
                form.value.userId = row[x];
                disabledForm.value.userId = true;
                continue;
            }
            if (x == 'username') {
                form.value.username = row[x];
                disabledForm.value.username = true;
                continue;
            }
            if (x == 'userPhone') {
                form.value.userPhone = row[x];
                disabledForm.value.userPhone = true;
                continue;
            }
            if (x == 'status') {
                form.value.status = row[x];
                disabledForm.value.status = true;
                continue;
            }
            if (x == 'registrationTime') {
                form.value.registrationTime = row[x];
                disabledForm.value.registrationTime = true;
                continue;
            }
            if (x == 'remark') {
                form.value.remark = row[x];
                disabledForm.value.remark = true;
                continue;
            }
        }
        if (row) {
            crossRow.value = row
        }
        if (table) {
            crossTable.value = table
        }
        if (tips) {
            crossTips.value = tips
        }
        if (statusColumnName) {
            crossColumnName.value = statusColumnName
        }
        if (statusColumnValue) {
            crossColumnValue.value = statusColumnValue
        }
        form.value.status = 'pending'
        formVisible.value = true
    }

    // 自动填充当前用户信息
    context?.$http({
        url: `${context?.$toolUtil.storageGet('sessionTable')}/session`,
        method: 'get'
    }).then(res => {
        var json = res.data.data
        if (json.hasOwnProperty('id') && context?.$toolUtil.storageGet("role") != "管理员") {
            form.value.userId = json.id
            disabledForm.value.userId = true;
        }
        if (json.hasOwnProperty('xingming') && context?.$toolUtil.storageGet("role") != "管理员") {
            form.value.username = json.xingming
            disabledForm.value.username = true;
        }
        if (json.hasOwnProperty('shouji') && context?.$toolUtil.storageGet("role") != "管理员") {
            form.value.userPhone = json.shouji
            disabledForm.value.userPhone = true;
        }
    })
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
//富文本
const editorChange = (e, name) => {
    form.value[name] = e
}
//提交
const save = () => {
    var table = crossTable.value
    var objcross = JSON.parse(JSON.stringify(crossRow.value))
    let crossUserId = ''
    let crossRefId = ''
    let crossOptNum = ''
    if (type.value == 'cross') {
        if (crossColumnName.value != '') {
            if (!crossColumnName.value.startsWith('[')) {
                for (let o in objcross) {
                    if (o == crossColumnName.value) {
                        objcross[o] = crossColumnValue.value
                    }
                }
                //修改跨表数据
                changeCrossData(objcross)
            } else {
                crossUserId = context?.$toolUtil.storageGet('userid')
                crossRefId = objcross['id']
                crossOptNum = crossColumnName.value.replace(/\[/, "").replace(/\]/, "")
            }
        }
    }
    formRef.value.validate((valid) => {
        if (valid) {
            if (crossUserId && crossRefId) {
                form.value.crossuserid = crossUserId
                form.value.crossrefid = crossRefId
                let params = {
                    page: 1,
                    limit: 1000,
                    crossuserid: form.value.crossuserid,
                    crossrefid: form.value.crossrefid,
                }
                context?.$http({
                    url: `${tableName}/page`,
                    method: 'get',
                    params: params
                }).then(res => {
                    if (res.data.data.total >= crossOptNum) {
                        context?.$toolUtil.message(`${crossTips.value}`, 'error')
                        return false
                    } else {
                        context?.$http({
                            url: `${tableName}/${!form.value.id ? "save" : "update"}`,
                            method: 'post',
                            data: form.value
                        }).then(res => {
                            context?.$toolUtil.message(`操作成功`, 'success', () => {
                                formVisible.value = false
                                emit('formModelChange')
                            })
                        })
                    }
                })
            } else {
                context?.$http({
                    url: `${tableName}/${!form.value.id ? "save" : "update"}`,
                    method: 'post',
                    data: form.value
                }).then(res => {
                    context?.$toolUtil.message(`操作成功`, 'success', () => {
                        formVisible.value = false
                        emit('formModelChange')
                    })
                })
            }
        }
    })
}
//修改跨表数据
const changeCrossData = (row) => {
    context?.$http({
        url: `${crossTable.value}/update`,
        method: 'post',
        data: row
    }).then(res => { })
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
        margin: 0 0 20px 0;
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
                width: 100%;
                line-height: 36px;
                box-sizing: border-box;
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

            //日期选择器
            .list_date {
                border: 1px solid rgba(255, 255, 255, 0.25);
                border-radius: 0px;
                color: #666;
                background: rgba(0, 0, 0, 0.1);
                width: 100%;
                line-height: 36px;
                box-sizing: border-box;

                //去掉默认样式
                .el-input__wrapper {
                    border: none;
                    box-shadow: none;
                    background: none;
                    border-radius: 0;
                    height: 100%;
                }
            }

            // 下拉框
            .list_sel {
                border: 1px solid rgba(255, 255, 255, 0.25);
                border-radius: 0px;
                padding: 0 10px;
                color: #666;
                background: rgba(0, 0, 0, 0.1);
                width: 100%;
                line-height: 36px;
                box-sizing: border-box;

                //去掉默认样式
                .select-trigger {
                    height: 100%;

                    .el-input {
                        height: 100%;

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
                }
            }

            // 长文本
            .el-textarea__inner {
                border: 1px solid rgba(255, 255, 255, 0.25);
                border-radius: 0;
                padding: 12px;
                color: #666;
                background: rgba(0, 0, 0, 0.1);
                width: 100%;
                font-size: 14px;
                min-height: 80px;
            }

            //图片上传样式
            .el-upload-list {

                //提示语
                .el-upload__tip {
                    margin: 7px 0 0;
                    color: #999;
                    display: flex;
                    font-size: 14px;
                    justify-content: flex-start;
                    align-items: center;
                }

                //外部盒子
                .el-upload--picture-card {
                    border: 1px solid rgba(255, 255, 255, 0.25);
                    cursor: pointer;
                    border-radius: 0px;
                    background: rgba(0, 0, 0, 0.1);
                    width: 120px;
                    line-height: 70px;
                    text-align: center;
                    height: 60px;

                    //图标
                    .el-icon {
                        color: #999;
                        font-size: 26px;
                    }
                }

                .el-upload-list__item {
                    border: 1px solid rgba(255, 255, 255, 0.25);
                    cursor: pointer;
                    border-radius: 0px;
                    background: rgba(0, 0, 0, 0.1);
                    width: 120px;
                    line-height: 70px;
                    text-align: center;
                    height: 60px;
                }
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

    .formModel_confirm {
        border: 1px solid #357ebd;
        cursor: pointer;
        border-radius: 3px;
        padding: 0 24px;
        margin: 0 20px 0 0;
        outline: none;
        color: #fff;
        background: rgba(66, 139, 202, 0.55);
        width: auto;
        font-size: 14px;
        min-width: 100px;
        height: 36px;
    }

    .formModel_confirm:hover {}
}
</style>