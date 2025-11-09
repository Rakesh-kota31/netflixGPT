import { useSelector } from "react-redux";
import MovieCategory from "./MovieCategory.jsx";

const SecondaryComponent = () => {

    const movies = useSelector((store) => store.movies)

    return (
        <div className="absolute top-25 left-0 w-full h-full">
            {
                movies === null ? <h1>Movies list not updated</h1> : <div>

                       {
                        movies.map((category, index) => { 
                           return <MovieCategory key={index} data={category} />
                        })
                       }
                    </div>
            }
        </div>
    )
}

export default SecondaryComponent;