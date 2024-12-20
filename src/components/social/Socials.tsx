import Magnetic from '@/components/ui/Magnetic';
import { BiLogoInstagramAlt } from "react-icons/bi";
import { FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import { TbBrandGithubFilled } from "react-icons/tb";


const Socials = () => {
    return (
        <div className='relative z-30'>
            <div className="w-[fit] fixed top-[78%] md:left-[10%] lg:left-[5%] translate-x-[-50%] translate-y-[-50%] ">
                <div className=" relative w-[5%] flex items-center flex-col gap-[2rem] text-[1.5rem] ">

                    <Magnetic>
                        <a href="https://github.com/meetkirubel" className='hover:text-[--primary] trantitions' target='_blank'>
                            <TbBrandGithubFilled />
                        </a>
                    </Magnetic>

                    <Magnetic>
                        <a href="https://x.com/@kirubel_kira" className='hover:text-[--primary] trantitions' target='_blank'>
                            <FaTwitter />
                        </a>
                    </Magnetic>
                    <Magnetic>
                        <a href="https://www.instagram.com/kirubel__gizaw" className='hover:text-[--primary] trantitions' target='_blank'>
                            <BiLogoInstagramAlt />
                        </a>
                    </Magnetic>
                    <Magnetic>
                        <a href="https://linkedin.com/in/kirubel-gizaw-0789a1263" className='hover:text-[--primary] trantitions' target='_blank'>
                            <FaLinkedinIn />
                        </a>
                    </Magnetic>
                </div>
            </div>
        </div>
    )
}

export default Socials