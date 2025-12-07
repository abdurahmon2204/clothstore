import React from 'react'
import "./Home.css"

function Home() {
  return (
    <div>
      <div className="home-body">
        <div className="mens">
          <p>MEN</p>
          <p>WOMEN</p>
          <p>KIDS</p>
        </div>
        <div className="inputs">
          <div><img src="./images/search.png" alt="" /></div>
          <input type="text" placeholder='search' />
        </div>
      </div>
      <div className="second-body">
        <div className="first">
          <p className='new'>New Collection</p>
          <p className='summer'>Summer 2024</p>
          <div className="first-buttons">
            <div className='first-button'>
              <button className='go-shop'>Go to shop </button>
              <div><img src="./images/Vector.png" alt="" /></div>
            </div>
            <div className="second-button">
              <button className="second1"><img src="./images/vector1.png" alt="" /></button>
              <button className="second2"><img src="./images/vector2.png" alt="" /></button>
            </div>
          </div>
        </div>
        <div className="second">
          <img src="./images/rectangle.png" alt="" />
        </div>
        <div className="third">
          <img src="./images/rectangle2.png" alt="" />
        </div>
      </div>
      <div className="footer"><img src="./images/footer.png" alt="" /></div>

    </div>
  )
}

export default Home