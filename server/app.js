const express = require('express');
const cors = require('cors');
const config = require('./config'); // 引入配置文件

const app = express();
const port = config.port || 3000;

// 使用中间件
app.use(cors());
app.use(express.json());

// 定义一个简单的健康检查路由
app.get('/', (req, res) => {
  res.json({
    message: '中国通后端服务器运行正常！',
    environment: config.nodeEnv,
    timestamp: new Date().toISOString(),
    apiStatus: {
      amap: !!config.amapWebServiceKey,
      baiduTranslate: !!(config.baiduTranslate.appid && config.baiduTranslate.key),
      iflytek: !!(config.iflytek.appId && config.iflytek.apiKey),
      bailian: !!config.bailianApiKey
    }
  });
});

// 启动服务器
app.listen(port, () => {
  console.log(`=========================================`);
  console.log(`🚀 后端服务器启动成功！`);
  console.log(`📍 环境: ${config.nodeEnv}`);
  console.log(`📡 地址: http://localhost:${port}`);
  console.log(`🔑 API密钥状态:`);
  console.log(`   • 高德地图: ${config.amapWebServiceKey ? '✅ 已配置' : '❌ 未配置'}`);
  console.log(`   • 百度翻译: ${config.baiduTranslate.appid ? '✅ 已配置' : '❌ 未配置'}`);
  console.log(`   • 讯飞语音: ${config.iflytek.appId ? '✅ 已配置' : '❌ 未配置'}`);
  console.log(`   • 阿里云百炼: ${config.bailianApiKey ? '✅ 已配置' : '❌ 未配置'}`);
  console.log(`=========================================`);
});

// 优雅关闭处理
process.on('SIGINT', () => {
  console.log('\n🛑 正在关闭服务器...');
  process.exit(0);
});