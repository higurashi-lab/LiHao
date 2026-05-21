const {
    save,
    update,
    info
  } = require("../../api/index.js")
  
  Page({
    /**
     * 页面的初始数据
     */
    data: {
      id: null,
      
      // 表单数据
      detail: {
        chongwuId: null,  // ✅ 改为驼峰，改为 null
        chongwumingcheng: '',
        yimiaomingcheng: '',
        jiezhongshijian: '',
        xiacijieshongshijian: '',
        jiezhongyiyuan: '',
        beizhu: ''
      },
  
      // 宠物选项
      chongwuList: [],
      chongwuIndex: -1,
  
      // 时间选择
      jiezhongshijianDate: '',
      jiezhongshijianTime: '',
      xiacijieshongshijianDate: '',
      xiacijieshongshijianTime: ''
    },
  
    /**
     * 生命周期函数--监听页面加载
     */
    async onLoad(options) {
      // 加载宠物列表
      await this.loadChongwuList()
  
      // 判断是新增还是编辑
      if (options.id) {
        this.setData({ id: options.id })
        await this.loadDetail(options.id)
      } else {
        // 新增时，默认选中第一个宠物
        if (this.data.chongwuList.length > 0) {
          this.setData({
            chongwuIndex: 0,
            'detail.chongwuId': this.data.chongwuList[0].id,  // ✅ 改为驼峰
            'detail.chongwumingcheng': this.data.chongwuList[0].chongwumingcheng
          })
        }
        
        // 设置默认接种时间为当前时间
        const now = new Date()
        const currentDate = this.formatDate(now)
        const currentTime = this.formatTime(now)
        this.setData({
          jiezhongshijianDate: currentDate,
          jiezhongshijianTime: currentTime,
          'detail.jiezhongshijian': `${currentDate} ${currentTime}:00`
        })
      }
    },
  
    /**
     * 加载宠物列表
     */
    async loadChongwuList() {
      try {
        const baseUrl = 'http://localhost:8080/project'
        
        const res = await new Promise((resolve, reject) => {
          wx.request({
            url: `${baseUrl}/chongwuxinxi/list`,
            method: 'GET',
            data: {
              page: 1,
              limit: 100
            },
            header: {
              'Content-Type': 'application/json',
              'Token': wx.getStorageSync('token') || ''
            },
            success: (res) => resolve(res.data),
            fail: (err) => reject(err)
          })
        })
        
        if (res.code === 0 && res.data && res.data.list) {
          const chongwuList = res.data.list.map(item => ({
            id: item.id,
            chongwumingcheng: item.chongwumingcheng
          }))
          
          this.setData({ chongwuList })
          
          if (chongwuList.length === 0) {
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
        console.error('加载宠物列表失败:', error)
        wx.showToast({
          title: '加载宠物列表失败',
          icon: 'none'
        })
      }
    },
  
    /**
     * 加载详情数据
     */
    async loadDetail(id) {
      try {
        const res = await info('yimiaojilu', id)
        if (res.code === 0) {
          const data = res.data
          
          // 查找宠物索引
          let chongwuIndex = -1
          const chongwuId = data.chongwuId || data.chongwu_id  // ✅ 兼容两种命名
          if (chongwuId) {
            chongwuIndex = this.data.chongwuList.findIndex(item => item.id == chongwuId)
          }
  
          // 处理接种时间
          let jiezhongshijianDate = ''
          let jiezhongshijianTime = ''
          if (data.jiezhongshijian) {
            const datetime = data.jiezhongshijian.split(' ')
            if (datetime.length >= 2) {
              jiezhongshijianDate = datetime[0]
              const timeParts = datetime[1].split(':')
              jiezhongshijianTime = `${timeParts[0]}:${timeParts[1]}`
            }
          }
  
          // 处理下次接种时间
          let xiacijieshongshijianDate = ''
          let xiacijieshongshijianTime = ''
          if (data.xiacijieshongshijian) {
            const datetime = data.xiacijieshongshijian.split(' ')
            if (datetime.length >= 2) {
              xiacijieshongshijianDate = datetime[0]
              const timeParts = datetime[1].split(':')
              xiacijieshongshijianTime = `${timeParts[0]}:${timeParts[1]}`
            }
          }
  
          this.setData({
            detail: {
              chongwuId: chongwuId || null,  // ✅ 驼峰，使用 null
              chongwumingcheng: data.chongwumingcheng || '',
              yimiaomingcheng: data.yimiaomingcheng || '',
              jiezhongshijian: data.jiezhongshijian || '',
              xiacijieshongshijian: data.xiacijieshongshijian || '',
              jiezhongyiyuan: data.jiezhongyiyuan || '',
              beizhu: data.beizhu || ''
            },
            chongwuIndex,
            jiezhongshijianDate,
            jiezhongshijianTime,
            xiacijieshongshijianDate,
            xiacijieshongshijianTime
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
  
    /**
     * 宠物选择
     */
    chongwuChange(e) {
      const index = e.detail.value
      const chongwu = this.data.chongwuList[index]
      this.setData({
        chongwuIndex: index,
        'detail.chongwuId': chongwu.id,  // ✅ 改为驼峰
        'detail.chongwumingcheng': chongwu.chongwumingcheng
      })
    },
  
    /**
     * 疫苗名称输入
     */
    yimiaomingchengInput(e) {
      this.setData({
        'detail.yimiaomingcheng': e.detail.value
      })
    },
  
    /**
     * 接种时间-日期选择
     */
    jiezhongshijianDateChange(e) {
      const date = e.detail.value
      const time = this.data.jiezhongshijianTime || '00:00'
      this.setData({
        jiezhongshijianDate: date,
        'detail.jiezhongshijian': `${date} ${time}:00`
      })
    },
  
    /**
     * 接种时间-时间选择
     */
    jiezhongshijianTimeChange(e) {
      const time = e.detail.value
      const date = this.data.jiezhongshijianDate
      this.setData({
        jiezhongshijianTime: time,
        'detail.jiezhongshijian': `${date} ${time}:00`
      })
    },
  
    /**
     * 下次接种时间-日期选择
     */
    xiacijieshongshijianDateChange(e) {
      const date = e.detail.value
      const time = this.data.xiacijieshongshijianTime || '00:00'
      this.setData({
        xiacijieshongshijianDate: date,
        'detail.xiacijieshongshijian': `${date} ${time}:00`
      })
    },
  
    /**
     * 下次接种时间-时间选择
     */
    xiacijieshongshijianTimeChange(e) {
      const time = e.detail.value
      const date = this.data.xiacijieshongshijianDate
      this.setData({
        xiacijieshongshijianTime: time,
        'detail.xiacijieshongshijian': date ? `${date} ${time}:00` : ''
      })
    },
  
    /**
     * 接种医院输入
     */
    jiezhongyiyuanInput(e) {
      this.setData({
        'detail.jiezhongyiyuan': e.detail.value
      })
    },
  
    /**
     * 备注输入
     */
    beizhuInput(e) {
      this.setData({
        'detail.beizhu': e.detail.value
      })
    },
  
    /**
     * 表单验证
     */
    validateForm() {
      const { chongwuId, yimiaomingcheng, jiezhongshijian, jiezhongyiyuan } = this.data.detail  // ✅ 改为驼峰
  
      if (!chongwuId) {  // ✅ 改为驼峰
        wx.showToast({
          title: '请选择宠物',
          icon: 'none'
        })
        return false
      }
  
      if (!yimiaomingcheng || !yimiaomingcheng.trim()) {
        wx.showToast({
          title: '请输入疫苗名称',
          icon: 'none'
        })
        return false
      }
  
      if (!jiezhongshijian) {
        wx.showToast({
          title: '请选择接种时间',
          icon: 'none'
        })
        return false
      }
  
      if (!jiezhongyiyuan || !jiezhongyiyuan.trim()) {
        wx.showToast({
          title: '请输入接种医院',
          icon: 'none'
        })
        return false
      }
  
      return true
    },
  
    /**
     * 提交表单
     */
    async submitTap() {
      if (!this.validateForm()) {
        return
      }
  
      const submitData = { ...this.data.detail }
      
      // 确保接种时间格式正确（yyyy-MM-dd HH:mm:ss）
      if (submitData.jiezhongshijian && !submitData.jiezhongshijian.match(/:\d{2}$/)) {
        submitData.jiezhongshijian += ':00'
      }
      
      // 确保下次接种时间格式正确（如果有的话）
      if (submitData.xiacijieshongshijian && !submitData.xiacijieshongshijian.match(/:\d{2}$/)) {
        submitData.xiacijieshongshijian += ':00'
      }
  
      console.log('提交数据:', submitData)
  
      wx.showLoading({
        title: this.data.id ? '保存中...' : '提交中...',
        mask: true
      })
  
      try {
        let res
        if (this.data.id) {
          // 编辑
          res = await update('yimiaojilu', {
            id: this.data.id,
            ...submitData
          })
        } else {
          // 新增
          res = await save('yimiaojilu', submitData)
        }
  
        wx.hideLoading()
  
        if (res.code === 0) {
          wx.showToast({
            title: this.data.id ? '修改成功' : '添加成功',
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
  
    /**
     * 格式化日期
     */
    formatDate(date) {
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      return `${year}-${month}-${day}`
    },
  
    /**
     * 格式化时间（HH:mm 格式，用于显示）
     */
    formatTime(date) {
      const hours = String(date.getHours()).padStart(2, '0')
      const minutes = String(date.getMinutes()).padStart(2, '0')
      return `${hours}:${minutes}`
    }
  })