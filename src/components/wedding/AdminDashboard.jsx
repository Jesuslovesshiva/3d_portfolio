import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { demoGuests, menuOptions, shuttleRoutes, hotelOptions, weddingInfo } from "../../data/weddingData";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const StatCard = ({ label, value, subtext, icon, color = "#b8860b" }) => (
  <motion.div
    variants={fadeUp}
    className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-[rgba(184,134,11,0.2)] transition-colors"
  >
    <div className="flex items-start justify-between mb-3">
      <span className="text-2xl">{icon}</span>
      <span className="text-3xl font-light" style={{ color }}>{value}</span>
    </div>
    <p className="text-white/70 text-sm font-medium">{label}</p>
    {subtext && <p className="text-[#d4a574]/40 text-xs mt-1">{subtext}</p>}
  </motion.div>
);

const GuestRow = ({ guest, index }) => {
  const [expanded, setExpanded] = useState(false);
  const statusColors = {
    attending: { bg: "bg-emerald-500/10", text: "text-emerald-400", dot: "bg-emerald-400" },
    declined: { bg: "bg-red-400/10", text: "text-red-400", dot: "bg-red-400" },
    pending: { bg: "bg-yellow-400/10", text: "text-yellow-400", dot: "bg-yellow-400" },
  };
  const s = statusColors[guest.rsvp] || statusColors.pending;

  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      className="border-b border-white/[0.04] last:border-0"
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-4 py-3 px-4 hover:bg-white/[0.02] transition-colors text-left"
      >
        <div className={`w-2 h-2 rounded-full flex-shrink-0 ${s.dot}`} />
        <div className="flex-1 min-w-0">
          <p className="text-white/80 text-sm font-medium truncate">{guest.name}</p>
          <p className="text-[#d4a574]/30 text-xs truncate">{guest.email}</p>
        </div>
        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium ${s.bg} ${s.text}`}>
          {guest.rsvp}
        </span>
        {guest.partySize > 0 && (
          <span className="text-[#d4a574]/40 text-xs flex-shrink-0">
            {guest.partySize} guest{guest.partySize > 1 ? "s" : ""}
            {guest.children > 0 && ` + ${guest.children} kid${guest.children > 1 ? "s" : ""}`}
          </span>
        )}
        <motion.span
          animate={{ rotate: expanded ? 180 : 0 }}
          className="text-[#d4a574]/30 text-xs flex-shrink-0"
        >
          ▼
        </motion.span>
      </button>

      {expanded && guest.rsvp === "attending" && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="px-4 pb-4 pl-10"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
            {guest.menuChoices.starter && (
              <div className="p-2 rounded-lg bg-white/[0.02]">
                <p className="text-[#d4a574]/40">Menu</p>
                <p className="text-white/60 mt-0.5">
                  {menuOptions.starters.find((s) => s.id === guest.menuChoices.starter)?.name}
                </p>
                <p className="text-white/60">
                  {menuOptions.mains.find((m) => m.id === guest.menuChoices.main)?.name}
                </p>
                <p className="text-white/60">
                  {menuOptions.desserts.find((d) => d.id === guest.menuChoices.dessert)?.name}
                </p>
              </div>
            )}
            {guest.shuttle && (
              <div className="p-2 rounded-lg bg-white/[0.02]">
                <p className="text-[#d4a574]/40">Shuttle</p>
                <p className="text-white/60 mt-0.5">
                  {shuttleRoutes.find((r) => r.id === guest.shuttle)?.name}
                </p>
                <p className="text-white/60">
                  Return: {guest.shuttleReturn ? "Yes" : "No"}
                </p>
              </div>
            )}
            {guest.hotel && (
              <div className="p-2 rounded-lg bg-white/[0.02]">
                <p className="text-[#d4a574]/40">Hotel</p>
                <p className="text-white/60 mt-0.5">
                  {hotelOptions.find((h) => h.id === guest.hotel)?.name}
                </p>
                <p className="text-white/60">
                  {guest.hotelNights.length} night{guest.hotelNights.length > 1 ? "s" : ""}
                </p>
              </div>
            )}
            {guest.dietaryNotes && (
              <div className="p-2 rounded-lg bg-white/[0.02]">
                <p className="text-[#d4a574]/40">Dietary</p>
                <p className="text-white/60 mt-0.5">{guest.dietaryNotes}</p>
              </div>
            )}
            {guest.songWish && (
              <div className="p-2 rounded-lg bg-white/[0.02]">
                <p className="text-[#d4a574]/40">Song Wish</p>
                <p className="text-white/60 mt-0.5">{guest.songWish}</p>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const guests = demoGuests;

  const stats = useMemo(() => {
    const attending = guests.filter((g) => g.rsvp === "attending");
    const totalPeople = attending.reduce((sum, g) => sum + g.partySize, 0);
    const totalChildren = attending.reduce((sum, g) => sum + g.children, 0);
    const shuttleNeeded = attending.filter((g) => g.shuttle).length;
    const hotelNeeded = attending.filter((g) => g.hotel).length;
    const pending = guests.filter((g) => g.rsvp === "pending").length;
    const declined = guests.filter((g) => g.rsvp === "declined").length;

    // Menu breakdown
    const menuBreakdown = { starters: {}, mains: {}, desserts: {} };
    attending.forEach((g) => {
      if (g.menuChoices.starter) {
        const name = menuOptions.starters.find((s) => s.id === g.menuChoices.starter)?.name || "?";
        menuBreakdown.starters[name] = (menuBreakdown.starters[name] || 0) + 1;
      }
      if (g.menuChoices.main) {
        const name = menuOptions.mains.find((m) => m.id === g.menuChoices.main)?.name || "?";
        menuBreakdown.mains[name] = (menuBreakdown.mains[name] || 0) + 1;
      }
      if (g.menuChoices.dessert) {
        const name = menuOptions.desserts.find((d) => d.id === g.menuChoices.dessert)?.name || "?";
        menuBreakdown.desserts[name] = (menuBreakdown.desserts[name] || 0) + 1;
      }
    });

    // Shuttle breakdown
    const shuttleBreakdown = {};
    attending.forEach((g) => {
      if (g.shuttle) {
        const route = shuttleRoutes.find((r) => r.id === g.shuttle)?.name || "?";
        shuttleBreakdown[route] = (shuttleBreakdown[route] || 0) + g.partySize;
      }
    });

    // Song wishes
    const songs = attending.filter((g) => g.songWish).map((g) => ({
      song: g.songWish,
      from: g.name,
    }));

    return {
      totalGuests: guests.length,
      attending: attending.length,
      totalPeople,
      totalChildren,
      shuttleNeeded,
      hotelNeeded,
      pending,
      declined,
      menuBreakdown,
      shuttleBreakdown,
      songs,
    };
  }, [guests]);

  const tabs = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "guests", label: "Guest List", icon: "👥" },
    { id: "menu", label: "Menu Stats", icon: "🍽" },
    { id: "logistics", label: "Logistics", icon: "🚌" },
    { id: "playlist", label: "Playlist", icon: "🎵" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a1a] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-[#b8860b]/5 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-[#2d4a3e]/8 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 pt-24 pb-16">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-[#d4a574]/50 text-xs uppercase tracking-[0.3em] mb-2">
            {weddingInfo.coupleName}
          </p>
          <h1 className="text-3xl sm:text-4xl font-serif text-white/90 mb-2">Dashboard</h1>
          <p className="text-[#d4a574]/40 text-sm">
            Real-time overview of all guest responses
          </p>
        </div>

        {/* Tab navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-[#b8860b] text-[#1a1a2e]"
                  : "bg-white/5 text-[#d4a574]/50 hover:text-[#d4a574] hover:bg-white/10 border border-white/5"
              }`}
            >
              <span className="mr-1.5">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview tab */}
        {activeTab === "overview" && (
          <motion.div initial="hidden" animate="show" className="space-y-8">
            {/* Quick stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <StatCard icon="✅" label="Attending" value={stats.attending} subtext={`${stats.totalPeople} people total`} color="#7ec8a0" />
              <StatCard icon="⏳" label="Pending" value={stats.pending} subtext="Haven't responded" color="#eab308" />
              <StatCard icon="❌" label="Declined" value={stats.declined} color="#f87171" />
              <StatCard icon="👶" label="Children" value={stats.totalChildren} subtext="Need kids menu" color="#d4a574" />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <StatCard icon="🚌" label="Need Shuttle" value={stats.shuttleNeeded} subtext="Guests requesting transport" />
              <StatCard icon="🏨" label="Need Hotel" value={stats.hotelNeeded} subtext="Guests booking rooms" />
            </div>

            {/* RSVP progress bar */}
            <motion.div variants={fadeUp} className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              <h3 className="text-white/70 text-sm font-medium mb-4">Response Progress</h3>
              <div className="h-4 rounded-full bg-white/[0.05] overflow-hidden flex">
                <div
                  className="h-full bg-emerald-500/60 transition-all duration-1000"
                  style={{ width: `${(stats.attending / stats.totalGuests) * 100}%` }}
                />
                <div
                  className="h-full bg-red-400/60 transition-all duration-1000"
                  style={{ width: `${(stats.declined / stats.totalGuests) * 100}%` }}
                />
                <div
                  className="h-full bg-yellow-400/40 transition-all duration-1000"
                  style={{ width: `${(stats.pending / stats.totalGuests) * 100}%` }}
                />
              </div>
              <div className="flex justify-between mt-2 text-[10px] text-[#d4a574]/40">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500/60" /> Attending ({stats.attending})
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-red-400/60" /> Declined ({stats.declined})
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-yellow-400/40" /> Pending ({stats.pending})
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Guest list tab */}
        {activeTab === "guests" && (
          <motion.div initial="hidden" animate="show">
            <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] overflow-hidden">
              <div className="px-4 py-3 border-b border-white/[0.06] flex items-center justify-between">
                <h3 className="text-white/70 text-sm font-medium">
                  All Guests ({guests.length})
                </h3>
                <span className="text-[#d4a574]/30 text-xs">Click to expand</span>
              </div>
              {guests.map((guest, i) => (
                <GuestRow key={guest.id} guest={guest} index={i} />
              ))}
            </div>
          </motion.div>
        )}

        {/* Menu stats tab */}
        {activeTab === "menu" && (
          <motion.div initial="hidden" animate="show" className="space-y-6">
            {[
              { title: "Starters", data: stats.menuBreakdown.starters },
              { title: "Main Courses", data: stats.menuBreakdown.mains },
              { title: "Desserts", data: stats.menuBreakdown.desserts },
            ].map((section) => (
              <motion.div
                key={section.title}
                variants={fadeUp}
                className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06]"
              >
                <h3 className="text-white/70 text-sm font-medium mb-4">{section.title}</h3>
                <div className="space-y-3">
                  {Object.entries(section.data).map(([name, count]) => {
                    const total = Object.values(section.data).reduce((s, c) => s + c, 0);
                    const pct = total > 0 ? (count / total) * 100 : 0;
                    return (
                      <div key={name}>
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-[#d4a574]/70">{name}</span>
                          <span className="text-[#d4a574]/40">{count} ({Math.round(pct)}%)</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/[0.05] overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${pct}%` }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="h-full rounded-full bg-gradient-to-r from-[#b8860b] to-[#d4a574]"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Logistics tab */}
        {activeTab === "logistics" && (
          <motion.div initial="hidden" animate="show" className="space-y-6">
            {/* Shuttle breakdown */}
            <motion.div variants={fadeUp} className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              <h3 className="text-white/70 text-sm font-medium mb-4">Shuttle Passengers</h3>
              {Object.entries(stats.shuttleBreakdown).length > 0 ? (
                <div className="space-y-3">
                  {Object.entries(stats.shuttleBreakdown).map(([route, count]) => (
                    <div key={route} className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0">
                      <span className="text-[#d4a574]/70 text-sm">{route}</span>
                      <span className="px-3 py-1 rounded-full bg-[#b8860b]/10 text-[#b8860b] text-xs font-medium">
                        {count} people
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[#d4a574]/30 text-sm">No shuttle bookings yet</p>
              )}
            </motion.div>

            {/* Hotel breakdown */}
            <motion.div variants={fadeUp} className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              <h3 className="text-white/70 text-sm font-medium mb-4">Hotel Reservations</h3>
              <div className="space-y-3">
                {hotelOptions.map((hotel) => {
                  const guestsAtHotel = guests.filter(
                    (g) => g.hotel === hotel.id && g.rsvp === "attending"
                  );
                  return (
                    <div key={hotel.id} className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0">
                      <div>
                        <span className="text-[#d4a574]/70 text-sm">{hotel.name}</span>
                        <span className="text-[#d4a574]/30 text-xs ml-2">
                          {"★".repeat(hotel.stars)}
                        </span>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#2d4a3e]/20 text-[#7ec8a0] text-xs font-medium">
                        {guestsAtHotel.length} booking{guestsAtHotel.length !== 1 ? "s" : ""}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Playlist tab */}
        {activeTab === "playlist" && (
          <motion.div initial="hidden" animate="show">
            <motion.div variants={fadeUp} className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              <h3 className="text-white/70 text-sm font-medium mb-4">
                Song Wishes ({stats.songs.length})
              </h3>
              {stats.songs.length > 0 ? (
                <div className="space-y-3">
                  {stats.songs.map((item, i) => (
                    <motion.div
                      key={i}
                      variants={fadeUp}
                      custom={i}
                      className="flex items-center gap-4 py-3 border-b border-white/[0.04] last:border-0"
                    >
                      <div className="w-8 h-8 rounded-full bg-[#b8860b]/10 flex items-center justify-center text-xs text-[#b8860b]">
                        {i + 1}
                      </div>
                      <div className="flex-1">
                        <p className="text-white/70 text-sm">{item.song}</p>
                        <p className="text-[#d4a574]/30 text-xs">requested by {item.from}</p>
                      </div>
                      <span className="text-lg">🎵</span>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <p className="text-[#d4a574]/30 text-sm">No song wishes yet</p>
              )}
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
