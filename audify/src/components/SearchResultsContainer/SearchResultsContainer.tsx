import { useSongListStore } from "../../stores"
import {useEffect, useMemo} from 'react';
import SongItem from "./SongItem";
import { MediaMetaData } from "../../types/";
import { IpcMainEvent } from "electron/utility";

interface SearchResultsContainerProps {
    searchTitle: string
}


export default function SearchResultsContainer({searchTitle} : SearchResultsContainerProps) {

    const songList = useSongListStore((state) => state.songList);
    const hasSearched = useSongListStore((state) => state.hasSearched);

    useEffect(() => {
        const unsubscribe = window.electronAPI.onResponseSearchMedia((songList: MediaMetaData[]) => {
            useSongListStore.getState().setSongList(songList);
        });
        return unsubscribe;
    }, []);

    const songListContent = useMemo(() => {
        if (songList.length > 0) {
            return songList.map((songItem) => {
                return (
                    <SongItem songId={songItem.id} songTitle={songItem.title} songUrl={songItem.url}/>
                )
            })

        }
        return (
                <div>
                    <h1>No Results Found for {searchTitle} </h1>
                </div>
        )
        

    }, [songList])


    return( 
        <div className="search-results">
            {songListContent}

        </div>
    )
}