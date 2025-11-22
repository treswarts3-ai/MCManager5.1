from fastapi import APIRouter
import os
import psutil
import platform

router = APIRouter()

SERVERS_DIR = os.path.join(os.getenv("LOCALAPPDATA"), "MCManager5", "servers")
os.makedirs(SERVERS_DIR, exist_ok=True)


def get_status(name):
    """Check if server's Java process is running"""
    for proc in psutil.process_iter(attrs=["cmdline"]):
        try:
            if proc.info["cmdline"] and name in " ".join(proc.info["cmdline"]):
                return "running"
        except Exception:
            pass
    return "stopped"


@router.get("/list")
def list_servers():
    servers = []

    for folder in os.listdir(SERVERS_DIR):
        path = os.path.join(SERVERS_DIR, folder)
        if not os.path.isdir(path):
            continue

        server_info = {
            "name": folder,
            "path": path,
            "status": get_status(folder),
            "has_jar": any(f.endswith(".jar") for f in os.listdir(path)),
        }

        servers.append(server_info)

    return servers


@router.get("/stats")
def stats():
    """Basic system stats for the dashboard cards."""
    # CPU and RAM usage
    cpu = psutil.cpu_percent(interval=0)
    ram = psutil.virtual_memory().percent

    # Disk usage on the drive where servers reside
    server_drive = os.path.splitdrive(SERVERS_DIR)[0] or os.getenv("SystemDrive", "C:")
    disk = psutil.disk_usage(server_drive + os.sep).percent

    # Server count
    num_servers = len([f for f in os.listdir(SERVERS_DIR) if os.path.isdir(os.path.join(SERVERS_DIR, f))])

    return {
        "cpu": cpu,
        "ram": ram,
        "disk": disk,
        "servers": num_servers,
        "platform": platform.platform(),
        "python": platform.python_version(),
    }
