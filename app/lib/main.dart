import 'package:flutter/material.dart';
import 'package:flutter_dotenv/flutter_dotenv.dart';
import 'config.dart'; // 导入我们创建的配置管理类

Future<void> main() async {
  // 确保Flutter引擎初始化完成，这是异步初始化的必要步骤
  WidgetsFlutterBinding.ensureInitialized();
  
  // 加载环境变量配置文件
  await Config.load();
  
  // 可选：调试时打印某个配置，确认加载成功（发布前移除）
  print('环境变量加载完成，高德地图Android Key已配置: ${Config.amapAndroidKey.isNotEmpty}');
  
  // 启动应用
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      // 将应用标题改为我们的项目名称
      title: '中国通 - China Guide',
      theme: ThemeData(
        // 使用更符合旅行应用的蓝色系主题
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF4285F4), // Google蓝色
          brightness: Brightness.light,
        ),
        // 统一应用各处的圆角风格
        useMaterial3: true,
      ),
      home: const MyHomePage(title: '欢迎使用中国通'),
    );
  }
}

class MyHomePage extends StatefulWidget {
  const MyHomePage({super.key, required this.title});

  final String title;

  @override
  State<MyHomePage> createState() => _MyHomePageState();
}

class _MyHomePageState extends State<MyHomePage> {
  int _counter = 0;

  void _incrementCounter() {
    setState(() {
      _counter++;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        // 使用主题中的主色
        backgroundColor: Theme.of(context).colorScheme.primary,
        // 使用白色文字确保对比度
        foregroundColor: Colors.white,
        title: Text(widget.title),
      ),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            // 添加项目Logo或图标
            const Icon(
              Icons.travel_explore,
              size: 80,
              color: Color(0xFF4285F4),
            ),
            const SizedBox(height: 20),
            // 更新欢迎文本
            const Text(
              '您的智能中国旅行助手',
              style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 30),
            // 保留原有的计数器示例，但更新文本
            const Text(
              '项目初始化验证计数器:',
              style: TextStyle(fontSize: 16),
            ),
            Text(
              '$_counter',
              style: Theme.of(context).textTheme.headlineMedium?.copyWith(
                color: Theme.of(context).colorScheme.primary,
                fontWeight: FontWeight.bold,
              ),
            ),
            const SizedBox(height: 20),
            // 添加环境状态提示
            Container(
              padding: const EdgeInsets.all(12),
              margin: const EdgeInsets.symmetric(horizontal: 40),
              decoration: BoxDecoration(
                color: Colors.green[50],
                borderRadius: BorderRadius.circular(8),
                border: Border.all(color: Colors.green[100]),
              ),
              child: const Text(
                '✅ 环境配置加载成功\n后端API密钥已就绪',
                textAlign: TextAlign.center,
                style: TextStyle(fontSize: 14, color: Colors.green),
              ),
            ),
          ],
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: _incrementCounter,
        backgroundColor: Theme.of(context).colorScheme.primary,
        foregroundColor: Colors.white,
        tooltip: '增加计数器',
        child: const Icon(Icons.add),
      ),
    );
  }
}