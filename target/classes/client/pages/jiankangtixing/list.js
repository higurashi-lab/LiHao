const {
    page,
    list,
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
      tixingleixing: '',
      shifouwancheng: '',
      
      // 筛选选项
      tixingleixingOptions: [],
      shifouwanchengOptions: [],
      popopShow: false,
      
      dataList: [],
      baseURL: wx.getStorageSync('baseURL') + "/"
    },
  
    /**
     * 生命周期函数--监听页面加载
     */
    async onLoad(options) {
      // 初始化筛选选项
      this.setData({
        tixingleixingOptions: ['疫苗接种', '驱虫提醒', '复查提醒', '体检提醒', '洗澡美容'],
        shifouwanchengOptions: ['未完成', '已完成']
      })
  
      this.getData()
    },
  
    onShow() {
      this.getData()
    },
  
    /**
     * 筛选相关
     */
    tixingleixingChange(e) {
      this.setData({
        tixingleixing: e.currentTarget.dataset.item
      })
    },
  
    shifouwanchengChange(e) {
      this.setData({
        shifouwancheng: e.currentTarget.dataset.item
      })
    },
  
    screenReset() {
      this.setData({
        chongwumingcheng: '',
        tixingleixing: '',
        shifouwancheng: ''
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
      if (this.data.tixingleixing) {
        searchForm['tixingleixing'] = this.data.tixingleixing
      }
      if (this.data.shifouwancheng) {
        searchForm['shifouwancheng'] = this.data.shifouwancheng
      }
  
      let res = await page(`jiankangtixing`, searchForm);
  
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
     * 获取数据
     */
    async getData() {
      const obj = {
        page: this.data.pageNum,
        limit: this.data.pageSize,
      }
  
      let resList = await page("jiankangtixing", obj)
  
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