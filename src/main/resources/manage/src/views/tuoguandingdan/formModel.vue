<template>
	<div>
		<el-dialog v-model="formVisible" :title="formTitle" width="80%" destroy-on-close :fullscreen='false'>
			<el-form class="formModel_form" ref="formRef" :model="form" label-width="120px" :rules="rules">
				<el-row>
					<el-col :span="12">
						<el-form-item label="订单编号" prop="dingdanbianhao">
							<el-input class="list_inp" v-model="form.dingdanbianhao" placeholder="订单编号"
								 type="text" readonly />
						</el-form-item>
					</el-col>

					<el-col :span="12">
						<el-form-item label="需求编号" prop="xuqiubianhao">
							<el-input class="list_inp" v-model="form.xuqiubianhao" placeholder="需求编号"
								 type="text" readonly />
						</el-form-item>
					</el-col>

					<el-col :span="12">
						<el-form-item label="宠物名称" prop="chongwumingcheng">
							<el-input class="list_inp" v-model="form.chongwumingcheng" placeholder="宠物名称"
								 type="text" readonly />
						</el-form-item>
					</el-col>

					<el-col :span="12">
						<el-form-item label="托管类型" prop="tuoguanleixing">
							<el-input class="list_inp" v-model="form.tuoguanleixing" placeholder="托管类型"
								 type="text" readonly />
						</el-form-item>
					</el-col>

					<el-col :span="12">
						<el-form-item label="托管天数" prop="tuoguantianshu">
							<el-input class="list_inp" v-model="form.tuoguantianshu" placeholder="托管天数"
								 type="number" readonly />
						</el-form-item>
					</el-col>

					<el-col :span="12">
						<el-form-item label="开始时间" prop="kaishishijian">
							<el-date-picker
								class="list_date"
								v-model="form.kaishishijian"
								format="YYYY-MM-DD HH:mm:ss"
								value-format="YYYY-MM-DD HH:mm:ss"
								type="datetime"
								readonly
								placeholder="开始时间" />
						</el-form-item>
					</el-col>

					<el-col :span="12">
						<el-form-item label="结束时间" prop="jieshushijian">
							<el-date-picker
								class="list_date"
								v-model="form.jieshushijian"
								format="YYYY-MM-DD HH:mm:ss"
								value-format="YYYY-MM-DD HH:mm:ss"
								type="datetime"
								readonly
								placeholder="结束时间" />
						</el-form-item>
					</el-col>

					<el-col :span="12">
						<el-form-item label="实付费用" prop="shifufeiyong">
							<el-input class="list_inp" v-model="form.shifufeiyong" placeholder="实付费用"
								 type="number" 								:readonly="!isAdd||disabledForm.shifufeiyong?true:false" />
						</el-form-item>
					</el-col>

					<el-col :span="12">
						<el-form-item label="订单状态" prop="dingdanzhuangtai">
							<el-select
								class="list_inp"
								v-model="form.dingdanzhuangtai"
								placeholder="请选择订单状态"
								:disabled="!isAdd||disabledForm.dingdanzhuangtai?true:false">
								<el-option label="待支付" value="待支付"></el-option>
								<el-option label="进行中" value="进行中"></el-option>
								<el-option label="已完成" value="已完成"></el-option>
							</el-select>
						</el-form-item>
					</el-col>

					<el-col :span="12">
						<el-form-item label="支付状态" prop="zhifuzhuangtai">
							<el-select
								class="list_inp"
								v-model="form.zhifuzhuangtai"
								placeholder="请选择支付状态"
								:disabled="!isAdd||disabledForm.zhifuzhuangtai?true:false">
								<el-option label="未支付" value="未支付"></el-option>
								<el-option label="已支付" value="已支付"></el-option>
							</el-select>
						</el-form-item>
					</el-col>

					<el-col :span="12">
						<el-form-item label="用户姓名" prop="yonghuxingming">
							<el-input class="list_inp" v-model="form.yonghuxingming" placeholder="用户姓名"
								 type="text" readonly />
						</el-form-item>
					</el-col>

					<el-col :span="12">
						<el-form-item label="联系电话" prop="lianxidianhua">
							<el-input class="list_inp" v-model="form.lianxidianhua" placeholder="联系电话"
								 type="text" readonly />
						</el-form-item>
					</el-col>

					<el-col :span="24">
						<el-form-item label="备注" prop="beizhu">
							<el-input v-model="form.beizhu" placeholder="备注" type="textarea"
							:readonly="!isAdd||disabledForm.beizhu?true:false"
							/>
						</el-form-item>
					</el-col>
				</el-row>
			</el-form>
			<template #footer v-if="isAdd||type=='logistics'||type=='reply'">
				<span class="formModel_btn_box">
					<el-button class="formModel_cancel" @click="closeClick">取消</el-button>
					<el-button class="formModel_confirm" type="primary" @click="save"
						>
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
	const tableName = 'tuoguandingdan'
	const formName = '托管订单'
	//基础信息
	//form表单
	const form = ref({})
	const disabledForm = ref({
		dingdanbianhao : true,
		xuqiubianhao : true,
		chongwumingcheng : true,
		tuoguanleixing : true,
		tuoguantianshu : true,
		kaishishijian : true,
		jieshushijian : true,
		shifufeiyong : false,
		dingdanzhuangtai : false,
		zhifuzhuangtai : false,
		yonghuxingming : true,
		lianxidianhua : true,
		beizhu : false,
	})
	const formVisible = ref(false)
	const isAdd = ref(false)
	const formTitle = ref('')
	//表单验证
	//匹配数字
	const validateNumber = (rule, value, callback) => {
		if(!value){
			callback();
		} else if (!context?.$toolUtil.isNumber(value)) {
			callback(new Error("请输入数字"));
		} else {
			callback();
		}
	}
	const rules = ref({
		shifufeiyong: [
			{ validator: validateNumber, trigger: 'blur' },
		],
		dingdanzhuangtai: [
		],
		zhifuzhuangtai: [
		],
		beizhu: [
		],
	})
	//表单验证
	
	const formRef = ref(null)
	const id = ref(0)
	const type = ref('')
	//methods

	//获取唯一标识
	const getUUID =()=> {
      return new Date().getTime();
    }
	//重置
	const resetForm = () => {
		form.value = {
			dingdanbianhao: '',
			xuqiubianhao: '',
			chongwumingcheng: '',
			tuoguanleixing: '',
			tuoguantianshu: '',
			kaishishijian: '',
			jieshushijian: '',
			shifufeiyong: '',
			dingdanzhuangtai: '待支付',
			zhifuzhuangtai: '未支付',
			yonghuxingming: '',
			lianxidianhua: '',
			beizhu: '',
		}
	}
	//获取info
	const getInfo = ()=>{
		context?.$http({
			url: `${tableName}/info/${id.value}`,
			method: 'get'
		}).then(res => {
			let reg=new RegExp('../../../file','g')
			form.value = res.data.data
			formVisible.value = true
		})
	}
	//初始化
	const init=(formId=null,formType='add',formNames='',row=null,table=null,statusColumnName=null,tips=null,statusColumnValue=null)=>{
		resetForm()
		if(formId){
			id.value = formId
			type.value = formType
		}
		if(formType == 'add'){
			isAdd.value = true
			formTitle.value = '新增' + formName
			formVisible.value = true
		}else if(formType == 'info'){
			isAdd.value = false
			formTitle.value = '查看' + formName
			getInfo()
		}else if(formType == 'edit'){
			isAdd.value = true
			formTitle.value = '修改' + formName
			getInfo()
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
	//提交
	const save=()=>{
		formRef.value.validate((valid)=>{
			if(valid){
				context?.$http({
					url: `${tableName}/${!form.value.id ? "save" : "update"}`,
					method: 'post', 
					data: form.value 
				}).then(res=>{
					context?.$toolUtil.message(`操作成功`,'success',()=>{
						formVisible.value = false
						emit('formModelChange')
					})
				})
			}
		})
	}
</script>
<style lang="scss" scoped>
	// 表单
	.formModel_form{
		border: 0px solid rgba(254, 182, 203, 0.5);
		border-radius: 0px;
		padding: 40px 30px;
		margin: 0;
		background: #fff;
		:deep(.el-form-item) {
			margin: 0 150px 20px 0;
			background: none;
			display: flex;
			.el-form-item__label {
			 color: #666;
			 background: none;
			 font-weight: 500;
			 display: block;
			 width: 150px;
			 text-align: right;
			 min-width: 150px;
			}
			.el-form-item__content {
				display: flex;
				width: calc(100% - 120px);
				justify-content: flex-start;
				align-items: center;
				flex-wrap: wrap;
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
					.el-input__wrapper{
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
				.list_date {
					border: 1px solid rgba(255, 255, 255, 0.25);
					border-radius: 0px;
					color: #666;
					background: rgba(0, 0, 0, 0.1);
					width: auto;
					line-height: 36px;
					box-sizing: border-box;
					min-width: 250px;
					.el-input__wrapper{
						border: none;
						box-shadow: none;
						background: none;
						border-radius: 0;
						height: 100%;
					}
				}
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
	}
</style>
