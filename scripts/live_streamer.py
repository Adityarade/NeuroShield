#!/usr/bin/env python3
"""
NeuroShield Real-Time Network & Attack Streamer
================================================
Feeds live network telemetry or simulated attack vectors (Bot-IoT / WUSTL-IIoT / Host)
into the NeuroShield Dual-Core AI Platform via REST API.

Usage:
    python live_streamer.py                     # Streams mixed industrial IT-OT flows
    python live_streamer.py --attack modbus     # Injects WUSTL-IIoT Modbus coil tampering attack
    python live_streamer.py --attack synflood   # Injects Bot-IoT SYN Flood & Port Scan
    python live_streamer.py --attack gnn_mem    # Injects Memory-Resident GNN attack motif
    python live_streamer.py --rate 5            # Streams 5 packets per second
"""

import argparse
import json
import random
import socket
import sys
import time
import urllib.request
import urllib.error
from datetime import datetime

API_INGEST_URL = "http://localhost:3000/api/telemetry/ingest"
API_ATTACK_URL = "http://localhost:3000/api/simulate-attack"

IP_POOL = [
    "192.168.10.101",  # Siemens S7-1500 PLC
    "192.168.10.102",  # Schneider Electric M580
    "192.168.20.15",   # SCADA WinCC HMI
    "192.168.20.44",   # Engineering Workstation
    "172.16.50.12",    # Moxa IIoT Edge Gateway
    "10.10.4.88",      # DMZ Firewall Switch
    "185.220.101.5",   # External Threat Actor / TOR Relay
]

PROTOCOLS = [
    ("Modbus/TCP", 502, "Siemens S7-1500 PLC"),
    ("S7Comm", 102, "Engineering Workstation"),
    ("PROFINET", 34964, "Schneider Electric M580"),
    ("HTTPS", 443, "Moxa IIoT Edge Gateway"),
    ("SSH", 22, "DMZ Firewall Switch"),
]

def send_payload(url, data):
    """Sends JSON payload to NeuroShield backend."""
    req = urllib.request.Request(
        url,
        data=json.dumps(data).encode("utf-8"),
        headers={"Content-Type": "application/json"}
    )
    try:
        with urllib.request.urlopen(req, timeout=5) as response:
            return json.loads(response.read().decode("utf-8"))
    except urllib.error.URLError as e:
        print(f"[!] Connection Error: Is NeuroShield running on http://localhost:3000? ({e})")
        return None

def generate_packet(attack_mode=None):
    """Generates a high-fidelity telemetry packet."""
    now_str = datetime.now().strftime("%H:%M:%S.%f")[:12]
    
    if attack_mode == "modbus":
        return {
            "id": f"py-{random.randint(1000, 9999)}",
            "timestamp": now_str,
            "sourceIp": "172.16.50.12",
            "destIp": "192.168.10.101",
            "protocol": "Modbus/TCP",
            "packetLength": 78,
            "flowDurationMs": random.randint(10, 45),
            "destinationPort": 502,
            "flags": "ACK, PSH",
            "anomalyScore": 0.96,
            "isThreat": True,
            "targetEngine": "A",
            "deviceName": "Siemens S7-1500 PLC (L1 Fieldbus)",
            "apiCall": "WriteSingleCoil(Address=0x002B, Value=1)",
        }
    elif attack_mode == "synflood":
        return {
            "id": f"py-{random.randint(1000, 9999)}",
            "timestamp": now_str,
            "sourceIp": "185.220.101.5",
            "destIp": "10.10.4.88",
            "protocol": "TCP",
            "packetLength": 64,
            "flowDurationMs": random.randint(5, 20),
            "destinationPort": random.randint(1024, 65535),
            "flags": "SYN",
            "anomalyScore": 0.99,
            "isThreat": True,
            "targetEngine": "A",
            "deviceName": "DMZ Firewall Switch",
        }
    elif attack_mode == "gnn_mem":
        return {
            "id": f"py-{random.randint(1000, 9999)}",
            "timestamp": now_str,
            "sourceIp": "172.16.50.12",
            "destIp": "192.168.20.44",
            "protocol": "RPC",
            "packetLength": 1240,
            "flowDurationMs": 280,
            "destinationPort": 135,
            "flags": "ACK",
            "anomalyScore": 0.94,
            "isThreat": True,
            "targetEngine": "B",
            "deviceName": "Moxa IIoT Edge Gateway",
            "apiCall": "VirtualAllocEx(0x04000, PAGE_EXECUTE_READWRITE)",
        }
    else:
        proto, port, dev = random.choice(PROTOCOLS)
        src = random.choice(IP_POOL[:5])
        dst = random.choice(IP_POOL[:5])
        is_threat = random.random() < 0.15
        return {
            "id": f"py-{random.randint(1000, 9999)}",
            "timestamp": now_str,
            "sourceIp": src,
            "destIp": dst,
            "protocol": proto,
            "packetLength": random.randint(64, 1100),
            "flowDurationMs": random.randint(15, 600),
            "destinationPort": port,
            "flags": "ACK" if not is_threat else "SYN, ACK",
            "anomalyScore": round(random.uniform(0.75, 0.95), 2) if is_threat else round(random.uniform(0.01, 0.12), 2),
            "isThreat": is_threat,
            "targetEngine": "A" if random.random() < 0.65 else "B",
            "deviceName": dev,
        }

def main():
    parser = argparse.ArgumentParser(description="NeuroShield Live Telemetry Streamer")
    parser.add_argument("--rate", type=float, default=2.0, help="Packets per second (default: 2)")
    parser.add_argument("--attack", choices=["modbus", "synflood", "gnn_mem"], help="Inject specific attack stream")
    parser.add_argument("--count", type=int, default=0, help="Total packets to stream (0 = infinite)")
    args = parser.parse_args()

    interval = 1.0 / max(0.1, args.rate)
    print("=" * 65)
    print("   NEUROSHIELD REAL-TIME INDUSTRIAL TELEMETRY STREAMER")
    print(f"   Target: {API_INGEST_URL}")
    print(f"   Mode:   {'Continuous Mixed Flow' if not args.attack else f'Active Attack Injection [{args.attack}]'}")
    print(f"   Rate:   {args.rate} packets/sec | Interval: {interval:.2f}s")
    print("=" * 65)

    sent = 0
    try:
        while True:
            packet = generate_packet(args.attack)
            res = send_payload(API_INGEST_URL, {"packets": [packet]})
            if res:
                sent += 1
                flag_str = "[THREAT DETECTED]" if packet["isThreat"] else "[NORMAL FLOW]"
                print(f"[{sent:04d}] {packet['timestamp']} | {packet['sourceIp']:15} -> {packet['destIp']:15} | {packet['protocol']:10} | Score: {packet['anomalyScore']:0.2f} {flag_str}")
            
            if args.count > 0 and sent >= args.count:
                print(f"\n[+] Streamed {sent} packets successfully.")
                break
            time.sleep(interval)
    except KeyboardInterrupt:
        print(f"\n[*] Stream terminated by user. Total packets sent: {sent}")

if __name__ == "__main__":
    main()
