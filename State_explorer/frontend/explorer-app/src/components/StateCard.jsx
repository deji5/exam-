import React from 'react'

function StateCard({state}){
      return (
        <div className='card'>
          <h3>{state.name}</h3>
          <p><strong>Capital:</strong> {state.capital}</p>
          <p><strong>Region:</strong> {state.region}</p>
          <p><strong>Slogan:</strong> {state.slogan}</p>
          <p><strong>Population:</strong> {state.population?.toLocaleString()}</p>
          <p><strong>Landmarks:</strong> {state.landmarks}</p>
        </div>
      )
    }
export default StateCard;