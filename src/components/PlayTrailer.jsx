import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { MOVIE_API_URL, OPTIONS } from "../utils/constants";

const PlayTrailer = () => {
  const [videosData, setVideosData] = useState([]);
  const { id } = useParams();

  const fetchData = async () => {
    const data = await fetch(MOVIE_API_URL + id + "/videos", OPTIONS);
    const json = await data.json();
    console.log(json);
    const trailersData = json.results.filter(v => (v.type === "Trailer" || v.type === "Teaser") && v.site === "YouTube" && v.official)
    setVideosData(trailersData);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      {videosData.length === 0 ? (
        <div></div>
      ) : (
        <div className="w-screen h-screen">
          <iframe
            className="w-full h-full"
            src={
              "https://www.youtube.com/embed/" +
              videosData[0].key +
              "?controls=0"
            }
            title="YouTube video"
            allowFullScreen
            allow="autoplay; encrypted-media"
          ></iframe>
        </div>
      )}
    </div>
  );
};

export default PlayTrailer;
