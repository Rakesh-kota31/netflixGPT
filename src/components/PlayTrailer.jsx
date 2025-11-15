import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { MOVIE_API_URL, OPTIONS } from "../utils/constants";

const PlayTrailer = () => {
  const [videosData, setVideosData] = useState(null);
  const { id } = useParams();

  const fetchData = async () => {
    const data = await fetch(MOVIE_API_URL + id + "/videos", OPTIONS);
    const json = await data.json();
    const trailersData = json.results.filter(v => v.type === "Trailer" && v.site === "YouTube" && v.official)
    console.log(trailersData)
    setVideosData(trailersData);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      {videosData === null ? (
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

/* 

<iframe 
    width="560" 
    height="315" 
    src="https://www.youtube.com/embed/V0Fqdb-smqo?si=F4UrjhHQBT7YwBq8" 
    title="YouTube video player" 
    frameborder="0" 
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
    referrerpolicy="strict-origin-when-cross-origin" 
    allowfullscreen>
</iframe>

<iframe 
    class="w-full h-full"
    src={"https://www.youtube.com/embed/" + videosData.results[0].key}
    title="YouTube video"
    allowfullscreen
    allow="autoplay; encrypted-media">
  </iframe>

*/
