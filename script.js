// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    // 只初始化第一个图表
    initializeStockChart();
});

// 导航功能
function initializeNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const chartSections = document.querySelectorAll('.chart-section');
    
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetChart = this.getAttribute('data-chart');
            
            // 更新按钮状态
            navButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // 更新图表显示
            chartSections.forEach(section => section.classList.remove('active'));
            document.getElementById(targetChart).classList.add('active');
            
            // 初始化对应的图表（如果还没有初始化）
            initializeChart(targetChart);
        });
    });
}

// 根据需要初始化图表
function initializeChart(chartType) {
    switch(chartType) {
        case 'stock':
            if (!window.stockChartInitialized) {
                initializeStockChart();
                window.stockChartInitialized = true;
            }
            break;
        case 'sales':
            if (!window.salesChartInitialized) {
                initializeSalesChart();
                window.salesChartInitialized = true;
            }
            break;
        case 'languages':
            if (!window.languagesChartInitialized) {
                initializeLanguagesChart();
                window.languagesChartInitialized = true;
            }
            break;
        case 'quadratic':
            if (!window.quadraticChartInitialized) {
                initializeQuadraticChart();
                window.quadraticChartInitialized = true;
            }
            break;
        case 'tangent':
            if (!window.tangentChartInitialized) {
                initializeTangentChart();
                window.tangentChartInitialized = true;
            }
            break;
        case 'customChartPanel':
            if (!window.customChartInitialized) {
                // 自定义图表不需要预先初始化
                window.customChartInitialized = true;
            }
            break;
    }
}

// 1. 股票价格图表
function initializeStockChart() {
    const ctx = document.getElementById('stockChart').getContext('2d');
    
    // 生成时间标签
    const labels = [];
    const baseDate = new Date('2025-01-01T00:00:00');
    
    for (let i = 0; i < 25; i++) {
        const date = new Date(baseDate.getTime() + i * 2 * 60 * 60 * 1000);
        labels.push(date.toLocaleString('zh-CN', { 
            month: '2-digit', 
            day: '2-digit', 
            hour: '2-digit', 
            minute: '2-digit' 
        }));
    }
    
    const stockData = [100.0, 100.2, 101.0, 100.5, 100.8, 102.0, 101.5, 101.8, 101.3, 100.9, 
                      100.0, 99.5, 100.0, 99.8, 100.5, 101.2, 101.0, 101.5, 102.5, 103.0, 
                      102.8, 102.5, 102.0, 101.5, 101.8];
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: '股票价格（元）',
                data: stockData,
                borderColor: '#00FF00',
                backgroundColor: 'rgba(0, 255, 0, 0.1)',
                borderWidth: 1,
                pointRadius: 4,
                pointBackgroundColor: '#00FF00',
                tension: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: '日期与时间'
                    },
                    ticks: {
                        maxRotation: 45,
                        autoSkip: true,
                        maxTicksLimit: 10
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: '价格（元）'
                    }
                }
            }
        }
    });
}

// 数据输入相关函数
function showDataInput() {
    hideAllPanels();
    document.getElementById('dataInput').classList.add('active');
    document.getElementById('dataInput').style.display = 'block';
}

function hideDataInput() {
    document.getElementById('dataInput').classList.remove('active');
    document.getElementById('dataInput').style.display = 'none';
}

function generateChartFromData() {
    const chartType = document.getElementById('chartType').value;
    const title = document.getElementById('chartTitle').value;
    const xData = document.getElementById('xData').value.split(',').map(x => x.trim());
    const yData = document.getElementById('yData').value.split(',').map(y => parseFloat(y.trim()));
    const dataLabels = document.getElementById('dataLabels').value.split(',').map(l => l.trim());
    
    if (xData.length !== yData.length) {
        alert('X轴和Y轴数据长度必须相同！');
        return;
    }
    
    // 切换到自定义图表面板
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.chart-section').forEach(section => section.classList.remove('active'));
    document.querySelector('[data-chart="customChartPanel"]').classList.add('active');
    document.getElementById('customChartPanel').classList.add('active');
    
    // 销毁现有图表
    if (window.customChartInstance) {
        window.customChartInstance.destroy();
    }
    
    const ctx = document.getElementById('customChart').getContext('2d');
    const labels = dataLabels[0] ? dataLabels : xData;
    
    window.customChartInstance = new Chart(ctx, {
        type: chartType,
        data: {
            labels: labels,
            datasets: [{
                label: title || '自定义数据',
                data: yData,
                borderColor: '#3498db',
                backgroundColor: chartType === 'line' ? 'transparent' : 'rgba(52, 152, 219, 0.5)',
                borderWidth: 2,
                pointRadius: chartType === 'line' ? 4 : 0,
                tension: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: title || '自定义图表'
                },
                legend: {
                    display: true
                }
            },
            scales: chartType !== 'pie' ? {
                x: {
                    title: {
                        display: true,
                        text: 'X轴'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Y轴'
                    }
                }
            } : {}
        }
    });
    
    hideDataInput();
}

// Excel上传相关函数
function showExcelUpload() {
    hideAllPanels();
    document.getElementById('excelUpload').classList.add('active');
    document.getElementById('excelUpload').style.display = 'block';
}

