import { createApp } from 'vue'
import './style.css'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import App from './App.vue'
import router from './router/index.ts'
import ElementPlus from 'element-plus'
import { createPinia } from 'pinia'

// *Main.js: 以App.vue创建根实例、根组件
// * 全局的操作都在app上挂载
const app = createApp(App)
const store = createPinia();

app.use(ElementPlus);
app.use(router);
app.use(store);

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.mount('#app')

// 全局组件：keep-alive
// mixin：只适用于选项式组件
// vue3中更推荐用单独的模块进行混入
app.mixin({
  data:()=> {
    return {
      popState: false
    }
  },
  methods:{
    popClose: function() {
      this.popState = false
    }
  },
  mounted(){
    //请求
  }
})