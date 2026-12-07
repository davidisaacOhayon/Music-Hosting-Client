export {};


declare global {
    interface Window{
        electronAPI: {
            searchMedia: (query: string) => Promise<any>;
            requestPlaybackSrc: (url: string, id: string) => Promise<any>;
            onResponsePlaybackSrc: (callback: (src: string | null, id: string | null) => void) => () => void;
            onResponseSearchMedia: (callback: (songList: MediaMetaData[]) => void) => () => void;
        }
    }
}
