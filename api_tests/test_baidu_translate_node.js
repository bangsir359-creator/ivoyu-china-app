// test_baidu_translate_node.js
const axios = require('axios');
const crypto = require('crypto');

async function testBaiduTranslate() {
  const appid = '20251118002500456';
  const secret_key = '1vCir7wNXdrE_2R2ADWY';
  
  console.log('🌐 Node.js版百度翻译API测试');
  console.log('========================================');
  
  const testCases = [
    { text: 'Hello, welcome to China', from: 'en', to: 'zh' },
    { text: '谢谢你的帮助', from: 'zh', to: 'en' },
    { text: 'Où est la gare?', from: 'fra', to: 'zh' },
    { text: '¿Cuánto cuesta esto?', from: 'spa', to: 'zh' }
  ];
  
  for (let i = 0; i < testCases.length; i++) {
    const testCase = testCases[i];
    const salt = Math.floor(Math.random() * 100000) + 10000;
    const signStr = appid + testCase.text + salt + secret_key;
    const sign = crypto.createHash('md5').update(signStr).digest('hex');
    
    try {
      const response = await axios.get('https://api.fanyi.baidu.com/api/trans/vip/translate', {
        params: {
          q: testCase.text,
          from: testCase.from,
          to: testCase.to,
          appid: appid,
          salt: salt,
          sign: sign
        },
        timeout: 10000
      });
      
      console.log(`\n[${i + 1}/${testCases.length}] ${testCase.from} → ${testCase.to}`);
      console.log(`   原文: ${testCase.text}`);
      
      if (response.data.trans_result) {
        console.log(`   译文: ${response.data.trans_result[0].dst}`);
        console.log(`   ✅ 测试通过`);
      } else {
        console.log(`   ❌ 失败: ${response.data.error_msg}`);
        return false;
      }
      
      // 延迟避免请求过快
      await new Promise(resolve => setTimeout(resolve, 500));
      
    } catch (error) {
      console.log(`\n[${i + 1}/${testCases.length}] ❌ 请求失败`);
      console.log(`   错误: ${error.message}`);
      return false;
    }
  }
  
  console.log('\n========================================');
  console.log('✅ 所有翻译测试通过！');
  return true;
}

// 执行测试
testBaiduTranslate().then(success => {
  process.exit(success ? 0 : 1);
});