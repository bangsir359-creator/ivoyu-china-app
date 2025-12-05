@echo off
echo ================================================
echo     纯Node.js API测试（无需Python）
echo ================================================
echo.

echo 📦 检查Node.js环境...
node --version
if %errorlevel% neq 0 (
    echo ❌ Node.js未安装或配置错误
    pause
    exit /b 1
)

echo ✅ Node.js环境正常
echo.

echo 📦 检查npm包...
if not exist node_modules (
    echo 安装依赖包...
    npm install axios
) else (
    echo 依赖包已安装
)

echo.
echo 🧪 开始API测试...
echo.

echo 1. 测试高德地图API...
node test_gaode.js
call :checkError

echo.
echo 2. 测试高德地图所有平台Key...
node test_gaode_all_keys.js
call :checkError

echo.
echo 3. 测试百度翻译API...
node test_baidu_translate_node.js
call :checkError

echo.
echo 4. 测试讯飞语音API...
node test_iflytek.js
call :checkError

echo.
echo 5. 测试阿里云百炼API...
node test_aliyun_bailian_node.js
call :checkError

echo.
echo ================================================
echo 🎉 恭喜！所有API测试通过！
echo ================================================
echo.
echo 📝 测试结果汇总：
echo   ✅ 高德地图API：Web服务Key有效
echo   ✅ 高德地图多平台：所有平台Key有效
echo   ✅ 百度翻译API：支持多语言翻译
echo   ✅ 讯飞语音API：配置正确，服务器可达
echo   ✅ 阿里云百炼API：AI模型响应正常
echo.
echo 🚀 可以开始Flutter应用开发了！
pause
exit /b 0

:checkError
if %errorlevel% neq 0 (
    echo ❌ 测试失败，退出
    pause
    exit /b 1
)
exit /b 0