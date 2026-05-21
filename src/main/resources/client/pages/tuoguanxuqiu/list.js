const {
    deleteData,
    page,
    list,
} = require("../../api/index.js")
const utils = require("../../utils/index.js")

Page({
    data: {
        questList: [],
        pageNum: 1,
        pageSize: 10,
        total: 0,
        flag: true,
        popopShow: false,
        showToTopButton: true,
        onPageScrollTop: 0,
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
        searchForm: {
            chongwumingcheng: '',
            xuqiuzhuangtai: ''
        },
        statusOptions: ['全部', '待接单', '已接单', '已完成', '已取消']
    },

    async onLoad(options) {
        if (options?.userid) {
            this.setData({
                userid: options.userid
            })
        }
        this.getData()
    },

    onShow() {
        this.getData()
    },

    async search() {
        let searchForm = {
            page: this.data.pageNum,
            limit: this.data.pageSize,
        }
        if (this.data.searchForm.chongwumingcheng) {
            searchForm['chongwumingcheng'] = '%' + this.data.searchForm.chongwumingcheng + '%'
        }
        if (this.data.searchForm.xuqiuzhuangtai && this.data.searchForm.xuqiuzhuangtai !== '全部') {
            searchForm['xuqiuzhuangtai'] = this.data.searchForm.xuqiuzhuangtai
        }

        let res = {};
        if (this.data.userid) {
            res = await page(`tuoguanxuqiu`, searchForm);
        } else {
            res = await list(`tuoguanxuqiu`, searchForm);
        }

        let goodsListData
        if (this.data.pageNum == 1) {
            goodsListData = []
        }
        goodsListData = this.formartData(res.data.list)

        this.setData({
            goodsListData,
            popopShow: false
        })
    },

    getCurrentPageUrl() {
        const pages = getCurrentPages();
        const currentPage = pages[pages.length - 1];
        const currentPageUrl = `/${currentPage.route}`;
        return currentPageUrl;
    },

    screenBoxShow() {
        this.setData({
            popopShow: true
        })
    },

    addTap() {
        getApp().globalData.detailId = null
        wx.navigateTo({
            url: `/pages/tuoguanxuqiu/update-and-add`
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
            scrollTop: 0,
            duration: 1000,
        });
    },

    deleteBtn(e) {
        wx.showModal({
            title: '提示',
            content: '确认删除？',
            complete: async (res) => {
                if (res.cancel) { }
                if (res.confirm) {
                    const id = e.currentTarget.dataset.id;
                    const res = await deleteData("tuoguanxuqiu", [id])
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
        let goodsListData = [];
        data?.forEach((item) => {
            goodsListData.push(item);
        });
        return goodsListData
    },

    editBtn(e) {
        const id = e.currentTarget.dataset.id;
        getApp().globalData.detailId = id
        wx.navigateTo({
            url: `/pages/tuoguanxuqiu/update-and-add?id=${id}`
        })
    },

    async detailBtn(e) {
        const item = e.currentTarget.dataset.item;
        getApp().globalData.detailId = item?.id
        getApp().globalData.detailList = item
        wx.navigateTo({
            url: `/pages/tuoguanxuqiu/detail`
        })
    },

    async getData() {
        const userId = getApp().globalData.userInfo?.id
        this.setData({
            addAuth: utils.isAuth("tuoguanxuqiu", "新增") || utils.isAuthFront("tuoguanxuqiu", "新增"),
            delAuth: utils.isAuth("tuoguanxuqiu", "删除") || utils.isAuthFront("tuoguanxuqiu", "删除"),
            editAuth: utils.isAuth("tuoguanxuqiu", "修改") || utils.isAuthFront("tuoguanxuqiu", "修改"),
        })

        const obj = {
            page: this.data.pageNum,
            limit: this.data.pageSize,
        }

        if (this.data.searchForm.chongwumingcheng) {
            obj['chongwumingcheng'] = '%' + this.data.searchForm.chongwumingcheng + '%'
        }
        if (this.data.searchForm.xuqiuzhuangtai && this.data.searchForm.xuqiuzhuangtai !== '全部') {
            obj['xuqiuzhuangtai'] = this.data.searchForm.xuqiuzhuangtai
        }

        let resList
        var that = this
        obj['page'] = this.data.pageNum;
        obj['limit'] = this.data.pageSize
        if (this.data.userid) {
            resList = await page("tuoguanxuqiu", obj)
        } else {
            resList = await list("tuoguanxuqiu", obj)
        }

        if (resList.code == 0) {
            let mylist = this.data.questList
            let goodsListData = this.formartData(resList.data.list)
            if (that.data.pageNum == 1) {
                mylist = []
            }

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
    },

    onSearchInput(e) {
        this.setData({
            'searchForm.chongwumingcheng': e.detail.value
        });
    },

    onStatusChange(e) {
        const index = parseInt(e.detail.value);
        this.setData({
            'searchForm.xuqiuzhuangtai': this.data.statusOptions[index]
        });
    },

    onSearch() {
        this.setData({
            pageNum: 1,
            questList: []
        });
        this.getData();
    },

    goDetail(e) {
        const id = e.currentTarget.dataset.id;
        const item = e.currentTarget.dataset.item;
        getApp().globalData.detailId = id;
        getApp().globalData.detailList = item;
        wx.navigateTo({
            url: `/pages/tuoguanxuqiu/detail?id=${id}`
        });
    },

    goAdd() {
        getApp().globalData.detailId = null;
        wx.navigateTo({
            url: '/pages/tuoguanxuqiu/update-and-add'
        });
    },

    formatTime(dateStr) {
        if (!dateStr) return '';
        const date = new Date(dateStr);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    },

    getStatusClass(status) {
        const classMap = {
            '待接单': 'status-pending',
            '已接单': 'status-accepted',
            '已完成': 'status-completed',
            '已取消': 'status-cancelled'
        };
        return classMap[status] || '';
    },

    onHide() {},

    onUnload() {},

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
            this.getData();
        }
    },

    onShareAppMessage() {}
})
