const {
    deleteData,
    page,
    list,
    newsData,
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
        flag: true, // 防抖开关 防止用户不停的下拉
    
    
    popopShow:false,
    
    chongwuleixingOptions:[],
    chongwuzhuangtaiOptions:[],
    showToTopButton: true,
    onPageScrollTop: 0, // 存储滚动距离的变量
    
    goodsListData: [],
    activeIndex: 0,
    allData: [],
    deleteShow: false,
    className:"",
    name:"",
    addAuth:"",
    delAuth: "",
    editAuth:"" ,
                                    silderList:[],
                                                                userid:"",
    baseURL: wx.getStorageSync('baseURL') + "/",
    
    // 新增：我的宠物弹窗控制
    showMyPetModal: false
    },
    
    /**
    * 生命周期函数--监听页面加载
    */
    async onLoad(options) {
    
    if(options?.userid) {
    this.setData({
        userid:options.userid
    })
    }
    const currentPageUrl = this.getCurrentPageUrl();
    if(getApp().globalData.name!=null){
    this.setData({
        name: getApp().globalData.name
    })
    getApp().globalData.name=null
    this.searhandler()
    }else{
    this.getData()
    }
    
    
     let obj = {};
    //chongwuleixing筛选
    let resInfochongwuleixing = await option('chongwufenlei/chongwuleixing')
        obj["chongwuleixingOptions"]= resInfochongwuleixing.data
    this.setData({
            chongwuzhuangtaiOptions : '已领养,未领养'.split(',')
    })
    this.setData({
        ...obj
    })
    
    
    if (currentPageUrl == "/pages/chongwuxinxi/list") {
        wx.setStorageSync("tableName",`chongwuxinxi`)
        this.setData({
            className:"goodInfomation"
        })
        wx.setStorage
    }else {
        this.setData({
            className:"other"
        })
    
    }
    },
    onShow() {
     if (getApp().globalData.name == null) {
     this.setData({
         name: null
     })
    
      this.getData()
    
     }
    
     const currentPageUrl = this.getCurrentPageUrl();
     if(getApp().globalData.name){
     this.setData({
         name: getApp().globalData.name
     })
     getApp().globalData.name=null
     this.searhandler()
     }else{
     this.getData()
     }
    
    
    },
    /**
    * 生命周期函数--监听页面初次渲染完成
    */
    onPageShow() {
    // 页面显示时执行的操作
    },
    
    
    chongwuleixingChange(e){
    this.setData({
            chongwuleixing: e.currentTarget.dataset.item
    })
    },
    
    
    
    chongwuzhuangtaiChange(e){
    this.setData({
            chongwuzhuangtai: e.currentTarget.dataset.item
    })
    },
    
    
    
    
    
    screenReset(){
    this.setData({
            chongwuleixing:  null
    })
    this.setData({
            chongwuzhuangtai:  null
    })
    },
    async   search(){
    
    let searchForm = {
    page: this.data.pageNum,
    limit: this.data.pageSize
    }
    if(this.data.chongwumingcheng){
        searchForm['chongwumingcheng'] = '%' + this.data.chongwumingcheng + '%'
    }
    if(this.data.chongwuleixing){
        searchForm['chongwuleixing'] = this.data.chongwuleixing
    }
    if(this.data.chongwupinzhong){
        searchForm['chongwupinzhong'] = '%' + this.data.chongwupinzhong + '%'
    }
    if(this.data.chongwuzhuangtai){
        searchForm['chongwuzhuangtai'] = this.data.chongwuzhuangtai
    }
    
    
    let res = {};
    if(this.data.userid) {
    res = await page(`chongwuxinxi`, searchForm);
    } else {
    res = await list(`chongwuxinxi`, searchForm);
    }
    
    
    let goodsListData
    // 如果是第一页数据置空
     if ( this.data.pageNum == 1) {
         goodsListData = []
     };
        goodsListData = this.formartData(res.data.list)
    
    
    this.setData({
    goodsListData,
    popopShow:false
    })
    
    },
    
    // 搜索
    
    
    
    
    
    
    
    
    /**
    * 生命周期函数--监听页面显示
    */
    getCurrentPageUrl() {
    const pages = getCurrentPages();
    const currentPage = pages[pages.length - 1];
    const currentPageUrl = `/${currentPage.route}`;
    return currentPageUrl;
    },
        async  handleTabClick(e) {
            let params={
            }
                const index = e.currentTarget.dataset.index;
    const chongwuleixing= e.currentTarget.dataset.chongwuleixing;
        params["chongwufenlei"]='%'+chongwuleixing+'%'
    if (chongwuleixing == "全部") {
    const all = this.data.allData.filter(item => item.chongwuleixing!= "全部")
    this.setData({
    goodsListData: all
    })
    } else {
        let res={};
        if(this.data.userid){
            res=await page(`chongwuxinxi`,params);
        }else{
            res =await list(`chongwuxinxi`,params);
        }
    let goodsListData = this.formartData(res.data.list)
        this.setData({
            activeIndex:index,
            goodsListData:goodsListData
        })
    }
                                
    this.setData({
    activeIndex: index,
    });
    },
        async searhandler(){
            let token = wx.getStorageSync('token')
            if (!token) {
                return
            }
    let targetName="chongwumingcheng"
            const allData=this.data.allData
    
            let goodsListData
    
            if(this.data.name==''){
                goodsListData=allData
            }else{
                goodsListData = allData.filter(item => item[targetName].includes(this.data.name));
    
            }
            this.setData({
                goodsListData
            })
    
    
    
        },
    screenBoxShow() {
    this.setData({
        popopShow: true
    })
    },
    addTap() {
    getApp().globalData.detailId=null
    wx.navigateTo({
    url: `/pages/chongwuxinxi/update-and-add`
    })
    },
    searchListHandler(e) {
    this.setData({
    goodsListData: e.detail.data
    })
    },
    onPageScroll(e) {
    if (e.scrollTop >= 225) {
    this.setData({
        showToTopButton: true
    });
    }
    
    },
    backToTop() {
    wx.pageScrollTo({
    scrollTop: 0, // 返回顶部的位置
    duration: 1000, // 滚动动画的时长，单位为 ms
    });
    // 返回顶部时隐藏按钮
    
    },
    
    deleteBtn(e) {
    wx.showModal({
    title: '提示',
    content: '确认删除？',
    complete: async (res) => {
        if (res.cancel) {}
        if (res.confirm) {
            const id = e.currentTarget.dataset.id;
            const res = await deleteData("chongwuxinxi",[id])
            console.log(res);
            if (res.code == 0) {
                this.getData()
            }
        }
    }
    })
    },
    
    formartData(data) {
        //先处理成你想要的数据 下面再去赋值
        let goodsListData = [];
        let tempChild = [];
        let isChild = false;
    
        data?.filter(item =>
        {
    item.chongwutupian = item.chongwutupian?.split(",")[0]?item.chongwutupian?.split(",")[0]:item.chongwutupian;
            return item?.sfsh ? item.sfsh === "是" : item
        }
        ).forEach((item, index, array) => {
            if (isChild) {
                // 处理奇数索引
                goodsListData.push(item);
            } else {
                // 处理偶数索引
                tempChild.push(item);
                if (tempChild.length === 2) {
                    goodsListData.push({
                        child: tempChild
                    });
                    tempChild = [];
                    isChild = true;
                }
            }
    
            // 切换 isChild 标识
            isChild = !isChild;
        });
    
        if (tempChild.length === 1) {
            goodsListData.push({
                child: tempChild
            });
        }
        return goodsListData
    },
    
    editBtn(e) {
    const id = e.currentTarget.dataset.id;
    getApp().globalData.detailId=id
    wx.navigateTo({
    url: `/pages/chongwuxinxi/update-and-add?id=${id}`
    })
    },
    async detailBtn(e) {
    const item = e.currentTarget.dataset.item;
    getApp().globalData.detailId = item?.id
    getApp().globalData.detailList =item
    wx.navigateTo({
    url: `/pages/chongwuxinxi/detail`
    })
    
    },
    async getData() {
    
    const userId=       getApp().globalData.userInfo.id
    this.setData({
    addAuth: utils.isAuth("chongwuxinxi", "新增") || utils.isAuthFront("chongwuxinxi", "新增"),
    delAuth: utils.isAuth("chongwuxinxi", "删除") || utils.isAuthFront("chongwuxinxi", "删除"),
    editAuth: utils.isAuth("chongwuxinxi", "修改") || utils.isAuthFront("chongwuxinxi", "修改"),
    })
    
    
    const obj={
        page: this.data.pageNum,
        limit: this.data.pageSize,
    
    }
    
    
    
    
    
    
    
    let resList
    var that = this
    obj['page']=this.data.pageNum;
    obj['limit']=this.data.pageSize
        if(this.data.userid){
            resList = await page("chongwuxinxi",obj)
        }else{
             resList= await list("chongwuxinxi",obj)
        }
    
        if(resList.code==0){
            let mylist = this.data.questList
            //先处理成你想要的数据 下面再去赋值
    
        let goodsListData = this.formartData(resList.data.list)
            if (that.data.pageNum == 1) {
                mylist = []
            }
    
            // 新旧数据合并到一起
            mylist = Object.assign(mylist, goodsListData)
            if (mylist.length < resList.total ){
                that.setData({
                    pageNum: that.data.pageNum + 1,
                    flag:true
                })
            } else {
                that.setData({
                    flag:false
                })
            }
            that.setData({
                goodsListData: mylist,
                questList: mylist,
                total: resList.total,
                allData: mylist
            })
            
        }
    
    
    
    
    
    
    // 商品名称
    if (getApp().globalData.name != null) {
    this.setData({
    goodsListData: getApp().globalData.goodsList,
    })
    getApp().globalData.name = null
    console.log('页面重新加载');
    }
    
    const arr = [{
            chongwuleixing: "全部"
    }]
    
    
    const chongwuleixingobj={
    page:1,
    limit:100
    }
    let    chongwuleixingRes
    //侧边栏
    if(userId){
    chongwuleixingRes     = await page('chongwufenlei',chongwuleixingobj)
    }else{
    chongwuleixingRes     = await list('chongwufenlei',chongwuleixingobj)
    
    }
    arr.push(...chongwuleixingRes.data.list)
    this.setData({
    silderList:arr
    })
    },
    
    // ========== 新增：我的宠物弹窗相关方法 ==========
    
    // 打开弹窗
    openMyPetModal() {
      // 检查用户是否登录
      const token = wx.getStorageSync('token')
      if (!token) {
        wx.showToast({
          title: '请先登录',
          icon: 'none'
        })
        setTimeout(() => {
          wx.navigateTo({
            url: '/pages/login/login'
          })
        }, 1500)
        return
      }
      
      this.setData({
        showMyPetModal: true
      })
    },
    
    // 关闭弹窗
    closeMyPetModal() {
      this.setData({
        showMyPetModal: false
      })
    },
    
    // 跳转到添加我的宠物页面
    goToAddMyPet() {
      this.setData({
        showMyPetModal: false
      })
      
      // 设置全局变量，标记这是添加"我的宠物"
      getApp().globalData.detailId = null
      getApp().globalData.isMyPet = true  // 标记为我的宠物
      
      wx.navigateTo({
        url: `/pages/chongwuxinxi/update-and-add?isMyPet=true`
      })
    },
    
    // ========== 结束：我的宠物弹窗相关方法 ==========
    
    // 滚动到底触发的方法
    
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
    
    
    
    onReachBottom() {
    if (this.data.flag) {
    this.setData({
        flag: false
    })
    this.getData(); // 疯狂的请求的方法
    }
    console.log('触发');
    },
    
    
    
    
    /**
    * 页面上拉触底事件的处理函数
    */
    /**
    * 用户点击右上角分享
    */
    onShareAppMessage() {
    
    }
    })