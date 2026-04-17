<template>
  <div ref="chartRef" class="base-chart" :style="{ width: width, height: height }"></div>
</template>

<script>
import * as echarts from 'echarts'

export default {
  name: 'BaseChart',
  props: {
    type: {
      type: String,
      default: 'line',
      validator: val => ['line', 'bar', 'pie'].includes(val)
    },
    title: {
      type: String,
      default: ''
    },
    data: {
      type: Object,
      required: true
    },
    width: {
      type: String,
      default: '100%'
    },
    height: {
      type: String,
      default: '300px'
    }
  },
  data() {
    return {
      chart: null
    }
  },
  watch: {
    data: {
      handler() {
        this.setOption()
      },
      deep: true
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.initChart()
    })
    window.addEventListener('resize', this.handleResize)
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.handleResize)
    if (this.chart) {
      this.chart.dispose()
      this.chart = null
    }
  },
  methods: {
    initChart() {
      if (!this.$refs.chartRef) return
      const width = this.$refs.chartRef.clientWidth
      const height = this.$refs.chartRef.clientHeight
      if (width === 0 || height === 0) {
        setTimeout(() => this.initChart(), 100)
        return
      }
      this.chart = echarts.init(this.$refs.chartRef)
      this.setOption()
    },
    setOption() {
      if (!this.chart) return

      const optionMap = {
        line: this.getLineOption(),
        bar: this.getBarOption(),
        pie: this.getPieOption()
      }

      this.chart.setOption(optionMap[this.type] || optionMap.line)
    },
    getLineOption() {
      return {
        title: {
          text: this.title,
          left: 'center',
          textStyle: { fontSize: 14, fontWeight: 'normal' }
        },
        tooltip: { trigger: 'axis' },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: {
          type: 'category',
          data: this.data.xAxisData || [],
          boundaryGap: false
        },
        yAxis: { type: 'value' },
        series: [{
          name: this.data.seriesName || '',
          type: 'line',
          smooth: true,
          data: this.data.seriesData || [],
          areaStyle: { opacity: 0.3 },
          itemStyle: { color: '#409EFF' }
        }]
      }
    },
    getBarOption() {
      return {
        title: {
          text: this.title,
          left: 'center',
          textStyle: { fontSize: 14, fontWeight: 'normal' }
        },
        tooltip: { trigger: 'axis' },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: {
          type: 'category',
          data: this.data.xAxisData || []
        },
        yAxis: { type: 'value' },
        series: [{
          name: this.data.seriesName || '',
          type: 'bar',
          data: this.data.seriesData || [],
          itemStyle: { color: '#67C23A' }
        }]
      }
    },
    getPieOption() {
      return {
        title: {
          text: this.title,
          left: 'center',
          textStyle: { fontSize: 14, fontWeight: 'normal' }
        },
        tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
        legend: {
          orient: 'vertical',
          right: '10%',
          top: 'center'
        },
        series: [{
          type: 'pie',
          radius: ['40%', '70%'],
          center: ['35%', '50%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 10,
            borderColor: '#fff',
            borderWidth: 2
          },
          label: { show: false },
          emphasis: {
            label: { show: true, fontSize: 14, fontWeight: 'bold' }
          },
          data: this.data.seriesData || []
        }]
      }
    },
    handleResize() {
      if (this.chart) {
        this.chart.resize()
      }
    }
  }
}
</script>

<style scoped>
.base-chart {
  min-height: 300px;
}
</style>
