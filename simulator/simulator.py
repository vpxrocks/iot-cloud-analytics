import random
import time
import requests

API_URL = "https://iot-backend-vtmq.onrender.com/data"

def generate_data():
    return {
        "temperature": random.randint(20, 45),
        "humidity": random.randint(30, 90),
        "aqi": random.randint(50, 300),
        "location": "Zone-A",
        "timestamp": time.time()
    }

while True:
    data = generate_data()
    try:
        res = requests.post(API_URL, json=data)
        print("Sent:", data, "| Status:", res.status_code)
    except Exception as e:
        print("Error:", e)

    time.sleep(2)