function hideExcelUpload() {
    document.getElementById('excelUpload').classList.remove('active');
    document.getElementById('excelUpload').style.display = 'none';
}

function handleExcelUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, {type: 'array'});
            
            const sheetName = document.getElementById('sheetName').value || workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            
            const jsonData = XLSX.utils.sheet_to_json(worksheet, {header: 1});
            
            // 显示数据预览
            displayExcelPreview(jsonData);
            
            // 存储数据供后续使用
            window.excelData = jsonData;
            
            console.log('Excel数据加载成功:', jsonData);
        } catch (error) {
            console.error('Excel文件处理失败:', error);
            alert('Excel文件处理失败，请检查文件格式');
        }
    };
    
    if (file.name.endsWith('.csv')) {
        reader.readAsText(file);
    } else {
        reader.readAsArrayBuffer(file);
    }
}

function displayExcelPreview(data) {
    const previewDiv = document.getElementById('excelPreview');
    const tableDiv = document.getElementById('previewTable');
    
    let tableHTML = '<table><thead><tr>';
    
    // 表头
    if (data.length > 0) {
        for (let i = 0; i < Math.min(data[0].length, 10); i++) {
            tableHTML += `<th>列${i + 1}</th>`;
        }
        tableHTML += '</tr></thead><tbody>';
        
        // 数据行（最多显示10行）
        for (let i = 0; i < Math.min(data.length, 10); i++) {
            tableHTML += '<tr>';
            for (let j = 0; j < Math.min(data[i].length, 10); j++) {
                tableHTML += `<td>${data[i][j] || ''}</td>`;
            }
            tableHTML += '</tr>';
        }
    }
    
    tableHTML += '</tbody></table>';
    tableDiv.innerHTML = tableHTML;
    previewDiv.style.display = 'block';
}

function generateChartFromExcel() {
    if (!window.excelData) {
        alert('请先上传Excel文件');
        return;
    }
    
    const chartType = document.getElementById('excelChartType').value;
    const data = window.excelData;
    
    // 假设第一列是X轴，第二列是Y轴
    const xData = data.map(row => row[0]);
    const yData = data.map(row => parseFloat(row[1]));
    
    // 生成图表
    generateChartFromExcelData(chartType, xData, yData);
    
    hideExcelUpload();
}

function generateChartFromExcelData(chartType, xData, yData) {
    // 切换到自定义图表面板
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.chart-section').forEach(section => section.classList.remove('active'));
    document.querySelector('[data-chart="customChartPanel"]').classList.add('active');
    document.getElementById('customChartPanel').classList.add('active');
    
    // 销毁现有图表
    if (window.customChartInstance) {
        window.customChartInstance.destroy();
    }
    
    const ctx = document.getElementById('customChart').getContext('2d');
    
    window.customChartInstance = new Chart(ctx, {
        type: chartType,
        data: {
            labels: xData,
            datasets: [{
                label: 'Excel数据',
                data: yData,
                borderColor: '#e74c3c',
                backgroundColor: chartType === 'line' ? 'transparent' : 'rgba(231, 76, 60, 0.5)',
                borderWidth: 2,
                pointRadius: chartType === 'line' ? 4 : 0,
                tension: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Excel数据图表'
                },
                legend: {
                    display: true
                }
            },
            scales: chartType !== 'pie' ? {
                x: {
                    title: {
                        display: true,
                        text: 'X轴'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Y轴'
                    }
                }
            } : {}
        }
    });
}

// 自定义图表相关函数
function showCustomChart() {
    hideAllPanels();
    document.getElementById('customChart').classList.add('active');
    document.getElementById('customChart').style.display = 'block';
}

function hideCustomChart() {
    document.getElementById('customChart').classList.remove('active');
    document.getElementById('customChart').style.display = 'none';
}

function loadExistingChart() {
    const chartName = document.getElementById('existingChart').value;
    // 这里可以加载现有图表的配置
    console.log('加载现有图表:', chartName);
}

function applyCustomSettings() {
    const title = document.getElementById('customTitle').value;
    const theme = document.getElementById('colorTheme').value;
    const showGrid = document.getElementById('showGrid').checked;
    const showLegend = document.getElementById('showLegend').checked;
    const enableAnimation = document.getElementById('enableAnimation').checked;
    
    // 应用设置到当前图表
    console.log('应用自定义设置:', {title, theme, showGrid, showLegend, enableAnimation});
    
    hideCustomChart();
}

function hideAllPanels() {
    document.querySelectorAll('.data-panel').forEach(panel => {
        panel.classList.remove('active');
        panel.style.display = 'none';
    });
}

// 2. 销量对比图表
function initializeSalesChart() {
    const ctx = document.getElementById('salesChart').getContext('2d');
    
    const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
    const allSales = [50, 55, 60, 65, 75, 80, 85, 90, 80, 70, 65, 70];
    const eastSales = [20, 22, 25, 28, 30, 35, 38, 40, 35, 30, 28, 30];
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: months,
            datasets: [{
                label: '全国总销量',
                data: allSales,
                borderColor: '#0000FF',
                backgroundColor: 'rgba(0, 0, 255, 0.1)',
                borderWidth: 2,
                pointRadius: 6,
                pointStyle: 'rect',
                tension: 0
            }, {
                label: '华东区销量',
                data: eastSales,
                borderColor: '#FF0000',
                backgroundColor: 'rgba(255, 0, 0, 0.1)',
                borderWidth: 1,
                pointRadius: 3,
                tension: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'upper left'
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: '月份'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: '销量（万件）'
                    }
                }
            }
        }
    });
}

