import React from 'react'



const Card = (props) => {
  
return (
  <div className="main">

    <div className='parent'>
      <div className="top">
        <div className='up'>
          <img width={50} src={props.profilepicture} alt="" />

          <div>
            <svg width="45" height="45" viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M96 104H72C63.1634 104 56 111.163 56 120V192C56 200.837 63.1634 208 72 208H184C192.837 208 200 200.837 200 192V120C200 111.163 192.837 104 184 104H160"
                stroke="white"
                stroke-width="12"
                stroke-linecap="round"
                stroke-linejoin="round"
              />

              <path
                d="M128 168V56"
                stroke="white"
                stroke-width="12"
                stroke-linecap="round"
              />

              <path
                d="M84 100L128 56L172 100"
                stroke="white"
                stroke-width="12"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>


        </div>

        <h1>{props.user}</h1>
        <h4>{props.job}</h4>
        <div className="buttons">
          <button>{props.tag1}</button>
          <button>{props.tag2}</button>
        </div>

      </div>
      <div className="centar">
        <div className="rating">
          <div>{props.rating}</div>
          <div>Rating</div>
        </div>
        <div className="earning">
          <div>{props.earned}</div>
          <div>Earning</div>
        </div>
        <div className="rating">
          <div>{props.rate}</div>
          <div>Rate</div>
        </div>

      </div>
      <div className="bottom">
        <button>Get in touch</button>
        <div><svg width="45" height="256" viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M72 40C63.1634 40 56 47.1634 56 56V200C56 206.47 59.9008 212.303 65.8824 214.778C71.864 217.253 78.7484 215.882 83.3137 211.314L128 166.627L172.686 211.314C177.252 215.882 184.136 217.253 190.118 214.778C196.099 212.303 200 206.47 200 200V56C200 47.1634 192.837 40 184 40H72Z"
            stroke="white"
            stroke-width="12"
            stroke-linejoin="round"
            fill="none"
          />
        </svg></div>

      </div>
    </div>

  </div>
)
}

export default Card
