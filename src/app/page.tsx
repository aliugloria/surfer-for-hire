const instructors = [
  {
    name: "Kai 'Ryder' Summers",
    title: "Surf Instructor",
    level: "Advanced",
    cta: "More info",
    avatarLabel: "KR",
    palette: "from-[#cde8ea] via-[#e6dcc8] to-[#8eb3a4]",
    scene:
      "linear-gradient(180deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.04) 28%, rgba(18,42,47,0.14) 60%, rgba(8,22,28,0.7) 100%), radial-gradient(circle at 55% 34%, rgba(244,206,152,0.88) 0%, rgba(244,206,152,0.12) 22%, transparent 34%), linear-gradient(180deg, #d4ecef 0%, #efdec4 38%, #4d7673 64%, #0d2a2f 100%)",
  },
  {
    name: "Johnny",
    title: "Surf and Yoga Instructor",
    level: "Advanced",
    cta: "More info",
    avatarLabel: "JS",
    palette: "from-[#f7cb73] via-[#d8842d] to-[#63310f]",
    scene:
      "linear-gradient(180deg, rgba(255,240,211,0.18) 0%, rgba(255,215,154,0.1) 32%, rgba(89,41,13,0.08) 56%, rgba(78,35,11,0.62) 100%), radial-gradient(circle at 52% 30%, rgba(255,239,192,0.92) 0%, rgba(255,239,192,0.2) 18%, transparent 34%), linear-gradient(180deg, #f2bb56 0%, #e39531 42%, #9a551c 73%, #5f2e0e 100%)",
  },
  {
    name: "Olivia",
    title: "Island Expedition Guide",
    level: "Advanced",
    cta: "Profile",
    avatarLabel: "OB",
    palette: "from-[#7ea06d] via-[#3d5e47] to-[#d7d9cf]",
    scene:
      "linear-gradient(180deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.04) 36%, rgba(17,39,25,0.12) 64%, rgba(17,39,25,0.48) 100%), radial-gradient(circle at 68% 20%, rgba(238,244,247,0.82) 0%, rgba(238,244,247,0.2) 18%, transparent 32%), linear-gradient(180deg, #8eb17f 0%, #4b7658 44%, #294132 72%, #d8ddd2 100%)",
  },
] as const;

const navItems = ["Spots", "Rooms", "Events", "Rentals", "Locally", "Spa"];
const locations = ["Aloha Spot", "445B", "98 Beach", "Falla"];
const activities = ["Surfing", "Yoga", "Kite Surfing"];

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 text-[#6d675f]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  );
}

function Starburst() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      className="h-16 w-16 text-[#1e1e1e]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      {Array.from({ length: 16 }).map((_, index) => {
        const angle = (index * Math.PI) / 8;
        const x1 = 50 + Math.cos(angle) * 10;
        const y1 = 50 + Math.sin(angle) * 10;
        const x2 = 50 + Math.cos(angle) * 36;
        const y2 = 50 + Math.sin(angle) * 36;

        return <line key={angle} x1={x1} y1={y1} x2={x2} y2={y2} />;
      })}
      <circle cx="50" cy="50" r="8" />
    </svg>
  );
}

