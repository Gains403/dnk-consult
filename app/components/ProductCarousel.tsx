'use client'
import { useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const products = [
  { id: 1, name: "Cement", img: "/images/dnk-product1.jpeg" },
  { id: 2, name: "Bricks", img: "/images/dnk-product2.jpeg" },
  { id: 3, name: "Steel Rods", img: "/images/dnk-product3.jpeg" },
  { id: 4, name: "Paint", img: "/images/dnk-product1.jpeg" },
];

export default function ProductCarousel() {
  const prevRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<any>(null);

  useEffect(() => {
    if (
      swiperRef.current &&
      prevRef.current &&
      nextRef.current &&
      swiperRef.current.navigation
    ) {
      swiperRef.current.params.navigation.prevEl = prevRef.current;
      swiperRef.current.params.navigation.nextEl = nextRef.current;
      swiperRef.current.navigation.init();
      swiperRef.current.navigation.update();
    }
  }, []);

  return (
    <section className="py-12 px-4 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-8">Our Products</h2>
      <div className="relative">
        {/* Arrows: hidden on mobile, shown on md+ screens */}
        <div
          ref={prevRef}
          className="swiper-button-prev hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-10 cursor-pointer"
        />
        <div
          ref={nextRef}
          className="swiper-button-next hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-10 cursor-pointer"
        />
        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {products.map(product => (
            <SwiperSlide key={product.id}>
              <div className="bg-white rounded-xl shadow overflow-hidden">
                <img src={product.img} alt={product.name} className="w-full h-48 object-cover" />
                <div className="p-4 text-center">
                  <h3 className="text-lg font-semibold">{product.name}</h3>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}