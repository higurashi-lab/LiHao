const app = getApp();
const utils = require('../../utils/index.js');
const {
    info,
    detail
} = utils;

Page({
    data: {
        id: '',
        detail: {},
        role: '',
        userId: '',
        baseURL: wx.getStorageSync('baseURL') + '/'
    },

    onLoad(options) {
        if (options.id) {
            this.setData({
                id: options.id,
                role: wx.getStorageSync('role'),
                userId: app.globalData.userInfo?.id || wx.getStorageSync('userid')
            });
        } else if (getApp().globalData.detailId) {
            this.setData({
                id: getApp().globalData.detailId,
                role: wx.getStorageSync('role'),
                userId: app.globalData.userInfo?.id || wx.getStorageSync('userid')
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
            this.getData();
        }
    },

    // 获取报名详情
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
            const res = await info('activityregistration', this.data.id);
            
            wx.hideLoading();
            
            if (res.code === 0) {
                this.setData({
                    detail: res.data
                });
            } else {
                wx.showToast({
                    title: res.msg || '获取详情失败',
                    icon: 'none'
                });
            }
        } catch (error) {
            wx.hideLoading();
            wx.showToast({
                title: '网络请求失败',
                icon: 'none'
            });
        }
    },

    // 复制文本
    copyText(e) {
        const text = e.currentTarget.dataset.text;
        wx.setClipboardData({
            data: text,
            success: () => {
                wx.showToast({
                    title: '复制成功',
                    icon: 'success'
                });
            }
        });
    },

    // 取消报名
    cancelRegistration() {
        if (this.data.detail.status !== 'pending' && this.data.detail.status !== 'approved') {
            wx.showToast({
                title: '当前状态不允许取消',
                icon: 'none'
            });
            return;
        }

        wx.showModal({
            title: '提示',
            content: '确定要取消报名吗？',
            success: (res) => {
                if (res.confirm) {
                    wx.request({
                        url: `${this.data.baseURL}activityregistration/cancel`,
                        method: 'POST',
                        data: {
                            registrationId: this.data.id,
                            userId: this.data.userId
                        },
                        header: {
                            'Token': wx.getStorageSync('token')
                        },
                        success: (res) => {
                            if (res.data.code === 0) {
                                wx.showToast({
                                    title: '取消成功',
                                    icon: 'success'
                                });
                                setTimeout(() => {
                                    wx.navigateBack();
                                }, 1500);
                            } else {
                                wx.showToast({
                                    title: res.data.msg || '取消失败',
                                    icon: 'none'
                                });
                            }
                        }
                    });
                }
            }
        });
    },

    // 审核报名（管理员）
    reviewRegistration(action) {
        if (this.data.role !== '管理员') {
            wx.showToast({
                title: '仅管理员可以审核',
                icon: 'none'
            });
            return;
        }

        wx.showModal({
            title: '提示',
            content: `确定要${action === 'approve' ? '通过' : '拒绝'}该报名吗？`,
            editable: action === 'reject',
            placeholderText: '请输入拒绝原因',
            success: (res) => {
                if (res.confirm) {
                    const reviewRemark = action === 'reject' && res.content 
                        ? res.content 
                        : (action === 'approve' ? '审核通过' : '审核不通过');

                    wx.request({
                        url: `${this.data.baseURL}activityregistration/review`,
                        method: 'POST',
                        data: {
                            registrationId: this.data.id,
                            status: action === 'approve' ? 'approved' : 'rejected',
                            reviewerId: this.data.userId,
                            reviewRemark: reviewRemark
                        },
                        header: {
                            'Token': wx.getStorageSync('token')
                        },
                        success: (res) => {
                            if (res.data.code === 0) {
                                wx.showToast({
                                    title: '审核成功',
                                    icon: 'success'
                                });
                                this.getData();
                            } else {
                                wx.showToast({
                                    title: res.data.msg || '审核失败',
                                    icon: 'none'
                                });
                            }
                        }
                    });
                }
            }
        });
    },

    // 通过
    approveRegistration() {
        this.reviewRegistration('approve');
    },

    // 拒绝
    rejectRegistration() {
        this.reviewRegistration('reject');
    },

    // 查看活动详情
    viewActivity() {
        if (this.data.detail.activityId) {
            wx.navigateTo({
                url: `/pages/activity/detail?id=${this.data.detail.activityId}`
            });
        }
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
            'pending': '待审核',
            'approved': '已通过',
            'rejected': '已拒绝',
            'cancelled': '已取消'
        };
        return statusMap[status] || status;
    }
});
