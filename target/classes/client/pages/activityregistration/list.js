const {
    page,
    list,
    deleteData
} = require("../../api/index.js")
const utils = require("../../utils/index.js")

Page({
    data: {
        registrationList: [],
        pageNum: 1,
        pageSize: 10,
        total: 0,
        flag: true,
        
        userId: '',
        baseURL: wx.getStorageSync('baseURL') + '/',
        
        // 搜索
        searchKeyword: '',
        showSearch: false
    },

    onLoad(options) {
        // 获取用户ID - 使用与个人中心相同的方式
        const userId = this.getUserId();
        
        console.log('获取到的用户ID:', userId);
        
        if (!userId) {
            wx.showToast({
                title: '请先登录',
                icon: 'none'
            });
            setTimeout(() => {
                wx.redirectTo({
                    url: '/pages/login/login'
                });
            }, 1500);
            return;
        }

        this.setData({
            userId: userId
        });

        // 如果从URL传入了筛选条件
        if (options.activityId) {
            this.setData({
                activityId: options.activityId
            });
        }
        
        this.getData();
    },

    onShow() {
        // 检查登录状态
        let token = wx.getStorageSync('token');
        if (!token) {
            wx.showToast({
                title: '请先登录',
                icon: 'none'
            });
            setTimeout(() => {
                wx.redirectTo({
                    url: '/pages/login/login'
                });
            }, 1500);
            return;
        }

        // 刷新数据
        if (this.data.userId) {
            this.setData({
                pageNum: 1,
                registrationList: []
            });
            this.getData();
        }
    },

    // 获取用户ID - 使用与个人中心相同的方式
    getUserId() {
        let userId = '';
        const app = getApp();
        
        // 优先从 globalData 获取
        if (app.globalData.userInfo && app.globalData.userInfo.id) {
            userId = app.globalData.userInfo.id;
            console.log('从 globalData.userInfo.id 获取:', userId);
        }
        
        // 从 storage 获取
        if (!userId) {
            userId = wx.getStorageSync('userid') || 
                     wx.getStorageSync('userId') || 
                     wx.getStorageSync('id');
            console.log('从 storage 获取:', userId);
        }
        
        // 从 userInfo 的其他字段获取
        if (!userId && app.globalData.userInfo) {
            userId = app.globalData.userInfo.userId || 
                     app.globalData.userInfo.userid;
            console.log('从 globalData.userInfo 其他字段获取:', userId);
        }

        return userId;
    },

    // 获取报名列表 - 只获取当前用户的报名
    async getData() {
        if (!this.data.userId) {
            console.error('用户ID为空，无法获取数据');
            return;
        }

        wx.showLoading({ title: '加载中...' });

        try {
            const params = {
                page: this.data.pageNum,
                limit: this.data.pageSize,
                userId: this.data.userId  // 尝试传给后端
            };

            console.log('请求参数:', params);
            console.log('当前用户ID:', this.data.userId);

            // 添加活动ID筛选
            if (this.data.activityId) {
                params.activityId = this.data.activityId;
            }

            // 添加搜索关键词
            if (this.data.searchKeyword) {
                params.activityTitle = '%' + this.data.searchKeyword + '%';
            }

            // 使用带关联信息的列表接口
            const res = await new Promise((resolve, reject) => {
                wx.request({
                    url: `${wx.getStorageSync('baseURL')}/activityregistration/lists`,
                    method: 'GET',
                    data: params,
                    header: {
                        'Token': wx.getStorageSync('token')
                    },
                    success: (res) => {
                        console.log('接口返回原始数据:', res);
                        resolve(res);
                    },
                    fail: (err) => {
                        console.error('请求失败:', err);
                        reject(err);
                    }
                });
            });

            wx.hideLoading();

            if (res.data.code === 0) {
                let registrationList = this.data.registrationList;

                // 【关键】先在前端过滤，只保留当前用户的数据
                const allData = res.data.data || [];
                console.log('后端返回总数据量:', allData.length);
                
                // 前端强制过滤：只保留 userId 匹配的数据
                const filteredData = allData.filter(item => {
                    // 转换为数字进行比较，避免类型不匹配
                    const itemUserId = parseInt(item.userId);
                    const currentUserId = parseInt(this.data.userId);
                    
                    console.log('数据userId:', itemUserId, '当前userId:', currentUserId, '是否匹配:', itemUserId === currentUserId);
                    
                    return itemUserId === currentUserId;
                });
                
                console.log('过滤后数据量:', filteredData.length);

                // 处理过滤后的数据
                const newList = this.formatData(filteredData);
                console.log('格式化后的数据:', newList);

                if (this.data.pageNum === 1) {
                    registrationList = newList;
                } else {
                    registrationList = registrationList.concat(newList);
                }

                // 检查是否还有更多数据
                const hasMore = newList.length >= this.data.pageSize;

                this.setData({
                    registrationList: registrationList,
                    total: newList.length,
                    flag: hasMore
                });

                console.log('最终列表数据:', this.data.registrationList);
                
                // 如果过滤后没有数据，提示用户
                if (newList.length === 0 && allData.length > 0) {
                    console.warn('后端返回了数据，但过滤后为空，可能用户ID不匹配');
                }
            } else {
                wx.showToast({
                    title: res.data.msg || '获取数据失败',
                    icon: 'none'
                });
            }
        } catch (error) {
            wx.hideLoading();
            console.error('获取报名列表失败：', error);
            wx.showToast({
                title: '网络请求失败',
                icon: 'none'
            });
        }
    },

    // 格式化数据
    formatData(data) {
        if (!data || !Array.isArray(data)) return [];

        return data.map(item => {
            // 处理封面图片
            if (item.coverImage) {
                item.coverImage = item.coverImage.split(',')[0];
            } else if (item.activityCoverImage) {
                // 有时候字段名可能不同
                item.coverImage = item.activityCoverImage.split(',')[0];
            }

            // 格式化时间
            item.formattedRegistrationTime = this.formatTime(item.registrationTime);
            item.formattedReviewTime = this.formatTime(item.reviewTime);
            item.formattedStartTime = this.formatTime(item.startTime || item.activityStartTime);
            
            // 状态文本和样式
            item.statusText = this.getStatusText(item.status);
            item.statusClass = this.getStatusClass(item.status);

            // 活动状态
            item.activityStatusText = this.getActivityStatusText(item.activityStatus);
            item.activityStatusClass = this.getActivityStatusClass(item.activityStatus);

            return item;
        });
    },

    // 搜索输入
    onSearchInput(e) {
        this.setData({
            searchKeyword: e.detail.value
        });
    },

    // 执行搜索
    onSearch() {
        this.setData({
            pageNum: 1,
            registrationList: []
        });
        this.getData();
    },

    // 切换搜索框显示
    toggleSearch() {
        this.setData({
            showSearch: !this.data.showSearch
        });
    },

    // 查看活动详情
    viewActivity(e) {
        const activityId = e.currentTarget.dataset.activityid;
        
        if (!activityId) return;

        wx.navigateTo({
            url: `/pages/activity/detail?id=${activityId}`
        });
    },

    // 取消报名
    cancelRegistration(e) {
        const item = e.currentTarget.dataset.item;
        
        // 只有待审核状态可以取消
        if (item.status !== 'pending') {
            wx.showToast({
                title: '当前状态不可取消',
                icon: 'none'
            });
            return;
        }

        wx.showModal({
            title: '确认取消',
            content: '确定要取消报名吗？',
            success: async (res) => {
                if (res.confirm) {
                    wx.showLoading({ title: '处理中...' });

                    try {
                        const result = await new Promise((resolve, reject) => {
                            wx.request({
                                url: `${wx.getStorageSync('baseURL')}/activityregistration/cancel`,
                                method: 'POST',
                                data: {
                                    registrationId: item.id,
                                    userId: this.data.userId
                                },
                                header: {
                                    'Token': wx.getStorageSync('token'),
                                    'Content-Type': 'application/x-www-form-urlencoded'
                                },
                                success: (res) => resolve(res),
                                fail: (err) => reject(err)
                            });
                        });

                        wx.hideLoading();

                        if (result.data.code === 0) {
                            wx.showToast({
                                title: '取消成功',
                                icon: 'success'
                            });
                            
                            // 刷新列表
                            this.setData({
                                pageNum: 1,
                                registrationList: []
                            });
                            this.getData();
                        } else {
                            wx.showToast({
                                title: result.data.msg || '取消失败',
                                icon: 'none'
                            });
                        }
                    } catch (error) {
                        wx.hideLoading();
                        console.error('取消报名失败：', error);
                        wx.showToast({
                            title: '网络请求失败',
                            icon: 'none'
                        });
                    }
                }
            }
        });
    },

    // 去报名活动
    goHome() {
        wx.switchTab({
            url: '/pages/index/index'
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

    // 获取报名状态文本
    getStatusText(status) {
        const statusMap = {
            'pending': '待审核',
            'approved': '已通过',
            'rejected': '已拒绝',
            'cancelled': '已取消'
        };
        return statusMap[status] || status;
    },

    // 获取报名状态样式
    getStatusClass(status) {
        return 'status-' + status;
    },

    // 获取活动状态文本
    getActivityStatusText(status) {
        const statusMap = {
            'upcoming': '即将开始',
            'ongoing': '进行中',
            'ended': '已结束',
            'cancelled': '已取消'
        };
        return statusMap[status] || '';
    },

    // 获取活动状态样式
    getActivityStatusClass(status) {
        return 'activity-status-' + status;
    },

    // 下拉刷新
    onPullDownRefresh() {
        this.setData({
            pageNum: 1,
            registrationList: []
        });
        this.getData();
        setTimeout(() => {
            wx.stopPullDownRefresh();
        }, 1000);
    },

    // 上拉加载更多
    onReachBottom() {
        if (this.data.flag) {
            this.setData({
                flag: false,
                pageNum: this.data.pageNum + 1
            });
            this.getData();
        }
    }
});