import React, { useEffect, useRef, useState } from 'react'
import './TitleCard.css'
import cards_data from '../../assets/cards/Cards_data'
import { Link } from 'react-router-dom'
import Player from '../../pages/Player/Player'



const TitleCards = ({title,category}) => {

  const [apiData,setApiData ]=useState([])

  const cardsRef=useRef()

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmN2VkNzFhY2UwNTBjZDk2ZGUzODVmOTEzZTAzMjY2NCIsIm5iZiI6MTc3NDkzMzc4OS4xNzkwMDAxLCJzdWIiOiI2OWNiNTcxZGZjYThmZGZlODM0YmZmMWIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.jQRCOUNfN_XNpITee8wy6B6_MKIwEDgdIVPxdMeEDQI'
  }
};


  const handlewheel=(event)=>{
    event.preventDefault();
    cardsRef.current.scrollLeft +=event.deltaY
  }

  useEffect(()=>{

fetch(`https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err));

    cardsRef.current.addEventListener('wheel',handlewheel)
  },[])
  return (
    <div className='titlecards'>
      <h2>{title?title:"Popular on Netflix"}</h2>

      <div className="card-list" ref={cardsRef}  >
        {apiData.map((card,intex)=>{
          return <Link to={`/player/${card.id}`} className="card" key={intex}>
            <img src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`} alt="" />
            <p>{card.original_title}</p>
          </Link>

        })}
      </div>
    </div>
  )
}

export default TitleCards
