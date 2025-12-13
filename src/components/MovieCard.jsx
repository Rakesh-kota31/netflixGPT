import { POSTER_PATH } from "../utils/constants.jsx";
import { useState } from "react";
import Modal from "react-modal";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const MovieCard = (props) => {
  const [isOpen, setIsOpen] = useState(false);

  const navigate = useNavigate();

  const { title, poster_path, backdrop_path, overview, id } = props.data;

  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const handleClick = () => {
    navigate(`/play/${id}`);
  };

  return (
    <div className=" m-1 flex-shrink-0 w-35 h-50 rounded-lg overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:cursor-pointer">
      <div
        onClick={() => {
          openModal();
        }}
      >
        <img
          src={POSTER_PATH + poster_path}
          alt={title}
          className="w-35 h-50"
        />
      </div>
      <Modal
        isOpen={isOpen}
        onRequestClose={() => closeModal()}
        className="relative bg-black/80 text-white p-6 rounded-xl w-[55%] h-[95%] mx-auto p-10"
        overlayClassName="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center"
      >
        <button
  className="absolute right-4 top-4 p-2 bg-white shadow rounded-full flex items-center justify-center hover:bg-gray-100 cursor-pointer"
  onClick={closeModal}
>
  <X size={18} className="text-gray-600" />
</button>

        <div className="mt-2">
          <img
            src={POSTER_PATH + backdrop_path}
            alt={title}
            className="w-full h-[58vh] rounded-lg"
          />

          <button
            className="my-3 w-50 h-10 rounded-lg text-2xl bg-red-700 font-bold hover:bg-red-800 cursor-pointer"
            onClick={() => {
              handleClick();
            }}
          >
            Play Trailer
          </button>

          <h1 className="font-bold text-2xl">{title}</h1>
          <p className="my-2 text-sm">{overview}</p>
        </div>
      </Modal>
    </div>
  );
};

export default MovieCard;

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
