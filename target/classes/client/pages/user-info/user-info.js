const dateUtils = require('../../utils/defautils')
const menuData=require('../../utils/menu.js')
const {
SendverificationCode,
option,
follow,wxbind,wxunbind
} = require('../../api/login.js')
const {
levelOption,
sheng,
update,
session
} = require('../../api/index.js')
const utils = require("../../utils/index.js")
Page({
data: {
code:'',
openid:'',
tableName:"",
ro:{
},
zhanghao:'',
xingming:'',
mima:'',
touxiang:'../../static/upload.png',
tempPathtouxiang:'../../static/upload.png',
xingbieList:"男,女".split(','),
xingbieIndex:0,

shouji:'',
shengri:"请选择生日",
suozaichengshiList:"昆明市".split(','),
suozaichengshiIndex:0,

wodechongwuList:"暂无,猫狗双全,狗狗,猫咪,其他异宠".split(','),
wodechongwuIndex:0,

gerenbiaoqianList:"暂无,爱心人士,资深救助人,救助站管理员".split(','),
gerenbiaoqianIndex:0,


registerContainerClass: "",
role:""

},

async onLoad() {

wx.login({
provider: 'weixin',
success: function (res) {
let code = res.code;
if (code) {
this.setData({
code
});
}
}.bind(this)
});
let tableName = wx.getStorageSync("nowTable");
const menu = menuData.default.list()
const name = wx.getStorageSync("role")
let role
menu.map(obj => {
if (name == obj.roleName) {
role = obj.tableName
}
})
this.setData({
role,
tableName
})
const  userInfo  = getApp().globalData.userInfo
const   baseURL= wx.getStorageSync('baseURL')+"/"
    let userInfoObj={}
    userInfoObj["zhanghao"]= userInfo.zhanghao==null?"":userInfo.zhanghao
    userInfoObj["xingming"]= userInfo.xingming==null?"":userInfo.xingming
    userInfoObj["mima"]= userInfo.mima==null?"":userInfo.mima
userInfo['touxiang']=userInfo?.touxiang?.replace('upload','file')
this.setData({
touxiang:baseURL+userInfo.touxiang,
tempPathtouxiang:baseURL+userInfo.touxiang,
})
this.data.xingbieList?.map((v, index) => {
if (v ==  userInfo.xingbie) {
this.setData({
xingbieIndex: index
})
}
})

this.setData({
shouji: userInfo.shouji,
})
    userInfoObj["shengri"]= userInfo.shengri==null?"":userInfo.shengri
this.data.suozaichengshiList?.map((v, index) => {
if (v ==  userInfo.suozaichengshi) {
this.setData({
suozaichengshiIndex: index
})
}
})

this.data.wodechongwuList?.map((v, index) => {
if (v ==  userInfo.wodechongwu) {
this.setData({
wodechongwuIndex: index
})
}
})

this.data.gerenbiaoqianList?.map((v, index) => {
if (v ==  userInfo.gerenbiaoqian) {
this.setData({
gerenbiaoqianIndex: index
})
}
})

    userInfoObj["wodejianjie"]= userInfo.wodejianjie==null?"":userInfo.wodejianjie
    this.setData(
        userInfoObj
    )
//ss读取

},
async onShow() {
},
touxiangTap() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
const tempFilePaths = res.tempFilePaths;
// 本地临时图片的路径
this.setData({
tempPathtouxiang: tempFilePaths[0]
})
// 上传网络图片
const  baseURL=  wx.getStorageSync("baseURL")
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



}
})
},
xingbieChange(e) {
const selectedIndex = e.detail.value;
this.setData({
xingbieIndex: selectedIndex,
});
},
async sendCodeHandler() {
if (!this.data.canSendCode) {
return;
}
if (this.data.shouji == "") {
wx.showToast({
title: '请输入手机',
icon: 'none'
})
return;
} else {
if (validatePhoneNumber(this.data.shouji) == false) {
wx.showToast({
title: '请输入有效手机',
icon: 'none'
})
return;
} else {
const res = await SendverificationCode("${tableName}", 'sendsms','shouji',  this.data.shouji)
this.setData({
smscode: res.data
})
}
}
this.setData({
canSendCode: false,
});
let time = this.data.countdown;
let timer = setInterval(() => {
time--;
this.setData({
countdown: time, // 更新倒计时的时间
});
if (time <= 0) {
clearInterval(timer); // 倒计时结束，清除定时器
this.setData({
buttonText: '发送验证码',
canSendCode: true,
countdown: 60
});
}
}, 1000);

},
shengriChange(e) {
this.setData({
shengri:e.detail.value
})
},
suozaichengshiChange(e) {
const selectedIndex = e.detail.value;
this.setData({
suozaichengshiIndex: selectedIndex,
});
},
wodechongwuChange(e) {
const selectedIndex = e.detail.value;
this.setData({
wodechongwuIndex: selectedIndex,
});
},
gerenbiaoqianChange(e) {
const selectedIndex = e.detail.value;
this.setData({
gerenbiaoqianIndex: selectedIndex,
});
},
quitTap(){
let saveBaseURL = wx.getStorageSync('baseURL')

wx.clearStorageSync();
wx.setStorageSync('baseURL', saveBaseURL)
wx.reLaunch({
url: "/pages/login/login"
});
},
async  saveTap(){


const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const resultObj={
zhanghao:this.data.zhanghao,
xingming:this.data.xingming,
mima:this.data.mima,
mima2:this.data.mima2,
touxiang:this.data.touxiang.replace(regex, ""),
xingbie:this.data.xingbieIndex ? this.data.xingbieList[this.data.xingbieIndex] : "",
shouji:this.data.shouji,
shengri:this.data.shengri,
suozaichengshi:this.data.suozaichengshiIndex ? this.data.suozaichengshiList[this.data.suozaichengshiIndex] : "",
wodechongwu:this.data.wodechongwuIndex ? this.data.wodechongwuList[this.data.wodechongwuIndex] : "",
gerenbiaoqian:this.data.gerenbiaoqianIndex ? this.data.gerenbiaoqianList[this.data.gerenbiaoqianIndex] : "",
wodejianjie:this.data.wodejianjie,
id:getApp().globalData.userInfo.id

}
const res = await update(this.data.role, resultObj)
if (res.code == 0) {
const userInfoRes = await session(this.data.role)
if (userInfoRes.code == 0) {
getApp().globalData.userInfo = userInfoRes.data
wx.reLaunch({
url: '/pages/center/center',
})
}
} else {
wx.showToast({
title: res.msg,
icon: "none"
})
}

},
async   getSession(){
let res = await session(this.data.role)
getApp().globalData.userInfo=res.data
this.setData({
openid:res.data.openid
})
}
});