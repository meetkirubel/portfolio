import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'

const SmoothScroll = ({ children }: { children: React.ReactNode }) => {

    useEffect(() => {
        window.scrollTo(0, 0);
        const lenis = new Lenis()

        function raf(time) {
            lenis.raf(time)
            requestAnimationFrame(raf)
        }

        requestAnimationFrame(raf)
    }, [])

    return (<>
        {children}
    </>)
}
export default SmoothScroll;