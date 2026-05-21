const app = getApp();
const utils = require('../../utils/index.js');
const {
    add,
    update,
    info
} = utils;

Page({
    data: {
        id: '',
        isEdit: false,
        formData: {
            title: '',
            content: '',
            coverImage: '',
            startTime: '',
            location: '',
            maxParticipants: 0,
            fee: 0,
            status: 'upcoming'
        },
        statusOptions: [
            { label: '即将开始', value: 'upcoming' },
            { label: '进行中', value: 'ongoing' },
            { label: '已结束', value: 'ended' },
            { label: '已取消', value: 'cancelled' }
        ],
        baseURL: wx.getStorageSync('baseURL') + '/',
        uploadedImage: ''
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

        // 检查权限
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

    // 获取详情（编辑模式）
    async getDetail() {
        wx.showLoading({ title: '加载中...' });
        
        try {
            const res = await info('activity', this.data.id);
            
            wx.hideLoading();
            
            if (res.code === 0) {
                const detail = res.data;
                this.setData({
                    formData: {
                        title: detail.title || '',
                        content: detail.content || '',
                        coverImage: detail.coverImage || '',
                        startTime: this.formatDateTimeForPicker(detail.startTime),
                        location: detail.location || '',
                        maxParticipants: detail.maxParticipants || 0,
                        fee: detail.fee || 0,
                        status: detail.status || 'upcoming'
                    },
                    uploadedImage: detail.coverImage ? this.data.baseURL + detail.coverImage : ''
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

    // 输入标题
    onTitleInput(e) {
        this.setData({
            'formData.title': e.detail.value
        });
    },

    // 输入内容
    onContentInput(e) {
        this.setData({
            'formData.content': e.detail.value
        });
    },

    // 选择时间
    onTimeChange(e) {
        this.setData({
            'formData.startTime': e.detail.value
        });
    },

    // 输入地点
    onLocationInput(e) {
        this.setData({
            'formData.location': e.detail.value
        });
    },

    // 输入最大人数
    onMaxParticipantsInput(e) {
        const value = parseInt(e.detail.value) || 0;
        this.setData({
            'formData.maxParticipants': value
        });
    },

    // 输入费用
    onFeeInput(e) {
        const value = parseFloat(e.detail.value) || 0;
        this.setData({
            'formData.fee': value
        });
    },

    // 选择状态
    onStatusChange(e) {
        const index = parseInt(e.detail.value);
        this.setData({
            'formData.status': this.data.statusOptions[index].value
        });
    },

    // 选择封面图片
    chooseImage() {
        wx.chooseImage({
            count: 1,
            sizeType: ['compressed'],
            sourceType: ['album', 'camera'],
            success: (res) => {
                const tempFilePath = res.tempFilePaths[0];
                this.uploadImage(tempFilePath);
            }
        });
    },

    // 上传图片
    uploadImage(filePath) {
        wx.showLoading({ title: '上传中...' });
        
        wx.uploadFile({
            url: `${this.data.baseURL}file/upload`,
            filePath: filePath,
            name: 'file',
            header: {
                'Token': wx.getStorageSync('token')
            },
            success: (res) => {
                wx.hideLoading();
                const data = JSON.parse(res.data);
                if (data.code === 0) {
                    this.setData({
                        'formData.coverImage': data.file,
                        uploadedImage: this.data.baseURL + data.file
                    });
                    wx.showToast({
                        title: '上传成功',
                        icon: 'success'
                    });
                } else {
                    wx.showToast({
                        title: data.msg || '上传失败',
                        icon: 'none'
                    });
                }
            },
            fail: () => {
                wx.hideLoading();
                wx.showToast({
                    title: '上传失败',
                    icon: 'none'
                });
            }
        });
    },

    // 删除图片
    deleteImage() {
        wx.showModal({
            title: '提示',
            content: '确定要删除封面图片吗？',
            success: (res) => {
                if (res.confirm) {
                    this.setData({
                        'formData.coverImage': '',
                        uploadedImage: ''
                    });
                }
            }
        });
    },

    // 表单验证
    validateForm() {
        const { title, content, coverImage, startTime, location } = this.data.formData;
        
        if (!title || title.trim() === '') {
            wx.showToast({
                title: '请输入活动标题',
                icon: 'none'
            });
            return false;
        }
        
        if (!content || content.trim() === '') {
            wx.showToast({
                title: '请输入活动详情',
                icon: 'none'
            });
            return false;
        }
        
        if (!coverImage) {
            wx.showToast({
                title: '请上传封面图片',
                icon: 'none'
            });
            return false;
        }
        
        if (!startTime) {
            wx.showToast({
                title: '请选择活动时间',
                icon: 'none'
            });
            return false;
        }
        
        if (!location || location.trim() === '') {
            wx.showToast({
                title: '请输入活动地点',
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
            startTime: this.formatDateTimeForServer(this.data.formData.startTime)
        };

        if (this.data.isEdit) {
            data.id = this.data.id;
        }

        try {
            let res;
            if (this.data.isEdit) {
                res = await update('activity', data);
            } else {
                res = await add('activity', data);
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

    // 格式化日期时间（用于选择器）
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

    // 格式化日期时间（用于提交服务器）
    formatDateTimeForServer(dateStr) {
        if (!dateStr) return '';
        // 将 "2025-12-01 14:00" 转换为 "2025-12-01 14:00:00"
        return dateStr + ':00';
    }
});
