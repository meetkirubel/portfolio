import { useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";

interface UpRevealProps {
    children: string;
    width?: "fit-content" | "100%";
    duration?: number;
    delay?: number;
    primary?: boolean;
}

export const UpReveal = ({
    children,
    width = "fit-content",
    duration,
    delay,
    primary
}: UpRevealProps) => {
    const mainControls = useAnimation();
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            mainControls.start("visible");
        } else {
            mainControls.start("hidden");
        }
    }, [isInView, mainControls]);

    return (
        <span
            ref={ref}
            className="mx-auto"
            style={{
                position: "relative",
                width,
                display: "block",
                overflow: "hidden",
                height: "em", // Adjust height to match the font size
            }}
        >
            <motion.span
                variants={{
                    hidden: { y: "100%" },
                    visible: { y: "0%" },
                }}
                initial="hidden"
                animate={mainControls}
                transition={{
                    duration: duration || 0.9,
                    delay: delay ? 0.25 + 0.1 * delay : 0.25,
                }}
                style={{ display: "inline-block" }}
                className={`${primary ? "text-[--primary]" : ""}`}
            >
                {children}
            </motion.span>
        </span>
    );
};

export default UpReveal;
