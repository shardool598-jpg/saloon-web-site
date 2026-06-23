import React from 'react'
import { useNavigate } from 'react-router-dom';

const Home = () => {

  const navigate = useNavigate();

  return (
    <div>



   <div className='home'>
    
    
    <h1>
      Book Your Favorite <span>Beautician</span><br />
      Enhance Your Beauty<br />
      at <span>Lumier</span>
    </h1>
    
    
<p>the best beauty salon app in this century  <br />
for your good looks and beauty</p>
    
    
    
    
    
    <button type='button' onClick={() => navigate('/signup')}>
      get started
    </button>


    
    
    
     </div>


    






















    </div>
  )
}

export default Home