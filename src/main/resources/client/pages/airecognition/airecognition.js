const app = getApp();

Page({
  data: {
    imageUrl: '',
    recognizing: false,
    result: null,
    historyList: []
  },

  onLoad: function (options) {
    // 加载历史记录
    this.loadHistory();
  },

  // 选择图片
  chooseImage: function () {
    const that = this;
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: function (res) {
        const tempFilePath = res.tempFilePaths[0];
        that.setData({
          imageUrl: tempFilePath,
          result: null
        });
      },
      fail: function (err) {
        wx.showToast({
          title: '图片选择失败',
          icon: 'none'
        });
      }
    });
  },

  // 识别动物
  recognizeAnimal: function () {
    if (!this.data.imageUrl) {
      wx.showToast({
        title: '请先上传图片',
        icon: 'none'
      });
      return;
    }

    this.setData({
      recognizing: true
    });

    const that = this;
    const baseUrl = wx.getStorageSync('baseURL');

    // 上传图片到服务器进行识别
    wx.uploadFile({
      url: baseUrl + '/file/upload2',
      filePath: this.data.imageUrl,
      name: 'file',
      header: {
        'Token': wx.getStorageSync('token')
      },
      success: function (res) {
        console.log('上传成功，返回数据：', res.data);
        
        try {
          const data = JSON.parse(res.data);
          console.log('解析后的数据：', data);
          
          if (data.code === 0) {
            // 处理百度AI返回的结果
            that.handleBaiduResult(data.result);
          } else {
            that.setData({
              recognizing: false
            });
            wx.showToast({
              title: data.msg || '识别失败',
              icon: 'none'
            });
          }
        } catch (e) {
          console.error('解析返回数据失败：', e);
          that.setData({
            recognizing: false
          });
          wx.showToast({
            title: '数据解析失败',
            icon: 'none'
          });
        }
      },
      fail: function (err) {
        console.error('上传失败：', err);
        that.setData({
          recognizing: false
        });
        
        // 开发测试：如果上传失败，使用模拟数据
        wx.showModal({
          title: '提示',
          content: '网络请求失败，是否使用测试数据？',
          success: function(modalRes) {
            if (modalRes.confirm) {
              that.mockRecognition();
            }
          }
        });
      }
    });
  },

  // 处理百度AI返回的结果
  handleBaiduResult: function(resultStr) {
    console.log('处理百度AI结果：', resultStr);
    
    try {
      // 解析百度返回的JSON字符串
      const baiduData = JSON.parse(resultStr);
      console.log('百度AI返回的数据：', baiduData);
      
      // 百度AI返回格式示例：
      // {
      //   "result": [
      //     {
      //       "score": 0.95,
      //       "name": "金毛犬"
      //     }
      //   ]
      // }
      
      if (baiduData.result && baiduData.result.length > 0) {
        const topResult = baiduData.result[0];
        const result = {
          name: topResult.name || '未知动物',
          confidence: Math.round(topResult.score * 100) || 0,
          description: this.getAnimalDescription(topResult.name)
        };

        this.setData({
          result: result,
          recognizing: false
        });

        // 保存到历史记录
        this.saveToHistory(result);

        wx.showToast({
          title: '识别成功',
          icon: 'success'
        });
      } else {
        this.setData({
          recognizing: false
        });
        wx.showToast({
          title: '未识别到动物',
          icon: 'none'
        });
      }
    } catch (e) {
      console.error('解析百度AI结果失败：', e);
      
      // 如果解析失败，显示原始数据
      this.setData({
        recognizing: false
      });
      
      wx.showModal({
        title: '识别结果',
        content: '返回数据：' + resultStr,
        showCancel: false
      });
    }
  },

  // 获取动物描述（可以根据动物名称返回简介）
  getAnimalDescription: function(animalName) {
    const descriptions = {
      '金毛犬': '金毛寻回犬是一种大型犬类，性格温顺友善，智商高，易于训练，是最常见的家犬之一。',
      '橘猫': '橘猫指被毛颜色呈橘色的猫咪，性格通常活泼好动，食欲旺盛。',
      '柴犬': '柴犬是日本本土犬种，体型中等，性格独立警惕，表情丰富可爱。',
      '哈士奇': '西伯利亚雪橇犬，性格活泼好动，精力旺盛，以拆家闻名。',
      '英国短毛猫': '英短是一种体型中等的猫咪，性格温顺稳重，容易饲养。',
      '泰迪犬': '贵宾犬的一种美容造型，性格活泼聪明，不易掉毛，适合家庭饲养。',
      '博美犬': '小型犬种，外形可爱，毛发蓬松，性格活泼警惕。',
      '萨摩耶': '大型犬，被称为"微笑天使"，性格温顺友善，毛色雪白。',
      '拉布拉多': '大型犬，性格温顺稳重，智商高，常被训练为导盲犬和搜救犬。',
      '边境牧羊犬': '智商排名第一的犬种，精力充沛，需要大量运动。'
    };
    
    return descriptions[animalName] || '这是一种可爱的动物。';
  },

  // 模拟识别（开发测试用）
  mockRecognition: function () {
    const animals = [
      { name: '金毛犬', confidence: 95, description: '金毛寻回犬是一种大型犬类，性格温顺友善，智商高，易于训练，是最常见的家犬之一。' },
      { name: '橘猫', confidence: 88, description: '橘猫指被毛颜色呈橘色的猫咪，性格通常活泼好动，食欲旺盛。' },
      { name: '柴犬', confidence: 92, description: '柴犬是日本本土犬种，体型中等，性格独立警惕，表情丰富可爱。' },
      { name: '哈士奇', confidence: 90, description: '西伯利亚雪橇犬，性格活泼好动，精力旺盛，以拆家闻名。' },
      { name: '英国短毛猫', confidence: 87, description: '英短是一种体型中等的猫咪，性格温顺稳重，容易饲养。' }
    ];

    const randomAnimal = animals[Math.floor(Math.random() * animals.length)];

    this.setData({
      result: randomAnimal,
      recognizing: false
    });

    this.saveToHistory(randomAnimal);

    wx.showToast({
      title: '识别成功（测试）',
      icon: 'success'
    });
  },

  // 保存到历史记录
  saveToHistory: function (result) {
    const history = {
      imageUrl: this.data.imageUrl,
      name: result.name,
      confidence: result.confidence,
      time: this.formatTime(new Date())
    };

    let historyList = this.data.historyList;
    historyList.unshift(history);

    // 最多保存10条
    if (historyList.length > 10) {
      historyList = historyList.slice(0, 10);
    }

    this.setData({
      historyList: historyList
    });

    // 保存到本地存储
    wx.setStorageSync('ai_recognition_history', historyList);
  },

  // 加载历史记录
  loadHistory: function () {
    const historyList = wx.getStorageSync('ai_recognition_history') || [];
    this.setData({
      historyList: historyList
    });
  },

  // 查看历史记录
  viewHistory: function (e) {
    const item = e.currentTarget.dataset.item;
    wx.showModal({
      title: item.name,
      content: `识别时间：${item.time}\n置信度：${item.confidence}%`,
      showCancel: false
    });
  },

  // 清空历史记录
  clearHistory: function () {
    const that = this;
    wx.showModal({
      title: '提示',
      content: '确定要清空所有历史记录吗？',
      success: function (res) {
        if (res.confirm) {
          that.setData({
            historyList: []
          });
          wx.removeStorageSync('ai_recognition_history');
          wx.showToast({
            title: '已清空',
            icon: 'success'
          });
        }
      }
    });
  },

  // 重置
  reset: function () {
    this.setData({
      imageUrl: '',
      result: null
    });
  },

  // 格式化时间
  formatTime: function (date) {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const hour = date.getHours();
    const minute = date.getMinutes();

    return `${year}-${month < 10 ? '0' + month : month}-${day < 10 ? '0' + day : day} ${hour < 10 ? '0' + hour : hour}:${minute < 10 ? '0' + minute : minute}`;
  }
});