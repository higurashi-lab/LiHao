const {
    session
} = require("../../api/index.js")

Page({
    data: {
        userInfo: {},
        zhiyuanzheZhuangtai: '',
        shifozhiyuanzhe: '',
        canApply: false,
        statusText: '',
        showApplyButton: false,
        baseURL: '',
        token: ''
    },

    async onLoad(options) {
        const baseURL = wx.getStorageSync('baseURL')
        const token = wx.getStorageSync('token')
        
        console.log('baseURL:', baseURL)
        console.log('token:', token)
        
        if (!baseURL) {
            wx.showToast({
                title: '系统配置错误，请重新登录',
                icon: 'none'
            })
            return
        }
        
        if (!token) {
            wx.showToast({
                title: '请先登录',
                icon: 'none'
            })
            setTimeout(() => {
                wx.navigateTo({
                    url: '/pages/login/login'
                })
            }, 1500)
            return
        }
        
        this.setData({
            baseURL: baseURL + '/',
            token: token
        })
        
        await this.getVolunteerStatus()
    },

    onShow() {
        if (this.data.token) {
            this.getVolunteerStatus()
        }
    },

    async getVolunteerStatus() {
        try {
            const table = wx.getStorageSync("nowTable")
            console.log('当前表名:', table)
            
            const res = await session(table)
            console.log('用户信息:', res)
            
            if (res.code === 0) {
                const userInfo = res.data
                const zhiyuanzheZhuangtai = userInfo.zhiyuanzheZhuangtai || '未申请'
                const shifozhiyuanzhe = userInfo.shifozhiyuanzhe || '否'
                
                let statusText = ''
                let showApplyButton = false
                
                if (shifozhiyuanzhe === '是') {
                    statusText = '您已经是志愿者'
                    showApplyButton = false
                } else if (zhiyuanzheZhuangtai === '待审核') {
                    statusText = '您的申请正在审核中，请耐心等待'
                    showApplyButton = false
                } else if (zhiyuanzheZhuangtai === '已拒绝') {
                    statusText = '您的申请已被拒绝，可以重新申请'
                    showApplyButton = true
                } else {
                    statusText = '您还不是志愿者，可以申请成为志愿者'
                    showApplyButton = true
                }
                
                this.setData({
                    userInfo,
                    zhiyuanzheZhuangtai,
                    shifozhiyuanzhe,
                    statusText,
                    showApplyButton
                })
            }
        } catch (error) {
            console.error('获取用户信息失败:', error)
            wx.showToast({
                title: '获取信息失败',
                icon: 'none'
            })
        }
    },

    applyVolunteer() {
        console.log('点击申请按钮')
        console.log('当前baseURL:', this.data.baseURL)
        console.log('当前token:', this.data.token)
        
        wx.showModal({
            title: '提示',
            content: '确认申请成为志愿者？',
            success: async (res) => {
                if (res.confirm) {
                    console.log('用户确认申请')
                    const result = await this.submitApplication()
                    if (result) {
                        wx.showToast({
                            title: '申请提交成功',
                            icon: 'success',
                            duration: 2000
                        })
                        setTimeout(() => {
                            this.getVolunteerStatus()
                        }, 2000)
                    }
                }
            }
        })
    },

    submitApplication() {
        const url = this.data.baseURL + 'yonghu/applyVolunteer'
        console.log('请求URL:', url)
        console.log('请求Token:', this.data.token)
        
        return new Promise((resolve, reject) => {
            wx.request({
                url: url,
                method: 'POST',
                header: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                    'Token': this.data.token
                },
                success: (res) => {
                    console.log('请求成功，返回结果:', res)
                    if (res.data && res.data.code === 0) {
                        resolve(true)
                    } else {
                        wx.showToast({
                            title: res.data?.msg || '申请失败',
                            icon: 'none',
                            duration: 2000
                        })
                        resolve(false)
                    }
                },
                fail: (err) => {
                    console.error('请求失败，错误信息:', err)
                    wx.showToast({
                        title: '网络请求失败: ' + (err.errMsg || '未知错误'),
                        icon: 'none',
                        duration: 3000
                    })
                    resolve(false)
                }
            })
        })
    }
})