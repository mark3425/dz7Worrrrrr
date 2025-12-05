import { useState } from 'react'
import './App.css'
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import vaz01 from '/src/assets/vaz01.jpg'
import vaz02 from '/src/assets/vaz02.jpg'
import vaz03 from '/src/assets/vaz03.jpg'
import vaz04 from '/src/assets/vaz04.jpg'
import vaz05 from '/src/assets/vaz05.jpg'
import vaz06 from '/src/assets/vaz06.jpg'
import vaz07 from '/src/assets/vaz07.jpg'
import vaz08 from '/src/assets/vaz08.jpg'

function App() {
 
   const settings = {
    dots: true,          // Точки-индикаторы
    infinite: true,      // Бесконечная прокрутка
    speed: 500,          // Скорость анимации
    slidesToShow: 3,     // Количество видимых слайдов
    slidesToScroll: 1,   // Количество прокручиваемых слайдов

    responsive: [{
      breakpoint: 768,
      settings: {

        dots: true,          // Точки-индикаторы
    infinite: true,      // Бесконечная прокрутка
    speed: 500,          // Скорость анимации
    slidesToShow: 1,     // Количество видимых слайдов
    slidesToScroll: 1,   // Количество прокручиваемых слайдов
      }
    }
  ]
  };

  return (
    <>
    <div style={{padding:"50px"}}>
    <h1 style={{width:"100%"}}>Слайдер-галерея</h1>
      <Slider {...settings} style={{width:"100%"}} >
        <div className="slide">
            <img src={vaz01} width={300} style={{margin: "0 auto"}}/>
        </div>
       <div className="slide">
          <img src={vaz02} width={300} style={{margin: "0 auto"}}/>
        </div>
        <div className="slide">
          <img src={vaz03} width={300} style={{margin: "0 auto"}}/>
        </div>
        <div className="slide">
          <img src={vaz04} width={300} style={{margin: "0 auto"}}/>
        </div>
        <div className="slide">
          <img src={vaz05} width={300} style={{margin: "0 auto"}}/>
        </div>
        <div className="slide">
          <img src={vaz06} width={300} style={{margin: "0 auto"}}/>
        </div>
        <div className="slide">
          <img src={vaz07} width={300} style={{margin: "0 auto"}}/>
        </div>
        <div className="slide">
          <img src={vaz08} width={300} style={{margin: "0 auto"}}/>
        </div>
      </Slider>
      </div>
    </>
  )
}

export default App
