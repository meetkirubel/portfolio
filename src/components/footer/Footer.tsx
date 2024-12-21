import BoxReveal from '@/components/ui/BoxReveal'
import H2 from '@/components/ui/H2'
import { footerData } from '@/constant/Footer'

const Footer = () => {

    return (
        <footer
            id='contact'
            className=' z-40 relative h-[35rem] bg-black'
            style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
        >
            <div className='fixed footer bottom-0 h-[35rem] w-full flex flex-col justify-center'>
                <div className="container grid gap-[4rem]">
                    <H2 title='contact' />
                    <div className="grid gri-col-2 gap-[3rem] md:grid-cols-4 ">
                        <div className="grid gap-[2rem] ">
                            <BoxReveal duration={.8}>
                                <div>
                                    <label className='tracking-tighter text-[1.3rem] block '>Email</label>
                                    <a href="mailto:meetkirubel@gmail.com" target='_blank' className='font-light'>
                                        meetkirubel@gmail.com
                                    </a>
                                </div>
                            </BoxReveal>
                            <BoxReveal duration={.8}>
                                <div>
                                    <label className='tracking-tighter text-[1.3rem] block '>Phone</label>
                                    <a href="tel:+251965886898" target='_blank' className='font-light'>
                                        +251965886898
                                    </a>
                                </div>
                            </BoxReveal>
                        </div>
                        <div className=" grid grid-cols-2 col-span-3">
                            {
                                footerData.map((item, idx) => (
                                    <SocialLink key={idx} label={item.label} href={item.href} />
                                ))
                            }

                        </div>
                    </div>

                </div>
            </div>
        </footer>
    )
}

export default Footer



const SocialLink = ({ label, href }) => {
    return (
        <BoxReveal duration={.8}>
            <a href={href} target='_blank' className='flex gap-2 capitalize items-center hover:text-[--primary] trantitions'>
                <span className=''>
                    <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16.2499 0.249867L0.913762 0.663722L15.836 15.586L16.2499 0.249867Z" fill="#50D890" />
                    </svg>

                </span>
                <span className='text-[2rem] tracking-tighter'>{label}</span>
            </a>
        </BoxReveal>
    )
}