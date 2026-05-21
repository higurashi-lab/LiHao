const {
    deleteData,
    page,
    list,
    option,
  } = require("../../api/index.js")
  const utils = require("../../utils/index.js")
  
  Page({
    /**
     * 页面的初始数据
     */
    data: {
      questList: [],
      pageNum: 1,
      pageSize: 10,
      total: 0,
      flag: true, // 防抖开关
  
      // 搜索条件
      chongwumingcheng: '',
      jiankangzhuangkuang: '',
      
      // 筛选选项
      jiankangzhuangkuangOptions: [],
      popopShow: false,
  
      // 权限
      addAuth: "",
      delAuth: "",
      editAuth: "",
      
      dataList: [],
      baseURL: wx.getStorageSync('baseURL') + "/"
    },
  
    /**
     * 生命周期函数--监听页面加载
     */
    async onLoad(options) {
      // 初始化健康状况选项
      this.setData({
        jiankangzhuangkuangOptions: ['健康', '良好', '一般', '较差', '需就医']
      })
  
      this.getData()
    },
  
    onShow() {
      this.getData()
    },
  
    /**
     * 筛选相关
     */
    jiankangzhuangkuangChange(e) {
      this.setData({
        jiankangzhuangkuang: e.currentTarget.dataset.item
      })
    },
  
    screenReset() {
      this.setData({
        chongwumingcheng: '',
        jiankangzhuangkuang: ''
      })
    },
  
    async search() {
      let searchForm = {
        page: this.data.pageNum,
        limit: this.data.pageSize
      }
  
      if (this.data.chongwumingcheng) {
        searchForm['chongwumingcheng'] = '%' + this.data.chongwumingcheng + '%'
      }
      if (this.data.jiankangzhuangkuang) {
        searchForm['jiankangzhuangkuang'] = this.data.jiankangzhuangkuang
      }
  
      let res = await page(`jiankangdangan`, searchForm);
  
      let dataList = []
      if (this.data.pageNum == 1) {
        dataList = []
      }
      dataList = res.data.list
  
      this.setData({
        dataList,
        popopShow: false
      })
    },
  
    screenBoxShow() {
      this.setData({
        popopShow: true
      })
    },
  
    /**
     * 新增
     */
    addTap() {
      getApp().globalData.detailId = null
      wx.navigateTo({
        url: `/pages/jiankangdangan/update-and-add`
      })
    },
  
    /**
     * 编辑
     */
    editBtn(e) {
      const id = e.currentTarget.dataset.id
      getApp().globalData.detailId = id
      wx.navigateTo({
        url: `/pages/jiankangdangan/update-and-add?id=${id}`
      })
    },
  
    /**
     * 查看详情
     */
    async detailBtn(e) {
      const item = e.currentTarget.dataset.item
      getApp().globalData.detailId = item?.id
      getApp().globalData.detailList = item
      wx.navigateTo({
        url: `/pages/jiankangdangan/detail`
      })
    },
  
    /**
     * 删除
     */
    deleteBtn(e) {
      wx.showModal({
        title: '提示',
        content: '确认删除该健康档案？',
        complete: async (res) => {
          if (res.cancel) {}
          if (res.confirm) {
            const id = e.currentTarget.dataset.id
            const result = await deleteData("jiankangdangan", [id])
            if (result.code == 0) {
              wx.showToast({
                title: '删除成功',
                icon: 'success'
              })
              this.getData()
            }
          }
        }
      })
    },
  
    /**
     * 获取数据
     */
    async getData() {
      const userId = getApp().globalData.userInfo.id
      
      this.setData({
        addAuth: utils.isAuth("jiankangdangan", "新增") || utils.isAuthFront("jiankangdangan", "新增"),
        delAuth: utils.isAuth("jiankangdangan", "删除") || utils.isAuthFront("jiankangdangan", "删除"),
        editAuth: utils.isAuth("jiankangdangan", "修改") || utils.isAuthFront("jiankangdangan", "修改"),
      })
  
      const obj = {
        page: this.data.pageNum,
        limit: this.data.pageSize,
      }
  
      let resList = await page("jiankangdangan", obj)
  
      if (resList.code == 0) {
        let mylist = this.data.questList
        let dataList = resList.data.list
  
        if (this.data.pageNum == 1) {
          mylist = []
        }
  
        // 新旧数据合并
        mylist = Object.assign(mylist, dataList)
        
        if (mylist.length < resList.total) {
          this.setData({
            pageNum: this.data.pageNum + 1,
            flag: true
          })
        } else {
          this.setData({
            flag: false
          })
        }
  
        this.setData({
          dataList: mylist,
          questList: mylist,
          total: resList.total
        })
      }
    },
  
    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom() {
      if (this.data.flag) {
        this.setData({
          flag: false
        })
        this.getData()
      }
    },
  
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage() {}
  })