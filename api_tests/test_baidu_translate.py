# test_baidu_translate.py 完整代码
import hashlib
import random
import requests
import json
import sys

def test_baidu_translate():
    # 替换为你的百度翻译API信息
    appid = '20251118002500456'
    secret_key = '1vCir7wNXdrE_2R2ADWY'
    
    # 测试文本
    text = 'Hello, welcome to China'
    salt = random.randint(32768, 65536)
    
    print('开始测试百度翻译API...')
    
    # 计算签名
    sign_str = appid + text + str(salt) + secret_key
    sign = hashlib.md5(sign_str.encode()).hexdigest()
    
    # 构造请求参数
    params = {
        'q': text,
        'from': 'auto',
        'to': 'zh',
        'appid': appid,
        'salt': salt,
        'sign': sign
    }
    
    try:
        response = requests.get(
            'https://api.fanyi.baidu.com/api/trans/vip/translate',
            params=params,
            timeout=10
        )
        
        print('✅ 百度翻译API测试结果:')
        print(f'   状态码: {response.status_code}')
        
        result = response.json()
        
        if 'trans_result' in result:
            trans_result = result['trans_result'][0]
            print(f'   原文: {trans_result["src"]}')
            print(f'   译文: {trans_result["dst"]}')
            print('✅ API测试成功')
            return {'success': True, 'translation': trans_result["dst"]}
        else:
            print('❌ API返回错误:', result.get('error_msg', '未知错误'))
            return {'success': False, 'error': result.get('error_msg')}
            
    except Exception as e:
        print('❌ 百度翻译API请求失败:')
        print(f'   错误信息: {str(e)}')
        return {'success': False, 'error': str(e)}

if __name__ == '__main__':
    result = test_baidu_translate()
    print('\n测试完成:', '✅ 成功' if result['success'] else '❌ 失败')
    sys.exit(0 if result['success'] else 1)