import {create} from 'zustand';
import type {MediaMetaData} from '../../types/http-request-type/httptypes';


interface SongListStore {
    songList: MediaMetaData[];
    hasSearched: boolean;
    songTitleSearched: string;
    setSongList: (songList: MediaMetaData[]) => void;
    setHasSearched: (hasSearched: boolean) => void;
}


export const useSongListStore = create<SongListStore>((set) => ({
    songList: [],
    hasSearched: false,
    songTitleSearched: "",
    setSongList: (songList: MediaMetaData[]) => {
        set(() => ({songList}));
    },
    setHasSearched: (hasSearched: boolean) => {
        set(() => ({hasSearched}));
    }

}))

