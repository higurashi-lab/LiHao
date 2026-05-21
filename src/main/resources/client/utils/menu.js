const menu = {
    list() {
        return [
            // ==================== 管理员权限配置 ====================
            {
                "backMenu": [
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-rank",
                                "buttons": ["新增", "查看", "修改", "删除"],
                                "menu": "轮播图",
                                "menuJump": "列表",
                                "tableName": "config"
                            }
                        ],
                        "fontClass": "icon-common38",
                        "menu": "轮播图管理",
                        "unicode": "&#xeeb2;"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-similar",
                                "buttons": ["新增", "查看", "修改", "删除"],
                                "menu": "用户",
                                "menuJump": "列表",
                                "tableName": "yonghu"
                            }
                        ],
                        "fontClass": "icon-user7",
                        "menu": "用户管理",
                        "unicode": "&#xef9d;"
                    },
                    // ========== 新增：志愿者审核 ==========
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-people",
                                "buttons": ["查看", "审核", "删除"],
                                "menu": "志愿者申请审核",
                                "menuJump": "列表",
                                "tableName": "zhiyuanzheshenhe"
                            }
                        ],
                        "fontClass": "icon-common28",
                        "menu": "志愿者管理",
                        "unicode": "&#xee3c;"
                    },
                    // ========== 新增：活动管理 ==========
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-calendar",
                                "buttons": ["新增", "查看", "修改", "删除"],
                                "menu": "活动信息",
                                "menuJump": "列表",
                                "tableName": "activity"
                            }
                        ],
                        "fontClass": "icon-calendar",
                        "menu": "活动管理",
                        "unicode": "&#xef01;"
                    },
                    // ========== 新增：报名管理 ==========
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-form",
                                "buttons": ["查看", "修改", "删除", "审核"],
                                "menu": "活动报名",
                                "menuJump": "列表",
                                "tableName": "activityregistration"
                            }
                        ],
                        "fontClass": "icon-form",
                        "menu": "报名管理",
                        "unicode": "&#xef02;"
                    },
                    // ========== 原有配置 ==========
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-similar",
                                "buttons": ["查看", "修改", "删除", "审核"],
                                "menu": "宠物领养",
                                "menuJump": "列表",
                                "tableName": "chongwulingyang"
                            }
                        ],
                        "fontClass": "icon-common32",
                        "menu": "宠物领养管理",
                        "unicode": "&#xee66;"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-qrcode",
                                "buttons": ["查看", "修改", "删除", "审核"],
                                "menu": "宠物送养",
                                "menuJump": "列表",
                                "tableName": "chongwusongyang"
                            }
                        ],
                        "fontClass": "icon-common46",
                        "menu": "宠物送样管理",
                        "unicode": "&#xef3d;"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-skin",
                                "buttons": ["新增", "查看", "修改", "删除"],
                                "menu": "宠物分类",
                                "menuJump": "列表",
                                "tableName": "chongwufenlei"
                            }
                        ],
                        "fontClass": "icon-common6",
                        "menu": "宠物分类管理",
                        "unicode": "&#xedad;"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-form",
                                "buttons": ["查看", "修改", "删除"],
                                "menu": "领养需求",
                                "menuJump": "列表",
                                "tableName": "lingyangxuqiu"
                            }
                        ],
                        "fontClass": "icon-common42",
                        "menu": "领养需求管理",
                        "unicode": "&#xef24;"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-service",
                                "buttons": ["新增", "查看", "修改", "删除"],
                                "menu": "托管需求",
                                "menuJump": "列表",
                                "tableName": "tuoguanxuqiu"
                            }
                        ],
                        "fontClass": "icon-common48",
                        "menu": "托管需求管理",
                        "unicode": "&#xef50;"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-order",
                                "buttons": ["新增", "查看", "修改", "删除"],
                                "menu": "托管订单",
                                "menuJump": "列表",
                                "tableName": "tuoguandingdan"
                            }
                        ],
                        "fontClass": "icon-common49",
                        "menu": "托管订单管理",
                        "unicode": "&#xef51;"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-time",
                                "buttons": ["新增", "查看", "修改", "删除"],
                                "menu": "领养跟踪",
                                "menuJump": "列表",
                                "tableName": "lingyangzhuizong"
                            }
                        ],
                        "fontClass": "icon-common43",
                        "menu": "领养跟踪管理",
                        "unicode": "&#xef28;"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-circle",
                                "buttons": ["新增", "查看", "修改", "删除", "查看评论"],
                                "menu": "宠物信息",
                                "menuJump": "列表",
                                "tableName": "chongwuxinxi"
                            }
                        ],
                        "fontClass": "icon-common25",
                        "menu": "宠物信息管理",
                        "unicode": "&#xee09;"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-circle",
                                "buttons": ["查看", "修改", "删除", "回复", "新增"],
                                "menu": "在线反馈",
                                "menuJump": "列表",
                                "tableName": "messages"
                            }
                        ],
                        "fontClass": "icon-common35",
                        "menu": "留言板管理",
                        "unicode": "&#xee8c;"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-album",
                                "buttons": ["新增", "查看", "修改", "删除"],
                                "menu": "宠物资讯",
                                "menuJump": "列表",
                                "tableName": "news"
                            }
                        ],
                        "fontClass": "icon-common24",
                        "menu": "宠物资讯管理",
                        "unicode": "&#xee07;"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-flashlightopen",
                                "buttons": ["新增", "查看", "修改", "删除"],
                                "menu": "在线咨询",
                                "menuJump": "列表",
                                "tableName": "chat"
                            }
                        ],
                        "fontClass": "icon-common1",
                        "menu": "在线咨询管理",
                        "unicode": "&#xeda3;"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-emoji",
                                "buttons": ["查看"],
                                "menu": "数据分析",
                                "menuJump": "列表",
                                "tableName": "dataanalysis"
                            }
                        ],
                        "fontClass": "icon-common47",
                        "menu": "数据分析",
                        "unicode": "&#xef41;"
                    }
                ],
                "frontMenu": [
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-form",
                                "buttons": ["新增", "查看", "修改", "删除"],
                                "menu": "健康档案",
                                "menuJump": "列表",
                                "tableName": "jiankangdangan"
                            }
                        ],
                        "menu": "健康档案"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-service",
                                "buttons": ["新增", "查看", "修改", "删除"],
                                "menu": "疫苗记录",
                                "menuJump": "列表",
                                "tableName": "yimiaojilu"
                            }
                        ],
                        "menu": "疫苗记录"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-read",
                                "buttons": ["新增", "查看", "修改", "删除"],
                                "menu": "体检报告",
                                "menuJump": "列表",
                                "tableName": "tijianbagao"
                            }
                        ],
                        "menu": "体检报告"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-notice",
                                "buttons": ["新增", "查看", "修改", "删除"],
                                "menu": "健康提醒",
                                "menuJump": "列表",
                                "tableName": "jiankangtixing"
                            }
                        ],
                        "menu": "健康提醒"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-lock",
                                "buttons": ["查看"],
                                "menu": "修改密码",
                                "menuJump": "列表",
                                "tableName": "updatepassword"
                            }
                        ],
                        "menu": "修改密码"
                    }
                ],
                "hasBackLogin": "是",
                "hasBackRegister": "否",
                "hasFrontLogin": "否",
                "hasFrontRegister": "否",
                "roleName": "管理员",
                "tableName": "users"
            },
            
            // ==================== 用户权限配置 ====================
            {
                "backMenu": [
                    // ========== 健康管理模块 ==========
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-form",
                                "buttons": ["新增", "查看", "修改", "删除"],
                                "menu": "健康档案",
                                "menuJump": "列表",
                                "tableName": "jiankangdangan"
                            }
                        ],
                        "fontClass": "icon-common29",
                        "menu": "健康档案管理",
                        "unicode": "&#xee3e;"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-service",
                                "buttons": ["新增", "查看", "修改", "删除"],
                                "menu": "疫苗记录",
                                "menuJump": "列表",
                                "tableName": "yimiaojilu"
                            }
                        ],
                        "fontClass": "icon-common30",
                        "menu": "疫苗记录管理",
                        "unicode": "&#xee49;"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-read",
                                "buttons": ["新增", "查看", "修改", "删除"],
                                "menu": "体检报告",
                                "menuJump": "列表",
                                "tableName": "tijianbagao"
                            }
                        ],
                        "fontClass": "icon-common31",
                        "menu": "体检报告管理",
                        "unicode": "&#xee5a;"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-notice",
                                "buttons": ["新增", "查看", "修改", "删除"],
                                "menu": "健康提醒",
                                "menuJump": "列表",
                                "tableName": "jiankangtixing"
                            }
                        ],
                        "fontClass": "icon-common33",
                        "menu": "健康提醒管理",
                        "unicode": "&#xee6b;"
                    },
                    // ========== 托管功能模块 ==========
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-service",
                                "buttons": ["新增", "查看", "修改", "删除"],
                                "menu": "托管需求",
                                "menuJump": "列表",
                                "tableName": "tuoguanxuqiu"
                            }
                        ],
                        "fontClass": "icon-common48",
                        "menu": "我的托管需求",
                        "unicode": "&#xef50;"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-order",
                                "buttons": ["查看"],
                                "menu": "托管订单",
                                "menuJump": "列表",
                                "tableName": "tuoguandingdan"
                            }
                        ],
                        "fontClass": "icon-common49",
                        "menu": "我的托管订单",
                        "unicode": "&#xef51;"
                    }
                ],
                "frontMenu": [
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-form",
                                "buttons": ["新增", "查看", "修改", "删除"],
                                "menu": "健康档案",
                                "menuJump": "列表",
                                "tableName": "jiankangdangan"
                            }
                        ],
                        "menu": "健康档案"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-service",
                                "buttons": ["新增", "查看", "修改", "删除"],
                                "menu": "疫苗记录",
                                "menuJump": "列表",
                                "tableName": "yimiaojilu"
                            }
                        ],
                        "menu": "疫苗记录"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-read",
                                "buttons": ["新增", "查看", "修改", "删除"],
                                "menu": "体检报告",
                                "menuJump": "列表",
                                "tableName": "tijianbagao"
                            }
                        ],
                        "menu": "体检报告"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-notice",
                                "buttons": ["新增", "查看", "修改", "删除"],
                                "menu": "健康提醒",
                                "menuJump": "列表",
                                "tableName": "jiankangtixing"
                            }
                        ],
                        "menu": "健康提醒"
                    },
                    {
                        "child": [
                            {
                                "appFrontIcon": "cuIcon-lock",
                                "buttons": ["查看"],
                                "menu": "修改密码",
                                "menuJump": "列表",
                                "tableName": "updatepassword"
                            }
                        ],
                        "menu": "修改密码"
                    }
                ],
                "hasBackLogin": "否",
                "hasBackRegister": "否",
                "hasFrontLogin": "是",
                "hasFrontRegister": "是",
                "roleName": "用户",
                "tableName": "yonghu"
            }
        ]
    }
}

export default menu;