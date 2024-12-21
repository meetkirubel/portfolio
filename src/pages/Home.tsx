import About from "@/components/about/About"
import Experience from "@/components/experience/Experience"
import Footer from "@/components/footer/Footer"
import Header from "@/components/header/Header"
import Hero from "@/components/hero/Hero"
import Modal from "@/components/modal/Modal"
import Skill from "@/components/skill/Skill"
import Socials from "@/components/social/Socials"
import Testimonials from "@/components/testimonals/Testimonials"
import SmoothScroll from "@/components/ui/SmoothScroll"
import WhatIDo from "@/components/whatido/WhatIDo"
import Works from "@/components/work/Works"
import { Suspense } from "react"

const Home = () => {
    console.log(`
            👨‍💻 About Me:
            ---------------------
            💡 Developer: ${"Kirubel Gizaw"}
            🚀 Role: Frontend Enthusiast | Backend Tinkerer
            🛠️ Loves: React ⚛️, Tailwind 💨, and crafting clean UI/UX ✨
            ☕ Fuel: Coffee + Code = Magic
            
            📬 Let's Connect:
            - Telegram: ${"https://t.me/+251965886898"}
            - GitHub: ${"https://github.com/meetkirubel"}
            - LinkedIn: ${"https://linkedin.com/in/kirubel-gizaw-0789a1263"}
            - Portfolio: ${"https://kira.abkem.com"}
            
            console.log("Happy Coding! 🚀");
            `);
    return (
        <Suspense fallback={<h1>Loading...</h1>}>
            <SmoothScroll>
                <Header />
                <Socials />
                <Modal />
                <main>
                    <Hero />
                    <About />
                    <WhatIDo />
                    <Skill />
                    <Experience />
                    <Works />
                    <Testimonials />
                </main>
                <Footer />
                <div className="footer__shadow py-16 sm:py-0" />
            </SmoothScroll>
        </Suspense>

    )
}

export default Home