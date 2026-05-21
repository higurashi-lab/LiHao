const {
    deleteData,
    info,
    detail
} = require("../../api/index.js")
const utils = require("../../utils/index.js")

Page({
    data: {
        id: '',
        detail: {},
        statistics: {},
        isRegistered: false,
        canRegister: true,
        baseURL: wx.getStorageSync('baseURL') + '/',
        userId: '',
        role: '',
        registrationId: null,
        
        // 格式化后的数据
        formattedStartTime: '',
        formattedEndTime: '',
        statusText: '',
        statusClass: ''
    },

    onLoad(options) {
        const userId = getApp().globalData.userInfo?.id || wx.getStorageSync('userid');
        const role = wx.getStorageSync('role');
        
        if (options.id) {
            this.setData({
                id: options.id,
                userId: userId,
                role: role
            });
        } else if (getApp().globalData.detailId) {
            this.setData({
                id: getApp().globalData.detailId,
                userId: userId,
                role: role
            });
        }
        
        this.getData();
    },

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

        if (this.data.id) {
            this.checkRegistration();
        }
    },

    // 获取活动详情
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

        wx.showLoading({ title: '加载中...' });
        
        try {
            const res = await info('activity', this.data.id);
            
            wx.hideLoading();
            
            if (res.code === 0) {
                const detail = res.data;
                
                // 格式化数据
                this.setData({
                    detail: detail,
                    formattedStartTime: this.formatTime(detail.startTime),
                    formattedEndTime: this.formatTime(detail.endTime),
                    statusText: this.getStatusText(detail.status),
                    statusClass: 'status-' + detail.status
                });
                
                this.checkCanRegister();
                this.getStatistics();
            } else {
                wx.showToast({
                    title: res.msg || '获取详情失败',
                    icon: 'none'
                });
            }
        } catch (error) {
            wx.hideLoading();
            console.error('获取详情失败：', error);
            wx.showToast({
                title: '网络请求失败',
                icon: 'none'
            });
        }
    },

    // 获取活动统计信息
    async getStatistics() {
        try {
            wx.request({
                url: `${wx.getStorageSync('baseURL')}/activity/statistics/${this.data.id}`,
                method: 'GET',
                header: {
                    'Token': wx.getStorageSync('token')
                },
                success: (res) => {
                    if (res.data.code === 0) {
                        this.setData({
                            statistics: res.data.data || {}
                        });
                        this.checkCanRegister();
                    }
                },
                fail: (error) => {
                    console.log('获取统计信息失败', error);
                }
            });
        } catch (error) {
            console.log('获取统计信息失败', error);
        }
    },

    // 检查用户是否已报名
    async checkRegistration() {
        if (!this.data.userId) return;

        try {
            wx.request({
                url: `${wx.getStorageSync('baseURL')}/activityregistration/check`,
                method: 'GET',
                data: {
                    activityId: this.data.id,
                    userId: this.data.userId
                },
                header: {
                    'Token': wx.getStorageSync('token')
                },
                success: (res) => {
                    if (res.data.code === 0) {
                        this.setData({
                            isRegistered: res.data.data || false
                        });
                    }
                },
                fail: (error) => {
                    console.log('检查报名状态失败', error);
                }
            });
        } catch (error) {
            console.log('检查报名状态失败', error);
        }
    },

    // 检查是否可以报名
    checkCanRegister() {
        const detail = this.data.detail;
        let canRegister = true;
        
        // 检查活动状态
        if (detail.status !== 'upcoming' && detail.status !== 'ongoing') {
            canRegister = false;
        }
        
        // 检查人数限制
        if (detail.maxParticipants > 0) {
            const registered = this.data.statistics.registeredCount || 0;
            if (registered >= detail.maxParticipants) {
                canRegister = false;
            }
        }

        this.setData({ canRegister });
    },

    // 报名活动
    registerActivity() {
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

        if (this.data.isRegistered) {
            wx.showToast({
                title: '您已报名该活动',
                icon: 'none'
            });
            return;
        }

        if (!this.data.canRegister) {
            wx.showToast({
                title: '该活动暂不可报名',
                icon: 'none'
            });
            return;
        }

        // 跳转到报名页面
        wx.navigateTo({
            url: `/pages/activityregistration/update-and-add?activityId=${this.data.id}`
        });
    },

    // 查看我的报名
    viewMyRegistration() {
        wx.navigateTo({
            url: `/pages/activityregistration/list?activityId=${this.data.id}&userId=${this.data.userId}`
        });
    },

    // 编辑活动（管理员）
    editActivity() {
        if (this.data.role !== '管理员') {
            wx.showToast({
                title: '仅管理员可以编辑',
                icon: 'none'
            });
            return;
        }

        getApp().globalData.detailId = this.data.id;
        wx.navigateTo({
            url: `/pages/activity/update-and-add?id=${this.data.id}`
        });
    },

    // 删除活动（管理员）
    async deleteActivity() {
        if (this.data.role !== '管理员') {
            wx.showToast({
                title: '仅管理员可以删除',
                icon: 'none'
            });
            return;
        }

        wx.showModal({
            title: '提示',
            content: '确定要删除该活动吗？',
            success: async (res) => {
                if (res.confirm) {
                    try {
                        const result = await deleteData('activity', [this.data.id]);
                        
                        if (result.code === 0) {
                            wx.showToast({
                                title: '删除成功',
                                icon: 'success'
                            });
                            setTimeout(() => {
                                wx.navigateBack();
                            }, 1500);
                        } else {
                            wx.showToast({
                                title: result.msg || '删除失败',
                                icon: 'none'
                            });
                        }
                    } catch (error) {
                        wx.showToast({
                            title: '删除失败',
                            icon: 'none'
                        });
                    }
                }
            }
        });
    },

    // 查看报名列表（管理员）
    viewRegistrations() {
        if (this.data.role !== '管理员') {
            wx.showToast({
                title: '仅管理员可以查看',
                icon: 'none'
            });
            return;
        }

        wx.navigateTo({
            url: `/pages/activityregistration/list?activityId=${this.data.id}`
        });
    },

    // 预览图片
    previewImage() {
        if (!this.data.detail.coverImage) return;
        
        const images = this.data.detail.coverImage.split(',');
        const urls = images.map(img => this.data.baseURL + img);
        
        wx.previewImage({
            urls: urls,
            current: urls[0]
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

    // 返回上一页
    goBack() {
        wx.navigateBack();
    }
});