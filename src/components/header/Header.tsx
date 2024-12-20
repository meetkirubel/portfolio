import Magnetic from "@/components/ui/Magnetic"
import { RiUser4Line } from "react-icons/ri"

const Header = () => {
    return (
        <header className="z-50 fixed w-full header__shadow">
            <div className="w-[92%] mx-auto py-4 md:py-16 flex justify-between items-center">
                <a href="#">
                    <div className="h8 w-8">

                        <Magnetic>
                            <RiUser4Line className="text-[2rem] lg:text-[3rem]" />
                        </Magnetic>
                    </div>
                </a>
                <div className="grid uppercase text-center font-light">
                    <a href="#about">About me</a>
                    <a href="#works">Works</a>
                    <a href="#contact">Contact</a>
                </div>
            </div>
        </header>
    )
}

export default Header