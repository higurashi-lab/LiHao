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

chongwumingcheng:"",
chongwutupian:"",
    chongwuleixingList:"${column.customize}".split(','),
    chongwuleixingIndex:null,
chongwupinzhong:"",
    chongwuxingbieList:"公,母".split(','),
    chongwuxingbieIndex:null,
chongwunianling:"",
chongwuzhuangtai: '未领养',
storeupnum: '0',
jiankangzhuangkuang:"",
lingyangtiaojian:"",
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
const chongwuleixingres = await option('chongwufenlei/chongwuleixing')
    chongwuleixingres.data.unshift('请选择宠物类型')
this.setData({
    chongwuleixingList: chongwuleixingres.data
})
this.setData({
    chongwuxingbieList:  "公,母".split(',')
})

this.setData({
    chongwuzhuangtaiList:  "已领养,未领养".split(',')
})



let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');

for (var o in obj){

if(o=='chongwumingcheng'){
            this.setData({
                            chongwumingcheng: obj[o],
        })
        ro.chongwumingcheng = true;
    continue;
}else{
    }


if(o=='chongwutupian'){
            this.setData({
                chongwutupianPath :baseURL+ obj[o].split(",")[0],
        })

        ro.chongwutupian = true;
    continue;
}else{
    }


if(o=='chongwuleixing'){
            this.setData({
                            chongwuleixing: obj[o],
        })
        ro.chongwuleixing = true;
    continue;
}else{
    }


if(o=='chongwupinzhong'){
            this.setData({
                            chongwupinzhong: obj[o],
        })
        ro.chongwupinzhong = true;
    continue;
}else{
    }


if(o=='chongwuxingbie'){
            this.setData({
                            chongwuxingbie: obj[o],
        })
        ro.chongwuxingbie = true;
    continue;
}else{
    }


if(o=='chongwunianling'){
            this.setData({
                            chongwunianling: obj[o],
        })
        ro.chongwunianling = true;
    continue;
}else{
    }


if(o=='jiankangzhuangkuang'){
            this.setData({
                            jiankangzhuangkuang: obj[o],
        })
        ro.jiankangzhuangkuang = true;
    continue;
}else{
    }


if(o=='lingyangtiaojian'){
            this.setData({
                            lingyangtiaojian: obj[o],
        })
        ro.lingyangtiaojian = true;
    continue;
}else{
    }


if(o=='chongwuzhuangtai'){
            this.setData({
                            chongwuzhuangtai: obj[o],
        })
        ro.chongwuzhuangtai = true;
    continue;
}else{
    }


if(o=='storeupnum'){
            this.setData({
                            storeupnum: obj[o],
        })
        ro.storeupnum = true;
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
    chongwuleixingres.data.map((item, index) => {
    if (item == data.chongwuleixing) {
        this.setData({
                chongwuleixingIndex: index,
                chongwuleixing: item
        })
                                                                                                                                                                                                                    }else if (this.data.chongwuleixingList.length == 1) {
        this.setData({
                chongwuleixingIndex: 0,
                chongwuleixing: v
        })
    }
})


const  def_5= null  ;
this.data.chongwuxingbieList.map((v, index) => {
    if (v == data.chongwuxingbie|| (v == def_5 && def_5 !=null)) {
        this.setData({
                chongwuxingbieIndex: index,
                chongwuxingbie: v
        })
    }else if (this.data.chongwuxingbieList.length == 1) {
        this.setData({
                chongwuxingbieIndex: 0,
                chongwuxingbie: v,
                chongwuxingbieList:[def_5]
        })
    }
})


const  def_9=  "未领养"  ;
this.data.chongwuzhuangtaiList.map((v, index) => {
    if (v == data.chongwuzhuangtai|| (v == def_9 && def_9 !=null)) {
        this.setData({
                chongwuzhuangtaiIndex: index,
                chongwuzhuangtai: v
        })
    }else if (this.data.chongwuzhuangtaiList.length == 1) {
        this.setData({
                chongwuzhuangtaiIndex: 0,
                chongwuzhuangtai: v,
                chongwuzhuangtaiList:[def_9]
        })
    }
})




const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
let  objtemp= {
detailList,
        chongwumingcheng: data.chongwumingcheng,
        chongwutupian:data?.chongwutupian?.split(',')[0],
        chongwutupianPath:baseURL+data?.chongwutupian?.split(',')[0],
        chongwupinzhong: data.chongwupinzhong,
        chongwunianling: data.chongwunianling,
        jiankangzhuangkuang: data.jiankangzhuangkuang,
        lingyangtiaojian: data.lingyangtiaojian,
        storeupnum: '0',

}
this.setData(objtemp);

//ss读取
let c = this.data
this.setData({
});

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





















uploadchongwutupian() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
const tempFilePaths = res.tempFilePaths;
// 本地临时图片的路径
this.setData({
        chongwutupianPath: tempFilePaths[0]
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
                    chongwutupian: 'file/' + result.file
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








async chongwuleixingChange(e) {
const selectedIndex = e.detail.value;
let  chongwuleixing=this.data.chongwuleixingList[selectedIndex]
this.setData({
    chongwuleixingIndex: selectedIndex,
    chongwuleixing
});
},
















async chongwuxingbieChange(e) {
const selectedIndex = e.detail.value;
let  chongwuxingbie=this.data.chongwuxingbieList[selectedIndex]
this.setData({
    chongwuxingbieIndex: selectedIndex,
    chongwuxingbie
});
},
















jiankangzhuangkuangInput(e) {
this.setData({
    jiankangzhuangkuang: e.detail.value // 每次输入变化时更新文本框的值
});
},









lingyangtiaojianInput(e) {
this.setData({
    lingyangtiaojian: e.detail.value // 每次输入变化时更新文本框的值
});
},









async chongwuzhuangtaiChange(e) {
const selectedIndex = e.detail.value;
let  chongwuzhuangtai=this.data.chongwuzhuangtaiList[selectedIndex]
this.setData({
    chongwuzhuangtaiIndex: selectedIndex,
    chongwuzhuangtai
});
},














async submit() {
let that = this
var query = wx.createSelectorQuery();
// 在 Page 中的某个方法中调用

query.select('#jiankangzhuangkuang').boundingClientRect();
query.exec(function (res) {
//res就是 所有标签为v1的元素的信息 的数组
that.setData({
    jiankangzhuangkuang: res[0].dataset.info
})
})
// 在 Page 中的某个方法中调用

query.select('#lingyangtiaojian').boundingClientRect();
query.exec(function (res) {
//res就是 所有标签为v1的元素的信息 的数组
that.setData({
    lingyangtiaojian: res[0].dataset.info
})
})











const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
chongwumingcheng: this.data. chongwumingcheng,
chongwutupian:this.data.chongwutupian?.replace(regex, ""),
chongwuleixing: this.data. chongwuleixing,
chongwupinzhong: this.data. chongwupinzhong,
chongwuxingbie: this.data. chongwuxingbie,
chongwunianling: this.data. chongwunianling,
chongwuzhuangtai: this.data. chongwuzhuangtai,
storeupnum: this.data. storeupnum,
jiankangzhuangkuang:this.data. jiankangzhuangkuang,
lingyangtiaojian:this.data. lingyangtiaojian,
}
const detailId= getApp().globalData.detailId
const tableName= `chongwuxinxi`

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

if(!this.data.chongwumingcheng ){
wx.showToast({
    icon: "none",
    title: `宠物名称不能为空`,
})
return
}
























if(this.data.chongwuleixingList[this.data.chongwuleixingIndex]==undefined ){
wx.showToast({
icon: "none",
title: `宠物类型不能为空`,
})
return
}













if(!this.data.chongwuxingbie ){
wx.showToast({
    icon: "none",
    title: `宠物性别不能为空`,
})
return
}






if(this.data.chongwuxingbieList[this.data.chongwuxingbieIndex]==undefined ){
wx.showToast({
icon: "none",
title: `宠物性别不能为空`,
})
return
}




































if(this.data.chongwuzhuangtaiList[this.data.chongwuzhuangtaiIndex]==undefined ){
wx.showToast({
icon: "none",
title: `宠物状态不能为空`,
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
let corssRes = await list(`chongwuxinxi`, params)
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
await update(`chongwuxinxi`, ruleForm)
}
else {
await add(`chongwuxinxi`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`chongwuxinxi`, ruleForm)
}
else {
await add(`chongwuxinxi`, ruleForm)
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