

require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });

// ---- 临时添加的调试代码：检查是否读到变量 ----
console.log('[DEBUG] 从 .env 读取的变量数量:', Object.keys(process.env).filter(key => key.startsWith('AMAP_') || key.startsWith('BAIDU_') || key.startsWith('IFLYTEK_') || key.startsWith('ALIYUN_')).length);
// ---- 调试代码结束 ----

module.exports = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // 高德地图Web服务
  amapWebServiceKey: process.env.AMAP_WEB_SERVICE_KEY,
  
  // 百度翻译
  baiduTranslate: {
    appid: process.env.BAIDU_TRANSLATE_APPID,
    key: process.env.BAIDU_TRANSLATE_KEY,
  },
  
  // 讯飞语音
  iflytek: {
    appId: process.env.IFLYTEK_APP_ID,
    apiKey: process.env.IFLYTEK_API_KEY,
    apiSecret: process.env.IFLYTEK_API_SECRET,
  },
  
  // 阿里云百炼
  bailianApiKey: process.env.ALIYUN_BAILIAN_API_KEY,
};