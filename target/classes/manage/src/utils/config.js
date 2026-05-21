const config = {
    get() {
        return {
            url : process.env.VUE_APP_BASE_API_URL + process.env.VUE_APP_BASE_API + '/',
            name: process.env.VUE_APP_BASE_API,
            // 退出到首页链接
            indexUrl: 'http://localhost:8080/project/client/h5/index.html'
        }
    },
    getProjectName(){
        return {
            projectName: "宠物疫苗接种记录与提醒系统"
        } 
    }
}
export default config
