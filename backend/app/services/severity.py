ATTACK_WEIGHTS = {
    "Spoofing": 3,
    "Injection": 3,
    "Replay": 2,
    "Jamming": 2,
    "Flooding": 1,
    "Normal": 0,
}

DEVICE_WEIGHTS = {
    "Smart Door Lock": 3,
    "Security Alarm": 3,
    "Smart Controller": 3,
    "Smart Light": 1,
    "Smart Switch": 1,
    "Smart Dimmer": 1,
    "Motion Sensor": 1,
}


def calculate_severity(attack_type: str, device_type: str = "Motion Sensor", command_weight: int = 1):
    attack_weight = ATTACK_WEIGHTS.get(attack_type, 0)
    device_weight = DEVICE_WEIGHTS.get(device_type, 1)
    score = attack_weight + device_weight + command_weight
    level = "Low" if score <= 3 else "Medium" if score <= 6 else "High"
    return {
        "score": score,
        "level": level,
        "contributions": {
            "attack": attack_weight,
            "device": device_weight,
            "command": command_weight,
        },
    }