// 数据输入相关函数
function showDataInput() {
    hideAllPanels();
    document.getElementById('dataInput').classList.add('active');
    document.getElementById('dataInput').style.display = 'block';
}

function hideDataInput() {
    document.getElementById('dataInput').classList.remove('active');
    document.getElementById('dataInput').style.display = 'none';
}

function generateChartFromData() {
    const chartType = document.getElementById('chartType').value;
    const title = document.getElementById('chartTitle').value;
    const xData = document.getElementById('xData').value.split(',').map(x => x.trim());
    const yData = document.getElementById('yData').value.split(',').map(y => parseFloat(y.trim()));
    const dataLabels = document.getElementById('dataLabels').value.split(',').map(l => l.trim());
    
    if (xData.length !== yData.length) {
        alert('X轴和Y轴数据长度必须相同！');
        return;
    }
    
    // 切换到自定义图表面板
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.chart-section').forEach(section => section.classList.remove('active'));
    document.querySelector('[data-chart="customChartPanel"]').classList.add('active');
    document.getElementById('customChartPanel').classList.add('active');
    
    // 销毁现有图表
    if (window.customChartInstance) {
        window.customChartInstance.destroy();
    }
    
    const ctx = document.getElementById('customChart').getContext('2d');
    const labels = dataLabels[0] ? dataLabels : xData;
    
    window.customChartInstance = new Chart(ctx, {
        type: chartType,
        data: {
            labels: labels,
            datasets: [{
                label: title || '自定义数据',
                data: yData,
                borderColor: '#3498db',
                backgroundColor: chartType === 'line' ? 'transparent' : 'rgba(52, 152, 219, 0.5)',
                borderWidth: 2,
                pointRadius: chartType === 'line' ? 4 : 0,
                tension: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: title || '自定义图表'
                },
                legend: {
                    display: true
                }
            },
            scales: chartType !== 'pie' ? {
                x: {
                    title: {
                        display: true,
                        text: 'X轴'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Y轴'
                    }
                }
            } : {}
        }
    });
    
    hideDataInput();
}

// Excel上传相关函数
function showExcelUpload() {
    hideAllPanels();
    document.getElementById('excelUpload').classList.add('active');
    document.getElementById('excelUpload').style.display = 'block';
}

function hideExcelUpload() {
    document.getElementById('excelUpload').classList.remove('active');
    document.getElementById('excelUpload').style.display = 'none';
}

function handleExcelUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, {type: 'array'});
            
            const sheetName = document.getElementById('sheetName').value || workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            
            const jsonData = XLSX.utils.sheet_to_json(worksheet, {header: 1});
            
            // 显示数据预览
            displayExcelPreview(jsonData);
            
            // 存储数据供后续使用
            window.excelData = jsonData;
            
            console.log('Excel数据加载成功:', jsonData);
        } catch (error) {
            console.error('Excel文件处理失败:', error);
            alert('Excel文件处理失败，请检查文件格式');
        }
    };
    
    if (file.name.endsWith('.csv')) {
        reader.readAsText(file);
    } else {
        reader.readAsArrayBuffer(file);
    }
}

function displayExcelPreview(data) {
    const previewDiv = document.getElementById('excelPreview');
    const tableDiv = document.getElementById('previewTable');
    
    let tableHTML = '<table><thead><tr>';
    
    // 表头
    if (data.length > 0) {
        for (let i = 0; i < Math.min(data[0].length, 10); i++) {
            tableHTML += `<th>列${i + 1}</th>`;
        }
        tableHTML += '</tr></thead><tbody>';
        
        // 数据行（最多显示10行）
        for (let i = 0; i < Math.min(data.length, 10); i++) {
            tableHTML += '<tr>';
            for (let j = 0; j < Math.min(data[i].length, 10); j++) {
                tableHTML += `<td>${data[i][j] || ''}</td>`;
            }
            tableHTML += '</tr>';
        }
    }
    
    tableHTML += '</tbody></table>';
    tableDiv.innerHTML = tableHTML;
    previewDiv.style.display = 'block';
}

function generateChartFromExcel() {
    if (!window.excelData) {
        alert('请先上传Excel文件');
        return;
    }
    
    const chartType = document.getElementById('excelChartType').value;
    const data = window.excelData;
    
    // 假设第一列是X轴，第二列是Y轴
    const xData = data.map(row => row[0]);
    const yData = data.map(row => parseFloat(row[1]));
    
    // 生成图表
    generateChartFromExcelData(chartType, xData, yData);
    
    hideExcelUpload();
}

