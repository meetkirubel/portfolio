import { useModal } from "@/provider/Provider";
import { AnimatePresence } from "framer-motion";
import { useEffect } from "react";

const Modal = () => {
    const { isOpen, setIsOpen } = useModal();

    const doThis = () => {
        setIsOpen(!isOpen); // Toggles the modal state
    };

    // Log updated state whenever `isOpen` changes
    useEffect(() => {
  
        
    }, [isOpen]);

    return (
        <AnimatePresence>
            {
                isOpen && (
                    <section className={`modal-overlay ${isOpen ? "text-[red]" : "text-[cyan]"}`}>
                        <div className="container">
                            <button onClick={doThis}>Click Me</button>
                        </div>
                    </section>
                )
            }

        </AnimatePresence>
    );
};

export default Modal;
