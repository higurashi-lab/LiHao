const {
    deleteData,
    info,
    update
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
        formattedZhifushijian: '',
        formattedJiedanshijian: '',
        formattedWanchengshijian: '',
        canPay: false,
        canComplete: false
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
            const res = await info('tuoguandingdan', this.data.id);
            
            wx.hideLoading();
            
            if (res.code === 0) {
                const detail = res.data;
                
                this.setData({
                    detail: detail,
                    formattedKaishishijian: this.formatTime(detail.kaishishijian),
                    formattedJieshushijian: this.formatTime(detail.jieshushijian),
                    formattedZhifushijian: this.formatTime(detail.zhifushijian),
                    formattedJiedanshijian: this.formatTime(detail.jiedanshijian),
                    formattedWanchengshijian: this.formatTime(detail.wanchengshijian),
                    canPay: detail.dingdanzhuangtai === '待支付' && detail.zhifuzhuangtai === '未支付',
                    canComplete: detail.dingdanzhuangtai === '已支付' && this.data.role === '管理员'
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

    // 支付订单
    async payOrder() {
        if (!this.data.canPay) {
            wx.showToast({
                title: '订单状态不允许支付',
                icon: 'none'
            });
            return;
        }

        wx.showModal({
            title: '确认支付',
            content: `确定支付 ¥${this.data.detail.shifufeiyong} 吗？`,
            success: async (res) => {
                if (res.confirm) {
                    try {
                        const updateData = {
                            id: this.data.id,
                            zhifuzhuangtai: '已支付',
                            dingdanzhuangtai: '已支付'
                        };
                        
                        const result = await update('tuoguandingdan', updateData);
                        
                        if (result.code === 0) {
                            wx.showToast({
                                title: '支付成功',
                                icon: 'success'
                            });
                            setTimeout(() => {
                                this.getData();
                            }, 1500);
                        } else {
                            wx.showToast({
                                title: result.msg || '支付失败',
                                icon: 'none'
                            });
                        }
                    } catch (error) {
                        wx.showToast({
                            title: '支付失败',
                            icon: 'none'
                        });
                    }
                }
            }
        });
    },

    // 完成订单（管理员）
    async completeOrder() {
        if (this.data.role !== '管理员') {
            wx.showToast({
                title: '仅管理员可以操作',
                icon: 'none'
            });
            return;
        }

        wx.showModal({
            title: '确认完成',
            content: '确定要完成这个托管订单吗？',
            success: async (res) => {
                if (res.confirm) {
                    try {
                        const updateData = {
                            id: this.data.id,
                            dingdanzhuangtai: '已完成'
                        };
                        
                        const result = await update('tuoguandingdan', updateData);
                        
                        if (result.code === 0) {
                            wx.showToast({
                                title: '订单已完成',
                                icon: 'success'
                            });
                            setTimeout(() => {
                                this.getData();
                            }, 1500);
                        } else {
                            wx.showToast({
                                title: result.msg || '操作失败',
                                icon: 'none'
                            });
                        }
                    } catch (error) {
                        wx.showToast({
                            title: '操作失败',
                            icon: 'none'
                        });
                    }
                }
            }
        });
    },

    // 编辑订单
    editDingdan() {
        if (this.data.role !== '管理员') {
            wx.showToast({
                title: '仅管理员可以编辑',
                icon: 'none'
            });
            return;
        }

        getApp().globalData.detailId = this.data.id;
        wx.navigateTo({
            url: `/pages/tuoguandingdan/update-and-add?id=${this.data.id}`
        });
    },

    // 删除订单
    async deleteDingdan() {
        if (this.data.role !== '管理员') {
            wx.showToast({
                title: '仅管理员可以删除',
                icon: 'none'
            });
            return;
        }

        wx.showModal({
            title: '提示',
            content: '确定要删除该托管订单吗？',
            success: async (res) => {
                if (res.confirm) {
                    try {
                        const result = await deleteData('tuoguandingdan', [this.data.id]);
                        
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