function generateChartFromExcelData(chartType, xData, yData) {
    // 切换到自定义图表面板
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.chart-section').forEach(section => section.classList.remove('active'));
    document.querySelector('[data-chart="customChartPanel"]').classList.add('active');
    document.getElementById('customChartPanel').classList.add('active');
    
    // 销毁现有图表
    if (window.customChartInstance) {
        window.customChartInstance.destroy();
    }
    
    const ctx = document.getElementById('customChart').getContext('2d');
    
    window.customChartInstance = new Chart(ctx, {
        type: chartType,
        data: {
            labels: xData,
            datasets: [{
                label: 'Excel数据',
                data: yData,
                borderColor: '#e74c3c',
                backgroundColor: chartType === 'line' ? 'transparent' : 'rgba(231, 76, 60, 0.5)',
                borderWidth: 2,
                pointRadius: chartType === 'line' ? 4 : 0,
                tension: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Excel数据图表'
                },
                legend: {
                    display: true
                }
            },
            scales: chartType !== 'pie' ? {
                x: {
                    title: {
                        display: true,
                        text: 'X轴'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Y轴'
                    }
                }
            } : {}
        }
    });
}

// 自定义图表相关函数
function showCustomChart() {
    hideAllPanels();
    document.getElementById('customChart').classList.add('active');
    document.getElementById('customChart').style.display = 'block';
}

function hideCustomChart() {
    document.getElementById('customChart').classList.remove('active');
    document.getElementById('customChart').style.display = 'none';
}

function loadExistingChart() {
    const chartName = document.getElementById('existingChart').value;
    // 这里可以加载现有图表的配置
    console.log('加载现有图表:', chartName);
}

function applyCustomSettings() {
    const title = document.getElementById('customTitle').value;
    const theme = document.getElementById('colorTheme').value;
    const showGrid = document.getElementById('showGrid').checked;
    const showLegend = document.getElementById('showLegend').checked;
    const enableAnimation = document.getElementById('enableAnimation').checked;
    
    // 应用设置到当前图表
    console.log('应用自定义设置:', {title, theme, showGrid, showLegend, enableAnimation});
    
    hideCustomChart();
}

function hideAllPanels() {
    document.querySelectorAll('.data-panel').forEach(panel => {
        panel.classList.remove('active');
        panel.style.display = 'none';
    });
}

// 3. 编程语言图表
function initializeLanguagesChart() {
    const ctx = document.getElementById('languagesChart').getContext('2d');
    
    const languages = ['Python', 'JavaScript', 'Java', 'C#', 'Go', 'TypeScript'];
    const votes = [450, 380, 290, 180, 120, 90];
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: languages,
            datasets: [{
                label: '得票数',
                data: votes,
                backgroundColor: '#87CEEB',
                borderColor: '#87CEEB',
                borderWidth: 1
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: '得票数'
                    }
                }
            }
        }
    });
}

// 数据输入相关函数
function showDataInput() {
    hideAllPanels();
    document.getElementById('dataInput').classList.add('active');
    document.getElementById('dataInput').style.display = 'block';
}

function hideDataInput() {
    document.getElementById('dataInput').classList.remove('active');
    document.getElementById('dataInput').style.display = 'none';
}

function generateChartFromData() {
    const chartType = document.getElementById('chartType').value;
    const title = document.getElementById('chartTitle').value;
    const xData = document.getElementById('xData').value.split(',').map(x => x.trim());
    const yData = document.getElementById('yData').value.split(',').map(y => parseFloat(y.trim()));
    const dataLabels = document.getElementById('dataLabels').value.split(',').map(l => l.trim());
    
    if (xData.length !== yData.length) {
        alert('X轴和Y轴数据长度必须相同！');
        return;
    }
    
    // 切换到自定义图表面板
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.chart-section').forEach(section => section.classList.remove('active'));
    document.querySelector('[data-chart="customChartPanel"]').classList.add('active');
    document.getElementById('customChartPanel').classList.add('active');
    
    // 销毁现有图表
    if (window.customChartInstance) {
        window.customChartInstance.destroy();
    }
    
    const ctx = document.getElementById('customChart').getContext('2d');
    const labels = dataLabels[0] ? dataLabels : xData;
    
    window.customChartInstance = new Chart(ctx, {
        type: chartType,
        data: {
            labels: labels,
            datasets: [{
                label: title || '自定义数据',
                data: yData,
                borderColor: '#3498db',
                backgroundColor: chartType === 'line' ? 'transparent' : 'rgba(52, 152, 219, 0.5)',
                borderWidth: 2,
                pointRadius: chartType === 'line' ? 4 : 0,
                tension: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: title || '自定义图表'
                },
                legend: {
                    display: true
                }
            },
            scales: chartType !== 'pie' ? {
                x: {
                    title: {
                        display: true,
                        text: 'X轴'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Y轴'
                    }
                }
            } : {}
        }
    });
    
    hideDataInput();
}

// Excel上传相关函数
function showExcelUpload() {
    hideAllPanels();
    document.getElementById('excelUpload').classList.add('active');
    document.getElementById('excelUpload').style.display = 'block';
}

function hideExcelUpload() {
    document.getElementById('excelUpload').classList.remove('active');
    document.getElementById('excelUpload').style.display = 'none';
}

function handleExcelUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, {type: 'array'});
            
            const sheetName = document.getElementById('sheetName').value || workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            
            const jsonData = XLSX.utils.sheet_to_json(worksheet, {header: 1});
            
            // 显示数据预览
            displayExcelPreview(jsonData);
            
            // 存储数据供后续使用
            window.excelData = jsonData;
            
            console.log('Excel数据加载成功:', jsonData);
        } catch (error) {
            console.error('Excel文件处理失败:', error);
            alert('Excel文件处理失败，请检查文件格式');
        }
    };
    
    if (file.name.endsWith('.csv')) {
        reader.readAsText(file);
    } else {
        reader.readAsArrayBuffer(file);
    }
}

function displayExcelPreview(data) {
    const previewDiv = document.getElementById('excelPreview');
    const tableDiv = document.getElementById('previewTable');
    
    let tableHTML = '<table><thead><tr>';
    
    // 表头
    if (data.length > 0) {
        for (let i = 0; i < Math.min(data[0].length, 10); i++) {
            tableHTML += `<th>列${i + 1}</th>`;
        }
        tableHTML += '</tr></thead><tbody>';
        
        // 数据行（最多显示10行）
        for (let i = 0; i < Math.min(data.length, 10); i++) {
            tableHTML += '<tr>';
            for (let j = 0; j < Math.min(data[i].length, 10); j++) {
                tableHTML += `<td>${data[i][j] || ''}</td>`;
            }
            tableHTML += '</tr>';
        }
    }
    
    tableHTML += '</tbody></table>';
    tableDiv.innerHTML = tableHTML;
    previewDiv.style.display = 'block';
}

function generateChartFromExcel() {
    if (!window.excelData) {
        alert('请先上传Excel文件');
        return;
    }
    
    const chartType = document.getElementById('excelChartType').value;
    const data = window.excelData;
    
    // 假设第一列是X轴，第二列是Y轴
    const xData = data.map(row => row[0]);
    const yData = data.map(row => parseFloat(row[1]));
    
    // 生成图表
    generateChartFromExcelData(chartType, xData, yData);
    
    hideExcelUpload();
}

function generateChartFromExcelData(chartType, xData, yData) {
    // 切换到自定义图表面板
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.chart-section').forEach(section => section.classList.remove('active'));
    document.querySelector('[data-chart="customChartPanel"]').classList.add('active');
    document.getElementById('customChartPanel').classList.add('active');
    
    // 销毁现有图表
    if (window.customChartInstance) {
        window.customChartInstance.destroy();
    }
    
    const ctx = document.getElementById('customChart').getContext('2d');
    
    window.customChartInstance = new Chart(ctx, {
        type: chartType,
        data: {
            labels: xData,
            datasets: [{
                label: 'Excel数据',
                data: yData,
                borderColor: '#e74c3c',
                backgroundColor: chartType === 'line' ? 'transparent' : 'rgba(231, 76, 60, 0.5)',
                borderWidth: 2,
                pointRadius: chartType === 'line' ? 4 : 0,
                tension: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Excel数据图表'
                },
                legend: {
                    display: true
                }
            },
            scales: chartType !== 'pie' ? {
                x: {
                    title: {
                        display: true,
                        text: 'X轴'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Y轴'
                    }
                }
            } : {}
        }
    });
}

// 自定义图表相关函数
function showCustomChart() {
    hideAllPanels();
    document.getElementById('customChart').classList.add('active');
    document.getElementById('customChart').style.display = 'block';
}

function hideCustomChart() {
    document.getElementById('customChart').classList.remove('active');
    document.getElementById('customChart').style.display = 'none';
}

function loadExistingChart() {
    const chartName = document.getElementById('existingChart').value;
    // 这里可以加载现有图表的配置
    console.log('加载现有图表:', chartName);
}

function applyCustomSettings() {
    const title = document.getElementById('customTitle').value;
    const theme = document.getElementById('colorTheme').value;
    const showGrid = document.getElementById('showGrid').checked;
    const showLegend = document.getElementById('showLegend').checked;
    const enableAnimation = document.getElementById('enableAnimation').checked;
    
    // 应用设置到当前图表
    console.log('应用自定义设置:', {title, theme, showGrid, showLegend, enableAnimation});
    
    hideCustomChart();
}

function hideAllPanels() {
    document.querySelectorAll('.data-panel').forEach(panel => {
        panel.classList.remove('active');
        panel.style.display = 'none';
    });
}

