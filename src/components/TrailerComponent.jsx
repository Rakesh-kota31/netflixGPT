import { POSTER_PATH } from "../utils/constants.jsx";
import { useNavigate } from "react-router-dom";

const TrailerComponent = (props) => {
  const navigate = useNavigate();

  const { title, backdrop_path, overview, id} = props.data;

  const handleClick = () => {
    navigate(`/play/${id}`)
  }

  return (
    <div className="relative flex-shrink-0 w-screen h-full rounded-lg overflow-hidden bg-black text-white snap-start">

        <img className="w-full h-full object-cover opacity-80" src={POSTER_PATH + backdrop_path} alt="Image not rendered"/>
        <div className="absolute bottom-40 left-25 z-10 text-white bg-black/40 rounded-lg p-4">
          <h1 className="font-bold text-2xl">{title}</h1>
          <p className="my-2 max-w-md text-sm">{overview}</p>
          <button className="my-2 px-6 py-2 rounded-lg text-lg bg-red-700 font-bold hover:bg-red-800 cursor-pointer" onClick={()=>{handleClick()}}> Play Trailer </button>
        </div>
      </div>
  )
}

export default TrailerComponent;