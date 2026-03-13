export default function BrewhemianCaravanLandingPage() {
  const upcomingStops = [
    {
      day: "Friday",
      time: "4:00 PM – 10:00 PM",
      place: "Cebu IT Park Central Lawn",
      note: "Sunset tea service, coffee bar, and evening shisha lounge",
      next: true,
    },
    {
      day: "Saturday",
      time: "3:00 PM – 10:30 PM",
      place: "Fuente Osmeña Circle",
      note: "Picnic mats open all afternoon with live acoustic set at 7 PM",
    },
    {
      day: "Sunday",
      time: "8:00 AM – 2:00 PM",
      place: "Cebu Business Park Green Space",
      note: "Slow morning brews, herbal teas, and brunch pairings",
    },
    {
      day: "Wednesday",
      time: "5:00 PM – 10:00 PM",
      place: "Plaza Independencia",
      note: "Midweek moonlight hangout with signature chai and spiced coffee",
    },
  ];

  const events = [
    {
      title: "Sunset Sips & Smoke",
      date: "March 20",
      description:
        "A golden-hour gathering with house tea blends, shisha specials, and a mellow acoustic playlist under the trees.",
    },
    {
      title: "Boho Blanket Night",
      date: "March 23",
      description:
        "Bring your friends, claim a picnic mat, and enjoy coffee flights, tea samplers, and lantern-lit lounging.",
    },
    {
      title: "Open Park Poetry",
      date: "March 28",
      description:
        "An intimate evening of spoken word, soft lights, and comforting brews in the caravan lounge.",
    },
  ];

  const menuHighlights = [
    {
      name: "Rose Cardamom Latte",
      text: "Fragrant espresso with floral notes and warm spice.",
    },
    {
      name: "Mint Citrus Shisha",
      text: "A refreshing crowd favorite for slow park evenings.",
    },
    {
      name: "Nomad Chai",
      text: "Bold black tea simmered with spices for a rich, grounding finish.",
    },
    {
      name: "Honey Date Cold Brew",
      text: "Smooth, mellow, and slightly sweet with desert-night energy.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5efe4] text-[#3a2b21]">
      <section className="relative overflow-hidden border-b border-[#d8c7ad] bg-[radial-gradient(circle_at_top,#f8f3ea,transparent_55%),linear-gradient(135deg,#efe1c8_0%,#f5efe4_40%,#e5d3b5_100%)]">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute left-10 top-10 h-40 w-40 rounded-full bg-[#c4884d] blur-3xl" />
          <div className="absolute right-0 top-20 h-56 w-56 rounded-full bg-[#6c8b7d] blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-[#8f5f3d] blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:px-10 lg:py-24">
          <div className="flex flex-col justify-center">
            <p className="mb-4 inline-flex w-fit rounded-full border border-[#b99874] bg-white/50 px-4 py-1 text-sm tracking-[0.2em] text-[#7b5b3f] uppercase backdrop-blur">
              Parkside coffee • tea • shisha lounge
            </p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-tight md:text-6xl lg:text-7xl">
              The <span className="text-[#8f5f3d]">Brewhemian</span> Caravan
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5a4637] md:text-xl">
              A roaming bohemian café experience made for parks, picnic mats, slow pours,
              dreamy tea rituals, and laid-back evenings under the sky.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#schedule"
                className="rounded-2xl bg-[#3a2b21] px-6 py-3 text-base font-medium text-[#f8f3ea] shadow-lg shadow-black/10 transition hover:-translate-y-0.5"
              >
                View this week’s route
              </a>
              <a
                href="#events"
                className="rounded-2xl border border-[#8f5f3d] px-6 py-3 text-base font-medium text-[#8f5f3d] transition hover:bg-[#8f5f3d] hover:text-[#fff8f0]"
              >
                Explore special events
              </a>
            </div>

            <div className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-[#dbcbb4] bg-white/60 p-5 backdrop-blur-sm">
                <div className="text-2xl font-semibold">4x</div>
                <div className="mt-1 text-sm text-[#6b5748]">park stops every week</div>
              </div>
              <div className="rounded-3xl border border-[#dbcbb4] bg-white/60 p-5 backdrop-blur-sm">
                <div className="text-2xl font-semibold">Sunset</div>
                <div className="mt-1 text-sm text-[#6b5748]">sessions with shisha & tea</div>
              </div>
              <div className="rounded-3xl border border-[#dbcbb4] bg-white/60 p-5 backdrop-blur-sm">
                <div className="text-2xl font-semibold">Boho</div>
                <div className="mt-1 text-sm text-[#6b5748]">picnic mats and cozy lounge setup</div>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="absolute inset-8 rounded-[2rem] bg-white/30 blur-2xl" />
            <div className="relative w-full max-w-xl rounded-[2rem] border border-[#d4c0a3] bg-[#f8f2e8]/90 p-4 shadow-2xl shadow-[#7b5b3f]/10 backdrop-blur">
              <img
                src="sandbox:/mnt/data/a_logo_for_the_brewhemian_caravan_features_a_boh.png"
                alt="The Brewhemian Caravan logo"
                className="h-auto w-full rounded-[1.5rem] border border-[#dfcfb9] bg-[#ece5d9] object-contain p-4"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="schedule" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-[#8f5f3d]">Weekly route</p>
            <h2 className="mt-2 text-3xl font-semibold md:text-4xl">Catch the caravan this week</h2>
          </div>
          <p className="max-w-2xl text-[#5d4b3c]">
            Follow the next stop, save the schedule, and plan your next picnic coffee date.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {upcomingStops.map((stop) => (
            <div
              key={`${stop.day}-${stop.place}`}
              className={`rounded-[1.75rem] border p-6 shadow-sm transition hover:-translate-y-0.5 ${
                stop.next
                  ? "border-[#8f5f3d] bg-[#fff8ef] shadow-[#8f5f3d]/10"
                  : "border-[#dccab0] bg-[#fcf8f2]"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-[#8f5f3d]">{stop.day}</p>
                  <h3 className="mt-2 text-2xl font-semibold">{stop.place}</h3>
                </div>
                {stop.next ? (
                  <span className="rounded-full bg-[#3a2b21] px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-[#f8f3ea]">
                    Next stop
                  </span>
                ) : null}
              </div>
              <p className="mt-4 text-base font-medium text-[#4a382d]">{stop.time}</p>
              <p className="mt-3 text-[#655243]">{stop.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-[#decdb5] bg-[#efe4d2]">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-[#8f5f3d]">Why people stay awhile</p>
            <h2 className="mt-2 text-3xl font-semibold md:text-4xl">More than a food truck</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Layered picnic mats and floor seating for slow, social hangs",
              "Coffee, tea, and shisha served in a warm nomadic lounge atmosphere",
              "Seasonal park pop-ups with music, poetry, and intimate community nights",
              "A soft, photogenic brand experience built for sunsets and repeat visitors",
            ].map((item) => (
              <div key={item} className="rounded-[1.5rem] border border-[#d7c0a2] bg-[#f8f3ea] p-5 text-[#564536]">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="events" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.22em] text-[#8f5f3d]">Special events</p>
          <h2 className="mt-2 text-3xl font-semibold md:text-4xl">Moments worth showing up for</h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {events.map((event) => (
            <div key={event.title} className="rounded-[1.75rem] border border-[#dccab0] bg-[#fffaf3] p-6 shadow-sm">
              <p className="text-sm uppercase tracking-[0.18em] text-[#8f5f3d]">{event.date}</p>
              <h3 className="mt-3 text-2xl font-semibold">{event.title}</h3>
              <p className="mt-4 leading-7 text-[#655243]">{event.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-10">
        <div className="grid gap-6 rounded-[2rem] border border-[#d9c8b2] bg-[#fcf8f2] p-8 lg:grid-cols-[0.95fr_1.05fr] lg:p-10">
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-[#8f5f3d]">Signature menu</p>
            <h2 className="mt-2 text-3xl font-semibold md:text-4xl">A little magic in every pour</h2>
            <p className="mt-4 max-w-xl text-[#5d4b3c] leading-7">
              Crafted for people who want their coffee and tea experience to feel warm,
              atmospheric, and a little transportive.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {menuHighlights.map((item) => (
              <div key={item.name} className="rounded-[1.5rem] border border-[#e2d5c3] bg-white p-5">
                <h3 className="text-xl font-semibold">{item.name}</h3>
                <p className="mt-2 text-[#685546]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#3a2b21] px-6 py-16 text-[#f5efe4] lg:px-10">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-sm uppercase tracking-[0.24em] text-[#d8b98d]">Follow the caravan</p>
          <h2 className="mt-3 text-4xl font-semibold md:text-5xl">
            Find where the next cozy gathering happens
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#eadfce]">
            Check the weekly route, catch our event drops, and meet us in the park for coffee,
            tea, shisha, and slow-living vibes.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="#schedule" className="rounded-2xl bg-[#f5efe4] px-6 py-3 font-medium text-[#3a2b21]">
              See schedule
            </a>
            <a href="#events" className="rounded-2xl border border-[#e7d6be] px-6 py-3 font-medium text-[#f5efe4]">
              View events
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
