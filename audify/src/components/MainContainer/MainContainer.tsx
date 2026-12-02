import react, { useEffect } from 'react';
import "./main.css";
import Header from '../Header/Header';
import { useSongPlayerStore } from '../../stores';
export default function MainContainer(){

    const currentSongSrc = useSongPlayerStore((state) => state.currentSongSrc);
    
    const handleTestRequest = () => {
        window.electronAPI.requestPlaybackSrc("https://www.youtube.com/watch?v=FPQe5PqfAvo", "test-id");
    }

    useEffect(() => {
        const unsubscribe = window.electronAPI.onResponsePlaybackSrc((src, id) => {
            console.log("Playback response received for request:", id);
            useSongPlayerStore.getState().setCurrentSongSrc(src);
        });

        return unsubscribe;
    }, []);

    useEffect(() => {
        console.log("Current song src changed:", currentSongSrc);
        if (currentSongSrc) {
            const audioElement = document.getElementById("audio-player") as HTMLAudioElement;
            audioElement.src = currentSongSrc;
        }
    }, [currentSongSrc]);

    return(
        <div className={"main-window"}>
            <Header/>
            <audio id="audio-player" controls src="https://rr1---sn-q5u5nugx5h-ha5s.googlevideo.com/videoplayback?expire=1796234439&ei=ZwgQa4m7IrCJvdIP-8DWiAM&ip=46.11.90.167&id=o-AM1QPo61fr1ko7kPWDnEDB0wqsGHLpmWpt3xd-jkL1Rm&itag=251&
source=youtube&requiressl=yes&xpc=EgVo2aDSNQ%3D%3D&cps=271&met=1796212839%2C&mh=7z&mm=31%2C29&mn=sn-q5u5nugx5h-ha5s%2Csn-hpa7znsz&ms=au%2Crdu&mv=m&mvi=1&pl=24&rms=au%2Cau&pcm2=no&gcr=mt&initcwndbps=279
9875&bui=AZFAFb-i1Yso1xmuQP_j7UlVzYpeamFSnqnQ5ytSGJoOX_fdMbWb7OZr3ASrfUbTzPewgZcsUVU28tZi&spc=nfZ8ZrL64tAwwYpbLilEhtDuo4O9LiC8SYptwhrYIJYwqZZM6q_TqNmj4CZd&vprv=1&svpuc=1&mime=audio%2Fwebm&rqh=1&gir=yes
&clen=6943448&dur=445.641&lmt=1751732161295239&mt=1796212462&fvip=4&epbp=1&keepalive=yes&fexp=51565116&c=VISIONOS&txp=6308224&sparams=expire%2Cei%2Cip%2Cid%2Citag%2Csource%2Crequiressl%2Cxpc%2Cpcm2%2Cg
cr%2Cbui%2Cspc%2Cvprv%2Csvpuc%2Cmime%2Crqh%2Cgir%2Cclen%2Cdur%2Clmt&sig=AE0s2JYwRQIhALhcM1fEhML1jjHeuLfoHA2cmnOKEW7nX6J4VH8r1P94AiAoYkGVjkTUNe5QH9DKli3sxQZp_cSvzxNqelcrlzrNbw%3D%3D&lsparams=cps%2Cmet%2
Cmh%2Cmm%2Cmn%2Cms%2Cmv%2Cmvi%2Cpl%2Crms%2Cinitcwndbps&lsig=APaTxxMwRQIhAODpXefUhU1qGtfm-Z5_up-QLXHSrFpFklqP-hS_1TM9AiABxC0VLFda99qdMaHegVbIYy7TaT9PIm89PuXchqEZ0g%3D%3D"/>
            <button onClick={handleTestRequest}>Test Request</button>
        </  div>
    )



}