// 4. 二次函数图表
function initializeQuadraticChart() {
    const ctx = document.getElementById('quadraticChart').getContext('2d');
    
    // 生成数据点格式：{x: value, y: value}
    const dataPoints = [];
    const step = (5 - (-5)) / 99; // 100个点，99个间隔
    for (let i = 0; i < 100; i++) {
        const x = -5 + i * step;
        dataPoints.push({x: x, y: x * x});
    }
    
    console.log('数据点示例:', dataPoints.slice(0, 5));
    console.log('数据点数量:', dataPoints.length);
    
    window.quadraticChart = new Chart(ctx, {
        type: 'line',
        data: {
            datasets: [{
                label: 'y = x²',
                data: dataPoints,
                borderColor: '#0000FF',
                backgroundColor: 'transparent',
                borderWidth: 2,
                pointRadius: 0,
                tension: 0,
                fill: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                x: {
                    type: 'linear',
                    min: -5,
                    max: 5,
                    grid: {
                        display: true,
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    ticks: {
                        stepSize: 1
                    }
                },
                y: {
                    type: 'linear',
                    min: 0,
                    max: 25,
                    grid: {
                        display: true,
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    ticks: {
                        stepSize: 5
                    }
                }
            }
        }
    });
}

// 数据输入相关函数
function showDataInput() {
    hideAllPanels();
    document.getElementById('dataInput').classList.add('active');
    document.getElementById('dataInput').style.display = 'block';
}

function hideDataInput() {
    document.getElementById('dataInput').classList.remove('active');
    document.getElementById('dataInput').style.display = 'none';
}

function generateChartFromData() {
    const chartType = document.getElementById('chartType').value;
    const title = document.getElementById('chartTitle').value;
    const xData = document.getElementById('xData').value.split(',').map(x => x.trim());
    const yData = document.getElementById('yData').value.split(',').map(y => parseFloat(y.trim()));
    const dataLabels = document.getElementById('dataLabels').value.split(',').map(l => l.trim());
    
    if (xData.length !== yData.length) {
        alert('X轴和Y轴数据长度必须相同！');
        return;
    }
    
    // 切换到自定义图表面板
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.chart-section').forEach(section => section.classList.remove('active'));
    document.querySelector('[data-chart="customChartPanel"]').classList.add('active');
    document.getElementById('customChartPanel').classList.add('active');
    
    // 销毁现有图表
    if (window.customChartInstance) {
        window.customChartInstance.destroy();
    }
    
    const ctx = document.getElementById('customChart').getContext('2d');
    const labels = dataLabels[0] ? dataLabels : xData;
    
    window.customChartInstance = new Chart(ctx, {
        type: chartType,
        data: {
            labels: labels,
            datasets: [{
                label: title || '自定义数据',
                data: yData,
                borderColor: '#3498db',
                backgroundColor: chartType === 'line' ? 'transparent' : 'rgba(52, 152, 219, 0.5)',
                borderWidth: 2,
                pointRadius: chartType === 'line' ? 4 : 0,
                tension: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: title || '自定义图表'
                },
                legend: {
                    display: true
                }
            },
            scales: chartType !== 'pie' ? {
                x: {
                    title: {
                        display: true,
                        text: 'X轴'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Y轴'
                    }
                }
            } : {}
        }
    });
    
    hideDataInput();
}

// Excel上传相关函数
function showExcelUpload() {
    hideAllPanels();
    document.getElementById('excelUpload').classList.add('active');
    document.getElementById('excelUpload').style.display = 'block';
}

function hideExcelUpload() {
    document.getElementById('excelUpload').classList.remove('active');
    document.getElementById('excelUpload').style.display = 'none';
}

function handleExcelUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, {type: 'array'});
            
            const sheetName = document.getElementById('sheetName').value || workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            
            const jsonData = XLSX.utils.sheet_to_json(worksheet, {header: 1});
            
            // 显示数据预览
            displayExcelPreview(jsonData);
            
            // 存储数据供后续使用
            window.excelData = jsonData;
            
            console.log('Excel数据加载成功:', jsonData);
        } catch (error) {
            console.error('Excel文件处理失败:', error);
            alert('Excel文件处理失败，请检查文件格式');
        }
    };
    
    if (file.name.endsWith('.csv')) {
        reader.readAsText(file);
    } else {
        reader.readAsArrayBuffer(file);
    }
}

function displayExcelPreview(data) {
    const previewDiv = document.getElementById('excelPreview');
    const tableDiv = document.getElementById('previewTable');
    
    let tableHTML = '<table><thead><tr>';
    
    // 表头
    if (data.length > 0) {
        for (let i = 0; i < Math.min(data[0].length, 10); i++) {
            tableHTML += `<th>列${i + 1}</th>`;
        }
        tableHTML += '</tr></thead><tbody>';
        
        // 数据行（最多显示10行）
        for (let i = 0; i < Math.min(data.length, 10); i++) {
            tableHTML += '<tr>';
            for (let j = 0; j < Math.min(data[i].length, 10); j++) {
                tableHTML += `<td>${data[i][j] || ''}</td>`;
            }
            tableHTML += '</tr>';
        }
    }
    
    tableHTML += '</tbody></table>';
    tableDiv.innerHTML = tableHTML;
    previewDiv.style.display = 'block';
}

function generateChartFromExcel() {
    if (!window.excelData) {
        alert('请先上传Excel文件');
        return;
    }
    
    const chartType = document.getElementById('excelChartType').value;
    const data = window.excelData;
    
    // 假设第一列是X轴，第二列是Y轴
    const xData = data.map(row => row[0]);
    const yData = data.map(row => parseFloat(row[1]));
    
    // 生成图表
    generateChartFromExcelData(chartType, xData, yData);
    
    hideExcelUpload();
}

