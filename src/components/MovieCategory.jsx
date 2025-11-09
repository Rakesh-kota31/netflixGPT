import MovieCard from "./MovieCard.jsx"
import { capitalize } from "../utils/capitalize.jsx";

const MovieCategory = (props) => {
    const { data } = props;

    if(data === null)
        return <div> 
            Movies data is empty
        </div>

    const categoryName = data[0];
    const movies_list = data[1];

    
    return (
        <div>
            <h1 className="m-3 font-bold text-3xl">{capitalize(categoryName)}</h1>
            <div className=" flex flex-nowrap overflow-x-auto space-x-0">
                {
                movies_list.results.map((movie) => (
                    <MovieCard key={movie.id} data={movie} />
                ))
            }
            </div>
        </div>
    )
}

export default MovieCategory;