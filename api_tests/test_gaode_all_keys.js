// 文件名：test_gaode_all_keys.js
// 位置：项目根目录下的 api_tests 文件夹
const axios = require('axios');

// 您的所有高德地图Key
const keys = {
  ios: 'cf299019ef26c14ed42732385c4228ef',
  android: 'd2ba8b508ec5a0ae60ad627255fa2b33',
  wechat: '0e9c1884ec2ed962682712a25e76d203',
  web_service: '38344f8ec9d6c018886ad8c76210d61a',
  web_client: '7db4e59d754d0c6df327ccedd3f2405e'
};

// 安全密钥（用于Web服务签名）
const web_secret = '0fe627edd760abbcd6c45781f19e1708';

async function testAllKeys() {
  console.log('🗺️  开始测试所有高德地图平台Key...');
  console.log('   测试地址: 北京市天安门');
  console.log('   API端点: https://restapi.amap.com/v3/geocode/geo');
  console.log('   ---------------------------------------------------');
  
  const results = [];
  
  for (const [platform, key] of Object.entries(keys)) {
    console.log(`\n   📱 测试 ${platform.toUpperCase()} 平台Key: ${key.substring(0, 8)}...`);
    
    try {
      const response = await axios.get(
        `https://restapi.amap.com/v3/geocode/geo?key=${key}&address=${encodeURIComponent('北京市天安门')}`,
        { timeout: 8000 }
      );
      
      const status = response.data.status === '1' ? '✅ 有效' : '❌ 无效';
      console.log(`       状态: ${status}`);
      console.log(`       返回: ${response.data.info}`);
      
      if (response.data.status === '1') {
        const location = response.data.geocodes[0].location;
        console.log(`       坐标: ${location}`);
      }
      
      results.push({
        platform,
        key: key.substring(0, 8) + '...',
        valid: response.data.status === '1',
        message: response.data.info
      });
      
    } catch (error) {
      console.log(`       ❌ 测试失败: ${error.message}`);
      results.push({
        platform,
        key: key.substring(0, 8) + '...',
        valid: false,
        message: error.message
      });
    }
    
    // 避免请求过快
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  
  // 测试Web服务签名（可选）
  console.log('\n   🔐 测试Web服务签名...');
  try {
    // 生成签名示例
    const address = '北京市天安门';
    const sig = require('crypto').createHash('md5')
      .update(`${encodeURIComponent(address)}${web_secret}${keys.web_service}`)
      .digest('hex');
    
    console.log(`       生成的签名: ${sig.substring(0, 16)}...`);
    console.log('       ✅ 签名生成成功');
  } catch (error) {
    console.log(`       ❌ 签名生成失败: ${error.message}`);
  }
  
  return results;
}

// 显示汇总报告
function showReport(results) {
  console.log('\n' + '='.repeat(60));
  console.log('📋 高德地图Key测试汇总报告');
  console.log('='.repeat(60));
  
  const validCount = results.filter(r => r.valid).length;
  const totalCount = results.length;
  
  console.log(`有效Key: ${validCount}/${totalCount}`);
  console.log('-' .repeat(60));
  
  results.forEach(result => {
    const icon = result.valid ? '✅' : '❌';
    console.log(`${icon} ${result.platform.padEnd(12)}: ${result.message}`);
  });
  
  console.log('='.repeat(60));
  
  return validCount === totalCount;
}

// 执行测试
testAllKeys().then(results => {
  const allValid = showReport(results);
  
  if (allValid) {
    console.log('\n🎉 所有高德地图Key测试通过！');
    console.log('💡 建议:');
    console.log('   1. iOS开发使用: ios平台Key');
    console.log('   2. Android开发使用: android平台Key');
    console.log('   3. 后端服务使用: web_service平台Key');
    console.log('   4. 前端网页使用: web_client平台Key（需配置域名白名单）');
  } else {
    console.log('\n⚠️  部分Key测试失败，请检查:');
    console.log('   1. Key是否正确复制');
    console.log('   2. Key是否已激活');
    console.log('   3. 平台类型是否匹配');
    console.log('   4. 调用限额是否已用完');
  }
  
  console.log('\n');
  process.exit(allValid ? 0 : 1);
});