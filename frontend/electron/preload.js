const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("mcmanager", {
  ping: () => "pong"
});
