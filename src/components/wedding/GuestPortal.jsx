import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { menuOptions, shuttleRoutes, hotelOptions, weddingInfo } from "../../data/weddingData";

const STEPS = [
  { id: "rsvp", label: "RSVP", icon: "✉" },
  { id: "menu", label: "Menu", icon: "🍽" },
  { id: "shuttle", label: "Shuttle", icon: "🚌" },
  { id: "hotel", label: "Hotel", icon: "🏨" },
  { id: "songs", label: "Songs", icon: "🎵" },
  { id: "done", label: "Done", icon: "✓" },
];

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir < 0 ? 300 : -300, opacity: 0 }),
};

const RadioCard = ({ selected, onSelect, children, className = "" }) => (
  <button
    type="button"
    onClick={onSelect}
    className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
      selected
        ? "border-[#b8860b] bg-[#b8860b]/10 shadow-[0_0_20px_rgba(184,134,11,0.1)]"
        : "border-white/10 bg-white/[0.02] hover:border-[#b8860b]/40 hover:bg-white/[0.04]"
    } ${className}`}
  >
    <div className="flex items-start gap-3">
      <div className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
        selected ? "border-[#b8860b] bg-[#b8860b]" : "border-white/30"
      }`}>
        {selected && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-2 h-2 rounded-full bg-white"
          />
        )}
      </div>
      <div className="flex-1">{children}</div>
    </div>
  </button>
);

