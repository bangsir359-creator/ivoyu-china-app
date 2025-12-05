// test_aliyun_bailian_node.js
const axios = require('axios');

async function testAliyunBailian() {
  const apiKey = 'sk-f93a17ad0c494144b5b502df30955ae5';
  const modelId = '2708842';
  
  console.log('🤖 Node.js版阿里云百炼API测试');
  console.log('========================================');
  
  const url = 'https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation';
  
  const payload = {
    model: `bailian-${modelId}`,
    input: {
      messages: [
        {
          role: 'user',
          content: '你好，请简单介绍一下你自己。'
        }
      ]
    },
    parameters: {
      result_format: 'message',
      max_tokens: 100
    }
  };
  
  try {
    console.log('📤 发送测试请求...');
    
    const response = await axios.post(url, payload, {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'X-DashScope-SSE': 'disable'
      },
      timeout: 30000
    });
    
    console.log(`📥 响应状态码: ${response.status}`);
    
    if (response.status === 200) {
      const result = response.data;
      
      if (result.output && result.output.text) {
        const text = result.output.text;
        const preview = text.length > 100 ? text.substring(0, 100) + '...' : text;
        console.log(`💬 AI回复: ${preview}`);
        console.log(`✅ 测试通过，回复长度: ${text.length}字符`);
        
        return true;
      } else {
        console.log(`❌ 响应格式错误: ${JSON.stringify(result).substring(0, 200)}...`);
        return false;
      }
    } else if (response.status === 401) {
      console.log('❌ 认证失败: API Key无效或过期');
      return false;
    } else {
      console.log(`❌ 请求失败: HTTP ${response.status}`);
      console.log(`   响应: ${JSON.stringify(response.data).substring(0, 200)}...`);
      return false;
    }
    
  } catch (error) {
    console.log('❌ 请求异常:');
    if (error.response) {
      console.log(`   状态码: ${error.response.status}`);
      console.log(`   错误: ${JSON.stringify(error.response.data)}`);
    } else if (error.request) {
      console.log('   网络错误: 请求已发出但未收到响应');
    } else {
      console.log(`   错误: ${error.message}`);
    }
    return false;
  }
}

// 执行测试
testAliyunBailian().then(success => {
  console.log('\n========================================');
  console.log(success ? '✅ 阿里云百炼API测试成功！' : '❌ 测试失败');
  process.exit(success ? 0 : 1);
});