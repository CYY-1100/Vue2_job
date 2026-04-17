<template>
  <div class="home-container">
    <!-- 顶部导航栏 -->
    <el-header class="header">
      <div class="logo">
        <i class="el-icon-s-platform" />
        <span>Vue2 Job 管理系统</span>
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

    <!-- 主体内容区 -->
    <el-container class="main-container">
      <!-- 侧边菜单 -->
      <el-aside width="200px" class="aside">
        <el-menu
          default-active="1"
          class="menu"
          background-color="#304156"
          text-color="#bfcbd9"
          active-text-color="#409EFF"
        >
          <el-menu-item index="1" @click="$router.push('/home')">
            <i class="el-icon-s-home" />
            <span slot="title">首页</span>
          </el-menu-item>
          <el-menu-item index="2" @click="$router.push('/virtual-list')">
            <i class="el-icon-s-data" />
            <span slot="title">虚拟列表</span>
          </el-menu-item>
          <el-menu-item index="3">
            <i class="el-icon-s-order" />
            <span slot="title">任务管理</span>
          </el-menu-item>
          <el-menu-item index="4">
            <i class="el-icon-s-tools" />
            <span slot="title">系统设置</span>
          </el-menu-item>
        </el-menu>
      </el-aside>

      <!-- 内容区域 -->
      <el-main class="main">
        <div class="welcome-card">
          <h1>欢迎使用 Vue2 Job 管理系统</h1>
          <p>登录成功！这是您的新首页。</p>
          <div class="stats-row">
            <el-card class="stat-card" shadow="hover">
              <div class="stat-icon blue">
                <i class="el-icon-s-order" />
              </div>
              <div class="stat-info">
                <div class="stat-number">128</div>
                <div class="stat-label">总任务数</div>
              </div>
            </el-card>
            <el-card class="stat-card" shadow="hover">
              <div class="stat-icon green">
                <i class="el-icon-success" />
              </div>
              <div class="stat-info">
                <div class="stat-number">98</div>
                <div class="stat-label">已完成</div>
              </div>
            </el-card>
            <el-card class="stat-card" shadow="hover">
              <div class="stat-icon orange">
                <i class="el-icon-time" />
              </div>
              <div class="stat-info">
                <div class="stat-number">30</div>
                <div class="stat-label">进行中</div>
              </div>
            </el-card>
          </div>
        </div>
      </el-main>
    </el-container>
  </div>
</template>

<script>
export default {
  name: 'Home',
  methods: {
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
          })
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
  background-color: #fff;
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
  color: #409EFF;
}

.logo i {
  font-size: 28px;
  margin-right: 10px;
}

.user-info {
  cursor: pointer;
}

.user-name {
  color: #606266;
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
