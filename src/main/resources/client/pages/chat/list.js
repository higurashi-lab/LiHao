// pages/custom-chat/custom-chat.js
// AI智能客服版本
var that = this
const {
    chatAdd,
    addtime,
    chatSave,
    chathelper
} = require('../../api/index.js')


Page({

    /**
     * 页面的初始数据
     */
    data: {
        content: "",
        nowAddDate: "",
        chatHistory: "",
        currentIndex: "",
        isShow: false,
        timer: null,
        lastMessageCount: 0, // 记录上一次消息数量
    },


    onLoad(options) {
        // 初始化加载聊天记录
        this.loadChatHistory();
    },

    onShow() {
        // 页面显示时刷新聊天记录
        this.loadChatHistory();
    },

    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    async onReady() {
        await this.loadChatHistory();
    },

    /**
     * 加载聊天记录
     */
    async loadChatHistory() {
        try {
            const { data } = await addtime("addtime", "asc", 1000);
            this.dataFormat(data);
        } catch (error) {
            console.error("加载聊天记录失败:", error);
        }
    },

    /**
     * 生命周期函数--监听页面隐藏
     */
    onHide() {
        this.stopPolling();
    },

    /**
     * 发送消息
     */
    async sendTap() {
        if (!this.data.content || !this.data.content.trim()) {
            wx.showToast({
                title: '请输入内容',
                icon: 'none'
            });
            return;
        }

        const userId = getApp().globalData.userInfo?.id;
        if (!userId) {
            wx.showToast({
                title: '请先登录',
                icon: 'none'
            });
            return;
        }

        const content = this.data.content.trim();
        
        // 清空输入框
        this.setData({
            content: "",
            isShow: false
        });

        // 发送消息
        await this.sendMessage(content, userId);
    },

    /**
     * 显示/隐藏功能菜单
     */
    addTap() {
        this.setData({
            isShow: !this.data.isShow
        });
    },

    /**
     * 选择文件（图片）
     */
    selectFileTap() {
        this.setData({
            isShow: false
        });

        wx.chooseImage({
            count: 1,
            sizeType: ['compressed'],
            sourceType: ['album', 'camera'],
            success: async (res) => {
                const tempFilePaths = res.tempFilePaths;
                
                // 显示loading
                wx.showLoading({
                    title: '上传中...',
                });

                const baseURL = wx.getStorageSync('baseURL');
                wx.uploadFile({
                    url: `${baseURL}/file/upload`,
                    filePath: res.tempFilePaths[0],
                    name: 'file',
                    header: {
                        'Token': wx.getStorageSync('token')
                    },
                    success: async (uploadFileRes) => {
                        let result = JSON.parse(uploadFileRes.data);
                        if (result.code == 0) {
                            const userId = getApp().globalData.userInfo.id;
                            // 发送图片消息
                            await this.sendMessage('upload/' + result.file, userId);
                            wx.hideLoading();
                        } else {
                            wx.hideLoading();
                            wx.showToast({
                                title: result.msg,
                                icon: 'none',
                                duration: 2000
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
            }
        });
    },

    /**
     * 发送消息到后端
     * @param {String} ask 用户消息内容
     * @param {Number} userId 用户ID
     */
    async sendMessage(ask, userId) {
        try {
            console.log("发送消息:", ask);
            
            // 调用后端接口保存用户问题
            // 后端会自动调用AI获取回复并保存
            const personAsk = {
                ask: ask
            };
            await chatAdd(personAsk);

            // 立即刷新聊天记录（显示用户问题）
            await this.loadChatHistory();

            // 启动轮询，等待AI回复
            this.startPolling();

        } catch (error) {
            console.error("发送消息失败:", error);
            wx.showToast({
                title: '发送失败，请重试',
                icon: 'none'
            });
        }
    },

    /**
     * 启动轮询，检查AI回复
     */
    startPolling() {
        // 先清除旧的定时器
        this.stopPolling();

        let pollCount = 0;
        const maxPollCount = 10; // 最多轮询10次（10秒）
        
        // 记录当前数据库记录数（不是拆分后的消息数）
        const startRecordCount = this.data.chatHistory ? 
            Math.ceil(this.data.chatHistory.length / 2) : 0;

        this.setData({
            timer: setInterval(async () => {
                pollCount++;
                
                try {
                    const { data } = await addtime("addtime", "asc", 1000);
                    const currentRecordCount = data.list?.length || 0;

                    // 检查是否有新的数据库记录（说明有AI回复了）
                    if (currentRecordCount > startRecordCount) {
                        console.log("检测到AI回复，刷新聊天记录");
                        this.dataFormat(data);
                        
                        // 收到回复后停止轮询
                        this.stopPolling();
                    }

                    // 超过最大轮询次数，停止轮询
                    if (pollCount >= maxPollCount) {
                        console.log("轮询超时，停止轮询");
                        this.stopPolling();
                        
                        // 最后再刷新一次
                        this.loadChatHistory();
                    }
                } catch (error) {
                    console.error("轮询出错:", error);
                }
            }, 1000) // 每秒轮询一次
        });
    },

    /**
     * 停止轮询
     */
    stopPolling() {
        if (this.data.timer) {
            clearInterval(this.data.timer);
            this.setData({
                timer: null
            });
        }
    },

    /**
     * 格式化聊天数据
     * 将每条记录拆分为用户问题和AI回复两条显示
     */
    dataFormat(data) {
        const url = wx.getStorageSync('baseURL') + '/';
        const result = [];
        
        data.list.forEach(item => {
            // 1. 先添加用户问题
            if (item.ask) {
                let askContent = item.ask;
                
                // 处理图片消息
                if (askContent.slice(-4) == '.jpg' || 
                    askContent.slice(-4) == '.png' || 
                    askContent.slice(-5) == '.avif' ||
                    askContent.slice(-5) == '.jpeg') {
                    const askUrl = url + askContent;
                    askContent = `<img src="${askUrl}" style="width: 30vw;height: 24vh;" alt="图像">`;
                } else {
                    askContent = `<p>${askContent}</p>`;
                }
                
                result.push({
                    id: item.id + '_ask',
                    ask: askContent,
                    adminid: null,  // 用户消息，adminid为null
                    userid: item.userid
                });
            }
            
            // 2. 再添加AI/客服回复
            if (item.reply) {
                result.push({
                    id: item.id + '_reply',
                    reply: item.reply,
                    adminid: item.adminid,  // 0表示AI，>0表示人工客服
                    userid: item.userid
                });
            }
        });

        const num = result.length - 1;
        this.setData({
            chatHistory: result,
            currentIndex: `i${num}`,
            lastMessageCount: result.length
        });
        
        // 小程序的setData会自动触发scroll-view滚动到currentIndex指定的位置
    },

    /**
     * 转人工客服提示
     */
    transferToHuman() {
        this.setData({
            isShow: false
        });

        wx.showModal({
            title: '转人工客服',
            content: '如AI客服无法解答您的问题，您可以留言，工作人员会尽快回复您。或者拨打客服电话：400-xxx-xxxx',
            confirmText: '我知道了',
            showCancel: false
        });
    },

    /**
     * 生命周期函数--监听页面卸载
     */
    onUnload() {
        this.stopPolling();
    },

    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh() {
        this.loadChatHistory().then(() => {
            wx.stopPullDownRefresh();
        });
    },

    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom() {

    },

    /**
     * 用户点击右上角分享
     */
    onShareAppMessage() {

    },
})