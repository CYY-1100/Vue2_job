<template>
  <div class="image-gallery">
    <el-card class="gallery-header">
      <div class="header-content">
        <h2>图片懒加载示例</h2>
        <p>共 {{ imageList.length }} 张图片，已加载 {{ loadedCount }} 张</p>
      </div>
    </el-card>

    <el-card class="gallery-content">
      <div class="image-grid" ref="imageGrid">
        <div v-for="item in imageList" :key="item.id" class="image-item">
          <img v-if="item.loaded" :src="item.url" :alt="item.title" class="loaded" />
          <div v-else class="placeholder">
            <i class="el-icon-picture-outline"></i>
          </div>
          <div class="image-info">
            <span>{{ item.title }}</span>
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'ImageGallery',
  data() {
    return {
      imageList: [],
      loadedCount: 0,
      observer: null,
      loadedImages: new Set()
    }
  },
  mounted() {
    this.generateImageList()
    this.initObserver()
    this.loadVisibleImages()
  },
  beforeDestroy() {
    if (this.observer) {
      this.observer.disconnect()
    }
  },
  methods: {
    generateImageList() {
      const list = []
      for (let i = 1; i <= 5000; i++) {
        list.push({
          id: i,
          url: `https://picsum.photos/id/${i % 1000}/300/200`,
          title: `图片 ${i}`,
          loaded: false
        })
      }
      this.imageList = list
    },
    initObserver() {
      if ('IntersectionObserver' in window) {
        this.observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              const index = parseInt(entry.target.dataset.index)
              this.loadImage(index)
              this.observer.unobserve(entry.target)
            }
          })
        }, {
          root: null,
          rootMargin: '100px',
          threshold: 0.1
        })
      } else {
        this.imageList.forEach((item, index) => {
          this.loadImage(index)
        })
      }
    },
    loadImage(index) {
      if (this.loadedImages.has(index)) return

      const item = this.imageList[index]
      if (item && !item.loaded) {
        const img = new Image()
        img.onload = () => {
          this.$set(this.imageList, index, { ...item, loaded: true })
          this.loadedImages.add(index)
          this.loadedCount++
        }
        img.src = item.url
      }
    },
    loadVisibleImages() {
      if (!this.observer) return

      this.$nextTick(() => {
        const items = this.$refs.imageGrid.querySelectorAll('.image-item')
        items.forEach((item, index) => {
          item.dataset.index = index
          this.observer.observe(item)
        })
      })
    }
  }
}
</script>

<style scoped>
.image-gallery {
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.gallery-header {
  flex-shrink: 0;
}

.header-content h2 {
  margin: 0 0 10px 0;
  color: #303133;
}

.header-content p {
  margin: 0;
  color: #909399;
}

.gallery-content {
  flex: 1;
  overflow: auto;
}

.image-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 15px;
  padding: 5px;
}

.image-item {
  position: relative;
  aspect-ratio: 3/2;
  border-radius: 8px;
  overflow: hidden;
  background-color: #f5f7fa;
}

.image-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.image-item:hover img {
  transform: scale(1.05);
}

.placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.placeholder i {
  font-size: 40px;
  color: #fff;
  opacity: 0.6;
}

.image-info {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 8px 10px;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
  color: #fff;
  font-size: 12px;
}

.loaded {
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>