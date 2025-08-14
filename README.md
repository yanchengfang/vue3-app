# 目录结构
my-vue3-project/
├── public/                  # 静态资源文件夹，不会被 webpack 处理
│   ├── index.html           # 应用的入口 HTML 文件
│   └── favicon.ico          # 网站的图标
├── src/                     # 源代码文件夹
│   ├── assets/              # 静态资源文件夹，如图片、字体等
│   │   └── logo.png         # 示例图片
│   ├── components/          # 可复用的 Vue 组件
│   │   └── HelloWorld.vue   # 示例组件
│   ├── views/               # 页面级组件
│   │   └── HomeView.vue     # 示例页面组件
│   ├── router/              # Vue Router 相关文件
│   │   └── index.js         # 路由配置
│   ├── store/               # Vuex 状态管理相关文件
│   │   └── index.js         # Vuex 存储配置
│   ├── styles/              # 全局样式文件
│   │   └── main.css         # 示例全局样式文件
│   ├── App.vue              # 根组件
│   ├── main.js              # 应用入口文件，初始化 Vue 实例
│   └── utils/               # 工具函数文件夹
│       └── api.js           # 示例 API 请求工具函数
├── tests/                   # 测试文件夹
│   ├── unit/                # 单元测试
│   └── e2e/                 # 端到端测试
├── .env                     # 环境变量配置文件
├── .env.development         # 开发环境变量配置文件
├── .env.production          # 生产环境变量配置文件
├── .eslintrc.js             # ESLint 配置文件
├── .prettierrc.js           # Prettier 配置文件
├── babel.config.js          # Babel 配置文件
├── jest.config.js           # Jest 测试配置文件
├── package.json             # 项目依赖和脚本配置
├── README.md                # 项目说明文件
└── vue.config.js            # Vue CLI 配置文件

# 目录描述
- src
  - public：用于存放不需要通过打包处理的静态资源，如favicon.ico、index.html文件等。这些文件会被直接复制到构建输出的dist目录中。其中，index.html是应用程序的入口文件。
  - pages: 路由页面
