import React from 'react'
import "./Talk.css"
function Talk() {
  return (
    <div>
      <div className='talk'>
        <div className='talk-img'>
          <div className='talk-orange strategy-img bg-orange'></div>
          <img className='img-box strategy-img' src='images/ffff.jpg' alt='talk' />
        </div>
        <div className='talk-text'>
          <h1 className='talk-head'>Got a project?<br />Let’s talk</h1>
          <p className='talk-desc'>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.</p>
          <span className='strategy-link'>Images by <a className='strategy-link2' href='#'>Freepik</a></span>
          <div className='header-btn'>
            <a className='btn-talk' href='#'>CONTACT us</a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Talk
