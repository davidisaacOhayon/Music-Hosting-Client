
import "./SearchResults.css";

interface SongItemProps{
    songId: string,
    songUrl: string,
    songTitle: string
}
export default function SongItem({songId, songUrl, songTitle} : SongItemProps) {


    return (
        <div className="song-item">
            <div className="song-item-thumbnail">
                <img></img>
            </div>
            <div className="song-item-details">

            </div>
            <div className="song-item-side-buttons">

            </div>

        </div>
    )

}