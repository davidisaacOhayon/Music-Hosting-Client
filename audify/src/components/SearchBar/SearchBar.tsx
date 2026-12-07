
import { useSongListStore } from "../../stores";
import searchLogo from "../../assets/components/searchbutton/search.svg";
import "./searchbar.css";
import {useState} from 'react';
export default function SearchBar(){ 

    const [searchArg, setSearchArg] = useState("");
    const hasSearched = useSongListStore((state) => state.hasSearched);
    const setHasSearched = useSongListStore((state) => state.setHasSearched);

    const handleSearch = async (searchQuery: string) => {

        //TODO
        const response = await window.electronAPI.searchMedia(searchQuery);   
        setHasSearched(true);
        console.log(useSongListStore.getState().songList);
        
    }

    return(
        <div className="search-bar-div">
            <button id="search-button" onClick={() => handleSearch(searchArg)}>
                <img src={searchLogo}></img>
            </button>
            <input onChange={(self) => setSearchArg(self.target.value) }type="text" name="" placeholder="Enter a song to search."></input>
        </div>

    )



}
