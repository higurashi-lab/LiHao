const app = getApp();
const {
    info,
    detail
} = require("../../api/index.js")
const utils = require("../../utils/index.js")

Page({
    data: {
        activityId: '',
        activityDetail: {},
        formData: {
            username: '',
            userPhone: '',
            remark: ''
        },
        userId: '',
        baseURL: wx.getStorageSync('baseURL') + '/',
        formattedStartTime: ''
    },

    onLoad(options) {
        // 检查 token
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

        // 获取用户ID
        const userId = this.getUserId();
        
        if (!userId) {
            wx.showToast({
                title: '请先完成登录',
                icon: 'none'
            });
            setTimeout(() => {
                wx.redirectTo({
                    url: '/pages/login/login'
                });
            }, 1500);
            return;
        }

        if (options.activityId) {
            this.setData({
                activityId: options.activityId,
                userId: userId
            });
            this.getActivityDetail();
            this.loadUserInfo();
        } else {
            wx.showToast({
                title: '缺少活动信息',
                icon: 'none'
            });
            setTimeout(() => {
                wx.navigateBack();
            }, 1500);
        }
    },

    // 获取用户ID
    getUserId() {
        // 尝试多种方式获取用户ID
        let userId = '';
        
        // 方式1: 从 globalData 获取
        if (app.globalData.userInfo && app.globalData.userInfo.id) {
            userId = app.globalData.userInfo.id;
        }
        
        // 方式2: 从 storage 获取（可能的键名）
        if (!userId) {
            userId = wx.getStorageSync('userid') || 
                     wx.getStorageSync('userId') || 
                     wx.getStorageSync('id');
        }
        
        // 方式3: 从 userInfo 的其他字段获取
        if (!userId && app.globalData.userInfo) {
            userId = app.globalData.userInfo.userId || 
                     app.globalData.userInfo.userid;
        }

        console.log('获取到的 userId:', userId);
        return userId;
    },

    // 获取活动详情
    async getActivityDetail() {
        try {
            const res = await info('activity', this.data.activityId);
            
            if (res.code === 0) {
                this.setData({
                    activityDetail: res.data,
                    formattedStartTime: this.formatTime(res.data.startTime)
                });
            }
        } catch (error) {
            console.log('获取活动详情失败', error);
        }
    },

    // 加载用户信息
    loadUserInfo() {
        const userInfo = app.globalData.userInfo;
        if (userInfo) {
            // 尝试多种字段名
            const username = userInfo.xingming || 
                           userInfo.username || 
                           userInfo.name || 
                           userInfo.userName || '';
            
            const phone = userInfo.shouji || 
                         userInfo.phone || 
                         userInfo.userPhone || 
                         userInfo.mobile || '';
            
            this.setData({
                'formData.username': username,
                'formData.userPhone': phone
            });
        }
    },

    // 输入姓名
    onUsernameInput(e) {
        this.setData({
            'formData.username': e.detail.value
        });
    },

    // 输入电话
    onPhoneInput(e) {
        this.setData({
            'formData.userPhone': e.detail.value
        });
    },

    // 输入备注
    onRemarkInput(e) {
        this.setData({
            'formData.remark': e.detail.value
        });
    },

    // 验证手机号
    validatePhone(phone) {
        const reg = /^1[3-9]\d{9}$/;
        return reg.test(phone);
    },

    // 表单验证
    validateForm() {
        const { username, userPhone } = this.data.formData;
        
        // 验证 userId
        if (!this.data.userId) {
            wx.showToast({
                title: '用户信息异常，请重新登录',
                icon: 'none'
            });
            setTimeout(() => {
                wx.redirectTo({
                    url: '/pages/login/login'
                });
            }, 1500);
            return false;
        }
        
        if (!username || username.trim() === '') {
            wx.showToast({
                title: '请输入您的姓名',
                icon: 'none'
            });
            return false;
        }
        
        if (!userPhone || userPhone.trim() === '') {
            wx.showToast({
                title: '请输入联系电话',
                icon: 'none'
            });
            return false;
        }
        
        if (!this.validatePhone(userPhone)) {
            wx.showToast({
                title: '请输入正确的手机号',
                icon: 'none'
            });
            return false;
        }
        
        return true;
    },

    // 提交报名
    async submitForm() {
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

        if (!this.validateForm()) {
            return;
        }

        wx.showLoading({ title: '提交中...' });

        // 确保 userId 和 activityId 都是数字
        const userId = parseInt(this.data.userId);
        const activityId = parseInt(this.data.activityId);

        if (!userId || isNaN(userId)) {
            wx.hideLoading();
            wx.showToast({
                title: '用户信息异常，请重新登录',
                icon: 'none'
            });
            setTimeout(() => {
                wx.redirectTo({
                    url: '/pages/login/login'
                });
            }, 1500);
            return;
        }

        const data = {
            activityId: activityId,
            userId: userId,  // 确保是数字类型
            username: this.data.formData.username.trim(),
            userPhone: this.data.formData.userPhone.trim(),
            remark: this.data.formData.remark.trim(),
            status: 'pending'
        };

        console.log('提交的数据:', data);

        try {
            const res = await new Promise((resolve, reject) => {
                wx.request({
                    url: `${wx.getStorageSync('baseURL')}/activityregistration/register`,
                    method: 'POST',
                    data: data,
                    header: {
                        'Token': token,
                        'Content-Type': 'application/json'
                    },
                    success: (res) => resolve(res),
                    fail: (err) => reject(err)
                });
            });

            wx.hideLoading();

            if (res.data.code === 0) {
                wx.showToast({
                    title: '报名成功，请等待审核',
                    icon: 'success',
                    duration: 2000
                });
                setTimeout(() => {
                    wx.navigateBack();
                }, 2000);
            } else {
                wx.showToast({
                    title: res.data.msg || '报名失败',
                    icon: 'none',
                    duration: 2000
                });
            }
        } catch (error) {
            wx.hideLoading();
            console.error('提交失败:', error);
            wx.showToast({
                title: '网络请求失败',
                icon: 'none'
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
    }
});