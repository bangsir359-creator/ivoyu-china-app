# 文件名：test_aliyun_bailian.py
# 位置：项目根目录下的 api_tests 文件夹
import requests
import json
import sys

def test_aliyun_bailian():
    # 您的阿里云百炼API信息
    api_key = 'sk-f93a17ad0c494144b5b502df30955ae5'
    model_id = '2708842'
    
    print('🤖 开始测试阿里云百炼API...')
    print(f'   Model ID: {model_id}')
    print(f'   API Key: {api_key[:10]}...{api_key[-4:]}')
    print('   API端点: https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation')
    print('   ---------------------------------------------------')
    
    # 测试请求
    url = 'https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation'
    
    headers = {
        'Authorization': f'Bearer {api_key}',
        'Content-Type': 'application/json',
        'X-DashScope-SSE': 'disable'
    }
    
    # 简单的对话测试
    payload = {
        'model': f'bailian-{model_id}',
        'input': {
            'messages': [
                {
                    'role': 'user',
                    'content': '你好，请简单介绍一下你自己。'
                }
            ]
        },
        'parameters': {
            'result_format': 'message',
            'max_tokens': 100
        }
    }
    
    try:
        print('   📤 发送测试请求...')
        response = requests.post(
            url,
            headers=headers,
            json=payload,
            timeout=30
        )
        
        print(f'   📥 响应状态码: {response.status_code}')
        
        if response.status_code == 200:
            result = response.json()
            
            if 'output' in result and 'text' in result['output']:
                text = result['output']['text']
                print(f'   💬 AI回复: {text[:100]}...' if len(text) > 100 else f'   💬 AI回复: {text}')
                print('   ✅ 阿里云百炼API测试成功！')
                
                return {
                    'success': True,
                    'model_id': model_id,
                    'response_length': len(text)
                }
            else:
                print(f'   ❌ 响应格式错误: {json.dumps(result, ensure_ascii=False)[:200]}...')
                return {
                    'success': False,
                    'error': '响应格式错误'
                }
        elif response.status_code == 401:
            print('   ❌ 认证失败: API Key无效或过期')
            print('   💡 请检查:')
            print('       1. API Key是否正确')
            print('       2. 是否已开通百炼服务')
            print('       3. 账户余额是否充足')
            return {
                'success': False,
                'error': '认证失败，API Key无效'
            }
        elif response.status_code == 404:
            print('   ❌ 模型不存在或未发布')
            return {
                'success': False,
                'error': '模型不存在'
            }
        else:
            print(f'   ❌ 请求失败: {response.status_code}')
            print(f'   响应内容: {response.text[:200]}...')
            return {
                'success': False,
                'error': f'HTTP {response.status_code}: {response.text[:100]}'
            }
            
    except requests.exceptions.Timeout:
        print('   ⏱️  请求超时（30秒）')
        return {
            'success': False,
            'error': '请求超时'
        }
    except requests.exceptions.ConnectionError:
        print('   🔌 网络连接错误')
        return {
            'success': False,
            'error': '网络连接失败'
        }
    except Exception as e:
        print(f'   ❌ 请求异常: {str(e)}')
        return {
            'success': False,
            'error': str(e)
        }

if __name__ == '__main__':
    print('=' * 50)
    result = test_aliyun_bailian()
    print('\n' + '=' * 50)
    print('测试完成:', '✅ 成功' if result['success'] else '❌ 失败')
    if 'response_length' in result:
        print(f'响应长度: {result["response_length"]}字符')
    print('=' * 50)
    sys.exit(0 if result['success'] else 1)