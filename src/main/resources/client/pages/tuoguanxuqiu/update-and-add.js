const app = getApp();
const utils = require('../../utils/index.js');
const {
    add,
    update,
    info,
    list,
    option
} = require("../../api/index.js");

Page({
    data: {
        id: '',
        isEdit: false,
        formData: {
            chongwuId: '',
            chongwumingcheng: '',
            chongwuleixing: '',
            tuoguanleixing: '',
            tuoguantianshu: 0,
            kaishishijian: '',
            jieshushijian: '',
            teshuxuqiu: '',
            yujiafeiyong: 0,
            yonghuxingming: '',
            lianxidianhua: ''
        },
        tuoguanleixingOptions: ['日托', '全托', '寄养'],
        chongwuList: [],
        selectedChongwuIndex: 0,
        baseURL: wx.getStorageSync('baseURL') + '/',
        
        // 日期时间选择器数据
        dateTimeArray: [[], [], [], []],
        dateTimeIndex: [0, 0, 0, 0]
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

        // 获取用户信息
        const userInfo = getApp().globalData.userInfo;
        if (userInfo) {
            this.setData({
                'formData.yonghuxingming': userInfo.yonghuxingming || '',
                'formData.lianxidianhua': userInfo.lianxidianhua || ''
            });
        }

        // 初始化日期时间选择器
        this.initDateTimePicker();

        // 加载宠物列表
        this.loadChongwuList();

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

    // 初始化日期时间选择器
    initDateTimePicker() {
        const date = new Date();
        const years = [];
        const months = [];
        const days = [];
        const hours = [];
        
        // 年份：当前年份到未来2年
        for (let i = 0; i < 3; i++) {
            years.push((date.getFullYear() + i) + '年');
        }
        
        // 月份：1-12
        for (let i = 1; i <= 12; i++) {
            months.push(i + '月');
        }
        
        // 日期：1-31
        for (let i = 1; i <= 31; i++) {
            days.push(i + '日');
        }
        
        // 小时：0-23
        for (let i = 0; i < 24; i++) {
            hours.push(String(i).padStart(2, '0') + '时');
        }
        
        this.setData({
            dateTimeArray: [years, months, days, hours],
            dateTimeIndex: [0, date.getMonth(), date.getDate() - 1, date.getHours()]
        });
    },

    // 日期时间列变化
    onDateTimeColumnChange(e) {
        const column = e.detail.column;
        const value = e.detail.value;
        const dateTimeIndex = this.data.dateTimeIndex;
        dateTimeIndex[column] = value;
        
        // 如果改变了年份或月份，需要更新天数
        if (column === 0 || column === 1) {
            const year = parseInt(this.data.dateTimeArray[0][dateTimeIndex[0]]);
            const month = dateTimeIndex[1] + 1;
            const maxDay = new Date(year, month, 0).getDate();
            
            const days = [];
            for (let i = 1; i <= maxDay; i++) {
                days.push(i + '日');
            }
            
            const dateTimeArray = this.data.dateTimeArray;
            dateTimeArray[2] = days;
            
            // 如果当前选中的日期超过了最大天数，调整为最大天数
            if (dateTimeIndex[2] >= maxDay) {
                dateTimeIndex[2] = maxDay - 1;
            }
            
            this.setData({
                dateTimeArray: dateTimeArray,
                dateTimeIndex: dateTimeIndex
            });
        } else {
            this.setData({
                dateTimeIndex: dateTimeIndex
            });
        }
    },

    // 选择开始时间
    onKaishishijianChange(e) {
        const index = e.detail.value;
        const dateTimeArray = this.data.dateTimeArray;
        
        const year = parseInt(dateTimeArray[0][index[0]]);
        const month = String(index[1] + 1).padStart(2, '0');
        const day = String(index[2] + 1).padStart(2, '0');
        const hour = String(index[3]).padStart(2, '0');
        
        const dateTimeStr = `${year}-${month}-${day} ${hour}:00`;
        
        this.setData({
            'formData.kaishishijian': dateTimeStr,
            dateTimeIndex: index
        });
        
        this.calculateEndTime();
    },

    // 加载用户的宠物列表
    async loadChongwuList() {
        try {
            const userId = getApp().globalData.userInfo?.id;
            const params = {
                page: 1,
                limit: 100
            };
            if (userId) {
                params.yonghuId = userId;
            }

            const res = await list('chongwuxinxi', params);
            if (res.code === 0 && res.data.list) {
                this.setData({
                    chongwuList: res.data.list
                });
            }
        } catch (error) {
            console.error('加载宠物列表失败', error);
        }
    },

    async getDetail() {
        wx.showLoading({ title: '加载中...' });
        
        try {
            const res = await info('tuoguanxuqiu', this.data.id);
            
            wx.hideLoading();
            
            if (res.code === 0) {
                const detail = res.data;
                const kaishishijian = this.formatDateTimeForPicker(detail.kaishishijian);
                
                this.setData({
                    formData: {
                        chongwuId: detail.chongwuId || '',
                        chongwumingcheng: detail.chongwumingcheng || '',
                        chongwuleixing: detail.chongwuleixing || '',
                        tuoguanleixing: detail.tuoguanleixing || '',
                        tuoguantianshu: detail.tuoguantianshu || 0,
                        kaishishijian: kaishishijian,
                        jieshushijian: this.formatDateTimeForPicker(detail.jieshushijian),
                        teshuxuqiu: detail.teshuxuqiu || '',
                        yujiafeiyong: detail.yujiafeiyong || 0,
                        yonghuxingming: detail.yonghuxingming || '',
                        lianxidianhua: detail.lianxidianhua || ''
                    }
                });
                
                // 设置日期时间选择器的初始值
                if (kaishishijian) {
                    this.setDateTimePickerValue(kaishishijian);
                }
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

    // 设置日期时间选择器的值
    setDateTimePickerValue(dateTimeStr) {
        if (!dateTimeStr) return;
        
        const parts = dateTimeStr.split(' ');
        if (parts.length !== 2) return;
        
        const dateParts = parts[0].split('-');
        const timeParts = parts[1].split(':');
        
        if (dateParts.length !== 3 || timeParts.length < 2) return;
        
        const year = parseInt(dateParts[0]);
        const month = parseInt(dateParts[1]);
        const day = parseInt(dateParts[2]);
        const hour = parseInt(timeParts[0]);
        
        const currentYear = new Date().getFullYear();
        const yearIndex = year - currentYear;
        
        if (yearIndex >= 0 && yearIndex < 3) {
            this.setData({
                dateTimeIndex: [yearIndex, month - 1, day - 1, hour]
            });
        }
    },

    // 选择宠物
    onChongwuChange(e) {
        const index = parseInt(e.detail.value);
        const chongwu = this.data.chongwuList[index];
        this.setData({
            selectedChongwuIndex: index,
            'formData.chongwuId': chongwu.id,
            'formData.chongwumingcheng': chongwu.chongwumingcheng,
            'formData.chongwuleixing': chongwu.chongwuleixing
        });
    },

    // 选择托管类型
    onTuoguanleixingChange(e) {
        const index = parseInt(e.detail.value);
        this.setData({
            'formData.tuoguanleixing': this.data.tuoguanleixingOptions[index]
        });
    },

    // 输入托管天数
    onTuoguantianshuInput(e) {
        const value = parseInt(e.detail.value) || 0;
        this.setData({
            'formData.tuoguantianshu': value
        });
        this.calculateEndTime();
    },

    // 计算结束时间
    calculateEndTime() {
        const { kaishishijian, tuoguantianshu } = this.data.formData;
        if (kaishishijian && tuoguantianshu > 0) {
            const startDate = new Date(kaishishijian);
            startDate.setDate(startDate.getDate() + tuoguantianshu);
            this.setData({
                'formData.jieshushijian': this.formatDateTimeForPicker(startDate)
            });
        }
    },

    // 输入特殊需求
    onTeshuxuqiuInput(e) {
        this.setData({
            'formData.teshuxuqiu': e.detail.value
        });
    },

    // 输入预计费用
    onYujiafeiyongInput(e) {
        const value = parseFloat(e.detail.value) || 0;
        this.setData({
            'formData.yujiafeiyong': value
        });
    },

    // 输入用户姓名
    onYonghuxingmingInput(e) {
        this.setData({
            'formData.yonghuxingming': e.detail.value
        });
    },

    // 输入联系电话
    onLianxidianhuaInput(e) {
        this.setData({
            'formData.lianxidianhua': e.detail.value
        });
    },

    // 表单验证
    validateForm() {
        const { chongwumingcheng, tuoguanleixing, tuoguantianshu, kaishishijian, yujiafeiyong, yonghuxingming, lianxidianhua } = this.data.formData;
        
        if (!chongwumingcheng) {
            wx.showToast({
                title: '请选择宠物',
                icon: 'none'
            });
            return false;
        }
        
        if (!tuoguanleixing) {
            wx.showToast({
                title: '请选择托管类型',
                icon: 'none'
            });
            return false;
        }
        
        if (!tuoguantianshu || tuoguantianshu <= 0) {
            wx.showToast({
                title: '请输入托管天数',
                icon: 'none'
            });
            return false;
        }
        
        if (!kaishishijian) {
            wx.showToast({
                title: '请选择开始时间',
                icon: 'none'
            });
            return false;
        }
        
        if (!yujiafeiyong || yujiafeiyong <= 0) {
            wx.showToast({
                title: '请输入预计费用',
                icon: 'none'
            });
            return false;
        }
        
        if (!yonghuxingming) {
            wx.showToast({
                title: '请输入用户姓名',
                icon: 'none'
            });
            return false;
        }
        
        if (!lianxidianhua) {
            wx.showToast({
                title: '请输入联系电话',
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
                res = await update('tuoguanxuqiu', data);
            } else {
                res = await add('tuoguanxuqiu', data);
            }

            wx.hideLoading();
            
            if (res.code === 0) {
                wx.showToast({
                    title: this.data.isEdit ? '更新成功' : '添加成功',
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
