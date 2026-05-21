const {
    info,
    option
  } = require("../../api/index.js")
  
  Page({
    data: {
      detail: {},
      id: null,
      baseURL: wx.getStorageSync('baseURL') + "/"
    },
  
    async onLoad(options) {
      if (options.id) {
        this.setData({
          id: options.id
        })
        await this.getDetail(options.id)
      } else if (getApp().globalData.detailId) {
        this.setData({
          id: getApp().globalData.detailId
        })
        await this.getDetail(getApp().globalData.detailId)
      }
    },
  
    /**
     * 获取详情数据
     */
    async getDetail(id) {
      try {
        const res = await info('tijianbagao', id)
        if (res.code === 0) {
          this.setData({
            detail: res.data
          })
        } else {
          wx.showToast({
            title: res.msg || '获取详情失败',
            icon: 'none'
          })
        }
      } catch (error) {
        console.error('获取详情失败:', error)
        wx.showToast({
          title: '获取详情失败',
          icon: 'none'
        })
      }
    },
  
    /**
     * 编辑
     */
    onEdit() {
      wx.navigateTo({
        url: `/pages/tijianbagao/update-and-add?id=${this.data.id}`
      })
    },
  
    /**
     * 预览图片
     */
    previewImage(e) {
      const url = e.currentTarget.dataset.url
      if (url) {
        wx.previewImage({
          current: url,
          urls: [url]
        })
      }
    },
  
    /**
     * 生命周期函数--监听页面显示
     */
    onShow() {
      // 如果从编辑页返回，刷新数据
      if (this.data.id) {
        this.getDetail(this.data.id)
      }
    }
  })