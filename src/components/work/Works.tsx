import { CoolMode } from "@/components/ui/CoolMode";
import { CustomNavigation } from "@/components/ui/CustomNav";
import H2 from "@/components/ui/H2";
import { PortfolioData } from "@/constant/Portfolios";
import { useState } from "react";
import { LuMoveLeft, LuMoveRight } from "react-icons/lu";
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from "swiper/react";

const Works = () => {
    const [prevCount, setPrevCount] = useState(0);
    const [nextCount, setNextCount] = useState(0);
    const handlePrev = () => setPrevCount((prev) => prev + 1);
    const handleNext = () => setNextCount((next) => next + 1);

    return (
        <section
            id="works"
        >
            <div className="container">
                <div className="my-8">
                    <H2 title="Works" />
                </div>
                <div className="max-h-[40rem]">
                    <Swiper
                        slidesPerView={"auto"}
                        spaceBetween={30}
                        autoplay={{
                            delay: 3000,
                        }}
                        loop
                        modules={[Autoplay]}
                        className="mySwiper max-h-fit"
                    >
                        {
                            PortfolioData.map((item, idx) => (
                                <SwiperSlide key={idx} className="h-fit w-[100%] md:w-[85%]">
                                    <div className=" h-[25rem] sm:h-[35rem]">
                                        <img src={item.img} alt={item.title} className="w-full h-full object-cover block " />
                                    </div>
                                    <div className="mt-4 flex flex-col sm:flex-row justify-between gap-4 sm:items-end">
                                        <div>
                                            <h3 className="text-[2rem] capitalize">
                                                {item.title}
                                            </h3>
                                            <p className="capitalize font-light">
                                                {item.lung}
                                            </p>
                                        </div>
                                        <div>
                                            <a href={item.liveLink} target="_blank">
                                                <CoolMode>

                                                    <button className="btn">
                                                        See Project
                                                    </button>
                                                </CoolMode>
                                            </a>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))
                        }

                        {/* Custom Navigation Buttons */}
                        <CustomNavigation prevCount={prevCount} nextCount={nextCount} />
                    </Swiper>

                </div>
                <br />
                <div className="hidden md:flex gap-4">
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
        </section>
    );
};

export default Works;
