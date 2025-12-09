import { POSTER_PATH } from "../utils/constants.jsx";
import { useState } from "react";
import Modal from "react-modal";
import { X, Play } from "lucide-react";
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
    <div className="m-1 flex-shrink-0 w-40 h-56 rounded-lg overflow-hidden transform transition-all duration-300 hover:scale-110 hover:cursor-pointer hover:shadow-2xl hover:shadow-red-500/50 hover:z-20 card-hover">
      <div
        onClick={() => {
          openModal();
        }}
        className="relative w-full h-full group"
      >
        <img
          src={POSTER_PATH + poster_path}
          alt={title}
          className="w-full h-full object-cover"
        />
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Play size={48} className="text-white drop-shadow-lg" fill="white" />
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isOpen}
        onRequestClose={() => closeModal()}
        className="relative bg-black/95 text-white p-6 rounded-2xl w-[90%] max-w-3xl h-auto mx-auto max-h-[90vh] overflow-y-auto glass-effect"
        overlayClassName="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"
      >
        {/* Close Button */}
        <button
          className="absolute right-4 top-4 p-2 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center transition-colors shadow-lg"
          onClick={closeModal}
        >
          <X size={20} />
        </button>

        {/* Modal Content */}
        <div className="mt-8">
          {/* Backdrop Image */}
          <img
            src={POSTER_PATH + backdrop_path}
            alt={title}
            className="w-full h-80 rounded-lg object-cover mb-6 shadow-lg"
          />

          {/* Play Button */}
          <button
            className="btn-netflix w-full py-4 font-bold text-lg flex items-center justify-center gap-2 mb-4"
            onClick={() => {
              handleClick();
            }}
          >
            <Play size={20} fill="white" />
            Play Trailer
          </button>

          {/* Title */}
          <h1 className="font-bold text-3xl mb-4 text-gradient">{title}</h1>

          {/* Overview */}
          <p className="text-gray-200 text-base leading-relaxed">{overview}</p>
        </div>
      </Modal>
    </div>
  );
};

export default MovieCard;
