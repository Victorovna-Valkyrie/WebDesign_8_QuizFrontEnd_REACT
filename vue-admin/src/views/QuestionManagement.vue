<template>
  <div class="question-management">
    <div class="toolbar">
      <el-row :gutter="20">
        <el-col :span="8">
          <el-input 
            v-model="searchForm.keyword" 
            placeholder="请输入题目或选项内容" 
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
          <el-button type="primary" @click="showAddDialog">添加题目</el-button>
        </el-col>
      </el-row>
    </div>
    
    <el-table 
      :data="tableData" 
      style="width: 100%; margin-top: 20px"
      v-loading="loading"
    >
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="question" label="题目" />
      <el-table-column label="选项">
        <template #default="scope">
          <div>
            <div>A. {{ scope.row.optionA }}</div>
            <div>B. {{ scope.row.optionB }}</div>
            <div>C. {{ scope.row.optionC }}</div>
            <div>D. {{ scope.row.optionD }}</div>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="answer" label="答案" width="80" />
      <el-table-column label="操作" width="150">
        <template #default="scope">
          <el-button size="small" @click="showEditDialog(scope.row)">编辑</el-button>
          <el-button 
            size="small" 
            type="danger" 
            @click="handleDelete(scope.row)"
          >
            删除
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
    
    <!-- 添加/编辑题目对话框 -->
    <el-dialog 
      :title="dialogTitle" 
      v-model="dialogVisible" 
      width="600px"
    >
      <el-form 
        :model="questionForm" 
        :rules="questionFormRules" 
        ref="questionFormRef"
        label-width="80px"
      >
        <el-form-item label="题目内容" prop="question">
          <el-input 
            v-model="questionForm.question" 
            type="textarea" 
            :rows="3" 
          />
        </el-form-item>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="选项A" prop="optionA">
              <el-input v-model="questionForm.optionA" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="选项B" prop="optionB">
              <el-input v-model="questionForm.optionB" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="选项C" prop="optionC">
              <el-input v-model="questionForm.optionC" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="选项D" prop="optionD">
              <el-input v-model="questionForm.optionD" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="正确答案" prop="answer">
          <el-select v-model="questionForm.answer" placeholder="请选择正确答案">
            <el-option label="A" value="A" />
            <el-option label="B" value="B" />
            <el-option label="C" value="C" />
            <el-option label="D" value="D" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="submitQuestionForm">确定</el-button>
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
  name: 'QuestionManagement',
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
    
    // 题目表单
    const questionForm = reactive({
      id: null,
      question: '',
      optionA: '',
      optionB: '',
      optionC: '',
      optionD: '',
      answer: ''
    })
    
    const questionFormRules = {
      question: [
        { required: true, message: '请输入题目内容', trigger: 'blur' }
      ],
      optionA: [
        { required: true, message: '请输入选项A', trigger: 'blur' }
      ],
      optionB: [
        { required: true, message: '请输入选项B', trigger: 'blur' }
      ],
      optionC: [
        { required: true, message: '请输入选项C', trigger: 'blur' }
      ],
      optionD: [
        { required: true, message: '请输入选项D', trigger: 'blur' }
      ],
      answer: [
        { required: true, message: '请选择正确答案', trigger: 'change' }
      ]
    }
    
    const questionFormRef = ref(null)
    
    // 获取题目列表
    const fetchQuestions = async () => {
      loading.value = true
      try {
        const params = {
          page: pagination.currentPage,
          size: pagination.pageSize,
          keyword: searchForm.keyword
        }
        
        const response = await api.get('/api/admin/questions', { params })
        if (response.data.code === 1) {
          tableData.value = response.data.data.questions
          pagination.total = response.data.data.total
        } else {
          ElMessage.error(response.data.message || '获取题目列表失败')
        }
      } catch (error) {
        ElMessage.error('获取题目列表时发生错误')
        console.error(error)
      } finally {
        loading.value = false
      }
    }
    
    // 搜索
    const handleSearch = () => {
      pagination.currentPage = 1
      fetchQuestions()
    }
    
    // 分页
    const handleSizeChange = (val) => {
      pagination.pageSize = val
      fetchQuestions()
    }
    
    const handleCurrentChange = (val) => {
      pagination.currentPage = val
      fetchQuestions()
    }
    
    // 显示添加对话框
    const showAddDialog = () => {
      dialogTitle.value = '添加题目'
      isAdd.value = true
      // 重置表单
      Object.assign(questionForm, {
        id: null,
        question: '',
        optionA: '',
        optionB: '',
        optionC: '',
        optionD: '',
        answer: ''
      })
      dialogVisible.value = true
    }
    
    // 显示编辑对话框
    const showEditDialog = (row) => {
      dialogTitle.value = '编辑题目'
      isAdd.value = false
      // 填充表单数据
      Object.assign(questionForm, {
        id: row.id,
        question: row.question,
        optionA: row.optionA,
        optionB: row.optionB,
        optionC: row.optionC,
        optionD: row.optionD,
        answer: row.answer
      })
      dialogVisible.value = true
    }
    
    // 提交题目表单
    const submitQuestionForm = async () => {
      if (!questionFormRef.value) return
      
      await questionFormRef.value.validate(async (valid) => {
        if (valid) {
          try {
            let response
            if (isAdd.value) {
              // 添加题目
              response = await api.post('/api/admin/questions', questionForm)
            } else {
              // 编辑题目
              response = await api.put(`/api/admin/questions/${questionForm.id}`, questionForm)
            }
            
            if (response.data.code === 1) {
              ElMessage.success(isAdd.value ? '添加题目成功' : '编辑题目成功')
              dialogVisible.value = false
              fetchQuestions()
            } else {
              ElMessage.error(response.data.message || (isAdd.value ? '添加题目失败' : '编辑题目失败'))
            }
          } catch (error) {
            ElMessage.error(isAdd.value ? '添加题目时发生错误' : '编辑题目时发生错误')
            console.error(error)
          }
        }
      })
    }
    
    // 删除题目
    const handleDelete = (row) => {
      ElMessageBox.confirm(`确定要删除题目 "${row.question}" 吗？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          const response = await api.delete(`/api/admin/questions/${row.id}`)
          if (response.data.code === 1) {
            ElMessage.success('删除题目成功')
            fetchQuestions()
          } else {
            ElMessage.error(response.data.message || '删除题目失败')
          }
        } catch (error) {
          ElMessage.error('删除题目时发生错误')
          console.error(error)
        }
      })
    }
    
    onMounted(() => {
      fetchQuestions()
    })
    
    return {
      tableData,
      loading,
      pagination,
      searchForm,
      dialogVisible,
      dialogTitle,
      isAdd,
      questionForm,
      questionFormRules,
      questionFormRef,
      handleSearch,
      handleSizeChange,
      handleCurrentChange,
      showAddDialog,
      showEditDialog,
      submitQuestionForm,
      handleDelete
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