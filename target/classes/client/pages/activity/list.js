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

        popopShow: false,

        showToTopButton: true,
        onPageScrollTop: 0, // 存储滚动距离的变量

        goodsListData: [],
        activeIndex: 0,
        allData: [],
        deleteShow: false,
        className: "",
        name: "",
        addAuth: "",
        delAuth: "",
        editAuth: "",
        userid: "",
        baseURL: wx.getStorageSync('baseURL') + "/",

        // 活动特有的搜索字段
        searchForm: {
            title: '',
        },
    },

    /**
     * 生命周期函数--监听页面加载
     */
    async onLoad(options) {
        if (options?.userid) {
            this.setData({
                userid: options.userid
            })
        }
        const currentPageUrl = this.getCurrentPageUrl();
        if (getApp().globalData.name != null) {
            this.setData({
                name: getApp().globalData.name
            })
            getApp().globalData.name = null
            this.searhandler()
        } else {
            this.getData()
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
        if (getApp().globalData.name) {
            this.setData({
                name: getApp().globalData.name
            })
            getApp().globalData.name = null
            this.searhandler()
        } else {
            this.getData()
        }
    },

    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onPageShow() {
        // 页面显示时执行的操作
    },

    /**
     * 搜索
     */
    async search() {
        let searchForm = {
            page: this.data.pageNum,
            limit: this.data.pageSize,
            status: 'upcoming' // 固定只查询即将开始的活动
        }
        if (this.data.searchForm.title) {
            searchForm['title'] = '%' + this.data.searchForm.title + '%'
        }

        let res = {};
        if (this.data.userid) {
            res = await page(`activity`, searchForm);
        } else {
            res = await list(`activity`, searchForm);
        }

        let goodsListData
        // 如果是第一页数据置空
        if (this.data.pageNum == 1) {
            goodsListData = []
        };
        goodsListData = this.formartData(res.data.list)

        this.setData({
            goodsListData,
            popopShow: false
        })
    },

    /**
     * 生命周期函数--监听页面显示
     */
    getCurrentPageUrl() {
        const pages = getCurrentPages();
        const currentPage = pages[pages.length - 1];
        const currentPageUrl = `/${currentPage.route}`;
        return currentPageUrl;
    },

    async handleTabClick(e) {
        let params = {}
        this.setData({
            activeIndex: index,
        });
    },

    async searhandler() {
        let token = wx.getStorageSync('token')
        if (!token) {
            return
        }
        let targetName = "title"
        const allData = this.data.allData

        let goodsListData

        if (this.data.name == '') {
            goodsListData = allData
        } else {
            goodsListData = allData.filter(item => item[targetName] && item[targetName].includes(this.data.name));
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
        getApp().globalData.detailId = null
        wx.navigateTo({
            url: `/pages/activity/update-and-add`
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
                if (res.cancel) { }
                if (res.confirm) {
                    const id = e.currentTarget.dataset.id;
                    const res = await deleteData("activity", [id])
                    console.log(res);
                    if (res.code == 0) {
                        wx.showToast({
                            title: '删除成功',
                            icon: 'success'
                        });
                        this.getData()
                    }
                }
            }
        })
    },

    formartData(data) {
        //先处理成你想要的数据 下面再去赋值
        let goodsListData = [];

        data?.forEach((item) => {
            // 处理封面图片，只取第一张
            if (item.coverImage) {
                item.coverImage = item.coverImage.split(",")[0];
            }
            goodsListData.push(item);
        });

        return goodsListData
    },

    editBtn(e) {
        const id = e.currentTarget.dataset.id;
        getApp().globalData.detailId = id
        wx.navigateTo({
            url: `/pages/activity/update-and-add?id=${id}`
        })
    },

    async detailBtn(e) {
        const item = e.currentTarget.dataset.item;
        getApp().globalData.detailId = item?.id
        getApp().globalData.detailList = item
        wx.navigateTo({
            url: `/pages/activity/detail`
        })
    },

    async getData() {
        const userId = getApp().globalData.userInfo?.id
        this.setData({
            addAuth: utils.isAuth("activity", "新增") || utils.isAuthFront("activity", "新增"),
            delAuth: utils.isAuth("activity", "删除") || utils.isAuthFront("activity", "删除"),
            editAuth: utils.isAuth("activity", "修改") || utils.isAuthFront("activity", "修改"),
        })

        const obj = {
            page: this.data.pageNum,
            limit: this.data.pageSize,
            status: 'upcoming' // 固定只查询即将开始的活动
        }

        // 添加搜索条件
        if (this.data.searchForm.title) {
            obj['title'] = '%' + this.data.searchForm.title + '%'
        }

        let resList
        var that = this
        obj['page'] = this.data.pageNum;
        obj['limit'] = this.data.pageSize
        if (this.data.userid) {
            resList = await page("activity", obj)
        } else {
            resList = await list("activity", obj)
        }

        if (resList.code == 0) {
            let mylist = this.data.questList
            //先处理成你想要的数据 下面再去赋值

            let goodsListData = this.formartData(resList.data.list)
            if (that.data.pageNum == 1) {
                mylist = []
            }

            // 新旧数据合并到一起
            mylist = Object.assign(mylist, goodsListData)
            if (mylist.length < resList.data.total) {
                that.setData({
                    pageNum: that.data.pageNum + 1,
                    flag: true
                })
            } else {
                that.setData({
                    flag: false
                })
            }
            that.setData({
                goodsListData: mylist,
                questList: mylist,
                total: resList.data.total,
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
    },

    // 搜索标题输入
    onSearchInput(e) {
        this.setData({
            'searchForm.title': e.detail.value
        });
    },

    // 搜索按钮
    onSearch() {
        this.setData({
            pageNum: 1,
            questList: []
        });
        this.getData();
    },

    // 查看详情
    goDetail(e) {
        const id = e.currentTarget.dataset.id;
        const item = e.currentTarget.dataset.item;

        getApp().globalData.detailId = id;
        getApp().globalData.detailList = item;

        wx.navigateTo({
            url: `/pages/activity/detail?id=${id}`
        });
    },

    // 添加活动
    goAdd() {
        getApp().globalData.detailId = null;
        wx.navigateTo({
            url: '/pages/activity/update-and-add'
        });
    },

    // 格式化时间
    formatTime(dateStr) {
        if (!dateStr) return '';
        const date = new Date(dateStr);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hour = String(date.getHours()).padStart(2, '0');
        const minute = String(date.getMinutes()).padStart(2, '0');
        return `${year}-${month}-${day} ${hour}:${minute}`;
    },

    // 获取状态文本
    getStatusText(status) {
        const statusMap = {
            'upcoming': '即将开始',
            'ongoing': '进行中',
            'ended': '已结束',
            'cancelled': '已取消'
        };
        return statusMap[status] || status;
    },

    // 获取状态样式
    getStatusClass(status) {
        const classMap = {
            'upcoming': 'status-upcoming',
            'ongoing': 'status-ongoing',
            'ended': 'status-ended',
            'cancelled': 'status-cancelled'
        };
        return classMap[status] || '';
    },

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
        this.setData({
            pageNum: 1,
            questList: []
        });
        this.getData();
        setTimeout(() => {
            wx.stopPullDownRefresh();
        }, 1000);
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