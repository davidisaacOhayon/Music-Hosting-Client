
import {create} from 'zustand';
import type {MediaMetaData} from "../../types";



interface SongPlayerStore {
    currentSong: MediaMetaData | null,
    currentSongSrc: string | null,
    setCurrentSong: (currentSong: MediaMetaData | null) => void
    setCurrentSongSrc: (src: string | null) => void
}

export const useSongPlayerStore = create<SongPlayerStore>((set) => ({
    currentSong: null,
    currentSongSrc: null,
    setCurrentSong: (currentSong: MediaMetaData | null) => {
        set(() => ({currentSong}))
    },
    setCurrentSongSrc: (src: string | null) => {
        set(() => ({currentSongSrc: src}))
    }
}))


useSongPlayerStore.subscribe((state) => {
    console.log("Current song changed:", state.currentSong);
    console.log("Current song src changed:", state.currentSongSrc);
    console.log("Current song store type:", typeof state);
});