const {
    deleteData,
    info,
    add
} = require("../../api/index.js")
const utils = require("../../utils/index.js")

Page({
    data: {
        id: '',
        detail: {},
        baseURL: wx.getStorageSync('baseURL') + '/',
        userId: '',
        role: '',
        formattedKaishishijian: '',
        formattedJieshushijian: '',
        canAccept: false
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

    async getData() {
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
            const res = await info('tuoguanxuqiu', this.data.id);
            
            wx.hideLoading();
            
            if (res.code === 0) {
                const detail = res.data;
                
                this.setData({
                    detail: detail,
                    formattedKaishishijian: this.formatTime(detail.kaishishijian),
                    formattedJieshushijian: this.formatTime(detail.jieshushijian),
                    canAccept: detail.xuqiuzhuangtai === '待接单' && this.data.role === '管理员'
                });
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

    // 接单（管理员）
    acceptOrder() {
        if (this.data.role !== '管理员') {
            wx.showToast({
                title: '仅管理员可以接单',
                icon: 'none'
            });
            return;
        }

        if (this.data.detail.xuqiuzhuangtai !== '待接单') {
            wx.showToast({
                title: '该需求已被接单',
                icon: 'none'
            });
            return;
        }

        wx.showModal({
            title: '确认接单',
            content: '确定要接受这个托管需求吗？',
            success: async (res) => {
                if (res.confirm) {
                    // 跳转到创建订单页面
                    wx.navigateTo({
                        url: `/pages/tuoguandingdan/update-and-add?xuqiuId=${this.data.id}`
                    });
                }
            }
        });
    },

    // 编辑需求
    editXuqiu() {
        const userId = getApp().globalData.userInfo?.id;
        if (this.data.detail.yonghuId !== userId && this.data.role !== '管理员') {
            wx.showToast({
                title: '无权编辑他人的需求',
                icon: 'none'
            });
            return;
        }

        getApp().globalData.detailId = this.data.id;
        wx.navigateTo({
            url: `/pages/tuoguanxuqiu/update-and-add?id=${this.data.id}`
        });
    },

    // 删除需求
    async deleteXuqiu() {
        const userId = getApp().globalData.userInfo?.id;
        if (this.data.detail.yonghuId !== userId && this.data.role !== '管理员') {
            wx.showToast({
                title: '无权删除他人的需求',
                icon: 'none'
            });
            return;
        }

        wx.showModal({
            title: '提示',
            content: '确定要删除该托管需求吗？',
            success: async (res) => {
                if (res.confirm) {
                    try {
                        const result = await deleteData('tuoguanxuqiu', [this.data.id]);
                        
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

    // 查看订单
    viewOrder() {
        wx.navigateTo({
            url: `/pages/tuoguandingdan/list?xuqiuId=${this.data.id}`
        });
    },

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

    goBack() {
        wx.navigateBack();
    }
});
