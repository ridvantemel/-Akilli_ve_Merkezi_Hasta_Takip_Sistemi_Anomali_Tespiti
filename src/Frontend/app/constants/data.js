export const allPatients = [
        { id: "1", name: "Ahmet Yılmaz", age: 65, status: "kritik", heartRate: 110,blood:"A Rh+",
          chartData: [
            { time: "09.00", heartRate: 90,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            { time: "09.03", heartRate: 110,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            { time: "09.17", heartRate: 95,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            { time: "09.30", heartRate: 95,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7}
          ],
          analysisNote: "Kritik seviyede taşikardi ve düzensiz ritim tespit edildi. Acil müdahale öneriliyor."
        },
        { id: "2", name: "Ayşe Demir", age: 72, status: "stabil", heartRate: 75,blood:"AB Rh+",
          chartData: [
            { time: "09.00", heartRate: 90,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7 },
            { time: "09.03", heartRate: 80,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7 },
            { time: "09.17", heartRate: 75,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7 },
            { time: "09.30", heartRate: 80,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7 }
          ],
          analysisNote: "Tüm vital bulgular normal seyrinde. Herhangi bir anomali saptanmadı."
         },
        { id: "3", name: "Mehmet Kaya", age: 58, status: "kritik", heartRate: 125,blood:"B Rh-",
          chartData: [
            {time: "09.00", heartRate: 90,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            {time: "09.03", heartRate: 95,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            {time: "09.17", heartRate: 125,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            {time: "09.30", heartRate: 85,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7}
          ],
          analysisNote: "Kalp atış hızı eşik değerin üzerinde."
         },
        { id: "4", name: "Fatma Çelik", age: 80, status: "stabil", heartRate: 68,blood:"0 Rh+",
          chartData: [
            {time: "09.00", heartRate: 70,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            {time: "09.03", heartRate: 70,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            {time: "09.17", heartRate: 68,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            {time: "09.30", heartRate: 65,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7}  
          ],
          analysisNote: "Tüm vital bulgular normal seyrinde. Herhangi bir anomali saptanmadı."
        },
        { id: "5", name: "Veli Can", age: 45, status: "teknik arıza", heartRate: 72,blood:"0 Rh-",
          chartData: [
            {time: "09.00", heartRate: 70,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            {time: "09.03", heartRate: 70,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            {time: "09.17", heartRate: 70,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            {time: "09.30", heartRate: 72,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7}
          ],
          analysisNote: "Veri akışı kesildi."
         },
        { id: "6", name: "Zeynep Bak", age: 69, status: "kritik", heartRate: 115,blood:"AB Rh+",
          chartData: [
            {time: "09.00", heartRate: 90,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            {time: "09.03", heartRate: 80,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            {time: "09.17", heartRate: 97,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            {time: "09.30", heartRate: 115,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7}
          ],
          analysisNote: "Kalp atış hızı eşik değerin üzerinde."
         },
        { id: "7", name: "Ali Rıza", age: 84, status: "stabil", heartRate: 62,blood:"A Rh-",
          chartData: [
            { time: "09.00", heartRate: 58,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7 },
            { time: "09.03", heartRate: 60,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7 },
            { time: "09.17", heartRate: 62,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7 },
            { time: "09.30", heartRate: 62,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7 }
          ],
          analysisNote: "Tüm vital bulgular normal seyrinde. Herhangi bir anomali saptanmadı."
         },
        { id: "8", name: "Selin Gök", age: 55, status: "stabil", heartRate: 80,blood:"B Rh+",
          chartData: [
            {time: "09.00", heartRate: 79,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            {time: "09.03", heartRate: 83,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            {time: "09.17", heartRate: 80,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            {time: "09.30", heartRate: 78,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7}
          ],
          analysisNote: "Tüm vital bulgular normal seyrinde. Herhangi bir anomali saptanmadı."
         },
        { id: "9", name: "Murat Son", age: 62, status: "kritik", heartRate: 130,blood:"A Rh+",
          chartData: [
            {time: "09.00", heartRate: 90,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            {time: "09.03", heartRate: 110,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            {time: "09.17", heartRate: 130,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            {time: "09.30", heartRate: 95,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7}
          ],
          analysisNote: "Kalp atış hızı eşik değerin üzerinde.Acil müdahale öneriliyor."
         },
        { id: "10", name: "Ece Mert", age: 77, status: "stabil", heartRate: 74,blood:"A Rh-",
          chartData: [
            {time: "09.00", heartRate: 70,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            {time: "09.03", heartRate: 70,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            {time: "09.17", heartRate: 74,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7},
            {time: "09.30", heartRate: 73,spo2:97.3,temp:36,respRate: 50,nibpSys: 13,nibpDia: 7}
          ],
          analysisNote: "Tüm vital bulgular normal seyrinde. Herhangi bir anomali saptanmadı."
         }
    ];