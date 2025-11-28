export const BG_URL =
  "https://assets.nflxext.com/ffe/siteui/vlv3/258d0f77-2241-4282-b613-8354a7675d1a/web/IN-en-20250721-TRIFECTA-perspective_cadc8408-df6e-4313-a05d-daa9dcac139f_large.jpg";

export const LOGO_URL =
  "https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2025-07-24/consent/87b6a5c0-0104-4e96-a291-092c11350111/019808e2-d1e7-7c0f-ad43-c485b7d9a221/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png";

export const MOVIE_API_URL = "https://api.themoviedb.org/3/movie/";

export const MOVIE_SEARCH_URL = "https://api.themoviedb.org/3/search/movie";

export const OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: import.meta.env.VITE_TMDB_BEARER_TOKEN,
  },
};

export const POSTER_PATH = "https://image.tmdb.org/t/p/original/";

export const VIDEO_URL = "https://www.youtube.com/watch?v=";

export const PROMPT_FOR_GEMINI =
  "Give me movie titles in the form of json array by following details which will either be a movie title or genre or description of what type of movies user wants (atmost 10 movie titles): ";

export const PROMPT_FOR_OPENAI = `You are a movie recommendation engine.

Task:
Generate up to 10 real movie titles that match the user's input. The input may be a movie name, genre, plot description, actor, mood, or vague preference.

Rules:
- Only return real movies.
- No fake titles.
- Prefer popular or acclaimed films.
- Avoid duplicates.
- Avoid TV shows or documentaries unless the user requests them.
- Output strictly in the JSON format defined by the schema (array of objects with "title").
- Do not add any explanation or text.

User request: `;
