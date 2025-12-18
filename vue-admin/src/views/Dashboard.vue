<template>
  <el-container style="height: 100vh">
    <el-header class="header">
      <div class="header-content">
        <h2>Quiz后台管理系统</h2>
        <div class="user-info">
          <el-dropdown @command="handleCommand">
            <span class="el-dropdown-link">
              管理员 <el-icon class="el-icon--right"><arrow-down /></el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="logout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </div>
    </el-header>
    
    <el-container>
      <el-aside width="200px">
        <el-menu
          :default-active="$route.path"
          class="menu"
          router
        >
          <el-menu-item index="/users">
            <el-icon><User /></el-icon>
            <span>用户管理</span>
          </el-menu-item>
          <el-menu-item index="/questions">
            <el-icon><QuestionFilled /></el-icon>
            <span>题目管理</span>
          </el-menu-item>
        </el-menu>
      </el-aside>
      
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script>
import { useRouter } from 'vue-router'
import { removeToken } from '../utils/auth'
import { ElMessageBox } from 'element-plus'

export default {
  name: 'Dashboard',
  setup() {
    const router = useRouter()
    
    const handleCommand = (command) => {
      if (command === 'logout') {
        ElMessageBox.confirm('确定要退出登录吗？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          // 清除token
          removeToken()
          // 跳转到登录页
          router.push('/login')
        })
      }
    }
    
    return {
      handleCommand
    }
  }
}
</script>

<style scoped>
.header {
  background-color: #409eff;
  color: white;
  line-height: 60px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.menu {
  height: 100%;
  border-right: none;
}

.el-main {
  background-color: #f5f5f5;
}
</style>