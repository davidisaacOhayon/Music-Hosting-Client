import type { IPCChannel } from "../ipcChannelRegister"
import {ipcMain, type IpcMainEvent} from 'electron';
import {httpRequestMedia, httpRequestMediaPlayback, httpRequestMediaPlaybackSrc} from '../../http-service/HttpService';
import { MediaRequest, HttpMediaSearchResponse, MediaPlayBackRequest } from "../../../types";
import { useSongListStore } from "../../../stores/SongListContentStore/useSongListStore";

export class MediaIPCChannel implements IPCChannel  {

    register = () => {
        ipcMain.on("media:search", async (_, query) => this.handleMediaSearch(query))
        ipcMain.on("media:playback", async (event, url: string, id: string) => this.handleMediaPlayback(event, url, id))
    }
    
    handleMediaSearch = async (query: string) => {
        const setSongList = useSongListStore.getState().setSongList;
        const mediaQuery: MediaRequest = {
            songName: query
        }
        const response : HttpMediaSearchResponse | null = await httpRequestMedia(mediaQuery);

        if (response) {
            setSongList(response.results);
        }
    }

    handleMediaPlayback = async (event: IpcMainEvent, url: string, id: string) => {
        console.log("Handling media playback request for URL:", url, "and ID:", id);
        const request : MediaPlayBackRequest = {
            url: url,
            id: id
        }
        const response : string | null = await httpRequestMediaPlaybackSrc(request);
        console.log(`Received response ${response}`);
        event.sender.send("media:playback-result", response, id);
    
    }

    
}

 
