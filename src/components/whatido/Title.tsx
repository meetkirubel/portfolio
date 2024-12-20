import { motion, useMotionTemplate, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Titles({ data, }) {
    return (
        <div className="w-full">
            {
                data.map((project, i) => {
                    return <Title key={i} data={{ ...project, i }} />
                })
            }
        </div>
    )
}

function Title({ data }) {

    const { title, speed } = data;
    const container = useRef(null);

    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start end', `${30 / speed}vw end`]
    })

    const clipProgress = useTransform(scrollYProgress, [0, 1], [100, 0]);
    const clip = useMotionTemplate`inset(0 ${clipProgress}% 0 0)`;

    return (
        <div ref={container} className="border-t-[1px] border-[--low] relative">
            <div
                className="uppercase inline-block text-[4rem] md:text-[5rem] lg:text-[8rem]"
            >
                <motion.p style={{ clipPath: clip }}>
                    {title}
                </motion.p>
                <p className='absolute inset-0 opacity-20'>
                    {title}
                </p>
            </div>
        </div>
    )
}