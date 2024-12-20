const GradientMask = () => {
    return (<div className="absolute z-10 h-[100%] w-[100%] left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%] pointer-events-none inset-0 flex items-center justify-center dark:bg-[--background] bg-[--background] [mask-image:radial-gradient(ellipse_at_center,transparent_0%,var(--background))]" />)
}

const GridBackground = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="h-full w-full dark:bg-grid-white/[0.1] bg-grid-white/[0.08] relative z-0">
            <GradientMask />
            <GradientMask />
            <GradientMask />
            <GradientMask />
            <GradientMask />
            <div className="z-20 relative h-full w-full">
                {children}
            </div>
        </div>
    );
}
export default GridBackground

