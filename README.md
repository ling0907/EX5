# 数据可视化展示

这是一个基于原Jupyter Notebook数据创建的交互式数据可视化网页，将静态的Python matplotlib图表转换为动态的Web界面。

## 📋 项目概述

本项目实现了5个核心数据可视化模块，并提供了完整的数据输入接口，支持手动数据输入、Excel文件导入和自定义图表配置。

## 🚀 功能特点

### 📊 内置图表
1. **股票价格48小时波动图** - 时间序列数据展示，支持缩放和网格切换
2. **全国总销量与华东区销量对比** - 双数据对比分析，包含主图和小图
3. **最喜爱的编程语言** - 水平柱状图，支持数值标签显示
4. **二次函数 y = x²** - 数学函数可视化，标准坐标系
5. **正切函数 y = tan(x)** - 特殊函数图像，智能避开渐近线

### 🎯 数据接口
- **📊 数据输入接口** - 支持手动输入数据生成各类图表
- **📁 Excel导入接口** - 从Excel/CSV文件导入并自动解析数据
- **📈 自定义图表** - 修改现有图表样式、主题和设置

### 💫 交互功能
- **导航切换** - 点击顶部按钮无缝切换不同图表
- **响应式设计** - 完美适配桌面、平板和移动设备
- **实时渲染** - 数据输入后立即生成图表
- **主题支持** - 多种颜色主题可选

## 📁 项目结构

```
EX5/
├── index.html          # 主页面文件
├── styles.css          # 样式文件
├── script.js           # 交互逻辑文件
├── README.md           # 项目说明文档
├── LICENSE            # 开源许可证
├── .gitignore         # Git忽略文件
└── EX5022340501万美灵.ipynb  # 原始Jupyter Notebook
```

## 🛠 技术栈

- **HTML5** - 语义化页面结构，无障碍访问支持
- **CSS3** - 现代化样式，Flexbox和Grid布局
- **JavaScript ES6+** - 模块化交互逻辑，Promise/Async支持
- **Chart.js** - 强大且灵活的图表库
- **XLSX.js** - Excel文件解析和数据处理

## 🚀 快速开始

### 本地运行

```bash
# 克隆项目
git clone <repository-url>
cd EX5

# 使用Python启动本地服务器
python -m http.server 8000

# 或使用Node.js
npx serve .

# 在浏览器中打开
open http://localhost:8000
```

### 在线部署

#### GitHub Pages
1. 推送代码到GitHub仓库
2. 在仓库设置中启用GitHub Pages
3. 选择主分支作为源

#### Netlify
1. 登录Netlify
2. 拖拽项目文件夹到部署区域
3. 自动获得部署链接

#### Vercel
1. 登录Vercel
2. 导入GitHub仓库
3. 自动部署完成

## 📖 使用指南

### 基本操作
1. **查看内置图表** - 点击顶部导航按钮切换图表
2. **输入自定义数据** - 点击"数据输入"按钮手动输入数据
3. **导入Excel文件** - 点击"Excel导入"选择文件自动解析
4. **自定义图表** - 点击"自定义图表"修改样式和主题

### 数据格式要求

#### 手动输入格式
```
X轴数据: 1,2,3,4,5,6,7,8,9,10,11,12
Y轴数据: 50,55,60,65,75,80,85,90,80,70,65,70
标签数据: 1月,2月,3月,4月,5月,6月,7月,8月,9月,10月,11月,12月
```

#### Excel文件格式
| X轴数据 | Y轴数据 | 备注 |
|---------|---------|------|
| 1       | 50      | 一月  |
| 2       | 55      | 二月  |
| 3       | 60      | 三月  |

## 🎨 自定义配置

### 图表类型支持
- **折线图** - 适用于时间序列和趋势分析
- **柱状图** - 适用于分类数据对比
- **散点图** - 适用于相关性分析
- **饼图** - 适用于占比和成分分析

### 颜色主题
- **默认** - 专业蓝色系
- **暖色系** - 红橙黄色系
- **冷色系** - 蓝绿紫色系
- **单色系** - 蓝色系明度变化

### 样式选项
- **网格显示** - 辅助数据读取
- **图例显示** - 数据系列说明
- **动画效果** - 平滑过渡动画
- **响应式缩放** - 自适应容器大小

## 🔧 开发指南

### 添加新图表
```javascript
// 1. 在HTML中添加图表面板
<section id="newChart" class="chart-section">
    <h2>新图表标题</h2>
    <div class="chart-container">
        <canvas id="newChartCanvas"></canvas>
    </div>
</section>

// 2. 在JavaScript中添加初始化函数
function initializeNewChart() {
    const ctx = document.getElementById('newChartCanvas').getContext('2d');
    // 图表配置代码
}

// 3. 更新导航和初始化逻辑
// 在initializeChart函数中添加新case
```

### 修改样式主题
```css
/* 使用CSS变量定义主题 */
:root {
    --primary-color: #3498db;
    --secondary-color: #2c3e50;
    --background-color: #f5f5f5;
    --text-color: #333333;
}

/* 响应式断点 */
@media (max-width: 768px) {
    /* 移动端样式 */
}
```

## 🌐 浏览器兼容性

| 浏览器 | 最低版本 | 支持状态 |
|---------|---------|---------|
| Chrome  | 60+     | ✅ 完全支持 |
| Firefox | 55+     | ✅ 完全支持 |
| Safari  | 12+     | ✅ 完全支持 |
| Edge    | 79+     | ✅ 完全支持 |

## 📱 移动端适配

- **触摸优化** - 支持触摸滑动和缩放
- **响应式布局** - 自适应各种屏幕尺寸
- **性能优化** - 移动端流畅运行
- **横竖屏支持** - 动态调整布局

## 🐛 故障排除

### 常见问题

**Q: 图表不显示**
- 检查浏览器控制台错误信息
- 确认网络连接正常
- 验证Chart.js库加载成功

**Q: Excel导入失败**
- 确认文件格式正确（.xlsx, .xls, .csv）
- 检查文件大小（建议<10MB）
- 验证文件权限和完整性

**Q: 数据格式错误**
- 确认X轴和Y轴数据长度匹配
- 检查数据类型是否为数值
- 验证分隔符为英文逗号

### 调试技巧
```bash
# 启用详细日志
localStorage.setItem('debug', 'true');

# 查看错误详情
console.log('Chart data:', chart.data);
console.log('Chart options:', chart.options);
```

## 🤝 贡献指南

我们欢迎所有形式的贡献！

### 贡献方式
- 🐛 **报告问题** - 发现bug或有改进建议
- 💻 **提交代码** - 修复bug或添加新功能
- 📖 **改进文档** - 完善文档和示例
- ✅ **编写测试** - 提高代码质量

### 开发流程
1. Fork项目到你的GitHub
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建Pull Request

### 代码规范
- 使用ES6+语法
- 遵循语义化HTML
- 采用BEM命名规范
- 添加适当的注释

## 📄 许可证

本项目采用MIT许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

- [Chart.js](https://www.chartjs.org/) - 强大的图表库
- [XLSX.js](https://sheetjs.com/) - Excel文件处理
- [Font Awesome](https://fontawesome.com/) - 图标库

## 📞 联系方式

- 项目主页: [GitHub Repository]
- 问题反馈: [GitHub Issues]
- 邮箱联系: [your-email@example.com]

---

⭐ 如果这个项目对你有帮助，请给它一个星标！