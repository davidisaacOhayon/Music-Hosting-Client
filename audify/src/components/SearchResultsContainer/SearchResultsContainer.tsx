import { useSongListStore } from "../../stores"
import {useMemo} from 'react';
import SongItem from "./SongItem";

interface SearchResultsContainerProps {
    searchTitle: string
}


export default function SearchResultsContainer({searchTitle} : SearchResultsContainerProps) {

    const songListStore = useSongListStore((state) => state.songList);
    const songListContent = useMemo(() => {
        if (songListStore.length > 0) {
            return (
                <div>
                    <h1>No Results Found for {searchTitle} </h1>
                </div>
            )
        }

        songListStore.map((songItem) => {
            return (
                <SongItem songId={songItem.id} songTitle={songItem.title} songUrl={songItem.url}/>
            )
        })
    }, [songListStore])


    return( 
        <div className="search-results">
            {songListContent}

        </div>
    )
}