import axios from 'axios';
import type {MediaRequest, HttpMediaSearchResponse, MediaPlayBackRequest} from '../../types/http-request-type/httptypes';
import type { AxiosResponse } from 'axios';
// AxiosRequestConfig<D = any, P = any>
// RawAxiosRequestConfig<D = any, P = any>
// InternalAxiosRequestConfig<D = any, P = any>
// AxiosDefaults<D = any, P = any>
// CreateAxiosDefaults<D = any, P = any>

// AxiosResponse<T = any, D = any, H = {}, P = any>
// AxiosPromise<T = any, D = any, P = any>
// AxiosError<T = unknown, D = any, P = any>
// CanceledError<T, D = any, P = any>





export const httpRequestMediaPlaybackSrc = async (query: MediaPlayBackRequest) : Promise<string | null> =>{
    let data: string
    console.log("Requesting playback src for URL:", query.url, "and ID:", query.id);
    try{
        const response = await axios.post<string>("http://localhost:5000/Client/TestSrcUrl", {id: query.id, url: query.url})
        data = response.data.message;
    } catch (error) {
        console.log(`An error has occured retrieving Media Playback Source URL ${error}`);
        return null;
    }
    return data;
}

export const httpRequestMediaPlayback = async (query: MediaPlayBackRequest) : Promise<Blob | null> =>{
    let data: Blob
    
    try {
        data = await axios.post("http://localhost:5000/Client/PlaybackSong", {id: query.id, url: query.url}, {responseType: "blob"})
        .then((response) => {
                return response.data;
        })
        
        return data;
      
    } catch (error) {
        console.log(`An error has occured retrieving Media Playback Stream ${error}`);
        return null;
    }

 
}

export const httpRequestMedia = async (query: MediaRequest) : Promise<HttpMediaSearchResponse | null> => {
    console.log("calling request for");
    console.log(query.songName);
    let data: HttpMediaSearchResponse;
    try{
        data = await axios.post('http://localhost:5000/Client/SearchSong', {
            songName: query.songName
        })
        .then( (response) => {if (response.data) {
            // TODO: Proper Error handling
            return response.data;
        }})

        return data;
       
    } catch (error) {
        console.log();
        return null
    }

    }
