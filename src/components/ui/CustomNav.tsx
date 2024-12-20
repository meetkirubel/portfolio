import { useEffect } from "react";
import { useSwiper } from "swiper/react";

export const CustomNavigation = ({ prevCount, nextCount }: { prevCount: number; nextCount: number }) => {
    const swiper = useSwiper();

    useEffect(() => {
        if (prevCount > 0) swiper.slidePrev();
    }, [prevCount, swiper]);

    useEffect(() => {
        if (nextCount > 0) swiper.slideNext();
    }, [nextCount, swiper]);

    return null; // Custom navigation does not render anything
};
