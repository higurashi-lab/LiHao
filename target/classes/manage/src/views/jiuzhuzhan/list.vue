<template>
    <div>
        <div class="app-contain">
            <div class="list_search_view">
                <el-form :model="searchQuery" class="search_form">
                    <div class="search_view">
                        <div class="search_label">
                            站名称：
                        </div>
                        <div class="search_box">
                            <el-input class="search_inp" v-model="searchQuery.zhanmingcheng" placeholder="站名称"
                                clearable>
                            </el-input>
                        </div>
                    </div>
                    <div class="search_view">
                        <div class="search_label">
                            负责人：
                        </div>
                        <div class="search_box">
                            <el-input class="search_inp" v-model="searchQuery.fuzeren" placeholder="负责人" clearable>
                            </el-input>
                        </div>
                    </div>
                    <div class="search_view">
                        <div class="search_label">
                            联系电话：
                        </div>
                        <div class="search_box">
                            <el-input class="search_inp" v-model="searchQuery.lianxidianhua" placeholder="联系电话"
                                clearable>
                            </el-input>
                        </div>
                    </div>
                    <div class="search_view">
                        <div class="search_label">
                            审核状态：
                        </div>
                        <div class="search_box">
                            <el-select class="search_sel" clearable v-model="searchQuery.sfsh" placeholder="审核状态">
                                <el-option v-for="item in sfshOptions" :key="item" :label="item"
                                    :value="item"></el-option>
                            </el-select>
                        </div>
                    </div>
                    <div class="search_btn_view">
                        <el-button class="search_btn" type="primary" @click="searchClick()" size="small">搜索</el-button>
                    </div>
                </el-form>
                <br>
                <div class="btn_view">
                    <el-button type="success" @click="addClick" v-if="btnAuth('jiuzhuzhan', '新增')">新增</el-button>
                    <el-button v-if="btnAuth('jiuzhuzhan', '查看')" type="info"
                        :disabled="selRows.length == 1 ? false : true" @click="infoClick()">详情</el-button>
                    <el-button type="primary" :disabled="selRows.length == 1 ? false : true" @click="editClick()"
                        v-if="btnAuth('jiuzhuzhan', '修改')">修改</el-button>
                    <el-button type="danger" :disabled="selRows.length ? false : true" @click="delClick(null)"
                        v-if="btnAuth('jiuzhuzhan', '删除')">删除</el-button>
                    <el-button type="warning" :disabled="selRows.length == 1 ? false : true" @click="auditClick()"
                        v-if="btnAuth('jiuzhuzhan', '审核')">审核</el-button>
                </div>
            </div>
            <br>
            <el-table v-loading="listLoading" border :stripe='true' @selection-change="handleSelectionChange"
                ref="table" v-if="btnAuth('jiuzhuzhan', '查看')" :data="list" @row-click="listChange">
                <el-table-column :resizable='true' align="left" header-align="left" type="selection" width="55" />
                <el-table-column label="序号" width="70" :resizable='true' :sortable='true' align="left"
                    header-align="left">
                    <template #default="scope">{{ scope.$index + 1 }}</template>
                </el-table-column>
                <el-table-column :resizable='true' :sortable='true' align="left" header-align="left" label="站长账号">
                    <template #default="scope">
                        {{ scope.row.zhanzhanghao }}
                    </template>
                </el-table-column>
                <el-table-column :resizable='true' :sortable='true' align="left" header-align="left" label="站名称">
                    <template #default="scope">
                        {{ scope.row.zhanmingcheng }}
                    </template>
                </el-table-column>
                <el-table-column :resizable='true' :sortable='true' align="left" header-align="left" label="负责人">
                    <template #default="scope">
                        {{ scope.row.fuzeren }}
                    </template>
                </el-table-column>
                <el-table-column :resizable='true' :sortable='true' align="left" header-align="left" label="联系电话">
                    <template #default="scope">
                        {{ scope.row.lianxidianhua }}
                    </template>
                </el-table-column>
                <el-table-column :resizable='true' :sortable='true' align="left" header-align="left" label="地址"
                    show-overflow-tooltip>
                    <template #default="scope">
                        {{ scope.row.dizhi }}
                    </template>
                </el-table-column>
                <el-table-column :resizable='true' :sortable='true' align="left" header-align="left" label="成立时间"
                    width="120">
                    <template #default="scope">
                        {{ scope.row.chengli_shijian }}
                    </template>
                </el-table-column>
                <el-table-column :resizable='true' :sortable='true' align="left" header-align="left" label="救助数量">
                    <template #default="scope">
                        {{ scope.row.jiuzhushu }}
                    </template>
                </el-table-column>
                <el-table-column label="图片" width="120" :resizable='true' :sortable='true' align="left"
                    header-align="left">
                    <template #default="scope">
                        <div v-if="scope.row.tupian">
                            <el-image v-if="scope.row.tupian.substring(0, 4) == 'http'" preview-teleported
                                :preview-src-list="[scope.row.tupian.split(',')[0]]"
                                :src="scope.row.tupian.split(',')[0]" style="width:100px;height:100px"></el-image>
                            <el-image v-else preview-teleported
                                :preview-src-list="[$config.url + scope.row.tupian.split(',')[0]]"
                                :src="$config.url + scope.row.tupian.split(',')[0]" style="width:100px;height:100px">
                            </el-image>
                        </div>
                        <div v-else>无图片</div>
                    </template>
                </el-table-column>
                <el-table-column :resizable='true' :sortable='true' align="left" header-align="left" label="审核状态"
                    width="100">
                    <template #default="scope">
                        <el-tag
                            :type="scope.row.sfsh === '是' ? 'success' : (scope.row.sfsh === '否' ? 'danger' : 'warning')">
                            {{ scope.row.sfsh }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="280" :resizable='true' :sortable='true' align="left"
                    header-align="left" fixed="right">
                    <template #default="scope">
                        <el-button type="info" v-if="btnAuth('jiuzhuzhan', '查看')"
                            @click="() => infoClick(scope.row.id)">详情</el-button>
                        <el-button type="primary" v-if="btnAuth('jiuzhuzhan', '修改')"
                            @click="() => editClick(scope.row.id)">修改</el-button>
                        <el-button type="warning" v-if="btnAuth('jiuzhuzhan', '审核')"
                            @click="() => auditClick(scope.row.id)">审核</el-button>
                    </template>
                </el-table-column>
            </el-table>
            <el-pagination background :layout="layouts.join(',')" :total="total" :page-size="listQuery.limit"
                prev-text="Prev" next-text="Next" :hide-on-single-page="false"
                :style='{ "padding": "0", "margin": "20px 0 0", "whiteSpace": "nowrap", "color": "#333", "textAlign": "center", "width": "100%", "fontWeight": "500" }'
                @size-change="sizeChange" @current-change="currentChange" @prev-click="prevClick"
                @next-click="nextClick" />
        </div>
        <formModel ref="formRef" @formModelChange="formModelChange"></formModel>
        <auditModel ref="auditRef" @formModelChange="formModelChange"></auditModel>
    </div>
</template>

<script setup>
import axios from 'axios'
import {
    reactive,
    ref,
    getCurrentInstance,
    nextTick,
    onMounted,
} from 'vue'
import {
    ElMessageBox
} from 'element-plus'
const context = getCurrentInstance()?.appContext.config.globalProperties;
import formModel from './formModel.vue'
import auditModel from './auditModel.vue'

//基础信息
const tableName = 'jiuzhuzhan'
const formName = '救助站'

onMounted(() => {
    init()
})

//列表数据
const list = ref(null)
const table = ref(null)
const listQuery = ref({
    page: 1,
    limit: 20,
    sort: 'id',
    order: 'desc'
})
const searchQuery = ref({})
const selRows = ref([])
const listLoading = ref(false)
const sfshOptions = ref(['待审核', '是', '否'])

const listChange = (row) => {
    nextTick(() => {
        table.value.clearSelection()
        table.value.toggleRowSelection(row)
    })
}

//列表
const getList = () => {
    listLoading.value = true
    let params = JSON.parse(JSON.stringify(listQuery.value))

    if (searchQuery.value.zhanmingcheng && searchQuery.value.zhanmingcheng != '') {
        params['zhanmingcheng'] = '%' + searchQuery.value.zhanmingcheng + '%'
    }
    if (searchQuery.value.fuzeren && searchQuery.value.fuzeren != '') {
        params['fuzeren'] = '%' + searchQuery.value.fuzeren + '%'
    }
    if (searchQuery.value.lianxidianhua && searchQuery.value.lianxidianhua != '') {
        params['lianxidianhua'] = '%' + searchQuery.value.lianxidianhua + '%'
    }
    if (searchQuery.value.sfsh && searchQuery.value.sfsh != '') {
        params['sfsh'] = searchQuery.value.sfsh
    }

    context?.$http({
        url: `${tableName}/page`,
        method: 'get',
        params: params
    }).then(res => {
        listLoading.value = false
        list.value = res.data.data.list
        total.value = Number(res.data.data.total)
    })
}

//删除
const delClick = (id) => {
    let ids = ref([])
    if (id) {
        ids.value = [id]
    } else {
        if (selRows.value.length) {
            for (let x in selRows.value) {
                ids.value.push(selRows.value[x].id)
            }
        } else {
            return false
        }
    }
    ElMessageBox.confirm(`是否删除选中${formName}`, '提示', {
        confirmButtonText: '是',
        cancelButtonText: '否',
        type: 'warning',
    }).then(() => {
        context?.$http({
            url: `${tableName}/delete`,
            method: 'post',
            data: ids.value
        }).then(res => {
            context?.$toolUtil.message('删除成功', 'success', () => {
                getList()
            })
        })
    })
}

//多选
const handleSelectionChange = (e) => {
    selRows.value = e
}

//分页
const total = ref(0)
const layouts = ref(["prev", "pager", "next"])
const sizeChange = (size) => {
    listQuery.value.limit = size
    getList()
}
const currentChange = (page) => {
    listQuery.value.page = page
    getList()
}
const prevClick = () => {
    listQuery.value.page = listQuery.value.page - 1
    getList()
}
const nextClick = () => {
    listQuery.value.page = listQuery.value.page + 1
    getList()
}

//权限验证
const btnAuth = (e, a) => {
    return context?.$toolUtil.isAuth(e, a)
}

//搜索
const searchClick = () => {
    listQuery.value.page = 1
    getList()
}

//表单
const formRef = ref(null)
const auditRef = ref(null)

const formModelChange = () => {
    searchClick()
}

const addClick = () => {
    formRef.value.init()
}

const editClick = (id = null) => {
    if (id) {
        formRef.value.init(id, 'edit')
    } else if (selRows.value.length) {
        formRef.value.init(selRows.value[0].id, 'edit')
    }
}

const infoClick = (id = null) => {
    if (id) {
        formRef.value.init(id, 'info')
    } else if (selRows.value.length) {
        formRef.value.init(selRows.value[0].id, 'info')
    }
}

// 审核
const auditClick = (id = null) => {
    if (id) {
        auditRef.value.init(id)
    } else if (selRows.value.length) {
        auditRef.value.init(selRows.value[0].id)
    }
}

//初始化
const init = () => {
    getList()
}
</script>

<style lang="scss" scoped>
// 操作盒子
.list_search_view {
    margin: 0 0 20px;
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;

    // 搜索盒子
    .search_form {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        order: 2;

        // 子盒子
        .search_view {
            margin: 0 10px 10px 0;
            display: flex;
            align-items: center;

            // 搜索label
            .search_label {
                margin: 0 10px 0 0;
                color: #949ba2;
                background: none;
                font-weight: 500;
                display: inline-block;
                width: auto;
                font-size: 14px;
                line-height: 40px;
                text-align: right;
                min-width: 100px;
                height: 40px;
            }

            // 搜索item
            .search_box {
                display: inline-block;
                width: auto;

                // 输入框
                :deep(.search_inp) {
                    border: 1px solid #8c8f98;
                    border-radius: 0px;
                    padding: 0 10px;
                    color: #c0c4c8;
                    background: #24262d;
                    width: auto;
                    line-height: 34px;
                    box-sizing: border-box;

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

                // 下拉框
                :deep(.search_sel) {
                    border: 1px solid #8c8f98;
                    border-radius: 0px;
                    padding: 0 10px;
                    color: #c0c4c8;
                    background: #24262d;
                    width: auto;
                    line-height: 34px;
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
            }
        }

        // 搜索按钮盒子
        .search_btn_view {
            width: auto;
            display: flex;
            padding: 0 20px;

            // 搜索按钮
            .search_btn {
                border: 1px solid #357ebd;
                cursor: pointer;
                border-radius: 4px;
                padding: 0 24px;
                color: #fff;
                background: rgba(66, 139, 202, 0.45);
                width: auto;
                font-size: 14px;
                height: 36px;
            }

            // 搜索按钮-悬浮
            .search_btn:hover {
                border: 1px solid #357ebd;
                background: rgba(66, 139, 202, 0.45);
            }
        }
    }

    //头部按钮盒子
    .btn_view {
        margin: 0;
        display: flex;

        // 其他
        :deep(.el-button--default) {
            border: 1px solid #ccc;
            cursor: pointer;
            border-radius: 3px;
            padding: 0 24px;
            margin: 0 10px 0 0;
            outline: none;
            color: #fff;
            background: rgba(222, 222, 222, 0.55);
            width: auto;
            font-size: 14px;
            height: 36px;
        }

        // 其他-悬浮
        :deep(.el-button--default:hover) {
            background: rgba(222, 222, 222, 0.45);
        }

        // 新增
        :deep(.el-button--success) {
            border: 1px solid #357ebd;
            cursor: pointer;
            border-radius: 3px;
            padding: 0 24px;
            margin: 0 10px 0 0;
            outline: none;
            color: #fff;
            background: rgba(66, 139, 202, 0.45);
            width: auto;
            font-size: 14px;
            height: 36px;
        }

        // 新增-悬浮
        :deep(.el-button--success:hover) {
            background: rgba(66, 139, 202, 0.35);
        }

        // 修改
        :deep(.el-button--primary) {
            border: 1px solid #4cae4c;
            cursor: pointer;
            border-radius: 3px;
            padding: 0 24px;
            margin: 0 10px 0 0;
            outline: none;
            color: #fff;
            background: rgba(92, 184, 92, 0.55);
            width: auto;
            font-size: 14px;
            height: 36px;
        }

        // 修改-悬浮
        :deep(.el-button--primary:hover) {
            background: rgba(92, 184, 92, 0.45);
        }

        // 详情
        :deep(.el-button--info) {
            border: 1px solid #46b8da;
            cursor: pointer;
            border-radius: 3px;
            padding: 0 24px;
            margin: 0 10px 0 0;
            outline: none;
            color: #fff;
            background: rgba(91, 192, 222, 0.45);
            width: auto;
            font-size: 14px;
            height: 36px;
        }

        // 详情-悬浮
        :deep(.el-button--info:hover) {
            background: rgba(91, 192, 222, 0.35);
        }

        // 删除
        :deep(.el-button--danger) {
            border: 1px solid #d43f3a;
            cursor: pointer;
            border-radius: 3px;
            padding: 0 24px;
            margin: 0 10px 0 0;
            outline: none;
            color: #fff;
            background: rgba(217, 83, 79, 0.55);
            width: auto;
            font-size: 14px;
            height: 36px;
        }

        // 删除-悬浮
        :deep(.el-button--danger:hover) {
            background: rgba(217, 83, 79, 0.45);
        }

        // 统计/审核
        :deep(.el-button--warning) {
            border: 1px solid #eea236;
            cursor: pointer;
            border-radius: 3px;
            padding: 0 24px;
            margin: 0 10px 0 0;
            outline: none;
            color: #fff;
            background: rgba(240, 173, 78, 0.55);
            width: auto;
            font-size: 14px;
            height: 36px;
        }

        // 统计/审核-悬浮
        :deep(.el-button--warning:hover) {
            background: rgba(240, 173, 78, 0.45);
        }
    }
}

// 表格样式
.el-table {
    border-radius: 0px;
    padding: 0;
    box-shadow: 0 1px 3px rgba(33, 33, 33, .2);
    background: rgba(68, 70, 79, 0.5);
    width: 100%;
    border-color: rgba(254, 182, 203, 0.5);
    border-width: 0px 0 0 0px;
    border-style: solid;

    :deep(.el-table__header-wrapper) {
        thead {
            color: #ccc;
            font-weight: 500;
            width: 100%;

            tr {
                background: #24262d;

                th {
                    padding: 4px 0;
                    background: none;
                    border-color: #333;
                    border-width: 0 0px 1px 0;
                    border-style: solid;
                    text-align: left;

                    .cell {
                        padding: 0 10px;
                        word-wrap: normal;
                        word-break: break-all;
                        white-space: normal;
                        font-weight: bold;
                        display: inline-block;
                        vertical-align: middle;
                        width: 100%;
                        line-height: 24px;
                        position: relative;
                        text-overflow: ellipsis;
                    }
                }
            }
        }
    }

    :deep(.el-table__body-wrapper) {
        tbody {
            width: 100%;

            tr {
                background: none;

                td {
                    padding: 6px 0;
                    color: #ccc;
                    background: none;
                    border-color: #d2d2d2;
                    border-width: 0 0px 0px 0;
                    border-style: solid;
                    text-align: left;

                    .cell {
                        padding: 0 10px;
                        overflow: hidden;
                        word-break: break-all;
                        white-space: normal;
                        line-height: 24px;
                        text-overflow: ellipsis;

                        // 编辑
                        .el-button--primary {
                            border: 0px solid #d58512;
                            cursor: pointer;
                            border-radius: 0px;
                            padding: 6px 12px;
                            margin: 0 6px 6px 0;
                            color: #fff;
                            background: #4CAF50;
                            width: auto;
                            font-size: 13px;
                            height: auto;
                        }

                        // 详情
                        .el-button--info {
                            border: 0px solid #357ebd;
                            cursor: pointer;
                            border-radius: 0px;
                            padding: 6px 12px;
                            margin: 0 6px 6px 0;
                            color: #fff;
                            background: #03A9F4;
                            width: auto;
                            font-size: 13px;
                            height: auto;
                        }

                        // 删除
                        .el-button--danger {
                            border: 0px solid #ac2925;
                            cursor: pointer;
                            border-radius: 0px;
                            padding: 6px 12px;
                            margin: 0 6px 6px 0;
                            color: #fff;
                            background: #f44336;
                            width: auto;
                            font-size: 13px;
                            height: auto;
                        }

                        // 审核
                        .el-button--warning {
                            border: 0px solid #4cae4c;
                            cursor: pointer;
                            border-radius: 0px;
                            padding: 6px 12px;
                            margin: 0 6px 6px 0;
                            color: #fff;
                            background: #d14d1a;
                            width: auto;
                            font-size: 13px;
                            height: auto;
                        }
                    }
                }
            }

            tr.el-table__row--striped {
                td {
                    background: #24262d;
                }
            }

            tr:hover {
                td {
                    padding: 6px 0;
                    color: #fff;
                    background: rgba(0, 0, 0, 0.10);
                    border-color: #d2d2d2;
                    border-width: 0 0px 0px 0;
                    border-style: solid;
                    text-align: left;
                }
            }
        }
    }
}

// 分页器
.el-pagination {

    // 总页码
    :deep(.el-pagination__total) {
        margin: 0 10px 0 0;
        color: #666;
        font-weight: 400;
        display: inline-block;
        vertical-align: top;
        font-size: 13px;
        line-height: 28px;
        height: 28px;
    }

    // 上一页
    :deep(.btn-prev) {
        border: none;
        border-radius: 0px;
        padding: 0 5px;
        margin: 0 5px;
        color: #fff;
        background: none;
        display: inline-block;
        vertical-align: top;
        font-size: 13px;
        line-height: 26px;
        min-width: 35px;
        height: 26px;
    }

    // 下一页
    :deep(.btn-next) {
        border: none;
        border-radius: 0px;
        padding: 0 5px;
        margin: 0 5px;
        color: #fff;
        background: none;
        display: inline-block;
        vertical-align: top;
        font-size: 13px;
        line-height: 26px;
        min-width: 35px;
        height: 26px;
    }

    // 上一页禁用
    :deep(.btn-prev:disabled) {
        border: none;
        cursor: not-allowed;
        border-radius: 0px;
        padding: 0 5px;
        margin: 0 5px;
        color: #fff;
        background: none;
        display: inline-block;
        vertical-align: top;
        font-size: 13px;
        line-height: 26px;
        height: 26px;
    }

    // 下一页禁用
    :deep(.btn-next:disabled) {
        border: none;
        cursor: not-allowed;
        border-radius: 0px;
        padding: 0 5px;
        margin: 0 5px;
        color: #fff;
        background: none;
        display: inline-block;
        vertical-align: top;
        font-size: 13px;
        line-height: 26px;
        height: 26px;
    }

    // 页码
    :deep(.el-pager) {
        padding: 0;
        margin: 0;
        display: inline-block;
        vertical-align: top;

        // 数字
        .number {
            cursor: pointer;
            border: 1px solid rgba(255, 255, 255, 0.3);
            padding: 0 4px;
            margin: 0 5px;
            color: #fff;
            display: inline-block;
            vertical-align: top;
            font-size: 13px;
            line-height: 26px;
            border-radius: 0px;
            background: none;
            text-align: center;
            min-width: 30px;
            height: 26px;
        }

        // 数字悬浮
        .number:hover {
            cursor: pointer;
            border: 1px solid rgba(0, 0, 0, 0.05);
            padding: 0 4px;
            margin: 0 5px;
            color: #fff;
            display: inline-block;
            vertical-align: top;
            font-size: 13px;
            line-height: 26px;
            border-radius: 0px;
            background: rgba(0, 0, 0, 0.25);
            text-align: center;
            min-width: 30px;
            height: 26px;
        }

        // 选中
        .number.is-active {
            cursor: default;
            border: 1px solid rgba(0, 0, 0, 0.05);
            padding: 0 4px;
            margin: 0 5px;
            color: #fff;
            display: inline-block;
            vertical-align: top;
            font-size: 13px;
            line-height: 26px;
            border-radius: 0px;
            background: rgba(0, 0, 0, 0.25);
            text-align: center;
            min-width: 30px;
            height: 26px;
        }
    }
}
</style>