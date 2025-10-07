// Netlify Function：检测是否有未处理的支付拦截请求（模拟数据）
exports.handler = async (event) => {
    try {
        const sn = event.queryStringParameters.sn || ''
        if (!sn) {
            return {
                statusCode: 400,
                body: JSON.stringify({ success: false, msg: '缺少设备序列号' })
            }
        }

        // 模拟：随机生成支付拦截请求（实际项目中需从数据库查询）
        const hasPendingIntercept = Math.random() > 0.8  // 20%概率触发拦截请求
        const interceptData = hasPendingIntercept ? {
            id: 'INT' + Date.now(),  // 拦截ID
            sn: sn,
            appName: '滴滴出行',
            amount: (Math.random() * 100).toFixed(2),  // 随机金额
            time: new Date().toLocaleString(),
            pending: true  // 未处理
        } : { pending: false }

        return {
            statusCode: 200,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                success: true,
                data: interceptData
            })
        }
    } catch (e) {
        return {
            statusCode: 500,
            body: JSON.stringify({ success: false, msg: '服务器错误：' + e.message })
        }
    }
}