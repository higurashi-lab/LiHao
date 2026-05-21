import toolUtil from "@/utils/toolUtil";
const menu = {
  list() {
    if (toolUtil.storageGet("menus")) {
      return eval("(" + toolUtil.storageGet("menus") + ")");
    } else {
      return [
        {
          backMenu: [
            {
              child: [
                {
                  appFrontIcon: "cuIcon-rank",
                  buttons: ["新增", "查看", "修改", "删除"],
                  menu: "轮播图",
                  menuJump: "列表",
                  tableName: "config",
                },
              ],
              fontClass: "icon-common38",
              menu: "轮播图管理",
              unicode: "&#xeeb2;",
            },
            {
              child: [
                {
                  appFrontIcon: "cuIcon-similar",
                  buttons: ["新增", "查看", "修改", "删除"],
                  menu: "用户",
                  menuJump: "列表",
                  tableName: "yonghu",
                },
              ],
              fontClass: "icon-user7",
              menu: "用户管理",
              unicode: "&#xef9d;",
            },
         
           
            {
              child: [
                {
                  appFrontIcon: "cuIcon-similar",
                  buttons: ["查看", "修改", "删除", "审核"],
                  menu: "动物领养",
                  menuJump: "列表",
                  tableName: "chongwulingyang",
                },
              ],
              fontClass: "icon-common32",
              menu: "动物领养管理",
              unicode: "&#xee66;",
            },
            {
              child: [
                {
                  appFrontIcon: "cuIcon-skin",
                  buttons: ["新增", "查看", "修改", "删除"],
                  menu: "动物分类",
                  menuJump: "列表",
                  tableName: "chongwufenlei",
                },
              ],
              fontClass: "icon-common6",
              menu: "动物分类管理",
              unicode: "&#xedad;",
            },
            {
              child: [
                {
                  appFrontIcon: "cuIcon-time",
                  buttons: ["新增", "查看", "修改", "删除"],
                  menu: "领养跟踪",
                  menuJump: "列表",
                  tableName: "lingyangzhuizong",
                },
              ],
              fontClass: "icon-common43",
              menu: "领养跟踪管理",
              unicode: "&#xef28;",
            },
            {
              child: [
                {
                  appFrontIcon: "cuIcon-circle",
                  buttons: ["新增", "查看", "修改", "删除", "查看评论"],
                  menu: "流浪动物",
                  menuJump: "列表",
                  tableName: "chongwuxinxi",
                },
              ],
              fontClass: "icon-common25",
              menu: "流浪动物管理",
              unicode: "&#xee09;",
            },
            {
              child: [
                {
                  appFrontIcon: "cuIcon-album",
                  buttons: ["新增", "查看", "修改", "删除"],
                  menu: "动物资讯",
                  menuJump: "列表",
                  tableName: "news",
                },
              ],
              fontClass: "icon-common24",
              menu: "动物资讯管理",
              unicode: "&#xee07;",
            },
            {
              child: [
                {
                  appFrontIcon: "cuIcon-form",
                  buttons: ["新增", "查看", "修改", "删除"],
                  menu: "托管需求",
                  menuJump: "列表",
                  tableName: "tuoguanxuqiu",
                },
              ],
              fontClass: "icon-common28",
              menu: "托管需求管理",
              unicode: "&#xee15;",
            },
            {
              child: [
                {
                  appFrontIcon: "cuIcon-list",
                  buttons: ["查看", "修改", "删除"],
                  menu: "托管订单",
                  menuJump: "列表",
                  tableName: "tuoguandingdan",
                },
              ],
              fontClass: "icon-common29",
              menu: "托管订单管理",
              unicode: "&#xee16;",
            },
      
          ],
          frontMenu: [
            {
              child: [
                {
                  appFrontIcon: "cuIcon-discover",
                  buttons: ["查看"],
                  menu: "动物资讯",
                  menuJump: "列表",
                  tableName: "news",
                },
              ],
              menu: "动物资讯管理",
            },
            {
              child: [
                {
                  appFrontIcon: "cuIcon-cardboard",
                  buttons: ["查看", "查看评论", "申请领养"],
                  menu: "流浪动物",
                  menuJump: "列表",
                  tableName: "chongwuxinxi",
                },
              ],
              menu: "流浪动物管理",
            },
          ],
          hasBackLogin: "是",
          hasBackRegister: "否",
          hasFrontLogin: "否",
          hasFrontRegister: "否",
          roleName: "管理员",
          tableName: "users",
        },
        {
          backMenu: [
            {
              child: [
                {
                  appFrontIcon: "cuIcon-goods",
                  buttons: ["查看", "删除"],
                  menu: "我的收藏",
                  menuJump: "1",
                  tableName: "storeup",
                },
              ],
              fontClass: "icon-common37",
              menu: "我的收藏管理",
              unicode: "&#xeea4;",
            },
            {
              child: [
                {
                  appFrontIcon: "cuIcon-similar",
                  buttons: ["查看", "修改", "删除"],
                  menu: "动物领养",
                  menuJump: "列表",
                  tableName: "chongwulingyang",
                },
              ],
              fontClass: "icon-common32",
              menu: "动物领养管理",
              unicode: "&#xee66;",
            },
            {
              child: [
                {
                  appFrontIcon: "cuIcon-form",
                  buttons: ["新增", "查看", "修改", "删除"],
                  menu: "托管需求",
                  menuJump: "列表",
                  tableName: "tuoguanxuqiu",
                },
              ],
              fontClass: "icon-common28",
              menu: "托管需求管理",
              unicode: "&#xee15;",
            },
            {
              child: [
                {
                  appFrontIcon: "cuIcon-list",
                  buttons: ["查看", "修改"],
                  menu: "托管订单",
                  menuJump: "列表",
                  tableName: "tuoguandingdan",
                },
              ],
              fontClass: "icon-common29",
              menu: "托管订单管理",
              unicode: "&#xee16;",
            },
          ],
          frontMenu: [
            {
              child: [
                {
                  appFrontIcon: "cuIcon-discover",
                  buttons: ["查看"],
                  menu: "动物资讯",
                  menuJump: "列表",
                  tableName: "news",
                },
              ],
              menu: "动物资讯管理",
            },
            {
              child: [
                {
                  appFrontIcon: "cuIcon-cardboard",
                  buttons: ["查看", "查看评论", "申请领养"],
                  menu: "流浪动物",
                  menuJump: "列表",
                  tableName: "chongwuxinxi",
                },
              ],
              menu: "流浪动物管理",
            },
          ],
          hasBackLogin: "否",
          hasBackRegister: "否",
          hasFrontLogin: "是",
          hasFrontRegister: "是",
          roleName: "用户",
          tableName: "yonghu",
        },
      ];
    }
  },
};
export default menu;