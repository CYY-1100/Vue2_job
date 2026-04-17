<template>
  <div class="dashboard">
    <div class="stats-container">
      <el-card class="stat-card" shadow="hover">
        <div class="stat-content">
          <div class="stat-icon blue">
            <i class="el-icon-document"></i>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ stats.totalTasks }}</div>
            <div class="stat-label">总任务数</div>
          </div>
        </div>
      </el-card>

      <el-card class="stat-card" shadow="hover">
        <div class="stat-content">
          <div class="stat-icon green">
            <i class="el-icon-circle-check"></i>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ stats.completed }}</div>
            <div class="stat-label">已完成</div>
          </div>
        </div>
      </el-card>

      <el-card class="stat-card" shadow="hover">
        <div class="stat-content">
          <div class="stat-icon orange">
            <i class="el-icon-loading"></i>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ stats.inProgress }}</div>
            <div class="stat-label">进行中</div>
          </div>
        </div>
      </el-card>

      <el-card class="stat-card" shadow="hover">
        <div class="stat-content">
          <div class="stat-icon red">
            <i class="el-icon-circle-close"></i>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ stats.failed }}</div>
            <div class="stat-label">失败数</div>
          </div>
        </div>
      </el-card>
    </div>

    <div class="charts-container">
      <div class="charts-row">
        <el-card class="chart-card" shadow="hover">
          <BaseChart type="line" :data="trendData" height="300px" />
        </el-card>

        <el-card class="chart-card" shadow="hover">
          <BaseChart type="bar" :data="categoryData" height="300px" />
        </el-card>
      </div>

      <el-card shadow="hover">
        <BaseChart type="pie" :data="pieData" height="300px" />
      </el-card>
    </div>
  </div>
</template>

<script>
import BaseChart from '@/components/BaseChart'

export default {
  name: 'Dashboard',
  components: { BaseChart },
  data() {
    return {
      stats: {
        totalTasks: 0,
        completed: 0,
        inProgress: 0,
        failed: 0
      },
      trendData: {
        title: '近7天任务趋势',
        xAxisData: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
        seriesName: '任务数',
        seriesData: [120, 200, 150, 80, 270, 130, 200]
      },
      categoryData: {
        title: '任务类型统计',
        xAxisData: ['开发', '测试', '设计', '运维', '需求'],
        seriesName: '任务数',
        seriesData: [45, 30, 25, 18, 12]
      },
      pieData: {
        title: '任务状态占比',
        seriesData: [
          { value: 856, name: '已完成' },
          { value: 312, name: '进行中' },
          { value: 66, name: '失败' },
          { value: 120, name: '待处理' }
        ]
      }
    }
  },
  mounted() {
    this.fetchStats()
  },
  methods: {
    fetchStats() {
      setTimeout(() => {
        this.stats = {
          totalTasks: 1234,
          completed: 856,
          inProgress: 312,
          failed: 66
        }
        this.updatePieData()
      }, 500)
    },
    updatePieData() {
      this.pieData.seriesData = [
        { value: this.stats.completed, name: '已完成' },
        { value: this.stats.inProgress, name: '进行中' },
        { value: this.stats.failed, name: '失败' },
        { value: this.stats.totalTasks - this.stats.completed - this.stats.inProgress - this.stats.failed, name: '待处理' }
      ]
    }
  }
}
</script>

<style scoped>
.dashboard {
  padding: 0;
}

.stats-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.stat-card {
  border-radius: 8px;
}

.stat-card ::v-deep .el-card__body {
  padding: 20px;
}

.stat-content {
  display: flex;
  align-items: center;
}

.stat-icon {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20px;
}

.stat-icon i {
  font-size: 28px;
  color: #fff;
}

.stat-icon.blue {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.stat-icon.green {
  background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
}

.stat-icon.orange {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.stat-icon.red {
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
}

.stat-info {
  flex: 1;
}

.stat-value {
  font-size: 32px;
  font-weight: 700;
  color: #303133;
  line-height: 1;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 14px;
  color: #909399;
}

.charts-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.charts-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 20px;
}

.chart-card {
  border-radius: 8px;
}

.chart-card ::v-deep .el-card__body {
  padding: 20px;
}

.chart-pie {
  max-width: 600px;
  margin: 0 auto;
}
</style>
