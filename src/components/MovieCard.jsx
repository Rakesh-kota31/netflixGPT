import { POSTER_PATH } from "../utils/constants.jsx";

const MovieCard = (props) => {
  const { title, poster_path } = props.data;
  return (
    <div className=" m-1 flex-shrink-0 w-35 h-50 rounded-lg overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:cursor-pointer">
      <img src={POSTER_PATH + poster_path} alt={title} className="w-35 h-50" />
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
