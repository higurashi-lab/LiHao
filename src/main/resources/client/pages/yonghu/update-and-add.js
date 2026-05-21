// pages/edit/edit.js
const {
detail,
option,
update,
add,
list,
follow,
faceMatch,
session,
rubbish,
baiduIdentify
} = require("../../api/index.js")

const des = require('../../utils/des.js')
const utils = require("../../utils/index.js")

Page({

/**
* 页面的初始数据
*/
data: {
    imgIcon: "../../static/upload.png",
editStatus: false,
baseURL:'',
sessionReadArr:[],

detailList: null,
id: "",
cross:"",
ruleForm:{},
userid:getApp().globalData.userInfo.id,
userInfo:getApp().globalData.userInfo,
ro:{
},

zhanghao:"",
xingming:"",
touxiang:"",
    xingbieList:"男,女".split(','),
    xingbieIndex:null,
shouji:"",
shengri:"请选择日期",
    suozaichengshiList:"昆明市".split(','),
    suozaichengshiIndex:null,
    wodechongwuList:"暂无,猫狗双全,狗狗,猫咪,其他异宠".split(','),
    wodechongwuIndex:null,
    gerenbiaoqianList:"暂无,爱心人士,资深救助人,救助站管理员".split(','),
    gerenbiaoqianIndex:null,
wodejianjie:"",
},


/**
* 生命周期函数--监听页面加载
*/
async onLoad(options) {
let userid
if (options.id) {
this.setData({
editStatus: true
})


}
if(!this.data.userid){
let nowTable = wx.getStorageSync("nowTable");
const res = await session(nowTable)
getApp().globalData.userInfo=res?.data
userid = res?.data.id
}
let baseURL =wx.getStorageSync('baseURL') + '/'
const id = getApp().globalData.detailId
this.setData({
userid,
refid:id,
baseURL
})
//人脸识别
this.setData({
    xingbieList:  "男,女".split(',')
})

this.setData({
    suozaichengshiList:  "昆明市".split(',')
})

this.setData({
    wodechongwuList:  "暂无,猫狗双全,狗狗,猫咪,其他异宠".split(',')
})

this.setData({
    gerenbiaoqianList:  "暂无,爱心人士,资深救助人,救助站管理员".split(',')
})



let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');

for (var o in obj){

if(o=='zhanghao'){
            this.setData({
                            zhanghao: obj[o],
        })
        ro.zhanghao = true;
    continue;
}else{
    }


if(o=='xingming'){
            this.setData({
                            xingming: obj[o],
        })
        ro.xingming = true;
    continue;
}else{
    }


if(o=='mima'){
            this.setData({
                            mima: obj[o],
        })
        ro.mima = true;
    continue;
}else{
    }


if(o=='touxiang'){
            this.setData({
                touxiangPath :baseURL+ obj[o].split(",")[0],
        })

        ro.touxiang = true;
    continue;
}else{
    }


if(o=='xingbie'){
            this.setData({
                            xingbie: obj[o],
        })
        ro.xingbie = true;
    continue;
}else{
    }


if(o=='shouji'){
            this.setData({
                            shouji: obj[o],
        })
        ro.shouji = true;
    continue;
}else{
    }


if(o=='shengri'){
            this.setData({
                            shengri: obj[o],
        })
        ro.shengri = true;
    continue;
}else{
    }


if(o=='suozaichengshi'){
            this.setData({
                            suozaichengshi: obj[o],
        })
        ro.suozaichengshi = true;
    continue;
}else{
    }


if(o=='wodechongwu'){
            this.setData({
                            wodechongwu: obj[o],
        })
        ro.wodechongwu = true;
    continue;
}else{
    }


if(o=='gerenbiaoqian'){
            this.setData({
                            gerenbiaoqian: obj[o],
        })
        ro.gerenbiaoqian = true;
    continue;
}else{
    }


if(o=='wodejianjie'){
            this.setData({
                            wodejianjie: obj[o],
        })
        ro.wodejianjie = true;
    continue;
}else{
    }

}
let  statusColumnName=wx.getStorageSync('statusColumnName');
statusColumnName=statusColumnName.replace('[',"").replace(']',"");
this.setData({
ro,
cross:options?.cross,
statusColumnName
})
}

if(id){
// 如果上一级页面传递了id，获取改id数据信息
const   data=getApp().globalData.detailList
const  def_5= null  ;
this.data.xingbieList.map((v, index) => {
    if (v == data.xingbie|| (v == def_5 && def_5 !=null)) {
        this.setData({
                xingbieIndex: index,
                xingbie: v
        })
    }else if (this.data.xingbieList.length == 1) {
        this.setData({
                xingbieIndex: 0,
                xingbie: v,
                xingbieList:[def_5]
        })
    }
})


const  def_8= null  ;
this.data.suozaichengshiList.map((v, index) => {
    if (v == data.suozaichengshi|| (v == def_8 && def_8 !=null)) {
        this.setData({
                suozaichengshiIndex: index,
                suozaichengshi: v
        })
    }else if (this.data.suozaichengshiList.length == 1) {
        this.setData({
                suozaichengshiIndex: 0,
                suozaichengshi: v,
                suozaichengshiList:[def_8]
        })
    }
})


const  def_9= null  ;
this.data.wodechongwuList.map((v, index) => {
    if (v == data.wodechongwu|| (v == def_9 && def_9 !=null)) {
        this.setData({
                wodechongwuIndex: index,
                wodechongwu: v
        })
    }else if (this.data.wodechongwuList.length == 1) {
        this.setData({
                wodechongwuIndex: 0,
                wodechongwu: v,
                wodechongwuList:[def_9]
        })
    }
})


const  def_10= null  ;
this.data.gerenbiaoqianList.map((v, index) => {
    if (v == data.gerenbiaoqian|| (v == def_10 && def_10 !=null)) {
        this.setData({
                gerenbiaoqianIndex: index,
                gerenbiaoqian: v
        })
    }else if (this.data.gerenbiaoqianList.length == 1) {
        this.setData({
                gerenbiaoqianIndex: 0,
                gerenbiaoqian: v,
                gerenbiaoqianList:[def_10]
        })
    }
})




}else {
this.setData({
})
}



// ss读取
let sessionReadArr=[]

this.setData({
cross:options?.cross,
ro,
id,
sessionReadArr

})



},

getUUID () {
return new Date().getTime();
},
onUnload: function () {
console.log('页面被卸载，执行销毁操作');
},
onShow() {
},





































uploadtouxiang() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
const tempFilePaths = res.tempFilePaths;
// 本地临时图片的路径
this.setData({
        touxiangPath: tempFilePaths[0]
})
let _this = this;
// 上传网络图片
const baseURL = wx.getStorageSync('baseURL')
wx.uploadFile({
    url: `${baseURL}/file/upload`,
    filePath: res.tempFilePaths[0],
    name: 'file',
    header: {
        'Token': wx.getStorageSync('token')
    },
    success: (uploadFileRes) => {
        let result = JSON.parse(uploadFileRes.data);
        // result.file是上传成功为网络图片的名称
        if (result.code == 0) {
                        this.setData({
                    touxiang: 'file/' + result.file
            })
        } else {
            wx.showToast({
                title: result.msg,
                icon: 'none',
                duration: 2000
            });
        }
    }
})

this.setData({
    face: tempFilePaths[0]
});

}
})
},