// Step 1: RSVP
const RsvpStep = ({ form, setForm }) => (
  <div className="space-y-6">
    <div>
      <label className="block text-[#d4a574]/70 text-sm mb-2">Your Name(s)</label>
      <input
        type="text"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        placeholder="Max & Lisa Müller"
        className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/20 focus:border-[#b8860b]/60 focus:outline-none focus:ring-1 focus:ring-[#b8860b]/30 transition-colors"
      />
    </div>

    <div>
      <label className="block text-[#d4a574]/70 text-sm mb-3">Will you be joining us?</label>
      <div className="grid grid-cols-2 gap-3">
        <RadioCard selected={form.rsvp === "attending"} onSelect={() => setForm({ ...form, rsvp: "attending" })}>
          <span className="text-white font-medium">Joyfully Accept</span>
          <p className="text-[#d4a574]/40 text-xs mt-1">We&apos;ll be there!</p>
        </RadioCard>
        <RadioCard selected={form.rsvp === "declined"} onSelect={() => setForm({ ...form, rsvp: "declined" })}>
          <span className="text-white font-medium">Regretfully Decline</span>
          <p className="text-[#d4a574]/40 text-xs mt-1">Can&apos;t make it</p>
        </RadioCard>
      </div>
    </div>

    {form.rsvp === "attending" && (
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: "auto" }}
        className="space-y-4"
      >
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[#d4a574]/70 text-sm mb-2">Number of Adults</label>
            <select
              value={form.partySize}
              onChange={(e) => setForm({ ...form, partySize: Number(e.target.value) })}
              className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white focus:border-[#b8860b]/60 focus:outline-none transition-colors"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n} className="bg-[#1a1a2e]">{n}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[#d4a574]/70 text-sm mb-2">Children</label>
            <select
              value={form.children}
              onChange={(e) => setForm({ ...form, children: Number(e.target.value) })}
              className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white focus:border-[#b8860b]/60 focus:outline-none transition-colors"
            >
              {[0, 1, 2, 3, 4].map((n) => (
                <option key={n} value={n} className="bg-[#1a1a2e]">{n}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-[#d4a574]/70 text-sm mb-2">
            Dietary restrictions or allergies
          </label>
          <textarea
            value={form.dietaryNotes}
            onChange={(e) => setForm({ ...form, dietaryNotes: e.target.value })}
            placeholder="Vegetarian, nut allergy, etc."
            rows={2}
            className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/20 focus:border-[#b8860b]/60 focus:outline-none focus:ring-1 focus:ring-[#b8860b]/30 transition-colors resize-none"
          />
        </div>
      </motion.div>
    )}
  </div>
);

// Step 2: Menu
const MenuStep = ({ form, setForm }) => {
  const updateMenu = (course, id) => {
    setForm({ ...form, menuChoices: { ...form.menuChoices, [course]: id } });
  };

  const renderCourse = (title, options, courseKey) => (
    <div>
      <h4 className="text-white/80 font-medium mb-3 flex items-center gap-2">
        <span className="w-6 h-px bg-[#b8860b]/40" />
        {title}
      </h4>
      <div className="space-y-2">
        {options.map((item) => (
          <RadioCard
            key={item.id}
            selected={form.menuChoices[courseKey] === item.id}
            onSelect={() => updateMenu(courseKey, item.id)}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-white font-medium text-sm">{item.name}</span>
                <p className="text-[#d4a574]/40 text-xs mt-0.5">{item.description}</p>
              </div>
              {item.dietary.length > 0 && (
                <div className="flex gap-1 flex-shrink-0 ml-2">
                  {item.dietary.map((d) => (
                    <span
                      key={d}
                      className="px-2 py-0.5 rounded-full bg-[#2d4a3e]/30 text-[#7ec8a0] text-[10px]"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </RadioCard>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <p className="text-[#d4a574]/50 text-sm">
        Choose one option per course. Dietary labels are shown for each dish.
      </p>
      {renderCourse("Starter", menuOptions.starters, "starter")}
      {renderCourse("Main Course", menuOptions.mains, "main")}
      {renderCourse("Dessert", menuOptions.desserts, "dessert")}
    </div>
  );
};

// Step 3: Shuttle
const ShuttleStep = ({ form, setForm }) => (
  <div className="space-y-6">
    <div>
      <label className="block text-[#d4a574]/70 text-sm mb-3">
        Do you need a shuttle to the venue?
      </label>
      <div className="space-y-2">
        <RadioCard
          selected={form.shuttle === null && form.noShuttle}
          onSelect={() => setForm({ ...form, shuttle: null, noShuttle: true })}
        >
          <span className="text-white font-medium text-sm">No, I&apos;ll arrange my own transport</span>
        </RadioCard>
        {shuttleRoutes.map((route) => (
          <RadioCard
            key={route.id}
            selected={form.shuttle === route.id}
            onSelect={() => setForm({ ...form, shuttle: route.id, noShuttle: false })}
          >
            <span className="text-white font-medium text-sm">{route.name}</span>
            <p className="text-[#d4a574]/40 text-xs mt-0.5">
              Departure: {route.departureTime}
            </p>
          </RadioCard>
        ))}
      </div>
    </div>

    {form.shuttle && (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <label className="block text-[#d4a574]/70 text-sm mb-3">
          Do you also need the return shuttle?
        </label>
        <div className="grid grid-cols-2 gap-3">
          <RadioCard
            selected={form.shuttleReturn === true}
            onSelect={() => setForm({ ...form, shuttleReturn: true })}
          >
            <span className="text-white font-medium text-sm">Yes, take me home</span>
            <p className="text-[#d4a574]/40 text-xs mt-0.5">
              ~{shuttleRoutes.find((r) => r.id === form.shuttle)?.returnTime}
            </p>
          </RadioCard>
          <RadioCard
            selected={form.shuttleReturn === false && form.shuttle}
            onSelect={() => setForm({ ...form, shuttleReturn: false })}
          >
            <span className="text-white font-medium text-sm">No, just one way</span>
          </RadioCard>
        </div>
      </motion.div>
    )}
  </div>
);

// Step 4: Hotel
const HotelStep = ({ form, setForm }) => (
  <div className="space-y-6">
    <p className="text-[#d4a574]/50 text-sm">
      We&apos;ve reserved room blocks at these partner hotels. Use the booking code for a special rate.
    </p>

    <div className="space-y-3">
      <RadioCard
        selected={form.hotel === null && form.noHotel}
        onSelect={() => setForm({ ...form, hotel: null, noHotel: true, hotelNights: [] })}
      >
        <span className="text-white font-medium text-sm">No hotel needed, thanks!</span>
      </RadioCard>
      {hotelOptions.map((hotel) => (
        <RadioCard
          key={hotel.id}
          selected={form.hotel === hotel.id}
          onSelect={() => setForm({ ...form, hotel: hotel.id, noHotel: false })}
        >
          <div>
            <div className="flex items-center gap-2">
              <span className="text-white font-medium text-sm">{hotel.name}</span>
              <span className="text-[#b8860b]/60 text-xs">
                {"★".repeat(hotel.stars)}
              </span>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-[#d4a574]/40 text-xs">
              <span>{hotel.pricePerNight}/night</span>
              <span>{hotel.distanceToVenue} from venue</span>
            </div>
            <p className="text-[#b8860b]/60 text-[10px] mt-1">
              Booking code: {hotel.bookingCode}
            </p>
          </div>
        </RadioCard>
      ))}
    </div>

    {form.hotel && (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <label className="block text-[#d4a574]/70 text-sm mb-3">Which nights?</label>
        <div className="flex flex-wrap gap-2">
          {["2026-09-11", "2026-09-12", "2026-09-13"].map((night) => {
            const isSelected = form.hotelNights.includes(night);
            const label = new Date(night).toLocaleDateString("en-US", {
              weekday: "short",
              month: "short",
              day: "numeric",
            });
            return (
              <button
                key={night}
                type="button"
                onClick={() => {
                  const nights = isSelected
                    ? form.hotelNights.filter((n) => n !== night)
                    : [...form.hotelNights, night];
                  setForm({ ...form, hotelNights: nights });
                }}
                className={`px-4 py-2 rounded-full text-sm transition-all ${
                  isSelected
                    ? "bg-[#b8860b] text-[#1a1a2e] font-medium"
                    : "bg-white/5 text-[#d4a574]/60 border border-white/10 hover:border-[#b8860b]/40"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </motion.div>
    )}
  </div>
);

// Step 5: Song Wishes
const SongsStep = ({ form, setForm }) => (
  <div className="space-y-6">
    <div className="text-center mb-8">
      <span className="text-4xl mb-3 block">🎶</span>
      <p className="text-[#d4a574]/70 text-sm">
        What song will get you on the dance floor? Help us build the perfect playlist!
      </p>
    </div>

    <div>
      <label className="block text-[#d4a574]/70 text-sm mb-2">Your song wish</label>
      <input
        type="text"
        value={form.songWish}
        onChange={(e) => setForm({ ...form, songWish: e.target.value })}
        placeholder="e.g., September - Earth Wind & Fire"
        className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/20 focus:border-[#b8860b]/60 focus:outline-none focus:ring-1 focus:ring-[#b8860b]/30 transition-colors"
      />
    </div>

    <div>
      <label className="block text-[#d4a574]/70 text-sm mb-2">
        Any message for the couple? (optional)
      </label>
      <textarea
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        placeholder="Wishing you both..."
        rows={3}
        className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-white/20 focus:border-[#b8860b]/60 focus:outline-none focus:ring-1 focus:ring-[#b8860b]/30 transition-colors resize-none"
      />
    </div>
  </div>
);

// Step 6: Done
const DoneStep = ({ form }) => (
  <div className="text-center py-8">
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", bounce: 0.5 }}
      className="w-20 h-20 rounded-full bg-[#2d4a3e]/30 border border-[#7ec8a0]/30 flex items-center justify-center mx-auto mb-6"
    >
      <span className="text-3xl">🎉</span>
    </motion.div>
    <h3 className="text-2xl font-serif text-white/90 mb-3">Thank You, {form.name || "Friend"}!</h3>
    <p className="text-[#d4a574]/60 mb-8 max-w-md mx-auto">
      {form.rsvp === "attending"
        ? "We're so excited to celebrate with you! Your responses have been saved. You can come back and update them anytime."
        : "We're sorry you can't make it, but we appreciate you letting us know. We'll miss you!"}
    </p>
    <div className="flex flex-col sm:flex-row gap-3 justify-center">
      <Link
        to="/wedding/gifts"
        className="px-6 py-3 rounded-full bg-gradient-to-r from-[#b8860b] to-[#d4a574] text-[#1a1a2e] font-semibold hover:scale-105 transition-transform"
      >
        View Gift List 🎁
      </Link>
      <Link
        to="/wedding"
        className="px-6 py-3 rounded-full border border-[#b8860b]/30 text-[#d4a574] hover:bg-[#b8860b]/10 transition-colors"
      >
        Back to Home
      </Link>
    </div>
  </div>
);

const GuestPortal = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [form, setForm] = useState({
    name: "",
    email: "",
    rsvp: "",
    partySize: 1,
    children: 0,
    dietaryNotes: "",
    menuChoices: { starter: "", main: "", dessert: "" },
    shuttle: null,
    noShuttle: false,
    shuttleReturn: false,
    hotel: null,
    noHotel: false,
    hotelNights: [],
    songWish: "",
    message: "",
  });

  const goNext = () => {
    // Skip menu/shuttle/hotel steps if declined
    let next = currentStep + 1;
    if (form.rsvp === "declined" && currentStep === 0) {
      next = STEPS.length - 1; // Jump to done
    }
    setDirection(1);
    setCurrentStep(Math.min(next, STEPS.length - 1));
  };

  const goBack = () => {
    setDirection(-1);
    setCurrentStep(Math.max(currentStep - 1, 0));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: return form.name.trim() && form.rsvp;
      case 1: return form.menuChoices.starter && form.menuChoices.main && form.menuChoices.dessert;
      case 2: return form.shuttle || form.noShuttle;
      case 3: return form.hotel || form.noHotel;
      case 4: return true; // Song is optional
      default: return false;
    }
  };

  const stepComponents = [
    <RsvpStep key="rsvp" form={form} setForm={setForm} />,
    <MenuStep key="menu" form={form} setForm={setForm} />,
    <ShuttleStep key="shuttle" form={form} setForm={setForm} />,
    <HotelStep key="hotel" form={form} setForm={setForm} />,
    <SongsStep key="songs" form={form} setForm={setForm} />,
    <DoneStep key="done" form={form} />,
  ];

  const isDone = currentStep === STEPS.length - 1;

  return (
    <div className="min-h-screen bg-[#0a0a1a] relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#b8860b]/5 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-[#2d4a3e]/8 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-2xl mx-auto px-4 pt-24 pb-16">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-[#d4a574]/50 text-xs uppercase tracking-[0.3em] mb-2">
            {weddingInfo.coupleName}
          </p>
          <h1 className="text-3xl sm:text-4xl font-serif text-white/90 mb-2">
            {isDone ? "All Set!" : "Guest Portal"}
          </h1>
          <p className="text-[#d4a574]/40 text-sm">
            {isDone ? "" : "Fill out each section at your own pace"}
          </p>
        </div>

        {/* Step indicator */}
        {!isDone && (
          <div className="flex items-center justify-center gap-2 mb-10">
            {STEPS.slice(0, -1).map((step, i) => (
              <div key={step.id} className="flex items-center gap-2">
                <button
                  onClick={() => {
                    if (i < currentStep) {
                      setDirection(-1);
                      setCurrentStep(i);
                    }
                  }}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs transition-all ${
                    i === currentStep
                      ? "bg-[#b8860b] text-[#1a1a2e] scale-110"
                      : i < currentStep
                      ? "bg-[#b8860b]/20 text-[#b8860b] cursor-pointer hover:bg-[#b8860b]/30"
                      : "bg-white/5 text-white/30"
                  }`}
                >
                  {i < currentStep ? "✓" : step.icon}
                </button>
                {i < STEPS.length - 2 && (
                  <div className={`w-8 h-px ${i < currentStep ? "bg-[#b8860b]/40" : "bg-white/10"}`} />
                )}
              </div>
            ))}
          </div>
        )}

        {/* Step content */}
        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentStep}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="bg-white/[0.02] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-6 sm:p-8"
            >
              {!isDone && (
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/[0.06]">
                  <span className="text-xl">{STEPS[currentStep].icon}</span>
                  <div>
                    <h2 className="text-white/90 font-medium">{STEPS[currentStep].label}</h2>
                    <p className="text-[#d4a574]/40 text-xs">
                      Step {currentStep + 1} of {STEPS.length - 1}
                    </p>
                  </div>
                </div>
              )}
              {stepComponents[currentStep]}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation buttons */}
        {!isDone && (
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={goBack}
              disabled={currentStep === 0}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                currentStep === 0
                  ? "opacity-0 pointer-events-none"
                  : "text-[#d4a574]/60 hover:text-[#d4a574] border border-white/10 hover:border-[#b8860b]/30"
              }`}
            >
              &larr; Back
            </button>
            <button
              onClick={goNext}
              disabled={!canProceed()}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                canProceed()
                  ? "bg-gradient-to-r from-[#b8860b] to-[#d4a574] text-[#1a1a2e] hover:scale-105"
                  : "bg-white/5 text-white/20 cursor-not-allowed"
              }`}
            >
              {currentStep === STEPS.length - 2 ? "Submit" : "Continue"} &rarr;
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default GuestPortal;
