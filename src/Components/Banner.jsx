import React from 'react'
import Container from './Container'
import Flex from './Flex'
import { IoIosArrowForward } from "react-icons/io";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import BannerImg from "../assets/Banner.jpg"



const Banner = () => { 
      var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
   <>
            <Container>
                <Flex>
                    {/* ---------banner ul part st  ---------------- */}
                        <div className='border-r border-gray-400'>
                            <ul className='flex flex-col gap-y-4 w-54.25 pr-5.5 pt-10'>
                                <li className='flex justify-between items-center'>Woman’s Fashion <IoIosArrowForward /></li>
                                <li className='flex justify-between items-center'>Men’s Fashion <IoIosArrowForward /></li>
                                <li>Electronics</li>
                                <li>Home & Lifestyle</li>
                                <li>Medicine</li>
                                <li>Sports & Outdoor</li>
                                <li>Baby’s & Toys</li>
                                <li>Groceries &  </li>
                                <li>Health & Beauty</li>
                            </ul>
                        </div>
                        {/* ---------banner ul part end  ---------------- */}

                        {/* ---------banner img st-------------- */}
                           <div className='w-full ml-12.5 mt-10 '>
                             <Slider {...settings}>
                                    <div>
                                        <img src={BannerImg} alt="" />
                                    </div>
                                    <div>
                                        <img src={BannerImg} alt="" />
                                    </div>
                                    <div>
                                        <img src={BannerImg} alt="" />
                                    </div>
                                    <div>
                                        <img src={BannerImg} alt="" />
                                    </div>
                                    <div>
                                        <img src={BannerImg} alt="" />
                                    </div>
                             </Slider>
                           </div>
                        {/* ---------banner img end-------------- */}

                </Flex>
            </Container>
   </>
  )
}

export default Banner