function InstructorCard({
  name,
  title,
  level,
  cta,
  avatarLabel,
  palette,
  scene,
}: (typeof instructors)[number]) {
  return (
    <article
      className={`group relative min-h-[250px] overflow-hidden rounded-[2rem] border border-white/50 bg-gradient-to-br ${palette} p-7 text-white shadow-[0_24px_70px_rgba(41,37,28,0.18)] transition duration-500 hover:-translate-y-1`}
    >
      <div
        className="absolute inset-0 opacity-95 transition duration-500 group-hover:scale-[1.02]"
        style={{ backgroundImage: scene }}
      />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
      <div className="relative flex h-full flex-col justify-between gap-8">
        <div className="flex items-start justify-between gap-4">
          <div className="max-w-[14rem]">
            <h2 className="font-[family:var(--font-display)] text-4xl leading-[0.95] tracking-[-0.04em] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.12)]">
              {name}
            </h2>
            <p className="mt-4 max-w-[11rem] text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-white/88">
              {title}
            </p>
          </div>
          <span className="rounded-full bg-black/34 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-white/92 backdrop-blur-sm">
            {level}
          </span>
        </div>

        <div className="relative flex items-end justify-between gap-4">
          <div className="flex h-24 w-24 items-center justify-center rounded-[2rem] border border-white/55 bg-white/82 text-xl font-semibold tracking-[0.08em] text-[#2b2a28] shadow-[0_18px_38px_rgba(0,0,0,0.18)] backdrop-blur-md">
            {avatarLabel}
          </div>

          <div className="flex items-center gap-2 rounded-full bg-[#1e2430] p-1.5 shadow-[0_12px_32px_rgba(4,8,16,0.35)]">
            <button className="rounded-full px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10">
              {cta}
            </button>
            <button
              aria-label={`Open ${name} profile`}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-black/26 text-xl text-white transition hover:bg-white/14"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(207,226,228,0.92),_transparent_28%),linear-gradient(180deg,_#9bb1ae_0%,_#c6c1b4_8%,_#9eafa9_22%,_#6f918c_54%,_#90a8a2_100%)] px-4 py-5 text-[#1f1e1b] md:px-6 lg:px-8">
      <section className="mx-auto grid min-h-[calc(100vh-2.5rem)] w-full max-w-[1500px] overflow-hidden rounded-[2.5rem] border border-white/45 bg-[#f4eee5]/93 shadow-[0_40px_120px_rgba(40,34,25,0.2)] backdrop-blur-xl lg:grid-cols-[440px_minmax(0,1fr)]">
        <div className="border-b border-[#dbd1c3] p-4 md:p-5 lg:border-r lg:border-b-0">
          <div className="flex h-full flex-col gap-4">
            {instructors.map((instructor) => (
              <InstructorCard key={instructor.name} {...instructor} />
            ))}
          </div>
        </div>

        <div className="relative flex flex-col overflow-hidden">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(180deg,rgba(244,238,229,0)_0%,rgba(237,228,214,0.9)_100%)]" />

          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 px-8 pt-8 text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#5f5b54] sm:justify-end sm:px-12 lg:px-16">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className="transition hover:text-[#1f1e1b]"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="relative flex flex-1 flex-col items-center px-8 pb-10 pt-12 text-center sm:px-12 lg:px-16 lg:pt-18">
            <div className="w-full max-w-[720px]">
              <p className="font-[family:var(--font-display)] text-[5rem] leading-none tracking-[-0.06em] text-[#1a1917] sm:text-[7rem] lg:text-[9rem]">
                Aloha
              </p>

              <div className="mx-auto mt-8 max-w-[33rem]">
                <p className="text-balance text-2xl leading-tight tracking-[-0.03em] text-[#2b2924] sm:text-[2rem]">
                  Search for your Instructor
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-[0.98rem] text-[#716b62]">
                  {locations.map((location, index) => (
                    <div key={location} className="flex items-center gap-3">
                      <span>{location}</span>
                      {index < locations.length - 1 ? (
                        <span className="h-px w-7 bg-[#d9d0c4]" />
                      ) : null}
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  {activities.map((activity, index) => (
                    <button
                      key={activity}
                      className={`rounded-full border px-4 py-2 text-[0.74rem] font-semibold uppercase tracking-[0.2em] transition ${
                        index === 0
                          ? "border-[#151515] bg-[#1a1a1a] text-white"
                          : "border-[#a5a099] bg-transparent text-[#3d3a35] hover:border-[#5d5851]"
                      }`}
                    >
                      {activity}
                    </button>
                  ))}
                </div>

                <form className="mt-12 text-left">
                  <label
                    htmlFor="instructor-search"
                    className="flex items-center gap-3 border-b border-[#8d877d] pb-4"
                  >
                    <SearchIcon />
                    <input
                      id="instructor-search"
                      type="search"
                      placeholder="Search Instructor"
                      className="w-full bg-transparent text-base text-[#2c2925] outline-none placeholder:text-[#938d84]"
                    />
                  </label>
                </form>
              </div>
            </div>

            <div className="mt-auto flex flex-col items-center pt-20 text-center">
              <Starburst />
              <p className="mt-5 max-w-[20rem] text-sm leading-6 text-[#4f4a44]">
                VIP clients are served by our concierge.
                <br />
                We are at your service.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
