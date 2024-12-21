import Magnetic from "@/components/ui/Magnetic"
import { useModal } from "@/provider/Provider";
import { RiMenu5Fill, RiUser4Line } from "react-icons/ri"

const Header = () => {
    const { isOpen, setIsOpen } = useModal();
    const doThis = () => {
        setIsOpen(!isOpen); // Toggles the modal state
    };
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

                <div className="div text-[2rem]" onClick={doThis}>
                    <RiMenu5Fill />
                </div>

            </div>
        </header>
    )
}

export default Header