function generateChartFromExcelData(chartType, xData, yData) {
    // 切换到自定义图表面板
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.chart-section').forEach(section => section.classList.remove('active'));
    document.querySelector('[data-chart="customChartPanel"]').classList.add('active');
    document.getElementById('customChartPanel').classList.add('active');
    
    // 销毁现有图表
    if (window.customChartInstance) {
        window.customChartInstance.destroy();
    }
    
    const ctx = document.getElementById('customChart').getContext('2d');
    
    window.customChartInstance = new Chart(ctx, {
        type: chartType,
        data: {
            labels: xData,
            datasets: [{
                label: 'Excel数据',
                data: yData,
                borderColor: '#e74c3c',
                backgroundColor: chartType === 'line' ? 'transparent' : 'rgba(231, 76, 60, 0.5)',
                borderWidth: 2,
                pointRadius: chartType === 'line' ? 4 : 0,
                tension: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Excel数据图表'
                },
                legend: {
                    display: true
                }
            },
            scales: chartType !== 'pie' ? {
                x: {
                    title: {
                        display: true,
                        text: 'X轴'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Y轴'
                    }
                }
            } : {}
        }
    });
}

// 自定义图表相关函数
function showCustomChart() {
    hideAllPanels();
    document.getElementById('customChart').classList.add('active');
    document.getElementById('customChart').style.display = 'block';
}

function hideCustomChart() {
    document.getElementById('customChart').classList.remove('active');
    document.getElementById('customChart').style.display = 'none';
}

function loadExistingChart() {
    const chartName = document.getElementById('existingChart').value;
    // 这里可以加载现有图表的配置
    console.log('加载现有图表:', chartName);
}

function applyCustomSettings() {
    const title = document.getElementById('customTitle').value;
    const theme = document.getElementById('colorTheme').value;
    const showGrid = document.getElementById('showGrid').checked;
    const showLegend = document.getElementById('showLegend').checked;
    const enableAnimation = document.getElementById('enableAnimation').checked;
    
    // 应用设置到当前图表
    console.log('应用自定义设置:', {title, theme, showGrid, showLegend, enableAnimation});
    
    hideCustomChart();
}

function hideAllPanels() {
    document.querySelectorAll('.data-panel').forEach(panel => {
        panel.classList.remove('active');
        panel.style.display = 'none';
    });
}

// 5. 正切函数图表
function initializeTangentChart() {
    const ctx = document.getElementById('tangentChart').getContext('2d');
    
    const xValues = [];
    const yValues = [];
    
    // 避开渐近线
    for (let x = -Math.PI + 0.1; x < -Math.PI/2 - 0.1; x += 0.05) {
        xValues.push(x);
        yValues.push(Math.tan(x));
    }
    for (let x = -Math.PI/2 + 0.1; x < 0; x += 0.05) {
        xValues.push(x);
        yValues.push(Math.tan(x));
    }
    for (let x = 0; x < Math.PI/2 - 0.1; x += 0.05) {
        xValues.push(x);
        yValues.push(Math.tan(x));
    }
    for (let x = Math.PI/2 + 0.1; x < Math.PI - 0.1; x += 0.05) {
        xValues.push(x);
        yValues.push(Math.tan(x));
    }
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: xValues.map(x => x.toFixed(2)),
            datasets: [{
                label: 'y = tan(x)',
                data: yValues,
                borderColor: '#800080',
                backgroundColor: 'transparent',
                borderWidth: 2,
                pointRadius: 0,
                tension: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'x (弧度)'
                    },
                    ticks: {
                        callback: function(value, index) {
                            const x = parseFloat(this.getLabelForValue(value));
                            if (Math.abs(x + Math.PI) < 0.1) return '-π';
                            if (Math.abs(x + Math.PI/2) < 0.1) return '-π/2';
                            if (Math.abs(x) < 0.1) return '0';
                            if (Math.abs(x - Math.PI/2) < 0.1) return 'π/2';
                            if (Math.abs(x - Math.PI) < 0.1) return 'π';
                            return '';
                        }
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'y'
                    },
                    min: -4,
                    max: 4
                }
            }
        }
    });
}

// 数据输入相关函数
function showDataInput() {
    hideAllPanels();
    document.getElementById('dataInput').classList.add('active');
    document.getElementById('dataInput').style.display = 'block';
}

function hideDataInput() {
    document.getElementById('dataInput').classList.remove('active');
    document.getElementById('dataInput').style.display = 'none';
}

function generateChartFromData() {
    const chartType = document.getElementById('chartType').value;
    const title = document.getElementById('chartTitle').value;
    const xData = document.getElementById('xData').value.split(',').map(x => x.trim());
    const yData = document.getElementById('yData').value.split(',').map(y => parseFloat(y.trim()));
    const dataLabels = document.getElementById('dataLabels').value.split(',').map(l => l.trim());
    
    if (xData.length !== yData.length) {
        alert('X轴和Y轴数据长度必须相同！');
        return;
    }
    
    // 切换到自定义图表面板
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.chart-section').forEach(section => section.classList.remove('active'));
    document.querySelector('[data-chart="customChartPanel"]').classList.add('active');
    document.getElementById('customChartPanel').classList.add('active');
    
    // 销毁现有图表
    if (window.customChartInstance) {
        window.customChartInstance.destroy();
    }
    
    const ctx = document.getElementById('customChart').getContext('2d');
    const labels = dataLabels[0] ? dataLabels : xData;
    
    window.customChartInstance = new Chart(ctx, {
        type: chartType,
        data: {
            labels: labels,
            datasets: [{
                label: title || '自定义数据',
                data: yData,
                borderColor: '#3498db',
                backgroundColor: chartType === 'line' ? 'transparent' : 'rgba(52, 152, 219, 0.5)',
                borderWidth: 2,
                pointRadius: chartType === 'line' ? 4 : 0,
                tension: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: title || '自定义图表'
                },
                legend: {
                    display: true
                }
            },
            scales: chartType !== 'pie' ? {
                x: {
                    title: {
                        display: true,
                        text: 'X轴'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Y轴'
                    }
                }
            } : {}
        }
    });
    
    hideDataInput();
}

