
const dateUtils = require('../../utils/defautils')
const utils = require("../../utils/index.js")
const {
SendverificationCode,
register,
option,
    smscode,
follow
} = require('../../api/login.js')
const {
    levelOption,
    sheng,
} = require('../../api/index.js')
Page({
data: {
     zhanghao:'',
     xingming:'',
     mima:'',
    touxiang:'',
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
     wodejianjie:'',

    registerContainerClass: "",

},

async onLoad() {














},
onUnload() {
},
async onShow() {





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




},







zhanghaoInput(e) {
this.setData({
    zhanghao: e.detail.value
})
},

xingmingInput(e) {
this.setData({
    xingming: e.detail.value
})
},

mimaInput(e) {
this.setData({
    mima: e.detail.value
})
},


touxiangTap() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
const tempFilePaths = res.tempFilePaths;
let tempPathtouxiang= tempFilePaths[0]
// 本地临时图片的路径
this.setData({
    tempPathtouxiang,
})
// 上传网络图片
const  baseURL= wx.getStorageSync('baseURL')
    if(baseURL){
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



}
})
},

xingbieChange(e) {
const selectedIndex = e.detail.value;
    this.setData({
            xingbieIndex: selectedIndex,
    });
},

shoujiInput(e) {
this.setData({
    shouji: e.detail.value
})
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

wodejianjieInput(e) {
this.setData({
    wodejianjie: e.detail.value
})
},

async  register(){
if (this.data.zhanghao == "") {
wx.showToast({
title: '请输入账号',
icon: "none"
})
return;
}
if (this.data.mima == "") {
wx.showToast({
title: '请输入密码',
icon: "none"
})
return;
}
if (this.data.mima2=="") {
wx.showToast({
title: '请输入确认密码',
icon: "none"
})
return;
}
if (this.data.mima !== this.data.mima2) {
wx.showToast({
title: '密码与确认密码不一致!!',
icon: "none"
})
return;
}








    if(this.data.shengri=="请选择生日"){
        this.setData({
                shengri:""
        })

    }





    const regex = new RegExp(wx.getStorageSync("baseURL"), "g");
  const resultObj={
        zhanghao:this.data.zhanghao,
        xingming:this.data.xingming,
        mima:this.data.mima,
        mima2:this.data.mima2,
        touxiang:this.data.touxiang.replace(regex, ""),
        xingbie: this.data.xingbieList?.length ? this.data.xingbieList[this.data.xingbieIndex] : "",
        shouji:this.data.shouji,
        shengri:this.data.shengri,
        suozaichengshi: this.data.suozaichengshiList?.length ? this.data.suozaichengshiList[this.data.suozaichengshiIndex] : "",
        wodechongwu: this.data.wodechongwuList?.length ? this.data.wodechongwuList[this.data.wodechongwuIndex] : "",
        gerenbiaoqian: this.data.gerenbiaoqianList?.length ? this.data.gerenbiaoqianList[this.data.gerenbiaoqianIndex] : "",
        wodejianjie:this.data.wodejianjie,
  }
    const name="zhanghao"
    const password="mima"
    const res = await register("yonghu", name, this.data[name],password , this.data[password], resultObj)
if (res.code == 0) {
wx.navigateTo({
url: '../login/login',
})
} else {
wx.showToast({
title: res.msg,
icon: "none"
})
}

}



});