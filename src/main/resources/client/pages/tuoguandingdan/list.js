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
            dingdanbianhao: '',
            dingdanzhuangtai: ''
        },
        statusOptions: ['全部', '待支付', '已支付', '已完成', '已取消']
    },

    async onLoad(options) {
        if (options?.userid) {
            this.setData({
                userid: options.userid
            })
        }
        if (options?.xuqiuId) {
            this.setData({
                'searchForm.xuqiuId': options.xuqiuId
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
        if (this.data.searchForm.dingdanbianhao) {
            searchForm['dingdanbianhao'] = '%' + this.data.searchForm.dingdanbianhao + '%'
        }
        if (this.data.searchForm.dingdanzhuangtai && this.data.searchForm.dingdanzhuangtai !== '全部') {
            searchForm['dingdanzhuangtai'] = this.data.searchForm.dingdanzhuangtai
        }
        if (this.data.searchForm.xuqiuId) {
            searchForm['xuqiuId'] = this.data.searchForm.xuqiuId
        }

        let res = {};
        if (this.data.userid) {
            res = await page(`tuoguandingdan`, searchForm);
        } else {
            res = await list(`tuoguandingdan`, searchForm);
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
            url: `/pages/tuoguandingdan/update-and-add`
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
                    const res = await deleteData("tuoguandingdan", [id])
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
            url: `/pages/tuoguandingdan/update-and-add?id=${id}`
        })
    },

    async detailBtn(e) {
        const item = e.currentTarget.dataset.item;
        getApp().globalData.detailId = item?.id
        getApp().globalData.detailList = item
        wx.navigateTo({
            url: `/pages/tuoguandingdan/detail`
        })
    },

    async getData() {
        const userId = getApp().globalData.userInfo?.id
        this.setData({
            addAuth: utils.isAuth("tuoguandingdan", "新增") || utils.isAuthFront("tuoguandingdan", "新增"),
            delAuth: utils.isAuth("tuoguandingdan", "删除") || utils.isAuthFront("tuoguandingdan", "删除"),
            editAuth: utils.isAuth("tuoguandingdan", "修改") || utils.isAuthFront("tuoguandingdan", "修改"),
        })

        const obj = {
            page: this.data.pageNum,
            limit: this.data.pageSize,
        }

        if (this.data.searchForm.dingdanbianhao) {
            obj['dingdanbianhao'] = '%' + this.data.searchForm.dingdanbianhao + '%'
        }
        if (this.data.searchForm.dingdanzhuangtai && this.data.searchForm.dingdanzhuangtai !== '全部') {
            obj['dingdanzhuangtai'] = this.data.searchForm.dingdanzhuangtai
        }
        if (this.data.searchForm.xuqiuId) {
            obj['xuqiuId'] = this.data.searchForm.xuqiuId
        }

        let resList
        var that = this
        obj['page'] = this.data.pageNum;
        obj['limit'] = this.data.pageSize
        if (this.data.userid) {
            resList = await page("tuoguandingdan", obj)
        } else {
            resList = await list("tuoguandingdan", obj)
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
            'searchForm.dingdanbianhao': e.detail.value
        });
    },

    onStatusChange(e) {
        const index = parseInt(e.detail.value);
        this.setData({
            'searchForm.dingdanzhuangtai': this.data.statusOptions[index]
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
            url: `/pages/tuoguandingdan/detail?id=${id}`
        });
    },

    goAdd() {
        getApp().globalData.detailId = null;
        wx.navigateTo({
            url: '/pages/tuoguandingdan/update-and-add'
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
            '待支付': 'status-pending',
            '已支付': 'status-paid',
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
