import qoute from "@/assets/images/qoute.svg";
import BoxReveal from "@/components/ui/BoxReveal";
import { CustomNavigation } from "@/components/ui/CustomNav";
import H2 from "@/components/ui/H2";
import { testimonalsData } from "@/constant/Testimonals";
import { useState } from "react";
import { LuMoveLeft, LuMoveRight } from "react-icons/lu";
import "swiper/css";
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from "swiper/react";

const Testimonials = () => {
    const [prevCount, setPrevCount] = useState(0);
    const [nextCount, setNextCount] = useState(0);
    const handlePrev = () => setPrevCount((prev) => prev + 1);
    const handleNext = () => setNextCount((next) => next + 1);

    return (
        <section>
            <div className="container min-h-[30rem] my-[4rem]">
                <div className="flex justify-between items-start">
                    <H2 title="what they say" />
                    <div className=" hidden md:flex gap-4 justify-end">
                        <button className="swiper-btn pre-btn" onClick={handlePrev}>
                            <span className="h-16 w-16 border-[--foreground] rounded-full border-[2px] flex justify-center items-center text-center overflow-hidden hover:bg-[--foreground] hover:text-[--background]">
                                <LuMoveLeft className="text-[2rem]" />
                            </span>
                        </button>
                        <button className="swiper-btn next-btn" onClick={handleNext}>
                            <span className="h-16 w-16 border-[--foreground] rounded-full border-[2px] flex justify-center items-center text-center overflow-hidden hover:bg-[--foreground] hover:text-[--background]">
                                <LuMoveRight className="text-[2rem]" />

                            </span>
                        </button>

                    </div>
                </div>

                <hr className="border-none bg-[--foreground] w-full h-[1px] opacity-20 mt-8" />
                <div className="min-h-[30rem] sm:min-h-[35rem] flex items-center">
                    <Swiper
                        slidesPerView={"auto"}
                        spaceBetween={30}
                        autoplay={{
                            delay: 4000,
                            disableOnInteraction: false,
                        }}
                        loop
                        modules={[Autoplay]}
                        className="mySwiper max-h-fit"
                    >
                        {
                            testimonalsData.map((item, idx) => (
                                <SwiperSlide key={idx} className="h-fit w-[100%] ">
                                    <div className="my-8 relative overflow-visible">
                                        <span className="mb-[1rem] inline-block">
                                            <img src={qoute} alt="qoute" className="h-[3rem]" />
                                        </span>
                                        <BoxReveal duration={.8}>
                                            <p className={`text-[3rem] sm:text-[5rem] tracking-tight lg:w-[65%] capitalize`}>
                                                {item.message}
                                            </p>
                                        </BoxReveal>
                                    </div>
                                    <div className="grid gap-[1rem]">
                                       
                                        <div className="h-[4rem] w-[4rem]">
                                            <img src={item.img} alt={item.name} className="object-cover rounded-full" />
                                        </div>
                                        <div className="uppercase font-light">
                                            <BoxReveal duration={.8}>
                                                <p >{item.name} / {item.job}</p>
                                            </BoxReveal>
                                        </div>
                                    </div>


                                </SwiperSlide>
                            ))
                        }

                        {/* Custom Navigation Buttons */}
                        <CustomNavigation prevCount={prevCount} nextCount={nextCount} />
                    </Swiper>

                </div>
                <hr className="border-none bg-[--foreground] w-full h-[1px] opacity-20 mb-8" />
                <br />

            </div>
        </section>
    );
}

export default Testimonials