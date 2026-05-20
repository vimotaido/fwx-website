import Navbar from "../components/Navbar";
import Reveal from "../components/Reveal";
import Hero from "../components/Hero";
export default function Home() {
  return (
    <main className="min-h-screen bg-[#111111] text-white">
      <Navbar />
      
      <Hero />

      <Reveal>
      {/* ABOUT SECTION */}
        
        <section id="about" className="relative overflow-hidden bg-[#111111] px-6 py-40 md:px-24">

          {/* HUGE BACKGROUND TEXT */}
          <div className="absolute left-0 top-0 text-[120px] font-bold leading-none text-white/[0.03] md:text-[260px]">
            FORMWORX
          </div>

          <div className="relative z-10 grid gap-20 md:grid-cols-2">

            {/* LEFT */}
            <div>

              <p className="mb-6 text-sm tracking-[0.35em] text-gray-500">
                ABOUT FWX
              </p>

              <h2 className="text-5xl font-bold leading-tight md:text-7xl">
                NEXT GENERATION
                <br />
                ALUMINUM
                <br />
                FORMWORK
              </h2>

            </div>

            {/* RIGHT */}
            <div>

              <p className="text-lg leading-9 text-gray-300">
                FORMWORX VINA is a specialized engineering and manufacturing
                company providing advanced aluminum formwork systems for
                modern construction projects across Vietnam and Southeast Asia.
              </p>

              <p className="mt-8 text-lg leading-9 text-gray-400">
                Established in 2022 and headquartered in Hai Phong, Vietnam,
                FWX operates a modern production facility equipped with CNC
                cutting systems, automated punching machines, and robotic
                welding technologies ensuring millimeter-level precision and
                exceptional structural durability.
              </p>

              <p className="mt-8 text-lg leading-9 text-gray-400">
                We are committed to delivering sustainable “green formwork”
                solutions with high reusability, optimized construction speed,
                and superior finishing quality for high-rise residential,
                commercial, and infrastructure developments.
              </p>

            </div>

          </div>

          {/* STATS */}
          <div className="relative z-10 mt-32 grid gap-12 border-t border-white/10 pt-16 md:grid-cols-4">

            <div>
              <p className="text-6xl font-bold">
                120+
              </p>

              <p className="mt-4 text-sm tracking-[0.25em] text-gray-500">
                PROJECTS
              </p>
            </div>

            <div>
              <p className="text-6xl font-bold">
                50+
              </p>

              <p className="mt-4 text-sm tracking-[0.25em] text-gray-500">
                ENGINEERS
              </p>
            </div>

            <div>
              <p className="text-6xl font-bold">
                300x
              </p>

              <p className="mt-4 text-sm tracking-[0.25em] text-gray-500">
                REUSABILITY
              </p>
            </div>

            <div>
              <p className="text-6xl font-bold">
                3
              </p>

              <p className="mt-4 text-sm tracking-[0.25em] text-gray-500">
                COUNTRIES
              </p>
            </div>

          </div>

        </section>
      </Reveal>

      <Reveal>
      {/* SERVICES SECTION */}
      <section id="services" className="bg-[#111111] px-10 py-24 md:px-24">

        <p className="mb-4 text-sm tracking-[0.3em] text-gray-400">
          SERVICES
        </p>

        <div className="grid gap-8 md:grid-cols-3">

          <div className="border border-white/10 bg-white/5 p-8 transition hover:border-white/30">
            <h3 className="mb-4 text-2xl font-bold">
              DESIGN
            </h3>

            <p className="text-gray-400">
              Aluminum formwork engineering and structural planning for
              modern construction projects.
            </p>
          </div>

          <div className="border border-white/10 bg-white/5 p-8 transition hover:border-white/30">
            <h3 className="mb-4 text-2xl font-bold">
              MANUFACTURING
            </h3>

            <p className="text-gray-400">
              Precision fabrication with high-quality aluminum systems and
              industrial production standards.
            </p>
          </div>

          <div className="border border-white/10 bg-white/5 p-8 transition hover:border-white/30">
            <h3 className="mb-4 text-2xl font-bold">
              INSTALLATION
            </h3>

            <p className="text-gray-400">
              Efficient on-site deployment and technical support for fast
              and accurate execution.
            </p>
          </div>

        </div>
      </section>
      </Reveal>

      <div className="mx-auto h-px w-[90%] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <Reveal>
      {/* SERVICES SECTION */}

      <section id="services" className="relative overflow-hidden bg-[#0a0a0a] px-6 py-40 md:px-24">

        {/* BACKGROUND TEXT */}
        <div className="absolute left-0 top-0 text-[120px] font-bold leading-none text-white/[0.03] md:text-[260px]">
          SERVICES
        </div>

        <div className="relative z-10">

          <p className="mb-6 text-sm tracking-[0.35em] text-gray-500">
            WHAT WE DO
          </p>

          <h2 className="max-w-5xl text-5xl font-bold leading-tight md:text-7xl">
            ADVANCED ALUMINUM
            <br />
            FORMWORK SOLUTIONS
          </h2>

          <div className="mt-24 grid gap-8 md:grid-cols-2">

            {/* CARD 1 */}
            <div className="group rounded-[30px] border border-white/10 bg-white/[0.03] p-10 transition duration-500 hover:border-white/30 hover:bg-white/[0.06]">

              <p className="text-sm tracking-[0.3em] text-gray-500">
                01
              </p>

              <h3 className="mt-8 text-3xl font-bold">
                DESIGN
                <br />
                ENGINEERING
              </h3>

              <p className="mt-8 leading-8 text-gray-400">
                Customized aluminum formwork layout engineering
                optimized for construction efficiency, precision,
                and material reduction.
              </p>

            </div>

            {/* CARD 2 */}
            <div className="group rounded-[30px] border border-white/10 bg-white/[0.03] p-10 transition duration-500 hover:border-white/30 hover:bg-white/[0.06]">

              <p className="text-sm tracking-[0.3em] text-gray-500">
                02
              </p>

              <h3 className="mt-8 text-3xl font-bold">
                MANUFACTURING
              </h3>

              <p className="mt-8 leading-8 text-gray-400">
                High-precision aluminum formwork fabrication
                with advanced machining and strict quality control
                processes.
              </p>

            </div>

            {/* CARD 3 */}
            <div className="group rounded-[30px] border border-white/10 bg-white/[0.03] p-10 transition duration-500 hover:border-white/30 hover:bg-white/[0.06]">

              <p className="text-sm tracking-[0.3em] text-gray-500">
                03
              </p>

              <h3 className="mt-8 text-3xl font-bold">
                TECHNICAL
                <br />
                CONSULTING
              </h3>

              <p className="mt-8 leading-8 text-gray-400">
                Professional consulting services supporting
                contractors with optimized workflows and
                sustainable construction solutions.
              </p>

            </div>

            {/* CARD 4 */}
            <div className="group rounded-[30px] border border-white/10 bg-white/[0.03] p-10 transition duration-500 hover:border-white/30 hover:bg-white/[0.06]">

              <p className="text-sm tracking-[0.3em] text-gray-500">
                04
              </p>

              <h3 className="mt-8 text-3xl font-bold">
                SITE
                <br />
                SUPPORT
              </h3>

              <p className="mt-8 leading-8 text-gray-400">
                On-site engineering coordination and technical
                support ensuring accurate installation and
                project delivery.
              </p>

            </div>

          </div>

        </div>

      </section>
      </Reveal>

      <Reveal>
      {/* TECHNOLOGY SECTION */}
      <section id="technology" className="relative overflow-hidden bg-black px-6 py-40 md:px-24">

        {/* BACKGROUND WORD */}
        <div className="absolute right-0 top-0 text-[120px] font-bold leading-none text-white/[0.03] md:text-[260px]">
          TECHNOLOGY
        </div>

        <div className="relative z-10 grid gap-20 md:grid-cols-2">

          {/* LEFT IMAGE */}
          <div className="group relative overflow-hidden rounded-[35px]">

            <img
              src="https://images.unsplash.com/photo-1565008447742-97f6f38c985c?q=80&w=1600&auto=format&fit=crop"
              alt="Factory"
              className="h-full min-h-[700px] w-full object-cover transition duration-[2000ms] group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

          </div>

          {/* RIGHT CONTENT */}
          <div>

            <p className="mb-6 text-sm tracking-[0.35em] text-gray-500">
              ADVANCED MANUFACTURING
            </p>

            <h2 className="text-5xl font-bold leading-tight md:text-7xl">
              ENGINEERED
              <br />
              WITH
              <br />
              PRECISION
            </h2>

            <p className="mt-12 text-lg leading-9 text-gray-300">
              Located in Hai Phong — one of Vietnam’s major industrial
              and port cities — FORMWORX VINA operates a modern
              aluminum formwork manufacturing facility equipped with
              advanced CNC cutting systems, automated punching
              machines, and robotic welding technologies.
            </p>

            <p className="mt-8 text-lg leading-9 text-gray-400">
              Our integrated production workflow ensures strict quality
              control from raw aluminum alloy selection to final
              assembly and packaging, achieving millimeter-level
              accuracy and exceptional structural reliability.
            </p>

            {/* FEATURES */}
            <div className="mt-16 space-y-10 border-t border-white/10 pt-12">

              <div className="flex items-start gap-6">

                <div className="text-3xl font-bold text-white/20">
                  01
                </div>

                <div>
                  <h3 className="text-2xl font-bold">
                    CNC MACHINING
                  </h3>

                  <p className="mt-3 leading-8 text-gray-400">
                    Automated high-precision cutting and fabrication
                    systems for dimensional consistency.
                  </p>
                </div>

              </div>

              <div className="flex items-start gap-6">

                <div className="text-3xl font-bold text-white/20">
                  02
                </div>

                <div>
                  <h3 className="text-2xl font-bold">
                    ROBOTIC WELDING
                  </h3>

                  <p className="mt-3 leading-8 text-gray-400">
                    Advanced robotic welding technologies ensuring
                    strength, durability, and production efficiency.
                  </p>
                </div>

              </div>

              <div className="flex items-start gap-6">

                <div className="text-3xl font-bold text-white/20">
                  03
                </div>

                <div>
                  <h3 className="text-2xl font-bold">
                    QUALITY CONTROL
                  </h3>

                  <p className="mt-3 leading-8 text-gray-400">
                    Strict inspection processes applied across every
                    stage of manufacturing and assembly.
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>
      </Reveal>

      <Reveal>
      {/* PROJECT SECTION */}
      <section id="projects" className="relative overflow-hidden bg-[#0b0b0b] px-6 py-40 md:px-24">

        {/* BACKGROUND TEXT */}
        <div className="absolute left-0 top-0 text-[120px] font-bold leading-none text-white/[0.03] md:text-[260px]">
          PROJECTS
        </div>

        <div className="relative z-10">

          <p className="mb-6 text-sm tracking-[0.35em] text-gray-500">
            SELECTED WORKS
          </p>

          <h2 className="max-w-5xl text-5xl font-bold leading-tight md:text-7xl">
            ENGINEERED FOR
            <br />
            MODERN MEGAPROJECTS
          </h2>

          {/* PROJECT LIST */}
          <div className="mt-24 space-y-20">

            {/* PROJECT 1 */}
            <div className="group grid gap-10 md:grid-cols-2">

              {/* IMAGE */}
              <div className="relative overflow-hidden rounded-[35px]">

                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop"
                  alt="Vinhomes Ocean Park"
                  className="h-[700px] w-full object-cover grayscale transition duration-[2000ms] group-hover:scale-105 group-hover:grayscale-0"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

              </div>

              {/* CONTENT */}
              <div className="flex flex-col justify-center">

                <p className="text-sm tracking-[0.3em] text-gray-500">
                  RESIDENTIAL HIGH-RISE
                </p>

                <h3 className="mt-6 text-5xl font-bold leading-tight">
                  VINHOMES
                  <br />
                  OCEAN PARK
                </h3>

                <p className="mt-8 text-xl text-gray-400">
                  Hanoi, Vietnam
                </p>

                <p className="mt-12 max-w-xl leading-9 text-gray-400">
                  Large-scale aluminum formwork engineering and
                  production support for modern high-rise residential
                  developments requiring fast-cycle construction
                  efficiency and high finishing precision.
                </p>

              </div>

            </div>

            {/* PROJECT 2 */}
            <div className="group grid gap-10 md:grid-cols-2">

              {/* CONTENT */}
              <div className="flex flex-col justify-center order-2 md:order-1">

                <p className="text-sm tracking-[0.3em] text-gray-500">
                  MIXED-USE DEVELOPMENT
                </p>

                <h3 className="mt-6 text-5xl font-bold leading-tight">
                  JADE
                  <br />
                  SQUARE
                </h3>

                <p className="mt-8 text-xl text-gray-400">
                  Hanoi, Vietnam
                </p>

                <p className="mt-12 max-w-xl leading-9 text-gray-400">
                  Customized aluminum formwork layout solutions
                  designed for architectural flexibility, optimized
                  structural alignment, and accelerated project delivery.
                </p>

              </div>

              {/* IMAGE */}
              <div className="relative overflow-hidden rounded-[35px] order-1 md:order-2">

                <img
                  src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=1600&auto=format&fit=crop"
                  alt="Jade Square"
                  className="h-[700px] w-full object-cover grayscale transition duration-[2000ms] group-hover:scale-105 group-hover:grayscale-0"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

              </div>

            </div>

            {/* PROJECT 3 */}
            <div className="group grid gap-10 md:grid-cols-2">

              {/* IMAGE */}
              <div className="relative overflow-hidden rounded-[35px]">

                <img
                  src="https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1600&auto=format&fit=crop"
                  alt="Vinhome Star City"
                  className="h-[700px] w-full object-cover grayscale transition duration-[2000ms] group-hover:scale-105 group-hover:grayscale-0"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

              </div>

              {/* CONTENT */}
              <div className="flex flex-col justify-center">

                <p className="text-sm tracking-[0.3em] text-gray-500">
                  URBAN DEVELOPMENT
                </p>

                <h3 className="mt-6 text-5xl font-bold leading-tight">
                  VINHOME
                  <br />
                  STAR CITY
                </h3>

                <p className="mt-8 text-xl text-gray-400">
                  Thanh Hoa, Vietnam
                </p>

                <p className="mt-12 max-w-xl leading-9 text-gray-400">
                  Integrated engineering and manufacturing support
                  delivering reusable aluminum formwork systems for
                  sustainable urban construction developments.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>
      </Reveal>


      <div className="mx-auto h-px w-[90%] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <Reveal>
      {/* RECRUITMENT SECTION */}
      <section id="careers" className="relative overflow-hidden bg-[#101010] px-6 py-40 md:px-24">

        {/* BACKGROUND WORD */}
        <div className="absolute right-0 top-0 text-[120px] font-bold leading-none text-white/[0.03] md:text-[260px]">
          CAREERS
        </div>

        <div className="relative z-10 grid gap-20 md:grid-cols-2">

          {/* LEFT */}
          <div>

            <p className="mb-6 text-sm tracking-[0.35em] text-gray-500">
              JOIN FORMWORX VINA
            </p>

            <h2 className="text-5xl font-bold leading-tight md:text-7xl">
              BUILD THE
              <br />
              FUTURE
              <br />
              WITH US
            </h2>

            <p className="mt-12 max-w-xl text-lg leading-9 text-gray-400">
              We are continuously seeking talented engineers,
              technical specialists, and factory operators who
              are passionate about innovation, precision, and
              modern construction technologies.
            </p>

          </div>

          {/* RIGHT */}
          <div className="space-y-8">

            {/* JOB 1 */}
            <div className="rounded-[30px] border border-white/10 bg-white/[0.03] p-10 transition duration-500 hover:border-white/30 hover:bg-white/[0.06]">

              <p className="text-sm tracking-[0.25em] text-gray-500">
                ENGINEERING
              </p>

              <h3 className="mt-6 text-3xl font-bold">
                Layout Design Engineer
              </h3>

              <p className="mt-6 leading-8 text-gray-400">
                Aluminum formwork layout design, shopdrawing,
                technical coordination, and construction support.
              </p>

            </div>

            {/* JOB 2 */}
            <div className="rounded-[30px] border border-white/10 bg-white/[0.03] p-10 transition duration-500 hover:border-white/30 hover:bg-white/[0.06]">

              <p className="text-sm tracking-[0.25em] text-gray-500">
                MANUFACTURING
              </p>

              <h3 className="mt-6 text-3xl font-bold">
                Factory Production Operator
              </h3>

              <p className="mt-6 leading-8 text-gray-400">
                CNC machine operation, assembly support,
                aluminum fabrication, and production control.
              </p>

            </div>

            {/* EMAIL */}
            <div className="pt-8">

              <p className="text-sm tracking-[0.25em] text-gray-500">
                HR CONTACT
              </p>

              <p className="mt-4 text-xl">
                hr01.formworx@gmail.com
              </p>

            </div>

          </div>

        </div>

      </section>
      </Reveal>

      <Reveal>
      {/* CONTACT SECTION */}
      <section id="contact" className="relative overflow-hidden bg-black px-6 py-40 md:px-24">

        {/* BACKGROUND WORD */}
        <div className="absolute right-0 top-0 text-[120px] font-bold leading-none text-white/[0.03] md:text-[260px]">
          CONTACT
        </div>

        <div className="relative z-10 max-w-5xl">

          <p className="mb-6 text-sm tracking-[0.3em] text-gray-500">
            START A PROJECT
          </p>

          <h2 className="text-5xl font-bold leading-none md:text-8xl">
            LET’S BUILD
            <br />
            THE FUTURE
          </h2>

          <p className="mt-10 max-w-2xl text-lg leading-9 text-gray-300 md:text-xl">
            FORMWORX VINA provides next-generation aluminum formwork
            engineering solutions for modern construction developments.
          </p>

          {/* CONTACT INFO */}
          <div className="mt-20 grid gap-12 md:grid-cols-3">

            <div>
              <p className="mb-3 text-sm tracking-[0.2em] text-gray-500">
                EMAIL
              </p>

              <p className="text-lg">
                info@formworxvina.com
              </p>
            </div>

            <div>
              <p className="mb-3 text-sm tracking-[0.2em] text-gray-500">
                OFFICE
              </p>

              <p className="text-lg">
                Hanoi, Vietnam
              </p>
            </div>

            <div>
              <p className="mb-3 text-sm tracking-[0.2em] text-gray-500">
                FACTORY
              </p>

              <p className="text-lg">
                Hai Phong, Vietnam
              </p>
            </div>

          </div>

          {/* BUTTON */}
          <div className="mt-20">

            <button className="border border-white px-10 py-5 text-sm tracking-[0.25em] transition hover:bg-white hover:text-black">
              CONTACT US
            </button>

          </div>

        </div>

      </section>
      </Reveal>

    {/* FOOTER */}
      <footer className="border-t border-white/10 bg-black px-6 py-16 md:px-24">

        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">

          {/* LEFT */}
          <div>

            <h2 className="text-4xl font-bold tracking-[0.25em]">
              FWX
            </h2>

            <p className="mt-6 max-w-md leading-8 text-gray-400">
              FORMWORX VINA specializes in advanced aluminum
              formwork engineering, manufacturing, and
              sustainable construction solutions.
            </p>

          </div>

          {/* RIGHT */}
          <div className="space-y-4 text-sm tracking-[0.15em] text-gray-500">

            <p>
              INFO@FORMWORXVINA.COM
            </p>

            <p>
              SALES@FORMWORXVINA.COM
            </p>

            <p>
              +84 344 033 966
            </p>

            <p>
              HAI PHONG / HANOI / VIETNAM
            </p>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-gray-600 md:flex-row md:items-center md:justify-between">

          <p>
            © 2026 FORMWORX VINA CO., LTD. All rights reserved.
          </p>

          <div className="flex gap-6">

            <a href="#">
              LINKEDIN
            </a>

            <a href="#">
              FACEBOOK
            </a>

            <a href="#">
              YOUTUBE
            </a>

          </div>

        </div>

      </footer> 
    </main>
  );
}