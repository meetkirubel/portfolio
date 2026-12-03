import H2 from '@/components/ui/H2';
import Paragraph from '@/components/ui/RevealText';
import useMousePosition from '@/utils/useMousePosition';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';

type MousePosition = {
    x: number;
    y: number;
};

export default function About() {
    const [isHovered, setIsHovered] = useState(false);
    const { x = 0, y = 0 }: MousePosition = useMousePosition(); // Provide default values for null handling
    const size = isHovered ? 500 : 40;
    const mainRef = useRef<HTMLDivElement | null>(null);
    const { scrollYProgress: yStart, } = useScroll({
        target: mainRef,
        offset: ["start end", "start start"]
    })
    const { scrollYProgress: yEnd } = useScroll({
        target: mainRef,
        offset: ["end end", "end start"]
    })

    const yS = useTransform(yStart, [0, 1], [100, 0]);
    const yE = useTransform(yEnd, [0, 1], [0, 100]);
    const yearOfEx = new Date().getFullYear() - 2022
    return (
        <section
            id='about'
            className='h-screen'
        >
            <div
                ref={mainRef}
                className="main text-[3rem] sm:text-[3.5rem] h-full lg:text-[4.5rem]  relative"
            >

                <motion.div
                    className="mask"
                    animate={{
                        WebkitMaskPosition: `${x - size / 2}px calc(${y - size / 2}px - ${yS.get()}vh + ${yE.get()}vh)`,
                        WebkitMaskSize: `${size}px`,
                    }}
                    transition={{ type: 'tween', ease: 'backOut', duration: .5 }}
                >
                    <div className="w-full container">
                        <H2 title='About Me' />
                    </div>
                    <p
                        onMouseEnter={() => {
                            setIsHovered(true);
                        }}
                        onMouseLeave={() => {
                            setIsHovered(false);
                        }}
                        className='container lg:leading-[110%]'
                    >
                        When I’m not coding, I’m sipping coffee, watching Rick and Morty, or crafting fun side projects—always keeping things fresh.
                    </p>
                </motion.div>

                <div className="body">
                    <div className="w-full container">
                        <H2 title='About Me' />
                    </div>
                    <Paragraph
                        paragraph={`I’m a full-stack developer with ${yearOfEx} years of experience creating fast, user-friendly web apps that turn ideas into simple solutions.`}
                        className='container lg:leading-[110%]'
                    />
                </div>

            </div>
        </section >
    );
}