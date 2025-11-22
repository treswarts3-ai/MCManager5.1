from fastapi import APIRouter
import os
import psutil

router = APIRouter()

# The folder where all MCManager servers will be stored
SERVERS_DIR = os.path.join(os.getenv("LOCALAPPDATA"), "MCManager5", "servers")

# Make sure the directory exists
os.makedirs(SERVERS_DIR, exist_ok=True)


def get_status(server_name):
    """
    Check if a server is running by scanning Java processes.
    Returns "running" or "stopped".
    """
    for proc in psutil.process_iter(attrs=["cmdline"]):
        try:
            cmd = proc.info["cmdline"]
            if cmd and server_name in " ".join(cmd):
                return "running"
        except Exception:
            pass

    return "stopped"


@router.get("/list")
def list_servers():
    """
    Returns a list of all servers and their status.
    """
    servers = []

    if not os.path.exists(SERVERS_DIR):
        return []

    for folder in os.listdir(SERVERS_DIR):
        full_path = os.path.join(SERVERS_DIR, folder)

        if not os.path.isdir(full_path):
            continue

        # Check if server.jar or any .jar exists
        has_jar = any(f.endswith(".jar") for f in os.listdir(full_path))

        servers.append({
            "name": folder,
            "path": full_path,
            "status": get_status(folder),
            "has_jar": has_jar
        })

    return servers
