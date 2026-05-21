<template>
    <div class="data-analysis-container">
        <!-- 数据概览卡片已完全删除 -->

        <!-- 图表区域（完全删除领养趋势图组件） -->
        <el-row :gutter="20" class="chart-row">
            <!-- 原领养趋势图已删除 -->
        </el-row>

        <!-- 其他图表区域（保留非领养/非送养相关） -->
        <el-row :gutter="20" class="chart-row">
            <!-- 宠物类型分布 -->
            <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                <el-card class="chart-card">
                    <template #header>
                        <span>宠物类型分布</span>
                    </template>
                    <div ref="petTypeChart" class="chart"></div>
                </el-card>
            </el-col>

            <!-- 领养成功率（若无需则可删除，此处保留非趋势类图表） -->
            <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                <el-card class="chart-card">
                    <template #header>
                        <span>领养成功率统计</span>
                    </template>
                    <div ref="successRateChart" class="chart"></div>
                </el-card>
            </el-col>
        </el-row>

        <el-row :gutter="20" class="chart-row">
            <!-- 用户地域分布 -->
            <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                <el-card class="chart-card">
                    <template #header>
                        <span>用户地域分布</span>
                    </template>
                    <div ref="cityChart" class="chart"></div>
                </el-card>
            </el-col>

            <!-- 跟踪评价分析 -->
            <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                <el-card class="chart-card">
                    <template #header>
                        <span>领养跟踪评价分析</span>
                    </template>
                    <div ref="zhuizongChart" class="chart"></div>
                </el-card>
            </el-col>
        </el-row>


    </div>
</template>

<script setup>
import { ref, onMounted, getCurrentInstance, nextTick } from 'vue'
import * as echarts from 'echarts'

const context = getCurrentInstance()?.appContext.config.globalProperties

// 图表引用（删除救助站排名引用）
const petTypeChart = ref(null)
const successRateChart = ref(null)
const cityChart = ref(null)
const zhuizongChart = ref(null)

// 图表实例（删除救助站排名实例）
let petTypeChartInstance = null
let successRateChartInstance = null
let cityChartInstance = null
let zhuizongChartInstance = null

// 数据概览已完全删除

// 加载宠物类型分布（保留非趋势类接口，若无需可删除）
const loadPetType = async () => {
    try {
        const res = await context?.$http({
            url: 'dataanalysis/lingyang/type',
            method: 'get'
        })
        if (res && res.data && res.data.data && res.data.data.length > 0) {
            initPetTypeChart(res.data.data)
        } else {
            initPetTypeChart([{ dimension: '暂无数据', count: 0 }])
        }
    } catch (error) {
        console.error('加载宠物类型失败:', error)
        initPetTypeChart([{ dimension: '加载失败', count: 0 }])
    }
}

// 加载领养成功率（若无需可删除，此处保留）
const loadSuccessRate = async () => {
    try {
        const res = await context?.$http({
            url: 'dataanalysis/lingyang/successrate',
            method: 'get'
        })
        if (res && res.data && res.data.data) {
            initSuccessRateChart(res.data.data)
        }
    } catch (error) {
        console.error('加载成功率失败:', error)
    }
}

// 加载用户地域分布
const loadUserCity = async () => {
    try {
        const res = await context?.$http({
            url: 'dataanalysis/user/city',
            method: 'get'
        })
        if (res && res.data && res.data.data) {
            initCityChart(res.data.data)
        }
    } catch (error) {
        console.error('加载地域分布失败:', error)
    }
}

// 加载跟踪评价
const loadZhuizong = async () => {
    try {
        const res = await context?.$http({
            url: 'dataanalysis/zhuizong/pingjia',
            method: 'get'
        })
        if (res && res.data && res.data.data) {
            initZhuizongChart(res.data.data)
        }
    } catch (error) {
        console.error('加载跟踪评价失败:', error)
    }
}

// 初始化宠物类型饼图
const initPetTypeChart = (data) => {
    if (!petTypeChartInstance) {
        petTypeChartInstance = echarts.init(petTypeChart.value)
    }
    const chartData = data.map(item => ({ name: item.dimension || item.type || '未知', value: item.count || 0 }))
    const option = {
        tooltip: { trigger: 'item', backgroundColor: 'rgba(50, 50, 50, 0.9)', borderColor: '#333', textStyle: { color: '#fff' } },
        legend: { orient: 'vertical', right: '10%', top: 'center', textStyle: { color: '#999' } },
        series: [{
            name: '宠物类型',
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['40%', '50%'],
            avoidLabelOverlap: false,
            itemStyle: { borderRadius: 10, borderColor: '#1a1a1a', borderWidth: 2 },
            label: { show: false, position: 'center' },
            emphasis: { label: { show: true, fontSize: 20, fontWeight: 'bold', color: '#fff' } },
            labelLine: { show: false },
            data: chartData
        }]
    }
    petTypeChartInstance.setOption(option)
}

