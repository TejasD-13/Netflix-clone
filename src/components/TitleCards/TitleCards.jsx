import React, { useEffect, useRef, useState } from 'react';
import './TitleCards.css';
import { Link } from 'react-router-dom';

const TitleCards = ({ title, category }) => {
  const [apiData, setApiData] = useState([]);
  const cardsRef = useRef(null);

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`
    }
  };

  const handleWheel = (event) => {
    event.preventDefault();
    if (!cardsRef.current) return;
    cardsRef.current.scrollLeft += event.deltaY;
  };

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${category || 'now_playing'}?language=en-US&page=1`,
      options
    )
      .then((res) => res.json())
      .then((res) => setApiData(res.results || []))
      .catch((err) => console.error(err));

    const ref = cardsRef.current;
    if (ref) ref.addEventListener('wheel', handleWheel);

    return () => {
      if (ref) ref.removeEventListener('wheel', handleWheel);
    };
  }, [category]);

  return (
    <div className="titleCards">
      <h2>{title || 'Popular on Netflix'}</h2>

      <div className="card-list" ref={cardsRef}>
        {apiData.map((card) => (
          <Link
            to={`/player/${card.id}`}
            className="card"
            key={card.id}
          >
            <img
              src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`}
              alt={card.original_title}
            />
            <p>{card.original_title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TitleCards;
