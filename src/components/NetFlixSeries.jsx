// export const App=()=> {
    //   return [<NetFlixSeries key="1"/>,<NetFlixSeries key="2"/>,<NetFlixSeries key="3"/>]
// }

// export const App = () =>
// {
//     return(
//       <>
//       <NetFlixSeries/>
//       <NetFlixSeries/>
//       <NetFlixSeries/>
//       </>
//     )
// }

// const NetFlixSeries =()=>
// {
//   return(
//     <React.Fragment>
//       <h1>Movie Name : Queen Of tears </h1>
//         <img src="queenoftears.jpg"/>
//     </React.Fragment>
    
//   )
// }

import React from 'react'
import seriesData from '../api/seriesData.json'
import { SeriesCard } from './SeriesCard'

export const NetFlixSeries = () =>
{
    return(
        <ul className="grid grid-three-cols">
        {seriesData.map((currentElem)=>{
            return(
                <SeriesCard key={currentElem.id} data={currentElem}/>
            )
        })}     
      </ul>
    )
}
