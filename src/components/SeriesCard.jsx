import React from 'react'

// export const SeriesCard =(props)=> {
//   return (
//     <li>
//     <div>
//    <img src={props.currentElem.img_url} alt={props.currentElem.name} width="40%" height="40%"/>
//     </div>
// <h2>Name :{props.currentElem.name}</h2>
// <h3>Rating : {props.currentElem.rating}</h3>
// <p>Summary :{props.currentElem.description}</p>
// <p>Genre : {props.currentElem.genre}</p>
// <p>Cast : {props.currentElem.cast}</p>
// <a href={props.currentElem.watch_url} target='_blank'>
//    <button>Watch Now!!</button>
// </a>
//  </li>  
//   )
// }

//Desctructuring 
export const SeriesCard =({data})=> {
    console.log(data);
    const {id , img_url ,name ,description,genre,cast,watch_url,rating} = data;
    return (
      <li>
      <div>
     <img src={img_url} alt={name} width="40%" height="40%"/>
      </div>
  <h2>Name :{name}</h2>
  <h3>Rating : {rating}</h3>
  <p>Summary :{description}</p>
  <p>Genre : {genre}</p>
  <p>Cast : {cast}</p>
  <a href={watch_url} target='_blank'>
     <button>Watch Now!!</button>
  </a>
   </li>  
    );
  };
