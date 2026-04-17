<template>
  <div class="home-container">
    <el-header class="header">
      <div class="logo">
        <i class="el-icon-s-platform" />
        <span>信息管理系统</span>
      </div>
      <div class="user-info">
        <el-dropdown @command="handleCommand">
          <span class="user-name">
            管理员 <i class="el-icon-arrow-down el-icon--right" />
          </span>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item command="profile">个人中心</el-dropdown-item>
            <el-dropdown-item command="settings">系统设置</el-dropdown-item>
            <el-dropdown-item divided command="logout">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>
    </el-header>

    <el-container class="main-container">
      <el-aside width="200px" class="aside">
        <el-menu
          :default-active="activeMenu"
          class="menu"
          background-color="#304156"
          text-color="#bfcbd9"
          active-text-color="#409EFF"
        >
          <el-menu-item index="1" @click="navigateTo('/home')">
            <i class="el-icon-s-home" />
            <span slot="title">首页</span>
          </el-menu-item>
          <el-menu-item index="2" @click="navigateTo('/home/virtual-list')">
            <i class="el-icon-s-data" />
            <span slot="title">虚拟滚动</span>
          </el-menu-item>
          <el-menu-item index="3" @click="navigateTo('/home/image-gallery')">
            <i class="el-icon-picture" />
            <span slot="title">图片懒加载</span>
          </el-menu-item>
        </el-menu>
      </el-aside>

      <el-main class="main">
        <router-view/>
      </el-main>
    </el-container>
  </div>
</template>

<script>
export default {
  name: 'Home',
  computed: {
    activeMenu() {
      const path = this.$route.path
      if (path === '/home') return '1'
      if (path === '/home/virtual-list') return '2'
      if (path === '/home/image-gallery') return '3'
      return '1'
    }
  },
  methods: {
    navigateTo(path) {
      if (this.$route.path !== path) {
        this.$router.push(path)
      }
    },
    handleCommand(command) {
      switch (command) {
        case 'logout':
          this.$confirm('确认退出登录？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            this.$message.success('已退出登录')
            this.$router.push('/login')
          }).catch(() => {})
          break
        case 'profile':
          this.$message.info('个人中心功能开发中...')
          break
        case 'settings':
          this.$message.info('系统设置功能开发中...')
          break
      }
    }
  }
}
</script>

<style scoped>
.home-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  height: 60px;
  background-color: #304156;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
}

.logo {
  display: flex;
  align-items: center;
  font-size: 20px;
  font-weight: 600;
  color: #fff;
}

.logo i {
  font-size: 28px;
  margin-right: 10px;
  color: #409EFF;
}

.user-info {
  cursor: pointer;
}

.user-name {
  color: #fff;
  font-size: 14px;
}

.main-container {
  flex: 1;
  display: flex;
}

.aside {
  background-color: #304156;
}

.menu {
  border-right: none;
  height: 100%;
}

.main {
  background-color: #f0f2f5;
  padding: 20px;
  overflow: auto;
}

.welcome-card {
  background: #fff;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.welcome-card h1 {
  margin: 0 0 10px 0;
  color: #303133;
  font-size: 24px;
}

.welcome-card p {
  margin: 0 0 30px 0;
  color: #606266;
  font-size: 14px;
}

.stats-row {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.stat-card {
  flex: 1;
  min-width: 200px;
}

.stat-card ::v-deep .el-card__body {
  display: flex;
  align-items: center;
  padding: 20px;
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 15px;
}

.stat-icon i {
  font-size: 28px;
  color: #fff;
}

.stat-icon.blue {
  background-color: #409EFF;
}

.stat-icon.green {
  background-color: #67C23A;
}

.stat-icon.orange {
  background-color: #E6A23C;
}

.stat-info {
  flex: 1;
}

.stat-number {
  font-size: 28px;
  font-weight: 600;
  color: #303133;
  line-height: 1;
  margin-bottom: 5px;
}

.stat-label {
  font-size: 14px;
  color: #909399;
}
</style>
