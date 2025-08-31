import Data from "@data/sliders/ticker.json";
import Link from "next/link";

import { sliderProps } from "@common/sliderProps";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from 'swiper/modules';

const TickerSlider = () => {
  return (
    <>
        {/* Onovo Ticker */}
        <section className="onovo-section gap-bottom-140">

            {/* Ticker swiper */}
            <div className="onovo-ticker-slider gap-top-90 gap-bottom-100">
                <Swiper
                    {...sliderProps.tickerSlider}
                    modules={[Autoplay]}
                    className="swiper-container js-ticker-slider"
                >
                    {Data.items.map((item, key) => (
                    <SwiperSlide key={`ticker-slide-${key}`} className="swiper-slide">
                        <h5 className="title onovo-text-white">
                            <Link href={item.link}>
                                <span>{item.label}</span>
                            </Link>
                        </h5>
                    </SwiperSlide>
                    ))}
                </Swiper>
            </div>

        </section>
    </>
  );
};

export default TickerSlider;