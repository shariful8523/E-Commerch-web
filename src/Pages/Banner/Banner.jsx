import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";

import Banner1 from '../../assets/Banner/Banner-1.avif';
import Banner2 from '../../assets/Banner/Banner-2.avif';
import Banner3 from '../../assets/Banner/Banner-3.avif';
import Banner4 from '../../assets/Banner/Banner-4.avif';
import Banner5 from '../../assets/Banner/Banner-5.avif';
import Banner6 from '../../assets/Banner/Banner-6.avif';
import Banner7 from '../../assets/Banner/Banner-7.avif';
import Banner8 from '../../assets/Banner/darz.png';
import Banner9 from '../../assets/Banner/download.png';
import Banner10 from '../../assets/Banner/qrCode.png';





const Banner = () => {
    return (
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-3 px-2">
            {/*  Left Carousel */}
            <div className="md:w-10/12 **: w-full  overflow-hidden">
                <Carousel
                    showThumbs={false}
                    autoPlay
                    infiniteLoop
                    interval={2500}
                    showStatus={false}
                    showIndicators={true}
                    swipeable={true}
                    emulateTouch={true}
                >
                    {[Banner1, Banner2, Banner3, Banner4, Banner5, Banner6, Banner7].map(
                        (img, i) => (
                            <div key={i}>
                                <img
                                    src={img}
                                    alt={`Banner ${i + 1}`}
                                    className="w-full  object-cover"
                                />
                            </div>
                        )
                    )}
                </Carousel>
            </div>

            {/*  Right Small Banner */}
            <div className="  rounded-lg overflow-hidden space-y-2">     
                <section
                    className="space-y-5 rounded-lg overflow-hidden p-4"
                    style={{
                        background: `linear-gradient(90deg, #fff, hsla(0, 0%, 100%, 0)), 
                 linear-gradient(179.27deg, #ffedd6 0.83%, #ffc3e3 46.78%, #fff 99.57%), 
                 linear-gradient(0deg, #fff, #fff)`
                    }}
                >
                    <img className="w-48" src={Banner8} alt="Banner 8" />
                    <img src={Banner9} alt="Banner 9" />
                    <img src={Banner10} alt="Banner 10" />
                </section>
            </div>


        </div>
    );
};

export default Banner;
