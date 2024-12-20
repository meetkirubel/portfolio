import { CoolMode } from "@/components/ui/CoolMode";
import { motion } from "framer-motion";
import { useState } from "react";
import { IoArrowDownSharp } from "react-icons/io5";
const MagicButton = () => {
  const [hovering, setHovering] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMouseEnter = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });
    setHovering(true);
  };

  const handleMouseLeave = () => {
    setHovering(false);
  };

  return (
    <div className="relative inline-block">
      <motion.button
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative px-6 py-3 border-2 border-black text-black font-semibold overflow-hidden group"
      >
        <motion.div
          className="absolute inset-0 bg-red"
          style={{
            borderRadius: "50%",
            top: `${coords.y}px`,
            left: `${coords.x}px`,
          }}
          initial={{ width: 0, height: 0, opacity: 0 }}
          animate={
            hovering
              ? { width: 2000, height: 2000, opacity: 1 }
              : { width: 0, height: 0, opacity: 0 }
          }
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
        <span className="relative z-10 text-white group-hover:text-white">
          Hover Me
        </span>
      </motion.button>
    </div>
  );
};

export default MagicButton;

type PartyButtonProps = {
  text1: string;
  text2: string;
  icon?: boolean;
  href: string;
  download?: boolean;
}

export const PartyButton = ({ text1, text2, icon = true, href, download = true}: PartyButtonProps) => {
  return (
    <CoolMode>
      <a href={href} download={download}>

        <button className="btn">
          <div className="flex items-center gap-1 btn__texts">
            <span>{text1}</span>
            <span>{text2}</span>
          </div>

          {
            icon && (
              <span className="h-6 w-6 border-[--foreground] rounded-full border-[2px] flex justify-center items-center text-center overflow-hidden">
                <IoArrowDownSharp className="arrow" />
              </span>
            )
          }

        </button>
      </a>
    </CoolMode>
  )
}


