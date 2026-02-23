import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { defaultGifts } from "../../data/weddingData";

const CATEGORIES = ["All", "Kitchen", "Home", "Experience", "Tech", "Memory"];

const TearOffTab = ({ index, claimed, onClaim, giftName, totalTabs }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isTearing, setIsTearing] = useState(false);

  const handleClaim = () => {
    if (claimed) return;
    setIsTearing(true);
    setTimeout(() => {
      onClaim();
      setIsTearing(false);
    }, 600);
  };

  // Perforation dashes between tab and card body
  const tabWidth = Math.min(100 / totalTabs, 48);

  return (
    <div
      className="relative flex flex-col items-center"
      style={{ width: `${tabWidth}%`, minWidth: "36px", maxWidth: "64px" }}
    >
      {/* Perforation line (dashed) */}
      <div className="w-full border-t border-dashed border-[#b8860b]/30 mb-0" />

      {/* The tab itself */}
      <motion.button
        onClick={handleClaim}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        disabled={claimed}
        animate={
          isTearing
            ? {
                y: 60,
                rotate: 15 + Math.random() * 20,
                opacity: 0,
                scale: 0.8,
              }
            : claimed
            ? { opacity: 0.3, scale: 0.95 }
            : isHovered
            ? { y: 3, scale: 1.05 }
            : { y: 0, scale: 1 }
        }
        transition={
          isTearing
            ? { duration: 0.6, ease: "easeIn" }
            : { type: "spring", stiffness: 300, damping: 20 }
        }
        className={`relative w-full aspect-[3/4] rounded-b-lg flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors ${
          claimed
            ? "bg-[#1a1a2e]/50 border border-dashed border-white/5"
            : "bg-gradient-to-b from-[#f5e6d3]/90 to-[#e8d5c0]/90 border border-[#d4a574]/20 hover:from-[#f5e6d3] hover:to-[#e8d5c0] shadow-sm hover:shadow-md"
        }`}
        style={{ transformOrigin: "top center" }}
        title={claimed ? "Already claimed" : `Claim tab ${index + 1} for ${giftName}`}
      >
        {claimed ? (
          <span className="text-white/20 text-[10px]">✓</span>
        ) : (
          <>
            <span className="text-[#8B7355] text-[9px] font-bold">TAB</span>
            <span className="text-[#8B7355] text-[8px]">{index + 1}</span>
          </>
        )}

        {/* Jagged tear effect at the top when torn */}
        {claimed && (
          <div className="absolute -top-px left-0 right-0 h-1 overflow-hidden">
            <svg viewBox="0 0 100 4" className="w-full" preserveAspectRatio="none">
              <path
                d="M0,2 L5,0 L10,3 L15,1 L20,2 L25,0 L30,3 L35,1 L40,2 L45,0 L50,3 L55,1 L60,2 L65,0 L70,3 L75,1 L80,2 L85,0 L90,3 L95,1 L100,2"
                fill="none"
                stroke="rgba(184,134,11,0.15)"
                strokeWidth="1"
              />
            </svg>
          </div>
        )}
      </motion.button>
    </div>
  );
};

