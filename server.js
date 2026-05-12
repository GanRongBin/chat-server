const WebSocket = require('ws');
const PORT = process.env.PORT || 10000;
const wss = new WebSocket.Server({ port: PORT });

console.log(`聊天服务器启动，端口：${PORT}`);

wss.on('connection', (ws) => {
    console.log('新用户连接，在线：' + wss.clients.size);
    
    ws.on('message', (data) => {
        wss.clients.forEach((client) => {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
                client.send(data.toString());
            }
        });
    });
    
    ws.on('close', () => {
        console.log('用户断开，在线：' + wss.clients.size);
    });
});