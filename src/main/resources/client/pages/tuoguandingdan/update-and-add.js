const app = getApp();
const utils = require('../../utils/index.js');
const {
    add,
    update,
    info,
    list
} = require("../../api/index.js");

Page({
    data: {
        id: '',
        isEdit: false,
        xuqiuId: '',
        formData: {
            xuqiuId: '',
            xuqiubianhao: '',
            chongwumingcheng: '',
            tuoguanleixing: '',
            tuoguantianshu: 0,
            kaishishijian: '',
            jieshushijian: '',
            shifufeiyong: 0,
            dingdanzhuangtai: '待支付',
            zhifuzhuangtai: '未支付',
            yonghuxingming: '',
            lianxidianhua: '',
            beizhu: ''
        },
        xuqiuList: [],
        selectedXuqiuIndex: 0,
        baseURL: wx.getStorageSync('baseURL') + '/'
    },

    onLoad(options) {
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

        const role = wx.getStorageSync('role');
        if (role !== '管理员') {
            wx.showToast({
                title: '仅管理员可以操作',
                icon: 'none'
            });
            setTimeout(() => {
                wx.navigateBack();
            }, 1500);
            return;
        }

        // 如果从需求页面跳转过来，带有xuqiuId
        if (options.xuqiuId) {
            this.setData({
                xuqiuId: options.xuqiuId
            });
            this.loadXuqiuDetail(options.xuqiuId);
        } else {
            this.loadXuqiuList();
        }

        if (options.id) {
            this.setData({
                id: options.id,
                isEdit: true
            });
            this.getDetail();
        } else if (getApp().globalData.detailId) {
            this.setData({
                id: getApp().globalData.detailId,
                isEdit: true
            });
            this.getDetail();
        }
    },

    // 加载需求列表
    async loadXuqiuList() {
        try {
            const params = {
                page: 1,
                limit: 100,
                xuqiuzhuangtai: '待接单'
            };

            const res = await list('tuoguanxuqiu', params);
            if (res.code === 0 && res.data.list) {
                this.setData({
                    xuqiuList: res.data.list
                });
            }
        } catch (error) {
            console.error('加载需求列表失败', error);
        }
    },

    // 加载需求详情
    async loadXuqiuDetail(xuqiuId) {
        try {
            const res = await info('tuoguanxuqiu', xuqiuId);
            if (res.code === 0) {
                const xuqiu = res.data;
                this.setData({
                    'formData.xuqiuId': xuqiu.id,
                    'formData.xuqiubianhao': xuqiu.xuqiubianhao,
                    'formData.chongwumingcheng': xuqiu.chongwumingcheng,
                    'formData.tuoguanleixing': xuqiu.tuoguanleixing,
                    'formData.tuoguantianshu': xuqiu.tuoguantianshu,
                    'formData.kaishishijian': this.formatDateTimeForPicker(xuqiu.kaishishijian),
                    'formData.jieshushijian': this.formatDateTimeForPicker(xuqiu.jieshushijian),
                    'formData.shifufeiyong': xuqiu.yujiafeiyong,
                    'formData.yonghuxingming': xuqiu.yonghuxingming,
                    'formData.lianxidianhua': xuqiu.lianxidianhua
                });
            }
        } catch (error) {
            console.error('加载需求详情失败', error);
        }
    },

    async getDetail() {
        wx.showLoading({ title: '加载中...' });
        
        try {
            const res = await info('tuoguandingdan', this.data.id);
            
            wx.hideLoading();
            
            if (res.code === 0) {
                const detail = res.data;
                this.setData({
                    formData: {
                        xuqiuId: detail.xuqiuId || '',
                        xuqiubianhao: detail.xuqiubianhao || '',
                        chongwumingcheng: detail.chongwumingcheng || '',
                        tuoguanleixing: detail.tuoguanleixing || '',
                        tuoguantianshu: detail.tuoguantianshu || 0,
                        kaishishijian: this.formatDateTimeForPicker(detail.kaishishijian),
                        jieshushijian: this.formatDateTimeForPicker(detail.jieshushijian),
                        shifufeiyong: detail.shifufeiyong || 0,
                        dingdanzhuangtai: detail.dingdanzhuangtai || '待支付',
                        zhifuzhuangtai: detail.zhifuzhuangtai || '未支付',
                        yonghuxingming: detail.yonghuxingming || '',
                        lianxidianhua: detail.lianxidianhua || '',
                        beizhu: detail.beizhu || ''
                    }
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

    // 选择需求
    onXuqiuChange(e) {
        const index = parseInt(e.detail.value);
        const xuqiu = this.data.xuqiuList[index];
        this.setData({
            selectedXuqiuIndex: index,
            'formData.xuqiuId': xuqiu.id,
            'formData.xuqiubianhao': xuqiu.xuqiubianhao,
            'formData.chongwumingcheng': xuqiu.chongwumingcheng,
            'formData.tuoguanleixing': xuqiu.tuoguanleixing,
            'formData.tuoguantianshu': xuqiu.tuoguantianshu,
            'formData.kaishishijian': this.formatDateTimeForPicker(xuqiu.kaishishijian),
            'formData.jieshushijian': this.formatDateTimeForPicker(xuqiu.jieshushijian),
            'formData.shifufeiyong': xuqiu.yujiafeiyong,
            'formData.yonghuxingming': xuqiu.yonghuxingming,
            'formData.lianxidianhua': xuqiu.lianxidianhua
        });
    },

    // 输入实付费用
    onShifufeiyongInput(e) {
        const value = parseFloat(e.detail.value) || 0;
        this.setData({
            'formData.shifufeiyong': value
        });
    },

    // 输入备注
    onBeizhuInput(e) {
        this.setData({
            'formData.beizhu': e.detail.value
        });
    },

    // 表单验证
    validateForm() {
        const { xuqiubianhao, chongwumingcheng, shifufeiyong } = this.data.formData;
        
        if (!xuqiubianhao) {
            wx.showToast({
                title: '请选择托管需求',
                icon: 'none'
            });
            return false;
        }
        
        if (!shifufeiyong || shifufeiyong <= 0) {
            wx.showToast({
                title: '请输入实付费用',
                icon: 'none'
            });
            return false;
        }
        
        return true;
    },

    // 提交表单
    async submitForm() {
        if (!this.validateForm()) {
            return;
        }

        wx.showLoading({ title: this.data.isEdit ? '更新中...' : '提交中...' });

        const data = {
            ...this.data.formData,
            kaishishijian: this.formatDateTimeForServer(this.data.formData.kaishishijian),
            jieshushijian: this.formatDateTimeForServer(this.data.formData.jieshushijian)
        };

        if (this.data.isEdit) {
            data.id = this.data.id;
        }

        try {
            let res;
            if (this.data.isEdit) {
                res = await update('tuoguandingdan', data);
            } else {
                res = await add('tuoguandingdan', data);
            }

            wx.hideLoading();
            
            if (res.code === 0) {
                wx.showToast({
                    title: this.data.isEdit ? '更新成功' : '接单成功',
                    icon: 'success'
                });
                setTimeout(() => {
                    wx.navigateBack();
                }, 1500);
            } else {
                wx.showToast({
                    title: res.msg || '操作失败',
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

    formatDateTimeForPicker(dateStr) {
        if (!dateStr) {
            const now = new Date();
            const year = now.getFullYear();
            const month = String(now.getMonth() + 1).padStart(2, '0');
            const day = String(now.getDate()).padStart(2, '0');
            const hour = String(now.getHours()).padStart(2, '0');
            const minute = String(now.getMinutes()).padStart(2, '0');
            return `${year}-${month}-${day} ${hour}:${minute}`;
        }
        
        const date = new Date(dateStr);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hour = String(date.getHours()).padStart(2, '0');
        const minute = String(date.getMinutes()).padStart(2, '0');
        return `${year}-${month}-${day} ${hour}:${minute}`;
    },

    formatDateTimeForServer(dateStr) {
        if (!dateStr) return '';
        return dateStr + ':00';
    }
});
