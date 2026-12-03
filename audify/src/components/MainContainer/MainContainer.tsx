import react, { useEffect } from 'react';
import "./main.css";
import Header from '../Header/Header';
import PlaylistSidebar from '../PlaylistSidebar/PlaylistSidebar';
import { useSongPlayerStore } from '../../stores';

export default function MainContainer(){

    const currentSongSrc = useSongPlayerStore((state) => state.currentSongSrc);
    
    const handleTestRequest = () => {
        window.electronAPI.requestPlaybackSrc("https://www.youtube.com/watch?v=-RhwxYTKDWU", "test-id");
    }

    useEffect(() => {
        const unsubscribe = window.electronAPI.onResponsePlaybackSrc((src, id) => {
            console.log("Playback response received for request:", id);
            useSongPlayerStore.getState().setCurrentSongSrc(src);
        });

        return unsubscribe;
    }, []);

    useEffect(() => {
        if (currentSongSrc) {
            const audioElement = document.getElementById("audio-player") as HTMLAudioElement;
            audioElement.src = currentSongSrc;
            audioElement.play();
        }
    }, [currentSongSrc]);

    return(
        <div className={"main-window"}>
            <Header/>
            <div className={"main-content"}>
                <PlaylistSidebar/>
                <audio id="audio-player" controls/>
                {/* <button onClick={handleTestRequest}>Test Request</button> */}
            </div>

        </  div>
    )



}
