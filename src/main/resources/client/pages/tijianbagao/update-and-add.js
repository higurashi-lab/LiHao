const {
    save,
    update,
    info,
    list,
    option
  } = require("../../api/index.js")
  
  Page({
    data: {
      id: null,
      isEdit: false,
      
      // 使用驼峰命名，与后端实体类一致
      formData: {
        chongwuId: null,
        chongwumingcheng: '',
        tijianriqi: '',
        jianchaxiangmu: '',
        jianchayisheng: '',
        jianchajigou: '',
        jianchajieguo: '',
        yishengjianyi: '',
        yichangzhibiao: '',
        fuchashijian: '',
        baogaotupian: '',
        beizhu: ''
      },
  
      chongwuOptions: [],
      chongwuIndex: 0,
      
      jianchaxiangmuOptions: ['常规体检', '血液检查', 'X光检查', 'B超检查', '心电图', '其他'],
      jianchaxiangmuIndex: 0,
      
      currentDate: '',
      currentTime: '',
      
      uploadedImageUrl: '', // 上传的图片URL
      baseURL: wx.getStorageSync('baseURL') + "/"
    },
  
    async onLoad(options) {
      const now = new Date()
      const currentDate = this.formatDate(now)
      const currentTime = this.formatTime(now)
      
      this.setData({
        currentDate,
        currentTime,
        'formData.tijianriqi': `${currentDate} ${currentTime}`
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
          
          this.setData({
            chongwuIndex: 0,
            'formData.chongwuId': firstChongwu.id,
            'formData.chongwumingcheng': firstChongwu.name,
            'formData.jianchaxiangmu': this.data.jianchaxiangmuOptions[0],
            jianchaxiangmuIndex: 0
          })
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
        const res = await info('tijianbagao', id)
        if (res.code === 0) {
          const data = res.data
          
          let chongwuIndex = 0
          if (data.chongwuId || data.chongwu_id) {
            const chongwuId = data.chongwuId || data.chongwu_id
            chongwuIndex = this.data.chongwuOptions.findIndex(item => item.id == chongwuId)
            if (chongwuIndex === -1) chongwuIndex = 0
          }
  
          let jianchaxiangmuIndex = 0
          if (data.jianchaxiangmu) {
            jianchaxiangmuIndex = this.data.jianchaxiangmuOptions.indexOf(data.jianchaxiangmu)
            if (jianchaxiangmuIndex === -1) jianchaxiangmuIndex = 0
          }
  
          let currentDate = this.data.currentDate
          let currentTime = this.data.currentTime
          if (data.tijianriqi) {
            const datetime = data.tijianriqi.split(' ')
            if (datetime.length >= 2) {
              currentDate = datetime[0]
              currentTime = datetime[1]
            }
          }
  
          this.setData({
            formData: {
              chongwuId: data.chongwuId || data.chongwu_id || null,
              chongwumingcheng: data.chongwumingcheng || '',
              tijianriqi: data.tijianriqi || '',
              jianchaxiangmu: data.jianchaxiangmu || '',
              jianchayisheng: data.jianchayisheng || '',
              jianchajigou: data.jianchajigou || '',
              jianchajieguo: data.jianchajieguo || '',
              yishengjianyi: data.yishengjianyi || '',
              yichangzhibiao: data.yichangzhibiao || '',
              fuchashijian: data.fuchashijian || '',
              baogaotupian: data.baogaotupian || '',
              beizhu: data.beizhu || ''
            },
            chongwuIndex,
            jianchaxiangmuIndex,
            currentDate,
            currentTime,
            uploadedImageUrl: data.baogaotupian ? this.data.baseURL + data.baogaotupian : ''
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
      
      this.setData({
        chongwuIndex: index,
        'formData.chongwuId': chongwu.id,
        'formData.chongwumingcheng': chongwu.name
      })
    },
  
    onJianchaxiangmuChange(e) {
      const index = e.detail.value
      this.setData({
        jianchaxiangmuIndex: index,
        'formData.jianchaxiangmu': this.data.jianchaxiangmuOptions[index]
      })
    },
  
    onDateChange(e) {
      const date = e.detail.value
      this.setData({
        currentDate: date,
        'formData.tijianriqi': `${date} ${this.data.currentTime}`
      })
    },
  
    onTimeChange(e) {
      const time = e.detail.value
      this.setData({
        currentTime: time,
        'formData.tijianriqi': `${this.data.currentDate} ${time}`
      })
    },
  
    onInputChange(e) {
      const field = e.currentTarget.dataset.field
      const value = e.detail.value
      this.setData({
        [`formData.${field}`]: value
      })
    },
  
    // 选择图片
    chooseImage() {
      wx.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera'],
        success: (res) => {
          const tempFilePath = res.tempFilePaths[0]
          this.uploadImage(tempFilePath)
        }
      })
    },
  
    // 上传图片
    uploadImage(filePath) {
      wx.showLoading({
        title: '上传中...',
        mask: true
      })
  
      wx.uploadFile({
        url: wx.getStorageSync('baseURL') + '/file/upload',
        filePath: filePath,
        name: 'file',
        header: {
          'Token': wx.getStorageSync('token')
        },
        success: (res) => {
          const data = JSON.parse(res.data)
          if (data.code === 0) {
            this.setData({
              'formData.baogaotupian': data.file,
              uploadedImageUrl: this.data.baseURL + data.file
            })
            wx.showToast({
              title: '上传成功',
              icon: 'success'
            })
          } else {
            wx.showToast({
              title: data.msg || '上传失败',
              icon: 'none'
            })
          }
        },
        fail: (error) => {
          console.error('上传失败:', error)
          wx.showToast({
            title: '上传失败',
            icon: 'none'
          })
        },
        complete: () => {
          wx.hideLoading()
        }
      })
    },
  
    // 删除图片
    deleteImage() {
      wx.showModal({
        title: '提示',
        content: '确认删除该图片？',
        success: (res) => {
          if (res.confirm) {
            this.setData({
              'formData.baogaotupian': '',
              uploadedImageUrl: ''
            })
          }
        }
      })
    },
  
    // 预览图片
    previewImage() {
      if (this.data.uploadedImageUrl) {
        wx.previewImage({
          current: this.data.uploadedImageUrl,
          urls: [this.data.uploadedImageUrl]
        })
      }
    },
  
    validateForm() {
      const { chongwuId, tijianriqi, jianchaxiangmu } = this.data.formData
  
      if (!chongwuId || typeof chongwuId !== 'number') {
        wx.showToast({
          title: '请选择宠物',
          icon: 'none'
        })
        return false
      }
  
      if (!tijianriqi) {
        wx.showToast({
          title: '请选择体检日期',
          icon: 'none'
        })
        return false
      }
  
      if (!jianchaxiangmu) {
        wx.showToast({
          title: '请选择检查项目',
          icon: 'none'
        })
        return false
      }
  
      return true
    },
  
    async onSubmit() {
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
          res = await update('tijianbagao', {
            id: this.data.id,
            ...this.data.formData
          })
        } else {
          res = await save('tijianbagao', this.data.formData)
        }
  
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