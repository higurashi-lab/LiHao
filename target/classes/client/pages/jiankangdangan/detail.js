const {
    info,
    deleteData
  } = require("../../api/index.js")
  const utils = require("../../utils/index.js")
  
  Page({
    /**
     * 页面的初始数据
     */
    data: {
      id: null,
      detail: {},
      editAuth: false,
      delAuth: false,
    },
  
    /**
     * 生命周期函数--监听页面加载
     */
    async onLoad(options) {
      const id = options.id || getApp().globalData.detailId
  
      if (id) {
        this.setData({
          id: id,
          editAuth: utils.isAuth("jiankangdangan", "修改") || utils.isAuthFront("jiankangdangan", "修改"),
          delAuth: utils.isAuth("jiankangdangan", "删除") || utils.isAuthFront("jiankangdangan", "删除")
        })
        await this.loadData(id)
      } else {
        wx.showToast({
          title: '参数错误',
          icon: 'none'
        })
        setTimeout(() => {
          wx.navigateBack()
        }, 1500)
      }
    },
  
    /**
     * 加载详情数据
     */
    async loadData(id) {
      wx.showLoading({
        title: '加载中...',
        mask: true
      })
  
      try {
        const res = await info('jiankangdangan', id)
        wx.hideLoading()
  
        if (res.code === 0) {
          this.setData({
            detail: res.data
          })
        } else {
          wx.showToast({
            title: res.msg || '加载失败',
            icon: 'none'
          })
        }
      } catch (error) {
        wx.hideLoading()
        console.error('加载失败:', error)
        wx.showToast({
          title: '加载失败，请重试',
          icon: 'none'
        })
      }
    },
  
    /**
     * 编辑
     */
    onEdit() {
      wx.navigateTo({
        url: `/pages/jiankangdangan/update-and-add?id=${this.data.id}`
      })
    },
  
    /**
     * 删除
     */
    onDelete() {
      wx.showModal({
        title: '提示',
        content: '确认删除该健康档案？',
        confirmColor: '#ff6b6b',
        complete: async (res) => {
          if (res.confirm) {
            wx.showLoading({
              title: '删除中...',
              mask: true
            })
  
            try {
              const result = await deleteData("jiankangdangan", [this.data.id])
              wx.hideLoading()
  
              if (result.code === 0) {
                wx.showToast({
                  title: '删除成功',
                  icon: 'success'
                })
                setTimeout(() => {
                  wx.navigateBack()
                }, 1500)
              } else {
                wx.showToast({
                  title: result.msg || '删除失败',
                  icon: 'none'
                })
              }
            } catch (error) {
              wx.hideLoading()
              console.error('删除失败:', error)
              wx.showToast({
                title: '删除失败，请重试',
                icon: 'none'
              })
            }
          }
        }
      })
    },
  
    /**
     * 获取健康状态类
     */
    getStatusClass(status) {
      const statusMap = {
        '健康': 'healthy',
        '良好': 'good',
        '一般': 'normal',
        '较差': 'poor',
        '需就医': 'critical'
      }
      return statusMap[status] || 'normal'
    },
  
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage() {
      return {
        title: `${this.data.detail.chongwumingcheng}的健康档案`,
        path: `/pages/jiankangdangan/detail?id=${this.data.id}`
      }
    }
  })
  