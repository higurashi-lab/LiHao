import {
    createRouter,
    createWebHashHistory
} from 'vue-router'
import discusschongwuxinxi from '@/views/discusschongwuxinxi/list'
import chongwuxinxi from '@/views/chongwuxinxi/list'
import news from '@/views/news/list'
import chongwulingyang from '@/views/chongwulingyang/list'
import yonghu from '@/views/yonghu/list'
import chat from '@/views/chat/list'
import lingyangxuqiu from '@/views/lingyangxuqiu/list'
import messages from '@/views/messages/list'
import storeup from '@/views/storeup/list'
import config from '@/views/config/list'
import chongwusongyang from '@/views/chongwusongyang/list'
import chongwufenlei from '@/views/chongwufenlei/list'
// 新增模块
import lingyangzhuizong from '@/views/lingyangzhuizong/list'
import dataanalysis from '@/views/dataanalysis/index'
// 新增：救助站管理
import jiuzhuzhan from '@/views/jiuzhuzhan/list'
// 新增：志愿者审核
import zhiyuanzheshenhe from '@/views/zhiyuanzheshenhe/list'
// 新增：活动管理
import activity from '@/views/activity/list'
// 新增：活动报名管理
import activityregistration from '@/views/activityregistration/list'
// 新增：健康提醒
import jiankangtixing from '@/views/jiankangtixing/list'
// 新增：托管需求
import tuoguanxuqiu from '@/views/tuoguanxuqiu/list'
// 新增：托管订单
import tuoguandingdan from '@/views/tuoguandingdan/list'


export const routes = [{
    path: '/login',
    name: 'login',
    component: () => import('../views/login.vue')
},{
    path: '/',
    name: '首页',
    component: () => import('../views/index'),
    children: [{
        path: '/',
        name: '首页',
        component: () => import('../views/HomeView.vue'),
        meta: {
            affix: true
        }
    }, {
        path: '/updatepassword',
        name: '修改密码',
        component: () => import('../views/updatepassword.vue')
    }
    ,{
        path: '/discusschongwuxinxi',
        name: '宠物信息评论',
        component: discusschongwuxinxi
    }
    ,{
        path: '/chongwuxinxi',
        name: '宠物信息',
        component: chongwuxinxi
    }
    ,{
        path: '/news',
        name: '宠物资讯',
        component: news
    }
    ,{
        path: '/chongwulingyang',
        name: '宠物领养',
        component: chongwulingyang
    }
    ,{
        path: '/yonghu',
        name: '用户',
        component: yonghu
    }
    ,{
        path: '/chat',
        name: '在线咨询',
        component: chat
    }
    ,{
        path: '/lingyangxuqiu',
        name: '领养需求',
        component: lingyangxuqiu
    }
    ,{
        path: '/messages',
        name: '在线反馈',
        component: messages
    }
    ,{
        path: '/storeup',
        name: '我的收藏',
        component: storeup
    }
    ,{
        path: '/config',
        name: '轮播图',
        component: config
    }
    ,{
        path: '/chongwusongyang',
        name: '宠物送养',
        component: chongwusongyang
    }
    ,{
        path: '/chongwufenlei',
        name: '宠物分类',
        component: chongwufenlei
    }
    // 新增:志愿者审核(仅管理端)
    ,{
        path: '/zhiyuanzheshenhe',
        name: '志愿者申请审核',
        component: zhiyuanzheshenhe
    }
   
    // 新增:活动管理(管理端)
    ,{
        path: '/activity',
        name: '活动信息',
        component: activity
    }
    // 新增:活动报名管理(管理端和用户端)
    ,{
        path: '/activityregistration',
        name: '活动报名',
        component: activityregistration
    }
    // 新增:领养跟踪(管理端和救助站都有)
    ,{
        path: '/lingyangzhuizong',
        name: '领养跟踪',
        component: lingyangzhuizong
    }
    // 新增:数据分析(仅管理端)
    ,{
        path: '/dataanalysis',
        name: '数据分析',
        component: dataanalysis
    }
    // 新增:救助站管理(仅管理端)
    ,{
        path: '/jiuzhuzhan',
        name: '救助站管理',
        component: jiuzhuzhan
    }
    // 新增:健康提醒(管理端)
    ,{
        path: '/jiankangtixing',
        name: '健康提醒',
        component: jiankangtixing
    }
    // 新增:托管需求
    ,{
        path: '/tuoguanxuqiu',
        name: '托管需求',
        component: tuoguanxuqiu
    }
    // 新增:托管订单
    ,{
        path: '/tuoguandingdan',
        name: '托管订单',
        component: tuoguandingdan
    }
    ]
},
]

const router = createRouter({
    history: createWebHashHistory(process.env.BASE_URL),
    routes
})

export default router