<template>
  <div class="login-container">
    <el-form
      ref="ruleFormRef"
      :model="ruleForm"
      :rules="rules"
      label-width="auto"
      class="demo-ruleForm"
    >  
      <div class="title-box">
        <h1 class="title">PC 管理系统</h1>
      </div>
      <el-form-item class="item-form" prop="account">
        <el-icon size="30">
          <UserFilled />
        </el-icon>
        <el-input v-model="ruleForm.account" autocomplete="off" />
      </el-form-item>
      <el-form-item class="item-form" prop="password">
        <el-icon size="30">
          <Lock />
        </el-icon>
        <el-input
          v-model="ruleForm.password"
          type="password"
          show-password
          @keyup.enter="submitForm(ruleFormRef)"
        />
      </el-form-item>
      <el-form-item class="item-form-btn">
        <el-button 
          type="primary" 
          @click="submitForm(ruleFormRef)"
          >登 录
        </el-button>
        <el-button @click="resetForm(ruleFormRef)">重 置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>
<script setup lang="ts">
import { reactive, ref } from 'vue'


import type { FormInstance, FormRules } from 'element-plus'
// @ts-ignore
import { useAuthStore } from './../store/authStoreO.js'
import { useRouter } from 'vue-router'
const router = useRouter()
const authStore = useAuthStore()
const ruleFormRef = ref<FormInstance>({} as FormInstance)

const ruleForm = reactive({
  account: '',
  password: ''
})

const validateAcc = (_rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('请输入账号！'))
  } else {
    callback()
  }
}
const validatePass = (_rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('请输入密码！'))
  } else {
    callback()
  }
}

const rules = reactive<FormRules<typeof ruleForm>>({
  account: [{ validator: validateAcc, required: true, trigger: 'change' }],
  password: [{ validator: validatePass, required: true, trigger: 'change' }]
})

const submitForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate(async (valid) => {
    if (valid) {
      const { account, password } = ruleForm
      await authStore.login({
        account,
        password
      })
      // 跳转首页
      router.push('/')
    } else {
      console.log('表单校验失败！')
      return
    }
  })
}

const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.resetFields()
}
</script>

<style scoped lang="scss">
.login-container {
  display: flex;
  justify-content:center;
  align-items:center;
  height: 100vh;
  background-color: rgb(24, 90, 123);

  .demo-ruleForm {
    .title-box {
      color: rgb(221.7, 222.6, 224.4);
      text-align: center;
      margin-bottom: 30px;
    }
    .item-form {
      position: relative;
      width: 500px;
      margin-bottom: 30px;
      .el-icon {
        position: absolute;
        top: 10px;
        left: 10px;
        color: rgb(221.7, 222.6, 224.4);
        z-index: 1000;
      }
      .el-input {
        height: 50px;
        :deep(.el-input__wrapper) {
          background-color: rgb(13, 78, 111);
          padding-left: 50px;
          .el-input__inner {
            height: 100px;
            color: rgb(221.7, 222.6, 224.4);
          }
        }
      }
      :deep(.el-form-item__error) {
        font-size: 18px;
      }
    }
    .item-form-btn {
      :deep(.el-form-item__content) {
        display: flex;
        justify-content: space-between;
  
        .el-button {
          width: 48%;
          height: 50px;
          font-size: 22px;
          font-weight: 600;
        }
      }
    }
  }
}
</style>