from fastapi import FastAPI, WebSocket, WebSocketDisconnect
import asyncio

app = FastAPI(title="HealthGuard WebSocket Service")

@app.websocket("/ws/patients")
async def patient_data_stream(websocket: WebSocket):
    """
    Kullanıcı arayüzüne (Frontend) gerçek zamanlı veri akışı sağlayan WebSocket uç noktası.
    Donanım entegrasyonu sağlandığında, sensör verileri bu kanal üzerinden arayüze basılır.
    """
    await websocket.accept()
    print("Frontend bağlandı! Canlı veri akışı başlıyor...")
    
    try:
        while True:
            # Not: Bu bölüm gerçek entegrasyonda veritabanı veya sensörden okunacaktır.
            # Şu an için istemci bağlantısını açık tutmak adına ping/pong mantığıyla çalışır.
            data = await websocket.receive_text()
            await websocket.send_text(f"Veri alındı ve işleniyor: {data}")
            
    except WebSocketDisconnect:
        print("Frontend bağlantısı koptu.")
    except Exception as e:
        print(f"WebSocket Hatası: {e}")