async xingbieChange(e) {
const selectedIndex = e.detail.value;
let  xingbie=this.data.xingbieList[selectedIndex]
this.setData({
    xingbieIndex: selectedIndex,
    xingbie
});
},
















shengriChange(e) {
this.setData({
shengri: e.detail.value
})
},








async suozaichengshiChange(e) {
const selectedIndex = e.detail.value;
let  suozaichengshi=this.data.suozaichengshiList[selectedIndex]
this.setData({
    suozaichengshiIndex: selectedIndex,
    suozaichengshi
});
},








async wodechongwuChange(e) {
const selectedIndex = e.detail.value;
let  wodechongwu=this.data.wodechongwuList[selectedIndex]
this.setData({
    wodechongwuIndex: selectedIndex,
    wodechongwu
});
},








async gerenbiaoqianChange(e) {
const selectedIndex = e.detail.value;
let  gerenbiaoqian=this.data.gerenbiaoqianList[selectedIndex]
this.setData({
    gerenbiaoqianIndex: selectedIndex,
    gerenbiaoqian
});
},








wodejianjieInput(e) {
this.setData({
    wodejianjie: e.detail.value // 每次输入变化时更新文本框的值
});
},







async submit() {
let that = this
var query = wx.createSelectorQuery();
// 在 Page 中的某个方法中调用

query.select('#wodejianjie').boundingClientRect();
query.exec(function (res) {
//res就是 所有标签为v1的元素的信息 的数组
that.setData({
    wodejianjie: res[0].dataset.info
})
})







if(this.data.shengri?.includes("请选择") || this.data.shengri==""){
wx.showToast({
icon: "none",
title: `生日不能为空`,
})
return
}





const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
zhanghao: this.data. zhanghao,
xingming: this.data. xingming,
touxiang:this.data.touxiang?.replace(regex, ""),
xingbie: this.data. xingbie,
shouji: this.data. shouji,
shengri: this.data. shengri,
suozaichengshi: this.data. suozaichengshi,
wodechongwu: this.data. wodechongwu,
gerenbiaoqian: this.data. gerenbiaoqian,
wodejianjie:this.data. wodejianjie,
}
const detailId= getApp().globalData.detailId
const tableName= `yonghu`

