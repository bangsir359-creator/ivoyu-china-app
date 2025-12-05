import ‘package:flutter_dotenv/flutter_dotenv.dart’;

class Config {
  // 初始化，在main函数中调用
  static Future<void> load() async {
    await dotenv.load(fileName: ‘.env’);
  }

  // 高德地图 - 根据平台返回对应的Key
  static String get amapAndroidKey => dotenv.get(‘AMAP_ANDROID_SDK_KEY’, ‘’);
  static String get amapIosKey => dotenv.get(‘AMAP_IOS_SDK_KEY’, ‘’);

  // 百度翻译
  static String get baiduTranslateAppId => dotenv.get(‘BAIDU_TRANSLATE_APPID’, ‘’);
  static String get baiduTranslateKey => dotenv.get(‘BAIDU_TRANSLATE_KEY’, ‘’);

  // 讯飞语音
  static String get iflytekAppId => dotenv.get(‘IFLYTEK_APP_ID’, ‘’);
  static String get iflytekApiKey => dotenv.get(‘IFLYTEK_API_KEY’, ‘’);
  static String get iflytekApiSecret => dotenv.get(‘IFLYTEK_API_SECRET’, ‘’);

  // 阿里云百炼
  static String get bailianApiKey => dotenv.get(‘ALIYUN_BAILIAN_API_KEY’, ‘’);
}