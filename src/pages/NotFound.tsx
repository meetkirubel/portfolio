import { PartyButton } from "@/components/ui/Button"
import { RiUser4Line } from "react-icons/ri"

const NotFound = () => {
    return (
        <div className="h-screen w-full footer bg-[black]">
            <div className="container flex justify-center items-center h-full">
                <div className="flex flex-col gap-[1rem] text-center justify-center items-center">
                    <h1 className="flex gap-2 items-center text-[2rem] lg:text-[3rem]">
                        <span>4</span>
                        <span>
                            <RiUser4Line className="" />
                        </span>
                        <span>4</span>
                    </h1>
                    <PartyButton text1="Back" text2="Home" icon={false} href={"/"} download={false} />
                </div>
            </div>
        </div>
    )
}

export default NotFound