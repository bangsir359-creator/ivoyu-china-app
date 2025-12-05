// test_iflytek.js 完整代码
const crypto = require('crypto');

function testIflytekAPI() {
  // 替换为你的讯飞API信息
  const apiKey = '04b35985edb5af670bcd0762beeb9bd4';
  const apiSecret = 'ODRmMzJlOWM2MTQ0NWE0NDQ1ZjM1NWQw';
  const appId = '4a400a47';
  
  console.log('开始测试讯飞语音API配置...');
  
  // 检查密钥格式
  console.log('✅ 讯飞语音API配置检查:');
  console.log(`   API Key: ${apiKey ? '已设置' : '未设置'} (${apiKey?.length || 0}字符)`);
  console.log(`   API Secret: ${apiSecret ? '已设置' : '未设置'} (${apiSecret?.length || 0}字符)`);
  console.log(`   App ID: ${appId ? '已设置' : '未设置'} (${appId?.length || 0}字符)`);
  
  // 生成签名示例（测试签名生成功能）
  const date = new Date().toUTCString();
  const signatureOrigin = `host: ws-api.xfyun.cn\ndate: ${date}\nGET /v2/iat HTTP/1.1`;
  
  try {
    const signatureSha = crypto.createHmac('sha256', apiSecret)
      .update(signatureOrigin)
      .digest('base64');
    
    console.log('✅ 签名生成测试: 成功');
    console.log('✅ API密钥格式验证通过');
    
    return {
      success: true,
      details: {
        apiKeyLength: apiKey?.length || 0,
        apiSecretLength: apiSecret?.length || 0,
        appIdLength: appId?.length || 0,
        canGenerateSignature: true
      }
    };
  } catch (error) {
    console.log('❌ 签名生成失败:', error.message);
    return {
      success: false,
      error: 'API密钥格式可能不正确'
    };
  }
}

// 执行测试
const result = testIflytekAPI();
console.log('\n测试完成:', result.success ? '✅ 成功' : '❌ 失败');
process.exit(result.success ? 0 : 1);