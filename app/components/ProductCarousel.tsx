'use client'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const products = [
    { id: 1, name: "Cement", img: "/images/dnk-product1.jpeg" },
    { id: 2, name: "Bricks", img: "/images/dnk-product2.jpeg" },
    { id: 3, name: "Steel Rods", img: "/images/dnk-product3.jpeg" },
    { id: 4, name: "Paint", img: "/images/dnk-product1.jpeg" },
  ];

export default function ProductCarousel() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1 },
      },
    ],
  }

  return (
    <section className="py-12 px-4 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-8">Our Products</h2>
      <Slider {...settings}>
        {products.map((product, index) => (
          <div key={index} className="px-4">
            <div className="bg-white rounded-xl shadow overflow-hidden">
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 text-center">
                <h3 className="text-lg font-semibold">{product.name}</h3>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  )
}