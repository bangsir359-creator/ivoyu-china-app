// 文件名：test_gaode.js
// 位置：项目根目录下的 api_tests 文件夹
const axios = require('axios');

async function testGaodeAPI() {
  // 使用Web服务平台的Key（根据需求选择）
  const key = '38344f8ec9d6c018886ad8c76210d61a';
  const address = '北京市天安门';
  
  console.log('🧭 开始测试高德地图API...');
  console.log('   使用的Key: Web服务平台Key');
  console.log('   测试地址:', address);
  console.log('   API端点: https://restapi.amap.com/v3/geocode/geo');
  console.log('   ---------------------------------------------------');
  
  try {
    const response = await axios.get(
      `https://restapi.amap.com/v3/geocode/geo?key=${key}&address=${encodeURIComponent(address)}`,
      { 
        timeout: 10000,
        headers: {
          'User-Agent': 'iVoyu-China-Test/1.0'
        }
      }
    );
    
    console.log('📊 高德地图API测试结果:');
    console.log('   状态码:', response.status);
    console.log('   返回状态:', response.data.status);
    console.log('   查询结果数:', response.data.count);
    console.log('   返回信息:', response.data.info);
    
    if (response.data.status === '1' && response.data.geocodes && response.data.geocodes.length > 0) {
      const location = response.data.geocodes[0].location;
      const formattedAddress = response.data.geocodes[0].formatted_address;
      console.log('   📍 成功获取坐标:', location);
      console.log('   🏙️ 格式化地址:', formattedAddress);
      console.log('   ✅ 高德地图API测试成功！');
      
      return { 
        success: true, 
        location: location,
        address: formattedAddress 
      };
    } else {
      console.log('❌ API返回错误:', response.data.info);
      console.log('   💡 可能原因:');
      console.log('   1. API密钥无效或过期');
      console.log('   2. 超出调用限额');
      console.log('   3. IP地址未添加到白名单');
      return { success: false, error: response.data.info };
    }
  } catch (error) {
    console.log('❌ 高德地图API请求失败:');
    if (error.response) {
      console.log('   状态码:', error.response.status);
      console.log('   错误数据:', JSON.stringify(error.response.data));
    } else if (error.request) {
      console.log('   网络错误: 请求已发出但未收到响应');
      console.log('   请检查网络连接和代理设置');
    } else {
      console.log('   错误:', error.message);
    }
    return { success: false, error: error.message };
  }
}

// 执行测试
testGaodeAPI().then(result => {
  console.log('\n' + '='.repeat(50));
  console.log('测试完成:', result.success ? '✅ 成功' : '❌ 失败');
  if (!result.success) {
    console.log('错误信息:', result.error);
  }
  console.log('='.repeat(50) + '\n');
  process.exit(result.success ? 0 : 1);
});