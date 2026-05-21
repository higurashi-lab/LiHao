// pages/messages/list.js
const {
    messagesList
} = require('../../api/index')
const utils = require("../../utils/index.js")
Page({

    /**
     * 页面的初始数据
     */
    data: {
        messageList: [],
        addAuth: ''
    },

    /**
     * 生命周期函数--监听页面加载
     */
    async onLoad(options) {

        const data = {
            page: 1,
            limit: 20,
            sort: "addtime",
            order: "desc"
        }
        const res = await messagesList("messages", data)

        const pageName = utils.getCurrentPageUrl(2)
        let addAuth
        if (pageName.includes('index')) {
            addAuth = utils.isAuthFront('messages', "新增")
        } else if (pageName.includes('center')) {
            addAuth = utils.isAuth('messages', "新增")
        }
        this.setData({
            messageList: res.data.list,
            addAuth
        })
    },

    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady() {

    },

    /**
     * 生命周期函数--监听页面显示
     */
    onShow() {

    },

    /**
     * 生命周期函数--监听页面隐藏
     */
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

    },
    messageTap() {

        wx.navigateTo({
            url: '/pages/reply/reply?parentId=isAdd',
        })
    }
})