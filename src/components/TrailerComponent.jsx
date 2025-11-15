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
        <div className="absolute bottom-40 left-25 z-10 text-white bg-black/60 rounded-lg p-4">
          <h1 className="font-bold text-2xl">{title}</h1>
          <p className="my-2 max-w-md text-sm">{overview}</p>
          <button className="my-2 px-6 py-2 rounded-lg text-lg bg-red-700 font-bold hover:bg-red-800 cursor-pointer" onClick={()=>{handleClick()}}> Play </button>
        </div>
      </div>
  )
}

export default TrailerComponent;

/*
  {
          adult: false,
          backdrop_path: '/v8xVDqt8uCul3c3mgx4VpGCwxJC.jpg',
          genre_ids: [
            18,
            80
          ],
          id: 278,
          original_language: 'en',
          original_title: 'The Shawshank Redemption',
          overview: 'Imprisoned in the 1940s for the double murder of his wife and her lover, upstanding banker Andy Dufresne begins a new life at the Shawshank prison, where he puts his accounting skills to work for an amoral warden. During his long stretch in prison, Dufresne comes to be admired by the other inmates -- including an older prisoner named Red -- for his integrity and unquenchable sense of hope.',
          popularity: 25.3318,
          poster_path: '/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg',
          release_date: '1994-09-23',
          title: 'The Shawshank Redemption',
          video: false,
          vote_average: 8.711,
          vote_count: 29158
        }
*/