import { POSTER_PATH } from "../utils/constants.jsx";
import { useNavigate } from "react-router-dom";
import { Play, Info } from "lucide-react";

const TrailerComponent = (props) => {
  const navigate = useNavigate();

  const { title, backdrop_path, overview, id} = props.data;

  const handleClick = () => {
    navigate(`/play/${id}`)
  }

  return (
    <div className="relative flex-shrink-0 w-screen h-full rounded-lg overflow-hidden bg-black text-white snap-start">
        {/* Background Image */}
        <img 
          className="w-full h-full object-cover opacity-70" 
          src={POSTER_PATH + backdrop_path} 
          alt="Movie backdrop"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
        
        {/* Content Section */}
        <div className="absolute bottom-20 left-8 md:left-16 z-10 max-w-2xl">
          {/* Title */}
          <h1 className="text-5xl md:text-6xl font-black mb-4 text-white drop-shadow-lg">
            {title}
          </h1>
          
          {/* Overview */}
          <p className="text-base md:text-lg text-gray-200 mb-6 line-clamp-3 drop-shadow-md">
            {overview}
          </p>
          
          {/* Button Group */}
          <div className="flex gap-4">
            {/* Play Button */}
            <button 
              className="btn-netflix flex items-center gap-2 px-8 py-3 text-lg font-bold"
              onClick={() => handleClick()}
            >
              <Play size={24} fill="white" />
              Play Trailer
            </button>
            
            {/* More Info Button */}
            <button className="flex items-center gap-2 px-8 py-3 rounded-lg text-lg font-bold border-2 border-white/50 hover:bg-white/10 transition-all">
              <Info size={24} />
              More Info
            </button>
          </div>
        </div>
    </div>
  )
}

export default TrailerComponent;