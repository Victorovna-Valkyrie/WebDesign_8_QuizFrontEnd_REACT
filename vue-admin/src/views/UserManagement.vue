<template>
  <div class="user-management">
    <div class="toolbar">
      <el-row :gutter="20">
        <el-col :span="8">
          <el-input 
            v-model="searchForm.keyword" 
            placeholder="请输入用户名或日期" 
            clearable
            @clear="handleSearch"
            @keyup.enter="handleSearch"
          >
            <template #append>
              <el-button @click="handleSearch">搜索</el-button>
            </template>
          </el-input>
        </el-col>
        <el-col :span="16" style="text-align: right">
          <el-button type="primary" @click="showAddDialog">添加用户</el-button>
        </el-col>
      </el-row>
    </div>
    
    <el-table 
      :data="tableData" 
      style="width: 100%; margin-top: 20px"
      v-loading="loading"
    >
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="date" label="注册日期" width="120" />
      <el-table-column prop="username" label="用户名" />
      <el-table-column prop="userType" label="用户类型">
        <template #default="scope">
          <el-tag :type="scope.row.userType === 1 ? 'primary' : 'success'">
            {{ scope.row.userType === 1 ? '管理员' : '普通用户' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="200">
        <template #default="scope">
          <el-button size="small" @click="showEditDialog(scope.row)">编辑</el-button>
          <el-button 
            size="small" 
            type="danger" 
            @click="handleDelete(scope.row)"
          >
            删除
          </el-button>
          <el-button 
            size="small" 
            @click="resetPassword(scope.row)"
          >
            重置密码
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <el-pagination
      style="margin-top: 20px; text-align: right"
      v-model:current-page="pagination.currentPage"
      v-model:page-size="pagination.pageSize"
      :page-sizes="[10, 20, 50]"
      :total="pagination.total"
      layout="total, sizes, prev, pager, next, jumper"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
    
    <!-- 添加/编辑用户对话框 -->
    <el-dialog 
      :title="dialogTitle" 
      v-model="dialogVisible" 
      width="500px"
    >
      <el-form 
        :model="userForm" 
        :rules="userFormRules" 
        ref="userFormRef"
        label-width="80px"
      >
        <el-form-item label="用户名" prop="username">
          <el-input v-model="userForm.username" />
        </el-form-item>
        <el-form-item label="密码" prop="password" v-if="isAdd">
          <el-input v-model="userForm.password" type="password" />
        </el-form-item>
        <el-form-item label="用户类型" prop="userType">
          <el-select v-model="userForm.userType" placeholder="请选择用户类型">
            <el-option label="普通用户" :value="0" />
            <el-option label="管理员" :value="1" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="submitUserForm">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import api from '../utils/api'

export default {
  name: 'UserManagement',
  setup() {
    // 表格数据
    const tableData = ref([])
    const loading = ref(false)
    
    // 分页
    const pagination = reactive({
      currentPage: 1,
      pageSize: 10,
      total: 0
    })
    
    // 搜索表单
    const searchForm = reactive({
      keyword: ''
    })
    
    // 对话框
    const dialogVisible = ref(false)
    const dialogTitle = ref('')
    const isAdd = ref(false)
    
    // 用户表单
    const userForm = reactive({
      id: null,
      username: '',
      password: '',
      userType: 0
    })
    
    const userFormRules = {
      username: [
        { required: true, message: '请输入用户名', trigger: 'blur' }
      ],
      password: [
        { required: true, message: '请输入密码', trigger: 'blur' }
      ],
      userType: [
        { required: true, message: '请选择用户类型', trigger: 'change' }
      ]
    }
    
    const userFormRef = ref(null)
    
    // 获取用户列表
    const fetchUsers = async () => {
      loading.value = true
      try {
        const params = {
          page: pagination.currentPage,
          size: pagination.pageSize,
          keyword: searchForm.keyword
        }
        
        const response = await api.get('/api/admin/users', { params })
        if (response.data.code === 1) {
          tableData.value = response.data.data.users
          pagination.total = response.data.data.total
        } else {
          ElMessage.error(response.data.message || '获取用户列表失败')
        }
      } catch (error) {
        ElMessage.error('获取用户列表时发生错误')
        console.error(error)
      } finally {
        loading.value = false
      }
    }
    
    // 搜索
    const handleSearch = () => {
      pagination.currentPage = 1
      fetchUsers()
    }
    
    // 分页
    const handleSizeChange = (val) => {
      pagination.pageSize = val
      fetchUsers()
    }
    
    const handleCurrentChange = (val) => {
      pagination.currentPage = val
      fetchUsers()
    }
    
    // 显示添加对话框
    const showAddDialog = () => {
      dialogTitle.value = '添加用户'
      isAdd.value = true
      // 重置表单
      Object.assign(userForm, {
        id: null,
        username: '',
        password: '',
        userType: 0
      })
      dialogVisible.value = true
    }
    
    // 显示编辑对话框
    const showEditDialog = (row) => {
      dialogTitle.value = '编辑用户'
      isAdd.value = false
      // 填充表单数据
      Object.assign(userForm, {
        id: row.id,
        username: row.username,
        password: '',
        userType: row.userType
      })
      dialogVisible.value = true
    }
    
    // 提交用户表单
    const submitUserForm = async () => {
      if (!userFormRef.value) return
      
      await userFormRef.value.validate(async (valid) => {
        if (valid) {
          try {
            let response
            if (isAdd.value) {
              // 添加用户
              response = await api.post('/api/admin/users', userForm)
            } else {
              // 编辑用户
              response = await api.put(`/api/admin/users/${userForm.id}`, {
                username: userForm.username,
                userType: userForm.userType
              })
            }
            
            if (response.data.code === 1) {
              ElMessage.success(isAdd.value ? '添加用户成功' : '编辑用户成功')
              dialogVisible.value = false
              fetchUsers()
            } else {
              ElMessage.error(response.data.message || (isAdd.value ? '添加用户失败' : '编辑用户失败'))
            }
          } catch (error) {
            ElMessage.error(isAdd.value ? '添加用户时发生错误' : '编辑用户时发生错误')
            console.error(error)
          }
        }
      })
    }
    
    // 删除用户
    const handleDelete = (row) => {
      ElMessageBox.confirm(`确定要删除用户 "${row.username}" 吗？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          const response = await api.delete(`/api/admin/users/${row.id}`)
          if (response.data.code === 1) {
            ElMessage.success('删除用户成功')
            fetchUsers()
          } else {
            ElMessage.error(response.data.message || '删除用户失败')
          }
        } catch (error) {
          ElMessage.error('删除用户时发生错误')
          console.error(error)
        }
      })
    }
    
    // 重置密码
    const resetPassword = async (row) => {
      ElMessageBox.confirm(`确定要将用户 "${row.username}" 的密码重置为 "123456" 吗？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          const response = await api.put(`/api/admin/users/${row.id}/reset-password`)
          if (response.data.code === 1) {
            ElMessage.success('重置密码成功')
          } else {
            ElMessage.error(response.data.message || '重置密码失败')
          }
        } catch (error) {
          ElMessage.error('重置密码时发生错误')
          console.error(error)
        }
      })
    }
    
    onMounted(() => {
      fetchUsers()
    })
    
    return {
      tableData,
      loading,
      pagination,
      searchForm,
      dialogVisible,
      dialogTitle,
      isAdd,
      userForm,
      userFormRules,
      userFormRef,
      handleSearch,
      handleSizeChange,
      handleCurrentChange,
      showAddDialog,
      showEditDialog,
      submitUserForm,
      handleDelete,
      resetPassword
    }
  }
}
</script>

<style scoped>
.toolbar {
  padding: 20px;
  background-color: #fff;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
</style>