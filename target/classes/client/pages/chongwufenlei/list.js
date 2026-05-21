const {
    deleteData,
    page,
    list,
    option,
} = require("../../api/index.js")  // 修复：从 api 导入，不是 utils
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

        searchForm: {
            title: '',
            status: ''
        },
        statusOptions: [
            { label: '全部', value: '' },
            { label: '即将开始', value: 'upcoming' },
            { label: '进行中', value: 'ongoing' },
            { label: '已结束', value: 'ended' },
            { label: '已取消', value: 'cancelled' }
        ],
        currentStatus: 0,

        showToTopButton: true,
        goodsListData: [],
        allData: [],
        name: '',
        addAuth: '',
        delAuth: '',
        editAuth: '',
        userid: '',
        baseURL: wx.getStorageSync('baseURL') + '/',
        loading: false,
        hasMore: true
    },

    /**
     * 生命周期函数--监听页面加载
     */
    async onLoad(options) {
        if (options?.userid) {
            this.setData({
                userid: options.userid
            });
        }

        if (getApp().globalData.name != null) {
            this.setData({
                name: getApp().globalData.name
            });
            getApp().globalData.name = null;
            this.searhandler();
        } else {
            this.getData();
        }
    },

    /**
     * 生命周期函数--监听页面显示
     */
    onShow() {
        // 检查 token
        let token = wx.getStorageSync('token');
        if (!token) {
            wx.showToast({
                title: '请先登录',
                icon: 'none'
            });
            setTimeout(() => {
                wx.navigateTo({
                    url: '/pages/login/login'
                });
            }, 1500);
            return;
        }

        if (getApp().globalData.name == null) {
            this.setData({
                name: null
            });
            this.getData();
        }

        if (getApp().globalData.name) {
            this.setData({
                name: getApp().globalData.name
            });
            getApp().globalData.name = null;
            this.searhandler();
        }
    },

    /**
     * 获取活动列表
     */
    async getData() {
        // 检查 token
        let token = wx.getStorageSync('token');
        if (!token) {
            wx.showToast({
                title: '请先登录',
                icon: 'none'
            });
            setTimeout(() => {
                wx.navigateTo({
                    url: '/pages/login/login'
                });
            }, 1500);
            return;
        }

        // 显示加载状态
        this.setData({
            loading: true
        });

        const userId = getApp().globalData.userInfo?.id;

        // 设置权限
        this.setData({
            addAuth: utils.isAuth ? (utils.isAuth('activity', '新增') || utils.isAuthFront('activity', '新增')) : true,
            delAuth: utils.isAuth ? (utils.isAuth('activity', '删除') || utils.isAuthFront('activity', '删除')) : true,
            editAuth: utils.isAuth ? (utils.isAuth('activity', '修改') || utils.isAuthFront('activity', '修改')) : true,
        });

        const obj = {
            page: this.data.pageNum,
            limit: this.data.pageSize,
        };

        // 添加搜索条件
        if (this.data.searchForm.title) {
            obj['title'] = '%' + this.data.searchForm.title + '%';
        }
        if (this.data.searchForm.status) {
            obj['status'] = this.data.searchForm.status;
        }

        let resList;
        var that = this;

        try {
            // 根据 userid 决定使用 page 还是 list
            if (this.data.userid) {
                resList = await page("activity", obj);
            } else {
                resList = await list("activity", obj);
            }

            if (resList.code == 0) {
                let mylist = this.data.questList;
                let goodsListData = this.formartData(resList.data.list);

                if (that.data.pageNum == 1) {
                    mylist = [];
                }

                // 新旧数据合并
                mylist = Object.assign(mylist, goodsListData);

                // 判断是否还有更多数据
                if (mylist.length < resList.data.total) {
                    that.setData({
                        pageNum: that.data.pageNum + 1,
                        flag: true,
                        hasMore: true
                    });
                } else {
                    that.setData({
                        flag: false,
                        hasMore: false
                    });
                }

                that.setData({
                    goodsListData: mylist,
                    questList: mylist,
                    total: resList.data.total,
                    allData: mylist,
                    loading: false
                });
            } else {
                wx.showToast({
                    title: resList.msg || '获取数据失败',
                    icon: 'none'
                });
                that.setData({
                    loading: false
                });
            }
        } catch (error) {
            console.error('获取活动列表失败：', error);
            wx.showToast({
                title: '获取数据失败',
                icon: 'none'
            });
            that.setData({
                loading: false
            });
        }
    },

    /**
     * 格式化数据
     */
    formartData(data) {
        let goodsListData = [];

        data?.forEach((item) => {
            // 处理封面图片，只取第一张
            if (item.coverImage) {
                item.coverImage = item.coverImage.split(',')[0];
            }
            goodsListData.push(item);
        });

        return goodsListData;
    },

    /**
     * 搜索标题输入
     */
    onSearchInput(e) {
        this.setData({
            'searchForm.title': e.detail.value
        });
    },

    /**
     * 搜索
     */
    onSearch() {
        this.setData({
            pageNum: 1,
            questList: [],
            goodsListData: []
        });
        this.getData();
    },

    /**
     * 本地搜索处理
     */
    async searhandler() {
        let token = wx.getStorageSync('token');
        if (!token) {
            return;
        }

        let targetName = 'title';
        const allData = this.data.allData;
        let goodsListData;

        if (this.data.name == '') {
            goodsListData = allData;
        } else {
            goodsListData = allData.filter(item => item[targetName] && item[targetName].includes(this.data.name));
        }

        this.setData({
            goodsListData
        });
    },

    /**
     * 切换状态
     */
    onStatusChange(e) {
        const index = e.currentTarget.dataset.index;
        const status = this.data.statusOptions[index].value;

        this.setData({
            currentStatus: index,
            'searchForm.status': status,
            pageNum: 1,
            questList: [],
            goodsListData: []
        });
        this.getData();
    },

    /**
     * 查看详情
     */
    goDetail(e) {
        const id = e.currentTarget.dataset.id;
        const item = e.currentTarget.dataset.item;

        getApp().globalData.detailId = id;
        getApp().globalData.detailList = item;

        wx.navigateTo({
            url: `/pages/activity/detail?id=${id}`
        });
    },

    /**
     * 添加活动（管理员）
     */
    goAdd() {
        // 检查权限
        const role = wx.getStorageSync('role');
        if (role !== '管理员') {
            wx.showToast({
                title: '仅管理员可以添加活动',
                icon: 'none'
            });
            return;
        }

        getApp().globalData.detailId = null;
        wx.navigateTo({
            url: '/pages/activity/update-and-add'
        });
    },

    /**
     * 编辑活动
     */
    editBtn(e) {
        const id = e.currentTarget.dataset.id;
        getApp().globalData.detailId = id;

        wx.navigateTo({
            url: `/pages/activity/update-and-add?id=${id}`
        });
    },

    /**
     * 删除活动
     */
    deleteBtn(e) {
        wx.showModal({
            title: '提示',
            content: '确认删除该活动吗？',
            complete: async (res) => {
                if (res.cancel) { }
                if (res.confirm) {
                    const id = e.currentTarget.dataset.id;
                    const result = await deleteData('activity', [id]);

                    if (result.code == 0) {
                        wx.showToast({
                            title: '删除成功',
                            icon: 'success'
                        });
                        this.setData({
                            pageNum: 1,
                            questList: [],
                            goodsListData: []
                        });
                        this.getData();
                    } else {
                        wx.showToast({
                            title: result.msg || '删除失败',
                            icon: 'none'
                        });
                    }
                }
            }
        });
    },

    /**
     * 下拉刷新
     */
    onPullDownRefresh() {
        this.setData({
            pageNum: 1,
            questList: [],
            goodsListData: []
        });
        this.getData();
        setTimeout(() => {
            wx.stopPullDownRefresh();
        }, 1000);
    },

    /**
     * 上拉加载更多
     */
    onReachBottom() {
        if (this.data.flag && !this.data.loading) {
            this.setData({
                flag: false
            });
            this.getData();
        }
    },

    /**
     * 返回顶部
     */
    backToTop() {
        wx.pageScrollTo({
            scrollTop: 0,
            duration: 300
        });
    },

    /**
     * 页面滚动
     */
    onPageScroll(e) {
        if (e.scrollTop >= 225) {
            this.setData({
                showToTopButton: true
            });
        }
    },

    /**
     * 格式化时间
     */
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

    /**
     * 获取状态文本
     */
    getStatusText(status) {
        const statusMap = {
            'upcoming': '即将开始',
            'ongoing': '进行中',
            'ended': '已结束',
            'cancelled': '已取消'
        };
        return statusMap[status] || status;
    },

    /**
     * 获取状态样式
     */
    getStatusClass(status) {
        const classMap = {
            'upcoming': 'status-upcoming',
            'ongoing': 'status-ongoing',
            'ended': 'status-ended',
            'cancelled': 'status-cancelled'
        };
        return classMap[status] || '';
    },

    /**
     * 生命周期函数--监听页面隐藏
     */
    onHide() { },

    /**
     * 生命周期函数--监听页面卸载
     */
    onUnload() { },

    /**
     * 用户点击右上角分享
     */
    onShareAppMessage() { }
});