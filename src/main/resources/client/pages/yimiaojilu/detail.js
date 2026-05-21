const {
    info
  } = require("../../api/index.js")
  
  Page({
  
    /**
     * 页面的初始数据
     */
    data: {
      detail: {},
      id: '',
      baseURL: wx.getStorageSync('baseURL') + "/"
    },
  
    /**
     * 生命周期函数--监听页面加载
     */
    async onLoad(options) {
      let detailId = getApp().globalData.detailId
      this.setData({
        id: detailId
      })
      await this.getInfo()
    },
  
    /**
     * 获取详情
     */
    async getInfo() {
      let res = await info('yimiaojilu', this.data.id)
      if (res.code == 0) {
        this.setData({
          detail: res.data
        })
      }
    },
  
    /**
     * 编辑
     */
    editTap() {
      wx.navigateTo({
        url: `/pages/yimiaojilu/update-and-add?id=${this.data.id}`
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
  
    }
  })