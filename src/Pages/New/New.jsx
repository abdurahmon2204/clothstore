import React from 'react'
import './New.css'

function New() {
  return (
    <div >
      <p className='new'>New <br /> This week</p>
      <div className="all-new">
        <div className="new-body">
          <div className="body1">
            <div className="product"><img src="./images/image1.png" alt="" /></div>
            <button className='add'>+</button>
          </div>
          <p className='neck'>V-Neck T-Shirt</p>
          <div className='allprice'>
            <p className='neck2'>Embroidered Seersucker Shirt</p>
            <p className='price'>$99</p>
          </div>
        </div>
        <div className="new-body">
          <div className="body1">
            <div className="product"><img src="./images/image2.png" alt="" /></div>
            <button className='add'>+</button>
          </div>
          <p className='neck'>Cotton T Shirt</p>
          <div className='allprice'>
            <p className='neck2'>Basic Slim Fit T-Shirt</p>
            <p className='price'>$99</p>
          </div>
        </div>
        <div className="new-body">
          <div className="body1">
            <div className="product"><img src="./images/image3.png" alt="" /></div>
            <button className='add'>+</button>
          </div>
          <p className='neck'>Henley T-Shirt</p>
          <div className='allprice'>
            <p className='neck2'>Blurred Print T-Shirt</p>
            <p className='price'>$99</p>
          </div>
        </div>
        <div className="new-body">
          <div className="body1">
            <div className="product"><img src="./images/image4.png" alt="" /></div>
            <button className='add'>+</button>
          </div>
          <p className='neck'>Crewneck T-Shirt</p>
          <div className='allprice'>
            <p className='neck2'>Full Sleeve Zipper</p>
            <p className='price'>$99</p>
          </div>
        </div>
      </div>
      <div className="second-button">
        <button className="second1"><img src="./images/vector1.png" alt="" /></button>
        <button className="second2"><img src="./images/vector2.png" alt="" /></button>
      </div>
    </div>
  )
}

export default New