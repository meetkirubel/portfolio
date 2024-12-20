import { RiUser4Line } from "react-icons/ri";

const Loading = () => {
    return (
        <div className="h-screen w-full flex justify-center items-center footer bg-black">
            <p className="flex gap-2 items-center">
                <RiUser4Line className="text-[2rem] lg:text-[3rem]" />
                <span>Loading...</span>
            </p>

        </div>
    );
};

export default Loading;
