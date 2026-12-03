import bg from '@/assets/video/bg.mp4'
import { PartyButton } from "@/components/ui/Button"
import H2 from "@/components/ui/H2"
import UpReveal from '@/components/ui/UpReveal'
import { motion } from "motion/react"
import pdf from "@/assets/pdf/kirubel-gizaw-cv.pdf"

const Hero = () => {
    const text = ["Shaping", "the web", "With", "code"]

    return (
        <section className='bg-[--background]'>
            <video src={bg} className='z-10' autoPlay loop muted />
            <div className="relative container h-screen z-30">
                <div className="flex flex-col justify-center items-center h-full gap-8">
                    <div className="grid gap-4">
                        <div className="mx-auto">
                            <H2 title="Kirube Gizaw" center={true} />
                        </div>
                        <h1 className="text-[5rem] sm:text-[5rem] md:text-[6rem] lg:text-[7rem] xl:text-[9rem] uppercase text-center  leading-[90%] block">
                            {
                                text.map((item, idx) => (
                                    <UpReveal key={idx} delay={idx} primary={idx === 1 && true}>
                                        {item}
                                    </UpReveal>
                                ))
                            }
                        </h1>
                    </div>
                    <motion.ul
                        initial={{ '--rotate': '0deg' }}
                        animate={{ '--rotate': '360deg' }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <li style={{ transform: 'rotate(var(--rotate))' }} />
                        <li style={{ transform: 'rotate(var(--rotate))' }} />
                        <li style={{ transform: 'rotate(var(--rotate))' }} />
                    </motion.ul>
                    <PartyButton href={pdf} text1="Download" text2="Resume" />
                </div>
            </div>
        </section>
    )
}

export default Hero