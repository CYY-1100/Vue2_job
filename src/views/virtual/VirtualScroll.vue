<template>
  <div class="virtual-scroll-page">
    <el-card class="header-card">
      <div class="header-content">
        <h2>虚拟滚动列表</h2>
        <p>数据量：{{ totalCount }} 条 | 可视区域：{{ visibleCount }} 条</p>
      </div>
    </el-card>

    <el-card class="list-card">
      <div
        ref="container"
        class="virtual-list-container"
        @scroll="handleScroll"
      >
        <div class="phantom" :style="{ height: totalHeight + 'px' }"></div>
        <div class="list-content" :style="{ transform: `translateY(${offsetY}px)` }">
          <div
            v-for="item in visibleData"
            :key="item.id"
            class="list-item"
            :class="{ active: item.id === selectedId }"
            @click="handleClick(item)"
          >
            <div class="item-avatar">
              <el-avatar :size="40" :src="item.avatar">{{ item.id }}</el-avatar>
            </div>
            <div class="item-info">
              <div class="item-title">{{ item.name }}</div>
              <div class="item-desc">{{ item.description }}</div>
            </div>
            <div class="item-meta">
              <el-tag size="small" :type="getTagType(item.status)">
                {{ getStatusText(item.status) }}
              </el-tag>
              <span class="item-time">{{ item.time }}</span>
            </div>
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'VirtualScroll',
  data() {
    return {
      totalCount: 10000,
      itemHeight: 72,
      containerHeight: 0,
      offsetY: 0,
      startIndex: 0,
      selectedId: null,
      listData: []
    }
  },
  computed: {
    totalHeight() {
      return this.totalCount * this.itemHeight
    },
    visibleCount() {
      return Math.ceil(this.containerHeight / this.itemHeight) + 5
    },
    visibleData() {
      return this.listData.slice(this.startIndex, this.startIndex + this.visibleCount)
    }
  },
  mounted() {
    this.generateData()
    this.updateContainerHeight()
    window.addEventListener('resize', this.updateContainerHeight)
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.updateContainerHeight)
  },
  methods: {
    generateData() {
      const names = ['张伟', '王芳', '李娜', '刘洋', '陈明', '杨丽', '赵强', '黄敏', '周杰', '吴婷']
      const statuses = [0, 1, 2]
      this.listData = Array.from({ length: this.totalCount }, (_, index) => ({
        id: index,
        name: `${names[index % names.length]}_${index + 1}`,
        description: `这是第 ${index + 1} 条数据的描述信息`,
        status: statuses[index % statuses.length],
        time: this.formatTime(index),
        avatar: `https://i.pravatar.cc/100?img=${index % 70}`
      }))
    },
    formatTime(index) {
      const date = new Date()
      date.setDate(date.getDate() - (index % 30))
      return `${date.getMonth() + 1}-${date.getDate()} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
    },
    updateContainerHeight() {
      this.containerHeight = this.$refs.container ? this.$refs.container.clientHeight : 500
    },
    handleScroll(e) {
      const scrollTop = e.target.scrollTop
      this.startIndex = Math.floor(scrollTop / this.itemHeight)
      this.offsetY = this.startIndex * this.itemHeight
    },
    handleClick(item) {
      this.selectedId = item.id
      this.$message.info(`选中了：${item.name}`)
    },
    getTagType(status) {
      const types = ['', 'success', 'warning']
      return types[status]
    },
    getStatusText(status) {
      const texts = ['待处理', '已完成', '进行中']
      return texts[status]
    }
  }
}
</script>

<style scoped>
.virtual-scroll-page {
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.header-card {
  flex-shrink: 0;
}

.header-content h2 {
  margin: 0 0 10px 0;
  color: #303133;
}

.header-content p {
  margin: 0;
  color: #909399;
  font-size: 14px;
}

.list-card {
  flex: 1;
  overflow: hidden;
}

.list-card ::v-deep .el-card__body {
  padding: 0;
}

.virtual-list-container {
  height: 100%;
  overflow-y: auto;
  position: relative;
}

.phantom {
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
  z-index: -1;
}

.list-content {
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
}

.list-item {
  height: 72px;
  display: flex;
  align-items: center;
  padding: 0 20px;
  border-bottom: 1px solid #ebeef5;
  cursor: pointer;
  transition: background-color 0.2s;
}

.list-item:hover {
  background-color: #f5f7fa;
}

.list-item.active {
  background-color: #ecf5ff;
}

.item-avatar {
  margin-right: 15px;
  flex-shrink: 0;
}

.item-info {
  flex: 1;
  min-width: 0;
}

.item-title {
  font-size: 15px;
  font-weight: 500;
  color: #303133;
  margin-bottom: 4px;
}

.item-desc {
  font-size: 13px;
  color: #909399;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item-meta {
  display: flex;
  align-items: center;
  gap: 15px;
  flex-shrink: 0;
  margin-left: 20px;
}

.item-time {
  font-size: 13px;
  color: #c0c4cc;
  width: 70px;
  text-align: right;
}
</style>