const GiftCard = ({ gift, onClaimTab }) => {
  const availableTabs = gift.totalTabs - gift.claimedTabs.length;
  const isFullyClaimed = availableTabs === 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ type: "spring", stiffness: 200, damping: 25 }}
      className="group relative"
    >
      {/* Push pin */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
        <div className="w-6 h-6 rounded-full bg-gradient-to-b from-[#c9302c] to-[#a02622] border-2 border-[#8B1A17] shadow-lg flex items-center justify-center">
          <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
        </div>
        <div className="w-0.5 h-2 bg-[#666] mx-auto -mt-0.5" />
      </div>

      {/* Card body */}
      <div
        className={`relative mt-2 rounded-xl overflow-hidden transition-all duration-500 ${
          isFullyClaimed
            ? "opacity-60 grayscale-[30%]"
            : "hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(184,134,11,0.15)]"
        }`}
        style={{
          background: "linear-gradient(135deg, #faf8f5 0%, #f5e6d3 100%)",
          transform: `rotate(${(Math.random() - 0.5) * 2}deg)`,
        }}
      >
        {/* Fully claimed ribbon */}
        {isFullyClaimed && (
          <div className="absolute top-3 -right-8 bg-[#2d4a3e] text-white text-[10px] font-bold py-1 px-8 rotate-45 shadow-md z-10">
            CLAIMED
          </div>
        )}

        {/* Card content */}
        <div className="p-5 pb-3">
          {/* Category badge */}
          <div className="flex items-center justify-between mb-3">
            <span className="px-2.5 py-0.5 rounded-full bg-[#b8860b]/10 text-[#8B7355] text-[10px] font-medium uppercase tracking-wider">
              {gift.category}
            </span>
            <span className="text-[#b8860b]/60 text-xs font-medium">
              {gift.priceHint}
            </span>
          </div>

          {/* Gift icon */}
          <div className="text-4xl mb-3 text-center">{gift.image}</div>

          {/* Gift name & description */}
          <h3 className="text-[#2a2520] font-semibold text-sm text-center mb-1">
            {gift.name}
          </h3>
          <p className="text-[#8B7355]/70 text-xs text-center leading-relaxed mb-3">
            {gift.description}
          </p>

          {/* Availability indicator */}
          <div className="flex items-center justify-center gap-1.5 mb-3">
            <div className={`w-2 h-2 rounded-full ${isFullyClaimed ? "bg-red-400/60" : "bg-emerald-400"}`} />
            <span className={`text-[10px] font-medium ${isFullyClaimed ? "text-red-400/60" : "text-emerald-600"}`}>
              {isFullyClaimed
                ? "All claimed!"
                : `${availableTabs} of ${gift.totalTabs} tab${gift.totalTabs > 1 ? "s" : ""} available`}
            </span>
          </div>

          {/* Progress bar for multi-tab gifts */}
          {gift.totalTabs > 1 && (
            <div className="h-1 rounded-full bg-[#b8860b]/10 mb-3 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#b8860b] to-[#d4a574]"
                initial={{ width: 0 }}
                animate={{ width: `${(gift.claimedTabs.length / gift.totalTabs) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          )}
        </div>

        {/* Tear-off tabs section */}
        <div className="px-4 pb-4">
          {/* Perforation line across full width */}
          <div className="border-t-2 border-dashed border-[#b8860b]/20 mb-2" />

          {/* Tabs row */}
          <div className="flex justify-center gap-1">
            {Array.from({ length: gift.totalTabs }).map((_, i) => (
              <TearOffTab
                key={i}
                index={i}
                claimed={gift.claimedTabs.includes(i)}
                onClaim={() => onClaimTab(gift.id, i)}
                giftName={gift.name}
                totalTabs={gift.totalTabs}
              />
            ))}
          </div>

          {!isFullyClaimed && (
            <p className="text-center text-[#8B7355]/40 text-[9px] mt-2 italic">
              Tear off a tab to claim this gift
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const ClaimModal = ({ gift, tabIndex, onConfirm, onCancel }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
    onClick={onCancel}
  >
    <motion.div
      initial={{ scale: 0.9, y: 20 }}
      animate={{ scale: 1, y: 0 }}
      exit={{ scale: 0.9, y: 20 }}
      onClick={(e) => e.stopPropagation()}
      className="bg-[#1a1a2e] border border-[#b8860b]/20 rounded-2xl p-6 max-w-sm w-full shadow-2xl"
    >
      <div className="text-center">
        <span className="text-4xl mb-4 block">{gift.image}</span>
        <h3 className="text-white/90 font-semibold text-lg mb-2">Claim This Gift?</h3>
        <p className="text-[#d4a574]/60 text-sm mb-1">{gift.name}</p>
        {gift.totalTabs > 1 && (
          <p className="text-[#d4a574]/40 text-xs mb-4">
            Tab {tabIndex + 1} of {gift.totalTabs} &middot; {gift.priceHint}
          </p>
        )}
        <p className="text-[#d4a574]/50 text-xs mb-6">
          This will reserve this gift (or portion) for you. Other guests will see it as claimed.
        </p>

        <div>
          <label className="block text-[#d4a574]/70 text-xs mb-2 text-left">Your name</label>
          <input
            type="text"
            placeholder="Your name"
            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-white/20 focus:border-[#b8860b]/60 focus:outline-none mb-4"
            id="claim-name-input"
            autoFocus
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2.5 rounded-xl border border-white/10 text-[#d4a574]/60 text-sm hover:bg-white/5 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              const name = document.getElementById("claim-name-input")?.value || "Anonymous";
              onConfirm(name);
            }}
            className="flex-1 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#b8860b] to-[#d4a574] text-[#1a1a2e] text-sm font-semibold hover:scale-105 transition-transform"
          >
            Claim Tab
          </button>
        </div>
      </div>
    </motion.div>
  </motion.div>
);

const GiftList = () => {
  const [gifts, setGifts] = useState(defaultGifts);
  const [activeCategory, setActiveCategory] = useState("All");
  const [claimModal, setClaimModal] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const filteredGifts =
    activeCategory === "All"
      ? gifts
      : gifts.filter((g) => g.category === activeCategory);

  const handleClaimTab = useCallback((giftId, tabIndex) => {
    const gift = gifts.find((g) => g.id === giftId);
    if (gift && !gift.claimedTabs.includes(tabIndex)) {
      setClaimModal({ gift, tabIndex });
    }
  }, [gifts]);

  const confirmClaim = (claimerName) => {
    if (!claimModal) return;
    setGifts((prev) =>
      prev.map((g) =>
        g.id === claimModal.gift.id
          ? { ...g, claimedTabs: [...g.claimedTabs, claimModal.tabIndex] }
          : g
      )
    );
    setClaimModal(null);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 2000);
  };

  const totalGifts = gifts.length;
  const totalTabs = gifts.reduce((sum, g) => sum + g.totalTabs, 0);
  const claimedTabs = gifts.reduce((sum, g) => sum + g.claimedTabs.length, 0);

  return (
    <div className="min-h-screen bg-[#0a0a1a] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#b8860b]/5 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-[#2d4a3e]/8 rounded-full blur-[100px]" />
      </div>

      {/* Confetti burst */}
      <AnimatePresence>
        {showConfetti && (
          <div className="fixed inset-0 pointer-events-none z-40">
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  x: "50vw",
                  y: "50vh",
                  scale: 0,
                }}
                animate={{
                  x: `${Math.random() * 100}vw`,
                  y: `${Math.random() * 100}vh`,
                  scale: [0, 1, 0],
                  rotate: Math.random() * 720,
                }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute w-3 h-3 rounded-sm"
                style={{
                  background: ["#b8860b", "#d4a574", "#2d4a3e", "#f5e6d3", "#7ec8a0"][
                    Math.floor(Math.random() * 5)
                  ],
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="relative max-w-6xl mx-auto px-4 pt-24 pb-16">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[#d4a574]/50 text-xs uppercase tracking-[0.3em] mb-2">
            Sarah & Daniel&apos;s
          </p>
          <h1 className="text-3xl sm:text-5xl font-serif text-white/90 mb-3">Gift Registry</h1>
          <p className="text-[#d4a574]/50 text-sm max-w-lg mx-auto mb-6">
            Like old-school bulletin board flyers, each gift has tear-off tabs.
            Claim a tab to reserve a gift. Some gifts can be split between guests!
          </p>

          {/* Stats */}
          <div className="flex justify-center gap-6 mb-8">
            <div className="text-center">
              <p className="text-2xl font-light text-white/90">{totalGifts}</p>
              <p className="text-[#d4a574]/40 text-xs">Gifts</p>
            </div>
            <div className="w-px bg-white/10" />
            <div className="text-center">
              <p className="text-2xl font-light text-white/90">{totalTabs - claimedTabs}</p>
              <p className="text-[#d4a574]/40 text-xs">Available</p>
            </div>
            <div className="w-px bg-white/10" />
            <div className="text-center">
              <p className="text-2xl font-light text-[#b8860b]">{claimedTabs}</p>
              <p className="text-[#d4a574]/40 text-xs">Claimed</p>
            </div>
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-[#b8860b] text-[#1a1a2e]"
                    : "bg-white/5 text-[#d4a574]/50 hover:text-[#d4a574] hover:bg-white/10 border border-white/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Bulletin board */}
        <div className="relative">
          {/* Cork board texture effect */}
          <div
            className="absolute inset-0 -m-6 rounded-3xl opacity-[0.03]"
            style={{
              backgroundImage: `radial-gradient(circle at 20% 50%, #b8860b 1px, transparent 1px),
                                radial-gradient(circle at 80% 20%, #b8860b 1px, transparent 1px),
                                radial-gradient(circle at 40% 80%, #b8860b 1px, transparent 1px)`,
              backgroundSize: "60px 60px, 80px 80px, 40px 40px",
            }}
          />

          {/* Gift grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredGifts.map((gift) => (
                <GiftCard
                  key={gift.id}
                  gift={gift}
                  onClaimTab={handleClaimTab}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredGifts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-[#d4a574]/40">No gifts in this category yet.</p>
            </div>
          )}
        </div>

        {/* How it works */}
        <div className="mt-20 text-center">
          <h3 className="text-white/70 font-medium mb-6">How It Works</h3>
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { step: "1", icon: "👀", title: "Browse", desc: "Find a gift you'd like to give" },
              { step: "2", icon: "✂️", title: "Tear a Tab", desc: "Click a tab to claim it for yourself" },
              { step: "3", icon: "🎁", title: "Gift It", desc: "Purchase the gift and bring it along!" },
            ].map((item) => (
              <div key={item.step} className="p-4">
                <span className="text-2xl mb-2 block">{item.icon}</span>
                <h4 className="text-[#d4a574] font-medium text-sm mb-1">{item.title}</h4>
                <p className="text-[#d4a574]/40 text-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Claim modal */}
      <AnimatePresence>
        {claimModal && (
          <ClaimModal
            gift={claimModal.gift}
            tabIndex={claimModal.tabIndex}
            onConfirm={confirmClaim}
            onCancel={() => setClaimModal(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default GiftList;
