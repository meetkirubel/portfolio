import { useModal } from "@/provider/Provider";
import { AnimatePresence } from "framer-motion";
import { RiCloseLargeFill } from "react-icons/ri";

const Modal = () => {
    const { isOpen, setIsOpen } = useModal();

    const toggleModal = () => {
        setIsOpen(!isOpen); // Toggles the modal state
    };
    return (
        <AnimatePresence>
            {isOpen && (
                <section onClick={toggleModal} className={`modal-overlay`}>
                    <div className="container">
                        <div className="grid uppercase text-center text-[2rem]">
                            <a
                                className="hover:text-[--primary] trantitions"
                                href="#about"
                            >
                                About me
                            </a>
                            <a
                                className="hover:text-[--primary] trantitions"
                                href="#works"
                            >
                                Works
                            </a>
                            <a
                                className="hover:text-[--primary] trantitions"
                                href="#contact"
                            >
                                Contact
                            </a>
                            <button
                                className="mx-auto my-[1rem] hover:text-[red] trantitions"
                            >
                                <RiCloseLargeFill />
                            </button>
                        </div>
                    </div>
                </section>
            )}
        </AnimatePresence>
    );
};

export default Modal;
