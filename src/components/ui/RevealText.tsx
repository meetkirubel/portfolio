import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";

type ParagraphProps = {
    paragraph: string;
    className?: string; // Optional className for the Paragraph
};

type WordProps = {
    children: React.ReactNode;
    progress: MotionValue<number>;
    range: [number, number];
    className?: string; // Optional className for each Word
    i:number;
};

export default function Paragraph({ paragraph, className }: ParagraphProps) {
    const container = useRef<HTMLParagraphElement | null>(null);

    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start 0.9", "start 0.35"],
    });

    const words = paragraph.split(" ");
    
    return (
        <p ref={container} className={`paragraph ${className || ""}`}>
            {words.map((word, i) => {
                const start = i / words.length;
                const end = start + 1 / words.length;
                return (
                    <Word key={i} i={i} progress={scrollYProgress} range={[start, end]}>
                        {word}
                    </Word>
                );
            })}
        </p>
    );
}

const Word = ({ children, progress, range, className , i }: WordProps) => {
    const opacity = useTransform(progress, range, [0, 1]);
    return (
        <span className={`word ${className || ""} ${i === 3 && "text-[--primary]"} mr-[12px]`}>
            <span className="shadow">{children}</span>
            <motion.span style={{ opacity }}>{children}</motion.span>
            <br/>
        </span>
    );
};


