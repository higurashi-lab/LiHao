const {
    save,
    update,
    info,
    list
  } = require("../../api/index.js")
  
  Page({
    data: {
      id: null,
      isEdit: false,
      
      // ✅ 使用驼峰命名，与后端实体类一致
      formData: {
        chongwuId: null,  // ✅ 改为驼峰
        chongwumingcheng: '',
        jilushijian: '',
        tiwen: '',
        tizhong: '',
        jiankangzhuangkuang: '',
        beizhu: ''
      },
  
      chongwuOptions: [],
      chongwuIndex: 0,
      jiankangzhuangkuangOptions: ['健康', '良好', '一般', '较差', '需就医'],
      jiankangzhuangkuangIndex: 0,
      currentDate: '',
      currentTime: '',
    },
  
    async onLoad(options) {
      const now = new Date()
      const currentDate = this.formatDate(now)
      const currentTime = this.formatTime(now)
      
      this.setData({
        currentDate,
        currentTime,
        'formData.jilushijian': `${currentDate} ${currentTime}`
      })
  
      await this.loadChongwuOptions()
  
      if (options.id) {
        this.setData({
          id: options.id,
          isEdit: true
        })
        await this.loadData(options.id)
      } else {
        if (this.data.chongwuOptions.length > 0) {
          const firstChongwu = this.data.chongwuOptions[0]
          
          console.log('✅ 默认设置第一个宠物')
          console.log('宠物ID:', firstChongwu.id, '类型:', typeof firstChongwu.id)
          
          this.setData({
            chongwuIndex: 0,
            'formData.chongwuId': firstChongwu.id,  // ✅ 改为驼峰
            'formData.chongwumingcheng': firstChongwu.name,
            'formData.jiankangzhuangkuang': this.data.jiankangzhuangkuangOptions[0]
          })
          
          console.log('设置后的 chongwuId:', this.data.formData.chongwuId)
        }
      }
    },
  
    async loadChongwuOptions() {
      try {
        const res = await list('chongwuxinxi', {
          page: 1,
          limit: 100
        })
        
        if (res.code === 0 && res.data && res.data.list) {
          const options = res.data.list.map(item => ({
            id: item.id,
            name: item.chongwumingcheng
          }))
          
          this.setData({
            chongwuOptions: options
          })
          
          if (options.length === 0) {
            wx.showModal({
              title: '提示',
              content: '您还没有添加宠物信息，请先添加宠物',
              confirmText: '去添加',
              success: (res) => {
                if (res.confirm) {
                  wx.navigateTo({
                    url: '/pages/chongwuxinxi/update-and-add'
                  })
                } else {
                  wx.navigateBack()
                }
              }
            })
          }
        }
      } catch (error) {
        console.error('加载宠物选项失败:', error)
        wx.showToast({
          title: '加载宠物列表失败',
          icon: 'none'
        })
      }
    },
  
    async loadData(id) {
      try {
        const res = await info('jiankangdangan', id)
        if (res.code === 0) {
          const data = res.data
          
          let chongwuIndex = 0
          if (data.chongwuId || data.chongwu_id) {  // ✅ 兼容两种命名
            const chongwuId = data.chongwuId || data.chongwu_id
            chongwuIndex = this.data.chongwuOptions.findIndex(item => item.id == chongwuId)
            if (chongwuIndex === -1) chongwuIndex = 0
          }
  
          let jiankangzhuangkuangIndex = 0
          if (data.jiankangzhuangkuang) {
            jiankangzhuangkuangIndex = this.data.jiankangzhuangkuangOptions.indexOf(data.jiankangzhuangkuang)
            if (jiankangzhuangkuangIndex === -1) jiankangzhuangkuangIndex = 0
          }
  
          let currentDate = this.data.currentDate
          let currentTime = this.data.currentTime
          if (data.jilushijian) {
            const datetime = data.jilushijian.split(' ')
            if (datetime.length >= 2) {
              currentDate = datetime[0]
              currentTime = datetime[1]
            }
          }
  
          this.setData({
            formData: {
              chongwuId: data.chongwuId || data.chongwu_id || null,  // ✅ 驼峰
              chongwumingcheng: data.chongwumingcheng || '',
              jilushijian: data.jilushijian || '',
              tiwen: data.tiwen || '',
              tizhong: data.tizhong || '',
              jiankangzhuangkuang: data.jiankangzhuangkuang || '',
              beizhu: data.beizhu || ''
            },
            chongwuIndex,
            jiankangzhuangkuangIndex,
            currentDate,
            currentTime
          })
        }
      } catch (error) {
        console.error('加载数据失败:', error)
        wx.showToast({
          title: '加载数据失败',
          icon: 'none'
        })
      }
    },
  
    onChongwuChange(e) {
      const index = e.detail.value
      const chongwu = this.data.chongwuOptions[index]
      
      console.log('✅ 选择宠物 ID:', chongwu.id)
      
      this.setData({
        chongwuIndex: index,
        'formData.chongwuId': chongwu.id,  // ✅ 驼峰
        'formData.chongwumingcheng': chongwu.name
      })
      
      console.log('formData.chongwuId:', this.data.formData.chongwuId)
    },
  
    onJiankangzhuangkuangChange(e) {
      const index = e.detail.value
      this.setData({
        jiankangzhuangkuangIndex: index,
        'formData.jiankangzhuangkuang': this.data.jiankangzhuangkuangOptions[index]
      })
    },
  
    onDateChange(e) {
      const date = e.detail.value
      this.setData({
        currentDate: date,
        'formData.jilushijian': `${date} ${this.data.currentTime}`
      })
    },
  
    onTimeChange(e) {
      const time = e.detail.value
      this.setData({
        currentTime: time,
        'formData.jilushijian': `${this.data.currentDate} ${time}`
      })
    },
  
    onInputChange(e) {
      const field = e.currentTarget.dataset.field
      const value = e.detail.value
      this.setData({
        [`formData.${field}`]: value
      })
    },
  
    validateForm() {
      const { chongwuId, tiwen, tizhong, jiankangzhuangkuang } = this.data.formData  // ✅ 驼峰
  
      console.log('验证 chongwuId:', chongwuId, '类型:', typeof chongwuId)
  
      if (!chongwuId || typeof chongwuId !== 'number') {
        wx.showToast({
          title: '请选择宠物',
          icon: 'none'
        })
        return false
      }
  
      if (!tiwen) {
        wx.showToast({
          title: '请输入体温',
          icon: 'none'
        })
        return false
      }
  
      if (!tizhong) {
        wx.showToast({
          title: '请输入体重',
          icon: 'none'
        })
        return false
      }
  
      if (!jiankangzhuangkuang) {
        wx.showToast({
          title: '请选择健康状况',
          icon: 'none'
        })
        return false
      }
  
      const tiwenNum = parseFloat(tiwen)
      if (isNaN(tiwenNum) || tiwenNum < 35 || tiwenNum > 42) {
        wx.showToast({
          title: '请输入合理的体温值(35-42℃)',
          icon: 'none'
        })
        return false
      }
  
      const tizhongNum = parseFloat(tizhong)
      if (isNaN(tizhongNum) || tizhongNum <= 0 || tizhongNum > 200) {
        wx.showToast({
          title: '请输入合理的体重值(0-200kg)',
          icon: 'none'
        })
        return false
      }
  
      return true
    },
  
    async onSubmit() {
      console.log('==================== 准备提交 ====================')
      console.log('formData:', this.data.formData)
      console.log('chongwuId:', this.data.formData.chongwuId, '类型:', typeof this.data.formData.chongwuId)
      
      if (!this.validateForm()) {
        return
      }
  
      wx.showLoading({
        title: this.data.isEdit ? '保存中...' : '提交中...',
        mask: true
      })
  
      try {
        let res
        if (this.data.isEdit) {
          res = await update('jiankangdangan', {
            id: this.data.id,
            ...this.data.formData
          })
        } else {
          console.log('✅ 提交的数据:', this.data.formData)
          res = await save('jiankangdangan', this.data.formData)
        }
  
        console.log('服务器响应:', res)
  
        wx.hideLoading()
  
        if (res.code === 0) {
          wx.showToast({
            title: this.data.isEdit ? '修改成功' : '添加成功',
            icon: 'success'
          })
          
          setTimeout(() => {
            wx.navigateBack()
          }, 1500)
        } else {
          wx.showToast({
            title: res.msg || '操作失败',
            icon: 'none'
          })
        }
      } catch (error) {
        wx.hideLoading()
        console.error('提交失败:', error)
        wx.showToast({
          title: '操作失败，请重试',
          icon: 'none'
        })
      }
    },
  
    formatDate(date) {
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      return `${year}-${month}-${day}`
    },
  
    formatTime(date) {
      const hours = String(date.getHours()).padStart(2, '0')
      const minutes = String(date.getMinutes()).padStart(2, '0')
      const seconds = String(date.getSeconds()).padStart(2, '0')
      return `${hours}:${minutes}:${seconds}`
    }
  })