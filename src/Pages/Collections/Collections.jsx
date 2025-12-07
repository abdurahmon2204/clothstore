import React from 'react'
import './Collections.css'

function Collections() {
  return (
    <div>
      <p className='new'>XIV Collections 23-24</p>
      <div className="all">
        <button className="all1">(All)</button>
        <button className="all2">Men</button>
        <button className="all2">Women</button>
        <button className="all2">KID</button>
      </div>
      <hr />
      <div className="all-new">
        <div className="new-body">
          <div className="body1">
            <div className="product"><img src="./images/collection1.png" alt="" /></div>
            <button className='add'>+</button>
          </div>
          <p className='neck'>Cotton T Shirt</p>
          <div className='allprice'>
            <p className='neck2'>Basic Heavy Weight T-shirt</p>
            <p className='price'>$199</p>
          </div>
        </div>
        <div className="new-body">
          <div className="body1">
            <div className="product"><img src="./images/collection2.png" alt="" /></div>
            <button className='add'>+</button>
          </div>
          <p className='neck'>Cotton  jeans </p>
          <div className='allprice'>
            <p className='neck2'>Soft Wash straight Fit Jeans</p>
            <p className='price'>$199</p>
          </div>
        </div>
        <div className="new-body">
          <div className="body1">
            <div className="product"><img src="./images/collection3.png" alt="" /></div>
            <button className='add'>+</button>
          </div>
          <p className='neck'>Cotton T Shirt</p>
          <div className='allprice'>
            <p className='neck2'>Basic Heavy Weight T-shirt</p>
            <p className='price'>$199</p>
          </div>
        </div>
      </div>
      <div className="second-button">
        <button className="second1"><img src="./images/vector1.png" alt="" /></button>
        <button className="second2"><img src="./images/vector2.png" alt="" /></button>
      </div>

      <div className="third-body">
        <p className='our'>Our Approach to fashion design </p>
        <p className='elegant'>at elegant vogue , we blend creativity with craftsmanship to create fashion that transcends trends and stands the test of time each design is meticulously crafted, ensuring the highest quelity exqulsite finish</p>
        <div className="all-third">
          <div className="third1"><img src="./images/third1.png" alt="" /></div>
          <div className="third2"><img src="./images/third2.png" alt="" /></div>
          <div className="third1"><img src="./images/third3.png" alt="" /></div>
          <div className="third2"><img src="./images/third4.png" alt="" /></div>
        </div>
      </div>
    </div>
  )
}

export default Collections