// 功能：给所有接口的响应添加请求到达服务的时间头
function addRequestTimeHeader(req, res, next) {
    // 记录当前请求到达的时间，使用ISO标准格式
    const arrivalTime = new Date().toISOString();
    // 添加自定义响应头
    res.setHeader('X-Request-Arrival-Time', arrivalTime);
    // 放行，继续执行后续路由逻辑
    next();
}

module.exports = addRequestTimeHeader;