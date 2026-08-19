import random
import time
import requests

API_URL = "http://localhost:5050/api/sensor"


def generate_sensor_data():
    """Generate simulated sensor readings."""
    return {
        "temperature": round(random.uniform(18.0, 30.0), 1),
        "humidity": round(random.uniform(35.0, 75.0), 1),
        "waterLevel": round(random.uniform(10.0, 100.0), 1),
        "source": "mock"
    }


def send_sensor_data(data):
    """Send sensor readings to the Smart Pet Care API."""
    try:
        response = requests.post(
            API_URL,
            json=data,
            timeout=5
        )

        response.raise_for_status()

        print(
            f"Sent | "
            f"Temp: {data['temperature']} C | "
            f"Humidity: {data['humidity']}% | "
            f"Water: {data['waterLevel']}%"
        )

    except requests.RequestException as error:
        print(f"Failed to send sensor data: {error}")


def main():
    print("Mock Smart Pet sensor started.")

    while True:
        data = generate_sensor_data()
        send_sensor_data(data)
        time.sleep(5)


if __name__ == "__main__":
    main()