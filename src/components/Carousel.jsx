import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import $ from 'jquery';
import './Carousel.css';

const Carousel = () => {
  const containerRef = useRef(null);
  const carouselRef = useRef(null);
  const fpsRef = useRef(null);
  
  // slides: using Unsplash random images (different sig values to vary)
  const slides = [
    { image: 'images/1.jpg', title: 'Random 1' },
    { image: 'images/2.jpg', title: 'Random 2' },
    { image: 'images/3.jpg', title: 'Random 3' },
    { image: 'images/4.jpg', title: 'Random 4' },
    { image: 'images/5.jpg', title: 'Random 5' },
    { image: 'images/6.jpg', title: 'Random 6' },
    { image: 'images/7.jpg', title: 'Random 7' },
    { image: 'images/8.jpg', title: 'Random 8' },
    { image: 'images/9.jpg', title: 'Random 9' },
    { image: 'images/10.jpg', title: 'Random 10' },
    { image: 'images/11.jpg', title: 'Random 11' },
    { image: 'images/12.jpg', title: 'Random 12' }
  ];

  useEffect(() => {
    let w, container, carousel, item, radius, itemLength, rY, ticker;
    let mouseX = 0;
    let mouseY = 0;
    let mouseZ = 0;
    let addX = 0;

    // FPS Counter
    const fps_counter = {
      tick: function() {
        this.times = this.times.concat(+new Date());
        let seconds, times = this.times;
        
        if (times.length > this.span + 1) {
          times.shift();
          seconds = (times[times.length - 1] - times[0]) / 1000;
          return Math.round(this.span / seconds);
        } 
        return null;
      },
      times: [],
      span: 20
    };
    const counter = Object.create(fps_counter);

    const init = () => {
      w = $(window);
  container = $(containerRef.current);
  carousel = $(carouselRef.current);
  item = $('.carouselItem');
  // use slides.length so we control number of items from React
  itemLength = slides.length;
      rY = 360 / itemLength;
      radius = Math.round((250) / Math.tan(Math.PI / itemLength));

      // Set container 3D props
      gsap.set(container, { perspective: 600 });
      gsap.set(carousel, { z: -(radius) });

      // Create carousel item props
      for (let i = 0; i < itemLength; i++) {
        const $item = item.eq(i);
        const $block = $item.find('.carouselItemInner');

        gsap.set($item, {
          rotationY: rY * i,
          z: radius,
          transformOrigin: "50% 50% " + -radius + "px"
        });

        animateIn($item, $block);
      }

      // Set mouse x and y props and looper ticker
      window.addEventListener("mousemove", onMouseMove, false);
      ticker = setInterval(looper, 1000/60);
    };

    const animateIn = ($item, $block) => {
      const $nrX = 360 * getRandomInt(2);
      const $nrY = 360 * getRandomInt(2);
      const $nx = -(2000) + getRandomInt(4000);
      const $ny = -(2000) + getRandomInt(4000);
      const $nz = -4000 + getRandomInt(4000);
      const $s = 1.5 + (getRandomInt(10) * .1);
      const $d = 1 - (getRandomInt(8) * .1);

      gsap.set($item, { autoAlpha: 1, delay: $d });
      gsap.set($block, {
        z: $nz,
        rotationY: $nrY,
        rotationX: $nrX,
        x: $nx,
        y: $ny,
        autoAlpha: 0
      });
      gsap.to($block, {
        duration: $s,
        delay: $d,
        rotationY: 0,
        rotationX: 0,
        z: 0,
        ease: "expo.inOut"
      });
      gsap.to($block, {
        duration: $s - 0.5,
        delay: $d,
        x: 0,
        y: 0,
        autoAlpha: 1,
        ease: "expo.inOut"
      });
    };

    const onMouseMove = (event) => {
      // reduce multipliers to make carousel rotation slower / less sensitive
      mouseX = -(-(window.innerWidth * .5) + event.pageX) * .001; // was .0025
      mouseY = -(-(window.innerHeight * .5) + event.pageY) * .003; // was .01
      mouseZ = -(radius) - (Math.abs(-(window.innerHeight * .5) + event.pageY ) - 200);
    };

    const looper = () => {
      // slow down accumulation so movement is gentler
      addX += mouseX * 0.6; // reduce incremental change
      gsap.to(carousel, {
        duration: 1.4, // slightly longer duration for a smoother, slower feel
        rotationY: addX,
        rotationX: mouseY,
        ease: "quint.out"
      });
      gsap.set(carousel, { z: mouseZ });
      if (fpsRef.current) {
        fpsRef.current.textContent = 'Framerate: ' + (counter.tick() || 0) + '/60 FPS';
      }
    };

    const getRandomInt = ($n) => {
      return Math.floor((Math.random() * $n) + 1);
    };

    init();

    // Cleanup
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      clearInterval(ticker);
    };
  }, []);

  return (
    <>
      <header>
        {/* <h1>3D Carousel</h1>
        <div ref={fpsRef} id="fps">Framerate: 0/60 FPS</div> */}
      </header>

      <div ref={containerRef} id="contentContainer" className="trans3d">
        <section ref={carouselRef} id="carouselContainer" className="trans3d">
          {slides.map((slide, i) => (
            <figure key={i + 1} id={`item${i + 1}`} className="carouselItem trans3d">
              <div className="carouselItemInner trans3d">
                <img src={slide.image} alt={slide.title} />
              </div>
            </figure>
          ))}
        </section>
      </div>
    </>
  );
};

export default Carousel;