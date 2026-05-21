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
chongwuxingbie:"",
chongwunianling:"",
    shifouyizhusheyimiaoList:"是,否".split(','),
    shifouyizhusheyimiaoIndex:null,
    shifouyijueyuList:"是,否".split(','),
    shifouyijueyuIndex:null,
    shifouyiquchongList:"是,否".split(','),
    shifouyiquchongIndex:null,
    shifoumianfeiList:"免费,收押金".split(','),
    shifoumianfeiIndex:null,
fabushijian:"请选择时间",
showfabushijian:false,
zhanghao:"",
xingming:"",
shouji:"",
sfsh: '待审核',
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
    shifouyizhusheyimiaoList:  "是,否".split(',')
})

this.setData({
    shifouyijueyuList:  "是,否".split(',')
})

this.setData({
    shifouyiquchongList:  "是,否".split(',')
})

this.setData({
    shifoumianfeiList:  "免费,收押金".split(',')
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


if(o=='shifouyizhusheyimiao'){
            this.setData({
                            shifouyizhusheyimiao: obj[o],
        })
        ro.shifouyizhusheyimiao = true;
    continue;
}else{
    }


if(o=='shifouyijueyu'){
            this.setData({
                            shifouyijueyu: obj[o],
        })
        ro.shifouyijueyu = true;
    continue;
}else{
    }


if(o=='shifouyiquchong'){
            this.setData({
                            shifouyiquchong: obj[o],
        })
        ro.shifouyiquchong = true;
    continue;
}else{
    }


if(o=='shifoumianfei'){
            this.setData({
                            shifoumianfei: obj[o],
        })
        ro.shifoumianfei = true;
    continue;
}else{
    }


if(o=='fabushijian'){
            this.setData({
                            fabushijian: obj[o],
        })
        ro.fabushijian = true;
    continue;
}else{
    }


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


if(o=='shouji'){
            this.setData({
                            shouji: obj[o],
        })
        ro.shouji = true;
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


const  def_6= null  ;
this.data.shifouyizhusheyimiaoList.map((v, index) => {
    if (v == data.shifouyizhusheyimiao|| (v == def_6 && def_6 !=null)) {
        this.setData({
                shifouyizhusheyimiaoIndex: index,
                shifouyizhusheyimiao: v
        })
    }else if (this.data.shifouyizhusheyimiaoList.length == 1) {
        this.setData({
                shifouyizhusheyimiaoIndex: 0,
                shifouyizhusheyimiao: v,
                shifouyizhusheyimiaoList:[def_6]
        })
    }
})


const  def_7= null  ;
this.data.shifouyijueyuList.map((v, index) => {
    if (v == data.shifouyijueyu|| (v == def_7 && def_7 !=null)) {
        this.setData({
                shifouyijueyuIndex: index,
                shifouyijueyu: v
        })
    }else if (this.data.shifouyijueyuList.length == 1) {
        this.setData({
                shifouyijueyuIndex: 0,
                shifouyijueyu: v,
                shifouyijueyuList:[def_7]
        })
    }
})


const  def_8= null  ;
this.data.shifouyiquchongList.map((v, index) => {
    if (v == data.shifouyiquchong|| (v == def_8 && def_8 !=null)) {
        this.setData({
                shifouyiquchongIndex: index,
                shifouyiquchong: v
        })
    }else if (this.data.shifouyiquchongList.length == 1) {
        this.setData({
                shifouyiquchongIndex: 0,
                shifouyiquchong: v,
                shifouyiquchongList:[def_8]
        })
    }
})


const  def_9= null  ;
this.data.shifoumianfeiList.map((v, index) => {
    if (v == data.shifoumianfei|| (v == def_9 && def_9 !=null)) {
        this.setData({
                shifoumianfeiIndex: index,
                shifoumianfei: v
        })
    }else if (this.data.shifoumianfeiList.length == 1) {
        this.setData({
                shifoumianfeiIndex: 0,
                shifoumianfei: v,
                shifoumianfeiList:[def_9]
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
        chongwuxingbie: data.chongwuxingbie,
        chongwunianling: data.chongwunianling,
        fabushijian:utils.getCurrentDate("yMDhms"),
        zhanghao: data.zhanghao,
        xingming: data.xingming,
        shouji: data.shouji,
        sfsh: '待审核',

        shhf: data.shhf,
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
let zhanghao= getApp().globalData.userInfo.zhanghao
ro.zhanghao=true
this.setData({
        zhanghao,
})
sessionReadArr.push('zhanghao')
let xingming= getApp().globalData.userInfo.xingming
ro.xingming=true
this.setData({
        xingming,
})
sessionReadArr.push('xingming')
let shouji= getApp().globalData.userInfo.shouji
ro.shouji=true
this.setData({
        shouji,
})
sessionReadArr.push('shouji')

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










this.setData({
    fabushijian:utils.getCurrentDate("yMDhms")
})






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
























async shifouyizhusheyimiaoChange(e) {
const selectedIndex = e.detail.value;
let  shifouyizhusheyimiao=this.data.shifouyizhusheyimiaoList[selectedIndex]
this.setData({
    shifouyizhusheyimiaoIndex: selectedIndex,
    shifouyizhusheyimiao
});
},








async shifouyijueyuChange(e) {
const selectedIndex = e.detail.value;
let  shifouyijueyu=this.data.shifouyijueyuList[selectedIndex]
this.setData({
    shifouyijueyuIndex: selectedIndex,
    shifouyijueyu
});
},








async shifouyiquchongChange(e) {
const selectedIndex = e.detail.value;
let  shifouyiquchong=this.data.shifouyiquchongList[selectedIndex]
this.setData({
    shifouyiquchongIndex: selectedIndex,
    shifouyiquchong
});
},








async shifoumianfeiChange(e) {
const selectedIndex = e.detail.value;
let  shifoumianfei=this.data.shifoumianfeiList[selectedIndex]
this.setData({
    shifoumianfeiIndex: selectedIndex,
    shifoumianfei
});
},








onfabushijianTap(){
this.setData({
showfabushijian: true,
})
},
fabushijianTap(e) {
this.setData({
fabushijian: e.detail.data
})

},








































shhfInput(e) {
this.setData({
    shhf: e.detail.value // 每次输入变化时更新文本框的值
});
},







async submit() {
let that = this
var query = wx.createSelectorQuery();










if(this.data.fabushijian?.includes("请选择") || this.data.fabushijian==""){
wx.showToast({
icon: "none",
title: `发布时间不能为空`,
})
return
}






const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
chongwumingcheng: this.data. chongwumingcheng,
chongwutupian:this.data.chongwutupian?.replace(regex, ""),
chongwuleixing: this.data. chongwuleixing,
chongwuxingbie: this.data. chongwuxingbie,
chongwunianling: this.data. chongwunianling,
shifouyizhusheyimiao: this.data. shifouyizhusheyimiao,
shifouyijueyu: this.data. shifouyijueyu,
shifouyiquchong: this.data. shifouyiquchong,
shifoumianfei: this.data. shifoumianfei,
fabushijian: this.data. fabushijian,
zhanghao: this.data. zhanghao,
xingming: this.data. xingming,
shouji: this.data. shouji,
sfsh:"是",
}
const detailId= getApp().globalData.detailId
const tableName= `chongwusongyang`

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



























if(this.data.shifouyizhusheyimiaoList[this.data.shifouyizhusheyimiaoIndex]==undefined ){
wx.showToast({
icon: "none",
title: `是否已注射疫苗不能为空`,
})
return
}









if(this.data.shifouyijueyuList[this.data.shifouyijueyuIndex]==undefined ){
wx.showToast({
icon: "none",
title: `是否已绝育不能为空`,
})
return
}









if(this.data.shifouyiquchongList[this.data.shifouyiquchongIndex]==undefined ){
wx.showToast({
icon: "none",
title: `是否已驱虫不能为空`,
})
return
}









if(this.data.shifoumianfeiList[this.data.shifoumianfeiIndex]==undefined ){
wx.showToast({
icon: "none",
title: `是否免费不能为空`,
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
let corssRes = await list(`chongwusongyang`, params)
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
await update(`chongwusongyang`, ruleForm)
}
else {
await add(`chongwusongyang`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`chongwusongyang`, ruleForm)
}
else {
await add(`chongwusongyang`, ruleForm)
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