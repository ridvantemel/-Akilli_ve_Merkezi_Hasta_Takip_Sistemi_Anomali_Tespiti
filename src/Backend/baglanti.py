from fastapi import WebSocket

class ConnectionManager:
    def __init__(self):
        # Aktif bağlantıları (antenleri) tuttuğumuz liste
        self.active_connections: list[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        # Yeni biri geldiğinde kapıyı aç ve listeye ekle
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        # Biri sayfadan çıktığında onu listeden güvenlice sil
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        # HATA ÇÖZÜMÜ BURADA: Listenin bir kopyası (list()) üzerinde dönüyoruz.
        # Böylece döngü sırasındayken biri bağlantıyı koparırsa sistem çökmez.
        for connection in list(self.active_connections):
            try:
                # Veriyi JSON formatında gönder
                await connection.send_json(message)
            except Exception:
                # Eğer gönderme sırasında hasta sayfadan çıktıysa (ölü bağlantı),
                # paniğe kapılma, sadece o bağlantıyı listeden temizle ve devam et.
                self.disconnect(connection)

# Tüm projenin kullanacağı tek bir yönetici nesnesi oluşturuyoruz
manager = ConnectionManager()