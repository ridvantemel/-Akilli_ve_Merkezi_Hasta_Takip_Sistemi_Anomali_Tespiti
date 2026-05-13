from fastapi import WebSocket
from typing import List

class ConnectionManager:
    def __init__(self):
        # Bağlı olan frontend istemcilerini tutar
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        # Paketi, bağlı olan tüm frontend ekranlarına anında yollar
        for connection in self.active_connections:
            await connection.send_json(message)

# Başka dosyalardan erişebilmek için tek bir örnek (instance) oluşturuyoruz
manager = ConnectionManager()