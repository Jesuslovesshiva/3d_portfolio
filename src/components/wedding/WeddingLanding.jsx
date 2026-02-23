import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { weddingInfo } from "../../data/weddingData";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const Countdown = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = new Date(targetDate) - new Date();
      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="flex gap-3 sm:gap-6 justify-center">
      {units.map((unit, i) => (
        <motion.div
          key={unit.label}
          variants={fadeUp}
          custom={i + 4}
          className="flex flex-col items-center"
        >
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/5 backdrop-blur-sm border border-[#b8860b]/30 flex items-center justify-center mb-2">
            <span className="text-2xl sm:text-3xl font-light text-white tabular-nums">
              {String(unit.value || 0).padStart(2, "0")}
            </span>
          </div>
          <span className="text-[10px] sm:text-xs text-[#d4a574]/70 uppercase tracking-widest">
            {unit.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
};

const TimelineEvent = ({ time, title, icon, index }) => (
  <motion.div
    variants={fadeUp}
    custom={index}
    className="flex items-center gap-4 group"
  >
    <div className="w-12 h-12 rounded-full bg-[#b8860b]/10 border border-[#b8860b]/30 flex items-center justify-center text-lg group-hover:bg-[#b8860b]/20 group-hover:scale-110 transition-all">
      {icon}
    </div>
    <div>
      <p className="text-[#d4a574] font-medium">{title}</p>
      <p className="text-[#d4a574]/50 text-sm">{time}</p>
    </div>
  </motion.div>
);

const WeddingLanding = () => {
  const timeline = [
    { time: weddingInfo.ceremonyTime, title: "Ceremony", icon: "⛪" },
    { time: weddingInfo.time, title: "Reception & Drinks", icon: "🥂" },
    { time: weddingInfo.receptionTime, title: "Dinner", icon: "🍽️" },
    { time: weddingInfo.partyTime, title: "Party & Dancing", icon: "💃" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a1a] relative overflow-hidden">
      {/* Ambient background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#b8860b]/5 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#2d4a3e]/10 rounded-full blur-[128px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#d4a574]/3 rounded-full blur-[200px]" />
      </div>

      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-[#b8860b]/30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        />
      ))}

      {/* Hero Section */}
      <motion.section
        initial="hidden"
        animate="show"
        className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-20"
      >
        {/* Decorative line */}
        <motion.div
          variants={fadeUp}
          custom={0}
          className="w-px h-16 bg-gradient-to-b from-transparent via-[#b8860b]/50 to-transparent mb-8"
        />

        <motion.p
          variants={fadeUp}
          custom={0.5}
          className="text-[#d4a574]/60 text-sm uppercase tracking-[0.3em] mb-4"
        >
          We&apos;re getting married
        </motion.p>

        <motion.h1
          variants={fadeUp}
          custom={1}
          className="text-5xl sm:text-7xl md:text-8xl font-serif text-center mb-2"
        >
          <span className="block text-white/90">Sarah</span>
          <span className="block text-[#b8860b] text-3xl sm:text-4xl my-2 font-sans font-light">&</span>
          <span className="block text-white/90">Daniel</span>
        </motion.h1>

        <motion.div
          variants={fadeUp}
          custom={2}
          className="flex items-center gap-4 mt-6 mb-8"
        >
          <div className="h-px w-12 bg-[#b8860b]/40" />
          <p className="text-[#d4a574] text-lg tracking-wide">
            {new Date(weddingInfo.date).toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          <div className="h-px w-12 bg-[#b8860b]/40" />
        </motion.div>

        <motion.p
          variants={fadeUp}
          custom={3}
          className="text-[#d4a574]/50 text-sm mb-10 flex items-center gap-2"
        >
          <span>📍</span> {weddingInfo.venue}
        </motion.p>

        {/* Countdown */}
        <Countdown targetDate={weddingInfo.date} />

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUp}
          custom={8}
          className="flex flex-col sm:flex-row gap-4 mt-12"
        >
          <Link
            to="/wedding/rsvp"
            className="group relative px-8 py-4 overflow-hidden rounded-full"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#b8860b] to-[#d4a574] rounded-full transition-all group-hover:scale-105" />
            <span className="relative text-[#1a1a2e] font-semibold tracking-wide flex items-center gap-2">
              <span>RSVP Now</span>
              <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </span>
          </Link>
          <Link
            to="/wedding/gifts"
            className="group px-8 py-4 rounded-full border border-[#b8860b]/40 text-[#d4a574] font-medium tracking-wide hover:bg-[#b8860b]/10 transition-all flex items-center gap-2"
          >
            <span>View Gift List</span>
            <span className="text-sm">🎁</span>
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-[#b8860b]/30 flex items-start justify-center p-1">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-[#b8860b]/60"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </motion.section>

      {/* Our Story Section */}
      <motion.section
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="relative py-24 px-4 max-w-4xl mx-auto"
      >
        <motion.div variants={fadeUp} custom={0} className="text-center mb-16">
          <p className="text-[#d4a574]/50 text-xs uppercase tracking-[0.3em] mb-3">Our Story</p>
          <h2 className="text-3xl sm:text-4xl font-serif text-white/90 mb-6">How It All Began</h2>
          <div className="w-16 h-px bg-[#b8860b]/40 mx-auto mb-8" />
          <p className="text-[#d4a574]/70 text-lg leading-relaxed max-w-2xl mx-auto">
            {weddingInfo.story}
          </p>
        </motion.div>
      </motion.section>

      {/* Day Timeline Section */}
      <motion.section
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="relative py-24 px-4 max-w-4xl mx-auto"
      >
        <motion.div variants={fadeUp} custom={0} className="text-center mb-16">
          <p className="text-[#d4a574]/50 text-xs uppercase tracking-[0.3em] mb-3">The Schedule</p>
          <h2 className="text-3xl sm:text-4xl font-serif text-white/90 mb-6">Our Wedding Day</h2>
          <div className="w-16 h-px bg-[#b8860b]/40 mx-auto" />
        </motion.div>

        <div className="max-w-md mx-auto space-y-6">
          {timeline.map((event, i) => (
            <TimelineEvent key={event.title} {...event} index={i + 1} />
          ))}
        </div>
      </motion.section>

      {/* Venue & Details Section */}
      <motion.section
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="relative py-24 px-4 max-w-4xl mx-auto"
      >
        <motion.div variants={fadeUp} custom={0} className="text-center mb-16">
          <p className="text-[#d4a574]/50 text-xs uppercase tracking-[0.3em] mb-3">Details</p>
          <h2 className="text-3xl sm:text-4xl font-serif text-white/90 mb-6">Good to Know</h2>
          <div className="w-16 h-px bg-[#b8860b]/40 mx-auto" />
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {[
            { icon: "👔", title: "Dress Code", desc: weddingInfo.dressCode },
            { icon: "📸", title: "Share Your Photos", desc: `Use ${weddingInfo.hashtag}` },
            { icon: "🅿️", title: "Parking", desc: "Free parking available at the venue" },
            { icon: "🚌", title: "Shuttle Service", desc: "Complimentary shuttles from partner hotels" },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              custom={i + 1}
              className="p-6 rounded-2xl bg-white/[0.03] border border-[#b8860b]/10 hover:border-[#b8860b]/30 transition-colors"
            >
              <span className="text-2xl mb-3 block">{item.icon}</span>
              <h3 className="text-white/90 font-medium mb-1">{item.title}</h3>
              <p className="text-[#d4a574]/50 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Footer CTA */}
      <motion.section
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative py-24 px-4 text-center"
      >
        <motion.div variants={fadeUp} custom={0}>
          <p className="text-[#d4a574]/50 text-sm mb-4">We can&apos;t wait to celebrate with you</p>
          <Link
            to="/wedding/rsvp"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#b8860b] to-[#d4a574] text-[#1a1a2e] font-semibold tracking-wide hover:scale-105 transition-transform"
          >
            RSVP Now &rarr;
          </Link>
        </motion.div>

        <motion.p
          variants={fadeUp}
          custom={1}
          className="mt-16 text-[#d4a574]/30 text-xs"
        >
          Made with love for {weddingInfo.coupleName}
        </motion.p>
      </motion.section>
    </div>
  );
};

export default WeddingLanding;
