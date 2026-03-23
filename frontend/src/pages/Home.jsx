import MovieCard from "../components/MovieCard"
import {useState} from "react"

function Home() {
        const [searchQuery, setSearchQuery] = useState("");

    const movies = [
        {id: 1, title: "John Wick", release: "2020"},
        {id: 2, title: "Terminator 2", release: "1991"},
        {id: 3, title: "Men In Black", release: "1997"},
        {id: 4, title: "Office Space", release: "1999"},
    ];

    const handleSearch = (e) => {
        e.preventDefault()
        alert(searchQuery)
    };

    return(
    <div className="home">
        <form onSubmit={handleSearch} className="search-form">
            <input type="text" 
                   placeholder="Search for movies..." 
                   className="search-input"
                   value={searchQuery} 
                   onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="search-button">Search</button>
        </form>

        <div className="movies-grid">
            {movies.map((movie) => (
                ( 
                    <MovieCard movie={movie} key={movie.id}/> 
                )
            ))}
        </div>
    </div>
    ); 
}

export default Home