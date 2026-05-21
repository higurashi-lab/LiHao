<template>
	<div>
		<el-dialog v-model="formVisible" :title="formTitle" width="60%" destroy-on-close :fullscreen='false'>
			<el-form class="formModel_form" ref="formRef" :model="form" label-width="120px" :rules="rules">
				<el-row>
					<el-col :span="12">
						<el-form-item label="宠物名称" prop="chongwumingcheng">
							<el-select class="list_inp" v-model="form.chongwumingcheng" placeholder="请选择宠物"
								:disabled="!isAdd || disabledForm.chongwumingcheng ? true : false" filterable>
								<el-option v-for="item in chongwuList" :key="item" :label="item" :value="item">
								</el-option>
							</el-select>
						</el-form-item>
					</el-col>

					<el-col :span="12">
						<el-form-item label="提醒类型" prop="tixingleixing">
							<el-select class="list_inp" v-model="form.tixingleixing" placeholder="请选择提醒类型"
								:disabled="!isAdd || disabledForm.tixingleixing ? true : false">
								<el-option v-for="item in tixingleixingOptions" :key="item" :label="item" :value="item">
								</el-option>
							</el-select>
						</el-form-item>
					</el-col>

					<el-col :span="12">
						<el-form-item label="提醒时间" prop="tixingshijian">
							<el-date-picker class="list_inp" v-model="form.tixingshijian" type="datetime"
								placeholder="请选择提醒时间" format="YYYY-MM-DD HH:mm:ss" value-format="YYYY-MM-DD HH:mm:ss"
								:disabled="!isAdd || disabledForm.tixingshijian ? true : false" />
						</el-form-item>
					</el-col>

					<el-col :span="12">
						<el-form-item label="是否完成" prop="shifouwancheng">
							<el-select class="list_inp" v-model="form.shifouwancheng" placeholder="请选择状态"
								:disabled="!isAdd || disabledForm.shifouwancheng ? true : false">
								<el-option label="未完成" value="未完成"></el-option>
								<el-option label="已完成" value="已完成"></el-option>
							</el-select>
						</el-form-item>
					</el-col>

					<el-col :span="24">
						<el-form-item label="提醒内容" prop="tixingneirong">
							<el-input class="list_inp" v-model="form.tixingneirong" placeholder="请输入提醒内容"
								type="textarea" :rows="4"
								:readonly="!isAdd || disabledForm.tixingneirong ? true : false" />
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
	defineEmits,
	onMounted
} from 'vue'
const context = getCurrentInstance()?.appContext.config.globalProperties;
const emit = defineEmits(['formModelChange'])
//基础信息
const tableName = 'jiankangtixing'
const formName = '健康提醒'
//基础信息

// 提醒类型选项
const tixingleixingOptions = ref(['疫苗接种', '驱虫提醒', '复查提醒', '体检提醒', '洗澡美容', '其他'])

// 宠物列表
const chongwuList = ref([])

// 获取宠物列表
const getChongwuList = () => {
	context?.$http({
		url: 'option/chongwuxinxi/chongwumingcheng',
		method: 'get'
	}).then(res => {
		// option接口返回的是字符串数组
		if (res.data.data && Array.isArray(res.data.data)) {
			chongwuList.value = res.data.data
		}
	})
}

//form表单
const form = ref({})
const disabledForm = ref({
	chongwumingcheng: false,
	tixingleixing: false,
	tixingneirong: false,
	tixingshijian: false,
	shifouwancheng: false,
})
const formVisible = ref(false)
const isAdd = ref(false)
const formTitle = ref('')
//表单验证
//匹配整数
const validateIntNumber = (rule, value, callback) => {
	if (!value) {
		callback();
	} else if (!context?.$toolUtil.isIntNumer(value)) {
		callback(new Error("请输入整数"));
	} else {
		callback();
	}
}
//匹配数字
const validateNumber = (rule, value, callback) => {
	if (!value) {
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
	chongwumingcheng: [
		{ required: true, message: '请选择宠物', trigger: 'change' },
	],
	tixingleixing: [
		{ required: true, message: '请选择提醒类型', trigger: 'change' },
	],
	tixingneirong: [
		{ required: true, message: '请输入提醒内容', trigger: 'blur' },
	],
	tixingshijian: [
		{ required: false, message: '请选择提醒时间', trigger: 'change' },
	],
	shifouwancheng: [
		{ required: false, message: '请选择状态', trigger: 'change' },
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
		chongwumingcheng: '',
		tixingleixing: '',
		tixingneirong: '',
		tixingshijian: '',
		shifouwancheng: '未完成',
	}
}
//获取info
const getInfo = () => {
	context?.$http({
		url: `${tableName}/info/${id.value}`,
		method: 'get'
	}).then(res => {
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
	getChongwuList()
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
			if (x == 'chongwumingcheng') {
				form.value.chongwumingcheng = row[x];
				disabledForm.value.chongwumingcheng = true;
				continue;
			}
			if (x == 'tixingleixing') {
				form.value.tixingleixing = row[x];
				disabledForm.value.tixingleixing = true;
				continue;
			}
			if (x == 'tixingneirong') {
				form.value.tixingneirong = row[x];
				disabledForm.value.tixingneirong = true;
				continue;
			}
			if (x == 'tixingshijian') {
				form.value.tixingshijian = row[x];
				disabledForm.value.tixingshijian = true;
				continue;
			}
			if (x == 'shifouwancheng') {
				form.value.shifouwancheng = row[x];
				disabledForm.value.shifouwancheng = true;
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
		formVisible.value = true
	}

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
		margin: 0 150px 20px 0;
		background: none;
		display: flex;

		//label
		.el-form-item__label {
			color: #666;
			background: none;
			font-weight: 500;
			display: block;
			width: 120px;
			text-align: right;
			min-width: 120px;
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
				min-width: 250px;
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

			// 富文本
			.list_editor {
				border-radius: 0;
				padding: 0;
				margin: 0;
				color: #999;
				background: rgba(0, 0, 0, 0.1);
				width: 100%;
				border-color: #ccc;
				border-width: 0;
				border-style: solid;
				height: auto;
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