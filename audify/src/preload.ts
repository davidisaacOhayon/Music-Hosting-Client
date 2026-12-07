//oxlint-disable eslint-plugin-unicorn/no-empty-file
// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

import type { MediaMetaData } from "./types";
const {contextBridge, ipcRenderer} = require("electron");


const something: string = "Random"
console.log("Preload is running");
contextBridge.exposeInMainWorld('electronAPI', {
  setTitle: (title: string) => ipcRenderer.send('set-title', title),
  searchMedia: (query: string) => ipcRenderer.send("media:search", query),
  requestPlaybackSrc: (url: string, id: string) => ipcRenderer.send("media:playback", url, id),
  onResponsePlaybackSrc: (callback: (src: string | null, id : string | null) => void) => {
    const listener = (_event: Electron.IpcRendererEvent, src: string | null, id: string | null) => {
      callback(src, id);
    }  

    ipcRenderer.on("media:playback-result", listener);

    return () => ipcRenderer.removeListener("media:playback-result", listener)
  },
  onResponseSearchMedia:(callback: (songList: MediaMetaData[]) => void) => {
    const listener = (_event: Electron.IpcRendererEvent, songList: MediaMetaData[]) => {
      callback(songList);
    }  

    ipcRenderer.on("media:search-result", listener);

    return () => ipcRenderer.removeListener("media:search-result", listener);
  }
})  
console.log("electronAPI exposed");