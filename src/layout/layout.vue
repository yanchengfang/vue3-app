<template>
  <el-container class="app-container">
    <el-aside class="sidebar-container">
      <Menu :list="userDataObj?.menuList"></Menu>
    </el-aside>
    <el-container class="container">
      <el-header>
        <el-dropdown trigger="click">
          <div class="user-box el-dropdown-link">
            <img :src="iconUrl" />
            <div class="name" :style="{color: fontColor}">{{ userDataObj?.userName || 'No login' }}</div>
            <el-icon class="arrow-down" :style="{color: fontColor}"><CaretBottom /></el-icon>
          </div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item @click="handleLogout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </el-header>
      <el-main>
        <router-view></router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import Menu from './menu.vue';
import { useAuthStore } from '@/store/authStoreO';
import { onMounted, onUpdated, computed, ref } from 'vue';
import adminImg from '@/assets/images/avatar/admin.jpg'
import madaraImg from '@/assets/images/avatar/madara.jpg'
import summeryImg from '@/assets/images/avatar/summery.jpg'
import defaultAvatar from '@/assets/images/avatar/default-avatar.jpg'
import { useRouter } from 'vue-router'

const router = useRouter()

const authStore = useAuthStore()
const menuList = ref([])

// avatar mock
const avatarObj = {
  admin: adminImg,
  madara: madaraImg,
  summery: summeryImg
}

onMounted(() => {
  authStore.fetchUser()
})
const userDataObj = computed(() => {
  return authStore.userData
})
const iconUrl = computed(() => {
  return userDataObj?.value?.userName ? avatarObj[userDataObj.value.userName] : defaultAvatar
})
const fontColor = computed(() => {
  return userDataObj?.value.userName ? 'black' : '#999'
})
const handleLogout = async () => {
  await authStore.logout()
  router.push('/login')
}
</script>

<style lang="scss" scoped>
.example-showcase .el-dropdown-link {
  cursor: pointer;
  color: var(--el-color-primary);
  display: flex;
  align-items: center;
}
.app-container {
  position: relative;
  width: 100%;
  height: 100%;
  .sidebar-container {
    width: 240px;
    height: 100%;
    background-color: #545c64;
    position: fixed;
    top: 0;
    left: 0;
  }

  .container {
    width: calc(100% - 240px);
    height: 100%;
    position: fixed;
    top: 0;
    right: 0;
    transition: all 0.28s;

    .el-header {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      border-bottom: 1px solid #cfcbcb;
      .user-box {
        cursor: default;
        height: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;

        > img {
          position: relative;
          top: 2px;
          width: 35px;
          height: 35px;
          border-radius: 50%;
        }
        .name {
          font-size: 20px;
          font-weight: bold;
          margin: 0 5px 0 10px;
        }
        .arrow-down {
          position: relative;
          top: 1px; 
        }
      }
    }
    .el-main {
      background-color: #fff;
    }
  }
}
</style>