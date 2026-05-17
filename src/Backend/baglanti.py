from fastapi import WebSocket

class ConnectionManager:
    """
    Aktif WebSocket bağlantılarını merkezi olarak yöneten, 
    bağlantı kabul etme, sonlandırma ve yayın (broadcast) işlemlerini gerçekleştiren sınıf.
    """
    def __init__(self):
        # Aktif WebSocket bağlantılarını tutan dinamik liste
        self.active_connections: list[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        """Yeni bir WebSocket bağlantı talebini kabul eder ve listeye ekler."""
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        """Bağlantısı kesilen istemciyi güvenli bir şekilde listeden kaldırır."""
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        """
        Aktif olan tüm istemcilere JSON formatında veri yayını yapar.
        Eşzamanlılık (concurrency) hatalarını önlemek için listenin sığ bir kopyası (shallow copy) alınır.
        """
        for connection in list(self.active_connections):
            try:
                # Veriyi JSON formatında istemciye iletme
                await connection.send_json(message)
            except Exception:
                # İletim sırasında bağlantısı kopmuş olan (dead connection) istemcileri listeden temizleme
                self.disconnect(connection)

# Uygulama genelinde kullanılacak merkezi ConnectionManager örneği (Instance)
manager = ConnectionManager()