// Excel上传相关函数
function showExcelUpload() {
    hideAllPanels();
    document.getElementById('excelUpload').classList.add('active');
    document.getElementById('excelUpload').style.display = 'block';
}

function hideExcelUpload() {
    document.getElementById('excelUpload').classList.remove('active');
    document.getElementById('excelUpload').style.display = 'none';
}

function handleExcelUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, {type: 'array'});
            
            const sheetName = document.getElementById('sheetName').value || workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            
            const jsonData = XLSX.utils.sheet_to_json(worksheet, {header: 1});
            
            // 显示数据预览
            displayExcelPreview(jsonData);
            
            // 存储数据供后续使用
            window.excelData = jsonData;
            
            console.log('Excel数据加载成功:', jsonData);
        } catch (error) {
            console.error('Excel文件处理失败:', error);
            alert('Excel文件处理失败，请检查文件格式');
        }
    };
    
    if (file.name.endsWith('.csv')) {
        reader.readAsText(file);
    } else {
        reader.readAsArrayBuffer(file);
    }
}

function displayExcelPreview(data) {
    const previewDiv = document.getElementById('excelPreview');
    const tableDiv = document.getElementById('previewTable');
    
    let tableHTML = '<table><thead><tr>';
    
    // 表头
    if (data.length > 0) {
        for (let i = 0; i < Math.min(data[0].length, 10); i++) {
            tableHTML += `<th>列${i + 1}</th>`;
        }
        tableHTML += '</tr></thead><tbody>';
        
        // 数据行（最多显示10行）
        for (let i = 0; i < Math.min(data.length, 10); i++) {
            tableHTML += '<tr>';
            for (let j = 0; j < Math.min(data[i].length, 10); j++) {
                tableHTML += `<td>${data[i][j] || ''}</td>`;
            }
            tableHTML += '</tr>';
        }
    }
    
    tableHTML += '</tbody></table>';
    tableDiv.innerHTML = tableHTML;
    previewDiv.style.display = 'block';
}

function generateChartFromExcel() {
    if (!window.excelData) {
        alert('请先上传Excel文件');
        return;
    }
    
    const chartType = document.getElementById('excelChartType').value;
    const data = window.excelData;
    
    // 假设第一列是X轴，第二列是Y轴
    const xData = data.map(row => row[0]);
    const yData = data.map(row => parseFloat(row[1]));
    
    // 生成图表
    generateChartFromExcelData(chartType, xData, yData);
    
    hideExcelUpload();
}

function generateChartFromExcelData(chartType, xData, yData) {
    // 切换到自定义图表面板
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.chart-section').forEach(section => section.classList.remove('active'));
    document.querySelector('[data-chart="customChartPanel"]').classList.add('active');
    document.getElementById('customChartPanel').classList.add('active');
    
    // 销毁现有图表
    if (window.customChartInstance) {
        window.customChartInstance.destroy();
    }
    
    const ctx = document.getElementById('customChart').getContext('2d');
    
    window.customChartInstance = new Chart(ctx, {
        type: chartType,
        data: {
            labels: xData,
            datasets: [{
                label: 'Excel数据',
                data: yData,
                borderColor: '#e74c3c',
                backgroundColor: chartType === 'line' ? 'transparent' : 'rgba(231, 76, 60, 0.5)',
                borderWidth: 2,
                pointRadius: chartType === 'line' ? 4 : 0,
                tension: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Excel数据图表'
                },
                legend: {
                    display: true
                }
            },
            scales: chartType !== 'pie' ? {
                x: {
                    title: {
                        display: true,
                        text: 'X轴'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Y轴'
                    }
                }
            } : {}
        }
    });
}

// 自定义图表相关函数
function showCustomChart() {
    hideAllPanels();
    document.getElementById('customChart').classList.add('active');
    document.getElementById('customChart').style.display = 'block';
}

function hideCustomChart() {
    document.getElementById('customChart').classList.remove('active');
    document.getElementById('customChart').style.display = 'none';
}

function loadExistingChart() {
    const chartName = document.getElementById('existingChart').value;
    // 这里可以加载现有图表的配置
    console.log('加载现有图表:', chartName);
}

function applyCustomSettings() {
    const title = document.getElementById('customTitle').value;
    const theme = document.getElementById('colorTheme').value;
    const showGrid = document.getElementById('showGrid').checked;
    const showLegend = document.getElementById('showLegend').checked;
    const enableAnimation = document.getElementById('enableAnimation').checked;
    
    // 应用设置到当前图表
    console.log('应用自定义设置:', {title, theme, showGrid, showLegend, enableAnimation});
    
    hideCustomChart();
}

function hideAllPanels() {
    document.querySelectorAll('.data-panel').forEach(panel => {
        panel.classList.remove('active');
        panel.style.display = 'none';
    });
}