//跨表计算判断
var obj2;
var  ruleForm=obj
obj2 = ruleForm
this.data.refid==""? ruleForm['refid']= getApp().globalData.detailId:""
ruleForm['userid']=getApp().globalData.userInfo.id
var userInfo=getApp().globalData.userInfo


const sessionReadArr=this.data.sessionReadArr
const phonePattern = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
const mobilePattern = /^(?:\+?86)?1[3-9]\d{9}$/;
const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const idPattern = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[1-2]\d|3[0-1])\d{3}[\dxX]$/;
const urlPattern = /^(http|https):\/\/[\w\-]+(\.[\w\-]+)+[/#?]?.*$/;

if(!this.data.zhanghao ){
wx.showToast({
    icon: "none",
    title: `账号不能为空`,
})
return
}



















if(!this.data.mima ){
wx.showToast({
    icon: "none",
    title: `密码不能为空`,
})
return
}
























if(this.data.xingbieList[this.data.xingbieIndex]==undefined ){
wx.showToast({
icon: "none",
title: `性别不能为空`,
})
return
}






const valueshouji = this.data.shouji;

if (!mobilePattern.test(valueshouji)) {
wx.showToast({
icon: "none",
title: `手机应输入手机格式`,
})
return
}





















if(this.data.suozaichengshiList[this.data.suozaichengshiIndex]==undefined ){
wx.showToast({
icon: "none",
title: `所在城市不能为空`,
})
return
}









if(this.data.wodechongwuList[this.data.wodechongwuIndex]==undefined ){
wx.showToast({
icon: "none",
title: `我的宠物不能为空`,
})
return
}









if(this.data.gerenbiaoqianList[this.data.gerenbiaoqianIndex]==undefined ){
wx.showToast({
icon: "none",
title: `个人标签不能为空`,
})
return
}
















//更新跨表属性
var crossuserid;
var crossrefid;
var crossoptnum;

if(this.data.cross) {
wx.setStorageSync('crossCleanType', true);
var statusColumnName = wx.getStorageSync('statusColumnName');
var statusColumnValue = wx.getStorageSync('statusColumnValue');
if (statusColumnName != '') {
obj2 = wx.getStorageSync('crossObj');
if (!statusColumnName.startsWith("[")) {
for (var o in obj2) {
if (statusColumnName.includes(o)){
    obj2[o] = statusColumnValue;
}

}
var table = wx.getStorageSync('crossTable');
await update(table, obj2)
} else {

crossuserid =getApp().globalData.userInfo.id
crossrefid =  this.data.id
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.replace(/\[/, "").replace(/\]/, "");
}
}
}
this.data.cross ? (crossrefid = this.data.id, crossuserid =this.data.userid) : ""

if(crossrefid && crossuserid) {
ruleForm['crossuserid'] = this.data.userid
ruleForm['crossrefid'] =this.data.id

this.setData({
ruleForm
})
let params = {
page: 1,
limit: 10,
crossuserid: crossuserid,
crossrefid: crossrefid,
}
const tips = wx.getStorageSync('tips')
let corssRes = await list(`yonghu`, params)
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.match(/\d+/g);
if (corssRes.data.total >= parseInt(crossoptnum)) {
wx.showToast({
icon: "none",
title: tips,
})
wx.removeStorageSync('crossCleanType');
return ;
}
else {


//跨表计算












if (ruleForm.id ) {
await update(`yonghu`, ruleForm)
}
else {
await add(`yonghu`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`yonghu`, ruleForm)
}
else {
await add(`yonghu`, ruleForm)
}
}
getApp().globalData.editorContent=''
wx.showToast({
title: '提交成功',
icon: "none"
})
const preId = getApp().globalData.detailId

if(table){
let res = await detail(table, preId)
if(res.code==0){
getApp().globalData.detailList = res.data
}

}



wx.navigateBack({
delta: 1,
complete: () => {
// 触发事件通知，传递需要更新的数据
const pages = getCurrentPages();
if (pages.length >= 1) {
const prePage = pages[pages.length - 1];
prePage.onLoad(); //
}
}
})













},

onHide() {

},

/**
* 生命周期函数--监听页面卸载
*/
onUnload() {

},


/**
* 页面相关事件处理函数--监听用户下拉动作
*/
onPullDownRefresh() {

},

/**
* 页面上拉触底事件的处理函数
*/
onReachBottom() {

},

/**
* 用户点击右上角分享
*/
onShareAppMessage() {

}
})