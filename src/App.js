import React, { useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";

// Animation variants for different fly-in directions
const flyInLeft = {
  hidden: { opacity: 0, x: -100 },
  visible: (i = 1) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.2, duration: 0.7, ease: "easeOut" },
  }),
};
const flyInRight = {
  hidden: { opacity: 0, x: 100 },
  visible: (i = 1) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.2, duration: 0.7, ease: "easeOut" },
  }),
};
const flyInUp = {
  hidden: { opacity: 0, y: 80 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.7, ease: "easeOut" },
  }),
};
const flyInDown = {
  hidden: { opacity: 0, y: -80 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.7, ease: "easeOut" },
  }),
};

export default function App() {
  const videoRef = useRef(null);
  const heroRef = useRef(null);
  const inView = useInView(heroRef, { amount: 0.5 });

  // Scroll trigger: play video on scroll down, pause on scroll up
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let lastScrollY = window.scrollY;

    const onScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY) {
        // Scrolling down: play video
        video.play();
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="font-serif bg-gradient-to-br from-amber-50 via-orange-100 to-amber-200 min-h-screen">
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        className="relative h-screen flex items-center justify-center text-center overflow-hidden"
      >
        {/* Background Video */}
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute w-full h-full object-cover z-0"
          style={{ filter: "brightness(1.1) contrast(1.2)" }}
        >
          <source src="/video.mp4" type="video/mp4" />
        </video>

        {/* Content */}
        <div className="relative z-20 w-full flex flex-col items-center">
          <motion.h1
            className="text-6xl md:text-7xl font-extrabold text-amber-100 drop-shadow-xl tracking-wide mb-6"
            variants={flyInDown}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
          >
            Brewed to Perfection
          </motion.h1>
          <motion.p
            className="mt-2 text-2xl md:text-3xl text-amber-200/90 font-light max-w-xl mx-auto"
            variants={flyInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            custom={2}
          >
            Discover the luxury of artisan coffee at Brew & Co.
          </motion.p>
          <motion.button
            className="mt-10 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-full shadow-xl hover:scale-105 transition-transform hover:from-orange-600 hover:to-amber-500"
            variants={flyInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            custom={3}
          >
            Reserve Your Experience
          </motion.button>
        </div>
      </motion.section>

      {/* About Section */}
      <section className="py-24 container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.img
          src="./coffee.png"
          alt="About"
          className="rounded-3xl shadow-2xl border-4 border-amber-200"
          variants={flyInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.5 }}
        />
        <motion.div
          variants={flyInRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.5 }}
        >
          <motion.h2
            className="text-4xl font-extrabold mb-6 text-amber-900"
            variants={flyInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
          >
            Our Story
          </motion.h2>
          <p className="text-lg text-slate-700 leading-relaxed font-medium">
            At Brew & Co, we source only the finest beans and roast them with care. Our baristas are passionate about delivering the perfect cup, every time. Step into a world where every sip is a celebration of craftsmanship and luxury.
          </p>
        </motion.div>
      </section>

      {/* Menu Section */}
      <section className="py-24 bg-gradient-to-br from-amber-100 via-orange-50 to-amber-200">
        <div className="container mx-auto px-6">
          <motion.h2
            className="text-4xl font-extrabold text-center mb-16 text-amber-900"
            variants={flyInDown}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
          >
            Signature Menu
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { title: "Vanilla Latte", price: "$6.00", img: "./latte.png" },
              { title: "Espresso Royale", price: "$4.50", img: "./espresso.png" },
              { title: "Caramel Cold Brew", price: "$7.00", img: "./coldbrew.png" },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                className="bg-white/80 rounded-2xl shadow-xl p-8 text-center border border-amber-100 hover:shadow-amber-300 transition-shadow"
                variants={i % 2 === 0 ? flyInLeft : flyInRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.5 }}
                custom={i}
              >
                <motion.img
                  src={item.img}
                  alt={item.title}
                  className="rounded-xl mb-6 h-48 w-full object-cover border-2 border-amber-200"
                  variants={flyInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, amount: 0.5 }}
                  custom={i}
                />
                <h3 className="text-2xl font-bold text-amber-900 mb-2">{item.title}</h3>
                <p className="text-lg text-amber-700 font-semibold">{item.price}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Parallax Section */}
      <section
        className="h-[60vh] flex items-center justify-center bg-fixed bg-center bg-cover relative"
        style={{ backgroundImage: "url('/coffee-hero.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
        <motion.h2
          className="relative text-5xl font-extrabold text-amber-100 drop-shadow-2xl"
          variants={flyInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.5 }}
        >
          More than Coffee — An Experience
        </motion.h2>
      </section>

      {/* Testimonials */}
      <section className="py-24 container mx-auto px-6">
        <motion.h2
          className="text-4xl font-extrabold text-center mb-16 text-amber-900"
          variants={flyInDown}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.5 }}
        >
          What Our Guests Say
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-12">
          {[
            "“The ambience is pure luxury. My favorite spot in the city!”",
            "“Every cup is a masterpiece. Highly recommended!”",
            "“The staff make you feel like royalty. Love the experience!”",
          ].map((t, i) => (
            <motion.div
              key={i}
              className="bg-white/80 rounded-2xl shadow-lg p-8 border border-amber-100 text-lg text-slate-700 font-medium"
              variants={i % 2 === 0 ? flyInLeft : flyInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.5 }}
              custom={i}
            >
              {t}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gradient-to-r from-amber-500 to-orange-600 text-center text-white">
        <motion.h2
          className="text-5xl font-extrabold mb-6 drop-shadow-lg"
          variants={flyInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.5 }}
        >
          Visit Brew & Co Today
        </motion.h2>
        <motion.button
          className="mt-8 px-10 py-5 bg-white/80 text-orange-700 font-bold rounded-full shadow-xl hover:scale-105 transition-transform hover:bg-amber-100"
          variants={flyInDown}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.5 }}
        >
          Book a Table
        </motion.button>
      </section>

      {/* Contact Section */}
      <section className="py-24 container mx-auto px-6">
        <motion.h2
          className="text-4xl font-extrabold text-center mb-10 text-amber-900"
          variants={flyInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.5 }}
        >
          Contact Us
        </motion.h2>
        <motion.div
          className="max-w-2xl mx-auto bg-white/80 rounded-2xl shadow-xl p-10 border border-amber-100"
          variants={flyInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.5 }}
        >
          <form className="flex flex-col gap-6">
            <motion.input
              type="text"
              placeholder="Your Name"
              className="px-5 py-4 rounded-lg border border-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-400"
              required
              variants={flyInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.5 }}
            />
            <motion.input
              type="email"
              placeholder="Your Email"
              className="px-5 py-4 rounded-lg border border-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-400"
              required
              variants={flyInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.5 }}
            />
            <motion.textarea
              rows={5}
              placeholder="Your Message"
              className="px-5 py-4 rounded-lg border border-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-400"
              required
              variants={flyInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.5 }}
            />
            <motion.button
              type="submit"
              className="mt-4 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-full shadow-xl hover:scale-105 transition-transform"
              variants={flyInDown}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.5 }}
            >
              Send Message
            </motion.button>
          </form>
          <motion.div
            className="mt-8 text-center text-amber-900"
            variants={flyInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
          >
            <p>
              Or email us at <a href="mailto:hello@brewco.com" className="underline text-orange-600">hello@brewco.com</a>
            </p>
            <p className="mt-2">123 Coffee Lane, Brewtown</p>
            <p className="mt-2">Phone: <a href="tel:+1234567890" className="underline text-orange-600">+1 234 567 890</a></p>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center text-base text-amber-900 bg-amber-100 border-t border-amber-200">
        © {new Date().getFullYear()} Brew & Co — Crafted with <span className="text-orange-500">☕</span>
      </footer>
    </div>
  );
}