// 初始化成功率柱状图
const initSuccessRateChart = (data) => {
    if (!successRateChartInstance) {
        successRateChartInstance = echarts.init(successRateChart.value)
    }
    const categories = data.map(item => item.dimension || item.category || '')
    const rates = data.map(item => typeof (item.count || item.rate) === 'number' ? (item.count || item.rate) : 0)
    const option = {
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, backgroundColor: 'rgba(50, 50, 50, 0.9)', borderColor: '#333', textStyle: { color: '#fff' } },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: { type: 'category', data: categories, axisLine: { lineStyle: { color: '#666' } }, axisLabel: { color: '#999' } },
        yAxis: { type: 'value', max: 100, axisLine: { lineStyle: { color: '#666' } }, axisLabel: { color: '#999', formatter: '{value}%' }, splitLine: { lineStyle: { color: '#333' } } },
        series: [{
            name: '成功率',
            type: 'bar',
            data: rates,
            itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: '#43e97b' }, { offset: 1, color: '#38f9d7' }]), borderRadius: [5, 5, 0, 0] },
            label: { show: true, position: 'top', formatter: '{c}%', color: '#43e97b' }
        }]
    }
    successRateChartInstance.setOption(option)
}

// 初始化地域分布柱状图
const initCityChart = (data) => {
    if (!cityChartInstance) {
        cityChartInstance = echarts.init(cityChart.value)
    }
    const cities = data.map(item => item.dimension || item.city || '')
    const counts = data.map(item => item.count || 0)
    const option = {
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, backgroundColor: 'rgba(50, 50, 50, 0.9)', borderColor: '#333', textStyle: { color: '#fff' } },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: { type: 'value', axisLine: { lineStyle: { color: '#666' } }, axisLabel: { color: '#999' }, splitLine: { lineStyle: { color: '#333' } } },
        yAxis: { type: 'category', data: cities, axisLine: { lineStyle: { color: '#666' } }, axisLabel: { color: '#999' } },
        series: [{
            name: '用户数',
            type: 'bar',
            data: counts,
            itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [{ offset: 0, color: '#4facfe' }, { offset: 1, color: '#00f2fe' }]), borderRadius: [0, 5, 5, 0] },
            label: { show: true, position: 'right', color: '#4facfe' }
        }]
    }
    cityChartInstance.setOption(option)
}

// 初始化跟踪评价饼图
const initZhuizongChart = (data) => {
    if (!zhuizongChartInstance) {
        zhuizongChartInstance = echarts.init(zhuizongChart.value)
    }
    const chartData = data.map(item => ({ name: item.dimension || '未知', value: item.count || 0 }))
    const option = {
        tooltip: { trigger: 'item', backgroundColor: 'rgba(50, 50, 50, 0.9)', borderColor: '#333', textStyle: { color: '#fff' } },
        legend: { orient: 'vertical', right: '10%', top: 'center', textStyle: { color: '#999' } },
        series: [{
            name: '评价',
            type: 'pie',
            radius: '70%',
            center: ['40%', '50%'],
            data: chartData,
            emphasis: { itemStyle: { shadowBlur: 10, shadowOffsetX: 0, shadowColor: 'rgba(0, 0, 0, 0.5)' } },
            label: { color: '#999' }
        }]
    }
    zhuizongChartInstance.setOption(option)
}

// 窗口大小改变处理（删除救助站排名图表的 resize 调用）
const handleResize = () => {
    petTypeChartInstance?.resize()
    successRateChartInstance?.resize()
    cityChartInstance?.resize()
    zhuizongChartInstance?.resize()
}

// 初始化（删除overview和救助站排名请求调用）
onMounted(() => {
    nextTick(() => {
        loadPetType()     // 若无需宠物类型图表，可删除此调用
        loadSuccessRate() // 若无需成功率图表，可删除此调用
        loadUserCity()
        loadZhuizong()
        window.addEventListener('resize', handleResize)
    })
})
</script>

<style lang="scss" scoped>
.data-analysis-container {
    padding: 20px;
    background: #1a1a1a;
    min-height: calc(100vh - 100px);
}

.chart-row {
    margin-bottom: 20px;
}

.chart-card {
    background: #24262d;
    border: 1px solid #333;
    border-radius: 8px;
    height: 400px;

    :deep(.el-card__header) {
        background: #2a2c35;
        border-bottom: 1px solid #333;
        padding: 15px 20px;

        .card-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            color: #fff;
            font-size: 16px;
            font-weight: 500;
        }
    }

    :deep(.el-card__body) {
        padding: 20px;
        height: calc(100% - 57px);
    }

    .chart {
        width: 100%;
        height: 100%;
    }
}

:deep(.el-select) {
    .el-input__wrapper {
        background: #1a1a1a;
        border: 1px solid #444;

        .el-input__inner {
            color: #fff;
        }
    }
}

@media (max-width: 768px) {
    .data-analysis-container {
        padding: 10px;
    }

    .chart-card {
        height: 350px;
        margin-bottom: 15px;
    }
}
</style>