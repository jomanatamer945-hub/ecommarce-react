"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import "swiper/css";
import "swiper/css/effect-fade";

const slides = [
  {
    eyebrow: "THE NEW SEASON IS HERE",
    title: "A little something for every day.",
    description: "Explore thoughtful finds, everyday essentials and the pieces you will reach for again and again.",
    button: "Shop the collection",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1800&q=85",
  },
  {
    eyebrow: "MADE FOR YOUR MOMENTS",
    title: "Find the things you love.",
    description: "Discover a considered mix of new arrivals and timeless favorites, all in one place.",
    button: "Explore new arrivals",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1800&q=85",
  },
  {
    eyebrow: "GOOD FINDS, GREAT FEELING",
    title: "Make room for a favorite.",
    description: "Refresh your everyday with pieces chosen to bring a little joy to the ordinary.",
    button: "Discover more",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1800&q=85",
  },
];

export default function HeroSwiper() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section className="mx-auto max-w-[1440px] px-4 pb-8 pt-5 sm:px-6 lg:px-8" aria-label="Store highlights">
      <div className="relative overflow-hidden rounded-2xl bg-stone-900 shadow-sm">
        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          speed={800}
          loop
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          onSwiper={(swiper) => { swiperRef.current = swiper; }}
          onSlideChange={(swiper) => setActiveSlide(swiper.realIndex)}
          className="h-[440px] sm:h-[500px] lg:h-[570px]"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.title}>
              <div className="relative h-full w-full">
                <Image src={slide.image} alt="" fill priority sizes="100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-stone-950/50 to-stone-950/5" />
                <div className="relative z-10 flex h-full max-w-3xl flex-col items-start justify-center px-7 py-12 sm:px-12 lg:px-20">
                  <span className="mb-5 text-xs font-bold tracking-[0.22em] text-pink-200 sm:text-sm">{slide.eyebrow}</span>
                  <h1 className="max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-7xl">{slide.title}</h1>
                  <p className="mb-8 mt-5 max-w-lg text-sm leading-7 text-white/80 sm:text-base">{slide.description}</p>
                  <Link href="/products" className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-stone-900 transition hover:bg-pink-100">
                    {slide.button}<ArrowRight size={17} />
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="absolute bottom-5 right-5 z-20 flex items-center gap-3 sm:bottom-8 sm:right-9">
          <div className="mr-1 flex items-center gap-2" aria-label="Choose a slide">
            {slides.map((slide, index) => (
              <button key={slide.title} onClick={() => swiperRef.current?.slideToLoop(index)} aria-label={`Go to slide ${index + 1}`} aria-current={activeSlide === index} className={`h-2 rounded-full transition-all ${activeSlide === index ? "w-8 bg-white" : "w-2 bg-white/60 hover:bg-white"}`} />
            ))}
          </div>
          <button onClick={() => swiperRef.current?.slidePrev()} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 text-white transition hover:bg-white hover:text-stone-900" aria-label="Previous slide"><ArrowLeft size={17} /></button>
          <button onClick={() => swiperRef.current?.slideNext()} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 text-white transition hover:bg-white hover:text-stone-900" aria-label="Next slide"><ArrowRight size={17} /></button>
        </div>
      </div>
    </section>
  );
}
