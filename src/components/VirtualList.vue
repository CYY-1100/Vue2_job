<template>
  <div class="virtual-list-container" :style="{ height: containerHeight + 'px' }" @scroll="handleScroll">
    <div class="virtual-list-phantom" :style="{ height: listHeight + 'px' }"></div>
    <div class="virtual-list-content" :style="{ transform: `translateY(${offsetY}px)` }">
      <div
        v-for="item in visibleData"
        :key="item.id"
        class="virtual-list-item"
        :style="{ height: itemHeight + 'px' }"
      >
        {{ item.text }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'VirtualList',
  data() {
    return {
      // 列表数据
      listData: [],
      // 列表项高度（固定）
      itemHeight: 50,
      // 容器高度
      containerHeight: 500,
      // 偏移量
      offsetY: 0,
      // 起始索引
      startIndex: 0,
      // 缓冲项数量
      bufferSize: 5
    }
  },
  computed: {
    // 列表总高度
    listHeight() {
      return this.listData.length * this.itemHeight
    },
    // 可见区域能显示的列表项数量
    visibleCount() {
      return Math.ceil(this.containerHeight / this.itemHeight)
    },
    // 可见的数据
    visibleData() {
      const start = Math.max(0, this.startIndex - this.bufferSize)
      const end = Math.min(this.listData.length, this.startIndex + this.visibleCount + 1 + this.bufferSize)
      return this.listData.slice(start, end)
    }
  },
  created() {
    // 生成 10000 条测试数据
    this.listData = Array.from({ length: 10000 }, (_, index) => ({
      id: index,
      text: `第 ${index + 1} 行数据`
    }))
  },
  methods: {
    handleScroll(e) {
      const scrollTop = e.target.scrollTop
      // 计算起始索引
      this.startIndex = Math.floor(scrollTop / this.itemHeight)
      // 计算偏移量
      this.offsetY = this.startIndex * this.itemHeight
    }
  }
}
</script>

<style scoped>
.virtual-list-container {
  position: relative;
  overflow-y: auto;
  border: 1px solid #ddd;
  margin: 20px auto;
  width: 600px;
}

.virtual-list-phantom {
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
  z-index: -1;
}

.virtual-list-content {
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
}

.virtual-list-item {
  display: flex;
  align-items: center;
  padding: 0 20px;
  border-bottom: 1px solid #eee;
  box-sizing: border-box;
}

.virtual-list-item:hover {
  background-color: #f5f7fa;
}
</style>