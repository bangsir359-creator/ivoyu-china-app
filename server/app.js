const express = require('express');
const cors = require('cors');
require('dotenv').config(); // 加载.env文件中的环境变量

const app = express();
const port = process.env.PORT || 3000; // 从环境变量读取端口，默认3000

// 使用中间件
app.use(cors()); // 启用CORS，允许前端访问
app.use(express.json()); // 解析JSON格式的请求体

// 定义一个最简单的测试路由
app.get('/', (req, res) => {
  res.json({ message: '中国通后端服务器运行正常！', timestamp: new Date().toISOString() });
});

// 启动服务器
app.listen(port, () => {
  console.log(`后端服务器已启动，监听端口: http://localhost:${port}`);
});