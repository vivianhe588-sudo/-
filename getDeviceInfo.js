// Netlify Function：获取设备实时信息（模拟数据，实际需对接数据库）
exports.handler = async (event) => {
    try {
        // 1. 获取请求参数（设备序列号）
        const sn = event.queryStringParameters.sn || ''
        if (!sn) {
            return {
                statusCode: 400,
                body: JSON.stringify({ success: false, msg: '缺少设备序列号' })
            }
        }

        // 2. 模拟设备数据（实际项目中需替换为数据库查询，如MongoDB/MySQL）
        const deviceData = {
            sn: sn,
            model: 'iPhone 14',
            iosVersion: 'iOS 17.2',
            isOnline: true,
            longitude: 116.404267,  // 模拟经度（北京）
            latitude: 39.915119,   // 模拟纬度（北京）
            lastLocationTime: new Date().toLocaleString()
        }

        // 3. 返回数据
        return {
            statusCode: 200,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                success: true,
                data: deviceData
            })
        }
    } catch (e) {
        return {
            statusCode: 500,
            body: JSON.stringify({ success: false, msg: '服务器错误：' + e.message })
        }
    }
}