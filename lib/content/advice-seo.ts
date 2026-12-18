import type { AdviceRecord } from "./advice"

/**
 * Ten pages from the December 2026 SEO pass (eight here, two fault guides
 * in problems-seo.ts). Each targets one search the site had no page for:
 * see docs/seo/keyword-map.md. Facts follow the rest of the site: no
 * prices, no review quotes, no response-time promises beyond "usually the
 * same day".
 */
export const seoAdvicePages: AdviceRecord[] = [
  // 1. "fridge repairs near me": a service page, so no Article markup.
  {
    slug: "fridge-repairs-near-me",
    shortName: "Fridge repairs near me",
    cardText: "Wherever you are in Harare, the technician comes to you. How it works and what to send us first.",
    path: "/fridge-repairs-near-me",
    title: "Fridge Repairs Near Me in Harare | A Technician Comes to You",
    description:
      "Looking for fridge repairs near you in Harare? Our mobile technicians come to your home or business in every suburb, 24/7. Call or WhatsApp 0782 886 252.",
    eyebrow: "Fridge repairs near you",
    h1: "Fridge Repairs Near Me: A Technician at Your Door, Anywhere in Harare",
    lead:
      "When your fridge stops cooling, the nearest repair shop is not much use if you have to load a heavy fridge onto a truck and carry it across town to reach it. Harare Fridge Repairs has no shop counter for that reason. Our technicians drive to you, with the tools, gas and common parts in the vehicle, so the nearest fridge technician is the one parked outside your gate.",
    quickAnswer: {
      question: "Is there a fridge repair technician near me in Harare?",
      answer:
        "Yes. Harare Fridge Repairs is fully mobile and covers every suburb of Harare, north, south, east and west, plus Chitungwiza, Ruwa, Norton, Mazowe and Domboshava. Call or WhatsApp 0782 886 252 (or 0719 227 718) any time of day, tell us your suburb and the fault, and a technician comes to your home or business, usually the same day.",
    },
    points: [
      "Every Harare suburb, plus Chitungwiza, Ruwa and Norton",
      "Phones and WhatsApp answered 24 hours a day",
      "Repaired where the fridge stands, not taken away",
      "Price agreed after diagnosis, before work starts",
    ],
    picture: "homeVisit",
    pictureAlt: "Harare Fridge Repairs technician arriving at a customer's home to repair a fridge",
    crumbs: [{ name: "Fridge repairs near me", path: "/fridge-repairs-near-me" }],
    whatsappMessage: "Hi Harare Fridge Repairs, I need a fridge technician near me. My suburb is: ___ and the problem is: ___",
    sections: [
      {
        kind: "text",
        heading: "Why \"near me\" means we come to you",
        paragraphs: [
          "Most fridge faults are repaired in the kitchen or the shop where the fridge stands. Regassing, compressor replacement, thermostats, fans, defrost heaters, door seals and control boards are all done on site. Moving a fridge to a workshop adds cost, risks damage to the pipes and the compressor, and means the fridge has to stand upright for hours before it can be switched on again. So instead of a workshop near you, we bring the workshop.",
          "That is also why there is no street address on this website. Our technicians spend the day moving between suburbs. When you call, we tell you honestly when a technician can reach you. For most addresses in Harare that is usually the same day, and genuine emergencies, such as a shop chiller full of stock or a freezer failing overnight, are attended outside normal hours.",
        ],
      },
      {
        kind: "cards",
        heading: "Fridge repairs in your part of Harare",
        intro: "We divide Harare into four regions. Each region page lists every suburb we cover, with a page for each one.",
        items: [
          { href: "/areas/harare-north", label: "Harare North", text: "Harare CBD, The Avenues, Borrowdale, Mount Pleasant, Highlands, Avondale, Chisipite, Mazowe and Domboshava." },
          { href: "/areas/harare-south", label: "Harare South", text: "Mbare, Waterfalls, Highfield, Southerton, Hatfield, Budiriro, Glen View and Chitungwiza." },
          { href: "/areas/harare-east", label: "Harare East", text: "Greendale, Msasa, Eastlea, Mabvuku, Tafara, Ruwa and Zimre Park." },
          { href: "/areas/harare-west", label: "Harare West", text: "Mabelreign, Marlborough, Belvedere, Warren Park, Kuwadzana, Mufakose and Norton." },
        ],
        columns: 4,
      },
      {
        kind: "chips",
        heading: "Popular suburb pages",
        intro: "Pick your suburb for local notes, or see all 166 areas we cover.",
        items: [
          { href: "/areas/borrowdale", label: "Borrowdale" },
          { href: "/areas/avondale", label: "Avondale" },
          { href: "/areas/mount-pleasant", label: "Mount Pleasant" },
          { href: "/areas/harare-cbd", label: "Harare CBD" },
          { href: "/areas/greendale", label: "Greendale" },
          { href: "/areas/mabelreign", label: "Mabelreign" },
          { href: "/areas/highfield", label: "Highfield" },
          { href: "/areas/glen-view", label: "Glen View" },
          { href: "/areas/budiriro", label: "Budiriro" },
          { href: "/areas/kuwadzana", label: "Kuwadzana" },
          { href: "/areas/chitungwiza", label: "Chitungwiza" },
          { href: "/areas/ruwa", label: "Ruwa" },
          { href: "/areas/norton", label: "Norton" },
          { href: "/areas", label: "All areas we cover" },
        ],
      },
      {
        kind: "steps",
        heading: "How to get a fridge technician to your address",
        items: [
          { title: "Call or WhatsApp", text: "Call 0782 886 252 or 0719 227 718, or WhatsApp us. Tell us your suburb, the type and brand of fridge and what it is doing." },
          { title: "Send a photo if you can", text: "A photo of the rating plate inside the fridge, and of any error code or ice build up, helps the technician bring the right parts." },
          { title: "Technician arrives", text: "We tell you when to expect the technician. They test the fridge and explain what is wrong in plain language." },
          { title: "Price, then repair", text: "You get the price before any work starts. The repair is done on site and the fridge is run until it is cooling before we leave." },
        ],
      },
      {
        kind: "list",
        heading: "What we repair at your address",
        intro: "Fridges and freezers only, which is why the vehicle carries refrigeration parts rather than a little of everything.",
        items: [
          "Fridges that are not cooling, freezing food or running non stop",
          "Chest freezers and upright freezers that are not freezing",
          "Regassing with leak repair, a new filter drier, vacuum and a weighed charge",
          "Compressors, start relays, thermostats, fans and defrost systems",
          "Door seals, hinges and doors that will not close",
          "Control boards and sensors, including damage after load shedding",
          "Side by side, French door, combi, double door and single door fridges",
          "Beverage chillers, underbar fridges, display fridges and cold rooms in shops, bars and restaurants",
        ],
      },
      {
        kind: "feature",
        eyebrow: "Choosing a technician",
        heading: "What to look for in a fridge technician near you",
        paragraphs: [
          "Being close is not the only thing that matters. Ask whether the technician will test the fridge before quoting, because a fridge that is not cooling is often sold a regas it does not need. Ask what a regas includes: a proper one finds and repairs the leak, replaces the filter drier, pulls a vacuum and charges the gas by weight. Ask which gas they will use, and whether it matches the rating plate.",
          "A good technician will also tell you when a fridge is not worth repairing. We would rather say so than take money for a repair that will not last, and our repair or replace guide sets out the questions we ask ourselves before advising you.",
        ],
        picture: "diagnostics",
        pictureAlt: "Technician testing a fridge with a meter before quoting for the repair",
        reverse: true,
      },
      {
        kind: "chips",
        heading: "Read next",
        items: [
          { href: "/fridge-repairs", label: "Fridge repairs in Harare" },
          { href: "/24-hour-fridge-repairs", label: "24 hour fridge repairs" },
          { href: "/commercial-fridge-repairs", label: "Commercial fridge repairs" },
          { href: "/fridge-repair-cost-harare", label: "What a fridge repair costs" },
          { href: "/fridge-repair-or-replace", label: "Repair or replace?" },
          { href: "/book-a-repair", label: "Book a repair" },
        ],
      },
    ],
    faqs: [
      {
        question: "Do you have a workshop I can bring my fridge to?",
        answer:
          "No. Harare Fridge Repairs is a mobile business with no walk-in workshop. Almost every repair is done where the fridge stands, which saves you transport and protects the fridge. If a unit ever needs workshop work, we tell you first and agree the arrangements.",
      },
      {
        question: "Do you come to Chitungwiza, Ruwa and Norton?",
        answer:
          "Yes. As well as every Harare suburb, we cover Chitungwiza, Ruwa, Zimre Park, Norton, Mazowe and Domboshava. Tell us where you are when you call and we will tell you when a technician can reach you.",
      },
      {
        question: "How soon can a technician get to me?",
        answer:
          "Usually the same day. When you call, we give you an honest time for your address. Phones and WhatsApp are answered 24 hours a day, and emergencies such as a failing shop chiller or a freezer full of food are attended outside normal hours.",
      },
      {
        question: "Do you repair commercial fridges near me too?",
        answer:
          "Yes. We repair beverage chillers, underbar fridges, display fridges, chest and display freezers, prep counters and cold rooms at shops, bars, restaurants, butcheries and hotels across Harare.",
      },
    ],
    cta: {
      title: "Need a fridge technician near you today?",
      text: "Call 0782 886 252 or 0719 227 718, or WhatsApp your suburb and the fault. A Harare Fridge Repairs technician will come to you, 24 hours a day.",
    },
    schema: {
      serviceName: "Mobile fridge repairs near you in Harare",
      serviceDescription:
        "Mobile fridge and freezer repairs at the customer's home or business in every suburb of Harare, plus Chitungwiza, Ruwa and Norton, 24 hours a day.",
      serviceType: "Refrigerator repair",
    },
    article: false,
  },

  // 2. "fridge repair cost Harare"
  {
    slug: "fridge-repair-cost-harare",
    shortName: "Fridge repair cost",
    cardText: "What decides the price of a fridge repair in Harare, from a start relay to a compressor, and how to compare quotes.",
    path: "/fridge-repair-cost-harare",
    title: "Fridge Repair Cost in Harare | What Decides the Price",
    description:
      "How much does a fridge repair cost in Harare? See what decides the price, which repairs cost least and most, and how to compare quotes fairly. Free advice: 0782 886 252.",
    eyebrow: "Prices and advice",
    h1: "How Much Does a Fridge Repair Cost in Harare?",
    lead:
      "It is the first question almost everyone asks, and a fair one. We do not publish a price list, because two fridges with the same symptom can have very different faults. What we can do is explain what decides the price, which repairs are usually small and which are big, and how to make sure a quote covers the whole job.",
    quickAnswer: {
      question: "What does a fridge repair cost in Harare?",
      answer:
        "It depends on the fault. Small electrical parts such as a start relay, overload, door switch or thermostat are the cheapest repairs. Fans, defrost heaters, sensors and door seals sit in the middle. Sealed system work, meaning leak repair and regassing or a new compressor, costs the most. Harare Fridge Repairs tests the fridge first and gives you a full price before any work starts.",
    },
    points: [
      "The fault decides the price, not the symptom",
      "Diagnosis first, full price before work starts",
      "Parts, labour and gas included in the quote",
      "Honest advice if the fridge is not worth fixing",
    ],
    picture: "diagnostics",
    pictureAlt: "Technician diagnosing a fridge fault before giving the customer a price",
    crumbs: [{ name: "Fridge repair cost", path: "/fridge-repair-cost-harare" }],
    whatsappMessage: "Hi Harare Fridge Repairs, please can I get a quote for a fridge repair. My suburb is: ___ the fridge is: ___ and the problem is: ___",
    sections: [
      {
        kind: "text",
        heading: "Why there is no single price for a fridge repair",
        paragraphs: [
          "\"My fridge is not cooling\" can mean a five minute start relay, a blocked defrost drain, a failed fan motor, a leaking evaporator or a worn out compressor. The symptom is the same and the cost is completely different. Anyone who gives a firm price over the phone without seeing the fridge is guessing, and a guess usually ends with either an inflated quote or a second bill.",
          "So the price is set by three things: the part that has failed, the time it takes to reach and replace it on your particular fridge, and, for sealed system work, the gas and the size of the system. A modern inverter fridge with an electronic board also costs more to repair than a simple older fridge with a mechanical thermostat, because the parts themselves cost more.",
        ],
      },
      {
        kind: "steps",
        heading: "Fridge repairs from smallest to biggest",
        intro: "A rough guide to where common repairs sit. It is not a price list: the exact figure comes after the fridge has been tested.",
        items: [
          { title: "Small electrical parts", text: "Start relay, overload protector, run capacitor, door switch, light, fuse or plug. Usually quick to fit and the least expensive repairs." },
          { title: "Thermostat and sensors", text: "A mechanical thermostat or a temperature sensor. Modest parts, and the fix for many fridges that freeze food or never switch off." },
          { title: "Fans and defrost parts", text: "Evaporator or condenser fan motors, defrost heaters, timers and bimetals. More labour, because panels inside the freezer have to come out." },
          { title: "Door seals and hinges", text: "A new gasket is fitted on site. The cost depends on the size of the door and whether the brand's seal has to be sourced." },
          { title: "Control and inverter boards", text: "Electronic boards on modern fridges cost more. We test the sensors and connectors first, because many board faults are cheaper repairs in disguise." },
          { title: "Leak repair and regassing", text: "Finding and repairing the leak, a new filter drier, a vacuum and a weighed gas charge. The cost rises with the size of the system and the type of gas." },
          { title: "Compressor replacement", text: "The biggest repair on most fridges: the compressor, drier, brazing, vacuum and gas. Worth it on a good fridge, not always on a tired one." },
        ],
      },
      {
        kind: "list",
        heading: "What changes the price of the same repair",
        items: [
          "The brand and model, since parts for premium and imported brands cost more",
          "Frost free and inverter fridges have more parts than older direct cool fridges",
          "Built-in and integrated fridges take longer to pull out and work on",
          "Commercial fridges and cold rooms use more gas and bigger parts",
          "The type of refrigerant: R600a, R134a, R290 or a commercial gas such as R404A",
          "Whether one fault has caused a second, for example a surge that damaged both the board and a sensor",
        ],
      },
      {
        kind: "feature",
        eyebrow: "Comparing quotes",
        heading: "How to compare two fridge repair quotes fairly",
        paragraphs: [
          "Ask each technician what they think is wrong and how they confirmed it. A quote for \"gas\" without a pressure test is a warning sign, because most fridges that stop cooling have an electrical, airflow or defrost fault instead. For a regas, ask whether the leak repair, the filter drier and the vacuum are included, or only the gas. For a compressor, ask whether the drier and gas are included and which compressor is being fitted.",
          "The cheapest quote is not always the cheapest repair. A top up that leaks out in a month, or a part that treats a symptom while the cause is still there, costs you the repair twice. We give one full price that covers the job, and we explain what it includes before we start.",
        ],
        picture: "regassing",
        pictureAlt: "Technician with gauges connected to a fridge, checking pressures before quoting",
        reverse: true,
      },
      {
        kind: "text",
        heading: "When the repair is not worth the cost",
        paragraphs: [
          "If the repair would cost close to the price of a comparable new fridge, or the cabinet is rusting, the insulation is wet or the fridge has needed one big repair after another, we will say so. You make the decision with the facts in front of you. Our repair or replace guide explains the questions to ask, and our guide to compressor replacement costs covers the biggest repair in more detail.",
        ],
      },
      {
        kind: "chips",
        heading: "Read next",
        items: [
          { href: "/fridge-compressor-replacement-cost", label: "Compressor replacement cost" },
          { href: "/fridge-regassing-cost-harare", label: "Fridge regassing cost" },
          { href: "/fridge-repair-or-replace", label: "Repair or replace?" },
          { href: "/fridge-start-relay-replacement", label: "Start relay replacement" },
          { href: "/thermostat-replacement", label: "Thermostat replacement" },
          { href: "/fridge-repairs", label: "Fridge repairs in Harare" },
        ],
      },
    ],
    faqs: [
      {
        question: "Can you give me a price over the phone?",
        answer:
          "We can tell you whether a symptom usually points to a small or a big repair, and a photo of the rating plate helps. A firm price comes after the technician has tested the fridge, because the same symptom can have very different causes.",
      },
      {
        question: "Do I pay before the work starts?",
        answer:
          "You agree the price before any work starts, and nothing is replaced without your go ahead. Payment is due once the repair is complete and you have seen the fridge running. Accepted payment methods are confirmed when you book.",
      },
      {
        question: "Is it cheaper to repair an old fridge or a new one?",
        answer:
          "Older fridges with mechanical thermostats are often cheaper to repair because their parts are simple. Modern inverter and frost free fridges have electronic boards and more parts, which can cost more, but they are usually worth repairing while they are young.",
      },
      {
        question: "Do you charge extra for nights and weekends?",
        answer:
          "Ask when you call. We will tell you the full price for your job, including any after hours attendance, before the technician starts.",
      },
    ],
    cta: {
      title: "Want a price for your fridge?",
      text: "Call 0782 886 252 or 0719 227 718, or WhatsApp the fault and your suburb. We test the fridge at your address and give you the full price before any work starts.",
    },
  },

  // 3. "fridge compressor price" / "compressor replacement cost"
  {
    slug: "fridge-compressor-replacement-cost",
    shortName: "Compressor replacement cost",
    cardText: "What goes into the price of a new fridge compressor in Harare, and when it is worth paying.",
    path: "/fridge-compressor-replacement-cost",
    title: "Fridge Compressor Price & Replacement Cost in Harare",
    description:
      "What does a new fridge compressor cost in Harare? What the price covers, why a compressor alone is not the whole job, and when replacement is worth it.",
    eyebrow: "Prices and advice",
    h1: "Fridge Compressor Replacement Cost: What You Are Paying For",
    lead:
      "A compressor is the heart of a fridge and the biggest single repair most fridges ever need, so the price matters. Before you pay for one, two things are worth knowing: many \"dead compressors\" are actually a failed start relay, and a compressor price on its own is never the full cost of the job.",
    quickAnswer: {
      question: "How much does it cost to replace a fridge compressor?",
      answer:
        "The cost has two parts: the compressor itself, which depends on its size, gas and whether it is a fixed speed or inverter type, and the work to fit it, which includes recovering the gas, brazing, a new filter drier, a vacuum and a fresh weighed gas charge. Harare Fridge Repairs tests the compressor first, because a start relay or overload often causes the same symptoms for a fraction of the price.",
    },
    points: [
      "Compressor tested before anyone sells you one",
      "Quote includes drier, brazing, vacuum and gas",
      "Matched to the fridge's gas and capacity",
      "Honest advice when the fridge is not worth it",
    ],
    picture: "compressor",
    pictureAlt: "New compressor being fitted to a fridge during a replacement in Harare",
    crumbs: [{ name: "Compressor replacement cost", path: "/fridge-compressor-replacement-cost" }],
    whatsappMessage: "Hi Harare Fridge Repairs, I think my fridge compressor has failed. Brand: ___ My suburb is: ___",
    sections: [
      {
        kind: "text",
        heading: "First, is it really the compressor?",
        paragraphs: [
          "A fridge that hums and then clicks every minute or two, or sits silent with the light on, is often declared to have a dead compressor. In our experience a large share of those fridges have a failed start relay, overload protector or run capacitor. Those parts cost a fraction of a compressor and take minutes to fit.",
          "Our technician measures the compressor windings, checks the start components and, where needed, tests the pressures before saying the compressor has failed. If the compressor is fine, you pay for the part that actually failed. Our start relay replacement page explains the hum and click in more detail.",
        ],
      },
      {
        kind: "list",
        heading: "What the price of a compressor replacement covers",
        intro: "When you compare quotes, check that each of these is included. A quote for the compressor alone is not the price of the job.",
        items: [
          "The compressor, matched to the fridge's refrigerant and cooling capacity",
          "Safe recovery of the old gas before the system is opened",
          "Brazing the new compressor into the pipework",
          "A new filter drier, which must be replaced whenever the system is opened",
          "Pressure testing the system for leaks with nitrogen",
          "A deep vacuum to remove air and moisture",
          "A fresh charge of the correct gas, weighed to the rating plate",
          "A new start relay and overload where the compressor needs them",
          "Running the fridge to temperature before the technician leaves",
        ],
        columns: 1,
      },
      {
        kind: "steps",
        heading: "What makes one compressor cost more than another",
        items: [
          { title: "Size and capacity", text: "A bar fridge compressor is small; a large side by side, chest freezer or commercial cabinet needs a bigger one. Capacity must match the fridge, not just fit the space." },
          { title: "Gas", text: "Compressors are built for one refrigerant: R600a, R134a, R290 or a commercial gas. The right one has to be sourced for your fridge." },
          { title: "Fixed speed or inverter", text: "Inverter compressors in modern Samsung, LG, Hisense and similar fridges cost more and work with an inverter board, which is tested at the same time." },
          { title: "Access", text: "Built-in fridges, under counter units and some commercial cabinets take longer to reach and work on." },
        ],
      },
      {
        kind: "feature",
        eyebrow: "Worth it or not",
        heading: "When a new compressor is worth paying for",
        paragraphs: [
          "On a good quality fridge that is less than about ten years old, with a sound cabinet, dry insulation and good doors, a compressor replacement is usually well worth doing. On chest freezers and commercial fridges it nearly always is, because the alternative is a new unit at several times the cost.",
          "It is less clear cut on an old fridge with rust in the cabinet, a cracked liner or a history of leaks, or when the repair would cost close to a comparable new fridge. We tell you which side of the line your fridge is on before you spend anything. If the compressor failed because of a power surge, we also check the board and sensors, and recommend a fridge guard so it does not happen again.",
        ],
        picture: "compressorTest",
        pictureAlt: "Technician testing compressor windings with a meter before recommending a replacement",
        reverse: true,
      },
      {
        kind: "chips",
        heading: "Read next",
        items: [
          { href: "/compressor-replacement", label: "Compressor replacement in Harare" },
          { href: "/problems/fridge-compressor-problems", label: "Compressor problems: symptoms" },
          { href: "/fridge-start-relay-replacement", label: "Start relay replacement" },
          { href: "/problems/fridge-clicking-on-and-off", label: "Fridge clicking on and off" },
          { href: "/fridge-repair-cost-harare", label: "Fridge repair cost" },
          { href: "/fridge-guard-guide", label: "Fridge guard guide" },
        ],
      },
    ],
    faqs: [
      {
        question: "Can a fridge compressor be repaired instead of replaced?",
        answer:
          "A compressor is a sealed unit, so its insides cannot be repaired. What can be repaired are the parts around it: the start relay, overload and capacitor, which are the real cause of many failed starts. We test those first.",
      },
      {
        question: "Why does a compressor replacement need gas?",
        answer:
          "The system has to be opened to fit the compressor, so the old gas is recovered and a fresh, weighed charge goes in afterwards, together with a new filter drier and a vacuum. Without those steps the new compressor is put at risk.",
      },
      {
        question: "How long does a compressor replacement take?",
        answer:
          "It is normally done in one visit at your address. The time depends on the fridge and on access, and the technician runs the fridge until it is cooling before leaving.",
      },
      {
        question: "Will a power cut damage my new compressor?",
        answer:
          "Repeated restarts on low or spiking voltage after load shedding are hard on any compressor. A fridge guard with a start delay protects it, and our fridge guard guide explains what to buy.",
      },
    ],
    cta: {
      title: "Think your compressor has failed?",
      text: "Call 0782 886 252 or WhatsApp us. We test the compressor and start parts at your address in Harare and give you a full price before any work starts.",
    },
  },

  // 4. "fridge guard"
  {
    slug: "fridge-guard-guide",
    shortName: "Fridge guard guide",
    cardText: "What a fridge guard does, which type to buy and how to set it up so load shedding does not kill your fridge.",
    path: "/fridge-guard-guide",
    title: "Fridge Guard Guide: What It Does & Which One to Buy",
    description:
      "Do you need a fridge guard? What a fridge guard protects against, how it differs from a surge protector, what to look for when buying one and how to use it.",
    eyebrow: "Fridge advice",
    h1: "Fridge Guards Explained: Do You Need One and Which to Buy?",
    lead:
      "In Harare a fridge guard is almost as common as the fridge itself, and for good reason: the moments after load shedding, when power comes back unevenly, are when many fridges get damaged. This guide explains what a fridge guard actually does, what it does not do, and what to look for so the one you buy really protects your fridge.",
    quickAnswer: {
      question: "What does a fridge guard do?",
      answer:
        "A fridge guard is a voltage protector that sits between the wall socket and the fridge. It cuts power when the mains voltage is too low or too high, and when power returns it waits for a set delay before switching the fridge back on, so the compressor does not start against high pressure or on an unstable supply. Most also offer some surge protection. For a fridge in Harare, it is worth having.",
    },
    points: [
      "Cuts power on low and high voltage",
      "Start delay protects the compressor after power cuts",
      "Different from a plain surge protector",
      "Buy one rated for the fridge's start current",
    ],
    picture: "electronics",
    pictureAlt: "Fridge control electronics of the kind a fridge guard helps protect from power surges",
    crumbs: [{ name: "Fridge guard guide", path: "/fridge-guard-guide" }],
    whatsappMessage: "Hi Harare Fridge Repairs, I have a question about a fridge guard for my fridge. Brand: ___ My suburb is: ___",
    sections: [
      {
        kind: "text",
        heading: "What a fridge guard protects against",
        paragraphs: [
          "When power returns after load shedding, every fridge, geyser and pump on the line starts at once. The voltage often sags well below normal for a few seconds and can spike above it. A compressor that tries to start on low voltage draws heavy current, heats up and may fail to start, clicking on its overload again and again. A spike can damage the electronic boards and sensors on modern fridges.",
          "A fridge guard watches the voltage. If it is outside a safe band, the guard keeps the fridge switched off. When power comes back, it holds the fridge off for a delay, usually a few minutes, so the supply can settle and the pressures inside the fridge can equalise. Only then does it let the compressor start. That one feature prevents a great deal of the damage we repair after power cuts.",
        ],
      },
      {
        kind: "list",
        heading: "Fridge guard or surge protector: the difference",
        items: [
          "A plain surge protector absorbs short spikes, but it does nothing about low voltage and has no start delay.",
          "A fridge guard (voltage protector) cuts power on low and high voltage and adds a start delay after every cut. Many models include surge protection as well.",
          "For a fridge or freezer, the start delay and low voltage cut-off matter most, so a fridge guard is the better choice.",
          "A whole-house surge arrestor on the distribution board is a job for an electrician and protects every circuit. It works alongside a fridge guard rather than replacing it.",
        ],
        columns: 1,
      },
      {
        kind: "steps",
        heading: "What to look for when you buy a fridge guard",
        items: [
          { title: "A start delay", text: "Look for a delay of a few minutes after power returns. Some guards let you choose a short or long delay; the long one is kinder to the compressor." },
          { title: "Low and high voltage cut-off", text: "The guard should switch off on both under-voltage and over-voltage, and show you with a light which state it is in." },
          { title: "Enough current rating", text: "Check that the guard is rated for a fridge or freezer. A compressor draws several times its running current for a moment at start up." },
          { title: "Surge protection", text: "A guard with built-in surge protection adds a second layer for the electronics on inverter and frost free fridges." },
          { title: "One guard per appliance", text: "Plug the fridge straight into its own guard. Do not run a fridge and a freezer through one guard on a multi-plug." },
        ],
      },
      {
        kind: "feature",
        eyebrow: "Using it",
        heading: "Setting up and living with a fridge guard",
        paragraphs: [
          "Plug the guard into the wall and the fridge into the guard, with no extension lead in between if you can avoid it. When you first switch on, or after any power cut, the light will usually show red or flash while the guard counts down its delay. That is normal. The fridge starts when the light turns green.",
          "If the light stays red for a long time, the guard may be seeing bad voltage, or the guard itself may have failed. Our page on the fridge guard red light explains how to tell the difference. Fridge guards are inexpensive, and one that has taken a big surge may need replacing, so if yours has gone dead after a storm, replace it before blaming the fridge.",
        ],
        picture: "controlBoard",
        pictureAlt: "Fridge control board that can be damaged by surges when power returns after load shedding",
        reverse: true,
      },
      {
        kind: "text",
        heading: "What a fridge guard cannot do",
        paragraphs: [
          "A guard does not keep the fridge cold during load shedding; for that you need backup power, which our guide to running a fridge on an inverter or solar covers. It cannot stop every surge, especially a nearby lightning strike, and it cannot repair damage that has already happened. If your fridge stopped working after a power cut even with a guard fitted, call us: the guard, a start relay, a sensor or the board may need checking.",
        ],
      },
      {
        kind: "chips",
        heading: "Read next",
        items: [
          { href: "/problems/fridge-guard-red-light", label: "Fridge guard red light on" },
          { href: "/protect-fridge-from-power-cuts", label: "Protecting your fridge from power cuts" },
          { href: "/fridge-on-inverter-or-solar", label: "Running a fridge on an inverter or solar" },
          { href: "/fridge-power-surge-repairs", label: "Power surge damage repairs" },
          { href: "/fridge-control-board-repairs", label: "Control board repairs" },
          { href: "/problems/fridge-not-switching-on", label: "Fridge not switching on" },
        ],
      },
    ],
    faqs: [
      {
        question: "Does every fridge need a fridge guard?",
        answer:
          "In Harare, where load shedding and uneven power are common, we recommend one for every fridge and freezer. It costs far less than the boards, relays and compressors it helps protect.",
      },
      {
        question: "Why is my fridge not starting with the guard on?",
        answer:
          "It is probably counting down its start delay, which takes a few minutes after power returns. If the light stays red much longer, the voltage may be out of range or the guard may be faulty. See our fridge guard red light page for the checks.",
      },
      {
        question: "Can I use one fridge guard for a fridge and a freezer?",
        answer:
          "It is better not to. Two compressors starting through one guard can exceed its rating. Give each appliance its own guard.",
      },
      {
        question: "Do inverter fridges still need a fridge guard?",
        answer:
          "Yes. Inverter fridges start more gently, but their electronic boards are sensitive to spikes and very low voltage. A guard with surge protection is good insurance for them.",
      },
    ],
    cta: {
      title: "Fridge stopped after a power cut?",
      text: "Call 0782 886 252 or WhatsApp us. We test the fridge, the start parts and the board at your address anywhere in Harare, 24 hours a day.",
    },
  },

  // 5. "fridge on inverter" / solar backup
  {
    slug: "fridge-on-inverter-or-solar",
    shortName: "Fridge on an inverter or solar",
    cardText: "How to run a fridge on an inverter, batteries or solar through load shedding without damaging it.",
    path: "/fridge-on-inverter-or-solar",
    title: "Running a Fridge on an Inverter or Solar: A Harare Guide",
    description:
      "Can you run a fridge on an inverter or solar in Harare? How to size the inverter and batteries, why pure sine wave matters, and the mistakes that damage fridges.",
    eyebrow: "Fridge advice",
    h1: "How to Run a Fridge on an Inverter or Solar Power",
    lead:
      "With load shedding a part of life in Harare, many households run the fridge from an inverter and batteries or a solar system. It works well when the system is right for the fridge. When it is not, we see the results: compressors clicking on their overloads, boards damaged by poor power and fridges that never quite get cold. This guide explains how to get it right.",
    quickAnswer: {
      question: "Can I run my fridge on an inverter or solar system?",
      answer:
        "Yes, if the inverter is a pure sine wave model that can supply the compressor's start-up surge, which is several times its running power, and the batteries hold enough energy for the hours you need. Check the fridge's rating plate for its power and energy use, size the system with a margin, and set the inverter to cut off before the batteries are too flat, because low voltage makes compressors fail to start.",
    },
    points: [
      "Pure sine wave inverters suit fridges best",
      "Allow for the compressor's start-up surge",
      "Size the batteries from the fridge's daily energy use",
      "Low battery voltage causes failed starts and clicking",
    ],
    picture: "electronics",
    pictureAlt: "Fridge electronics that need clean power from an inverter or solar system",
    crumbs: [{ name: "Fridge on an inverter or solar", path: "/fridge-on-inverter-or-solar" }],
    whatsappMessage: "Hi Harare Fridge Repairs, my fridge is not running well on my inverter or solar. Brand: ___ My suburb is: ___",
    sections: [
      {
        kind: "text",
        heading: "What a fridge needs from backup power",
        paragraphs: [
          "A fridge does not run all the time. The compressor cycles on and off as the thermostat calls for cooling. The running power is modest, but at the moment a fixed speed compressor starts it draws several times that power for a second or two. An inverter that can comfortably supply the running load may still trip, or sag badly, on that start-up surge. The fridge then hums, the overload clicks, and the compressor tries again a minute later. Repeated failed starts heat the compressor and wear out its start parts.",
          "Inverter fridges, the type with a variable speed compressor and an electronic inverter board, start much more gently and are often easier on backup power. Their boards, however, are sensitive to distorted power, which is why the type of inverter matters as much as its size.",
        ],
      },
      {
        kind: "steps",
        heading: "Sizing an inverter and batteries for a fridge",
        intro: "Use the figures on your own fridge's rating plate or energy label. An installer can then size the system with a sensible margin.",
        items: [
          { title: "Find the power", text: "The rating plate shows the fridge's rated power in watts or its current in amps. Multiply amps by the supply voltage to get watts if needed." },
          { title: "Allow for the surge", text: "Choose an inverter whose surge rating comfortably covers several times the fridge's running power, and whose continuous rating covers the fridge plus anything else on the circuit." },
          { title: "Find the daily energy", text: "The energy label usually gives a figure in kWh per year. Divide it by 365 for a rough daily figure, then work out how many hours of backup you need." },
          { title: "Size the batteries", text: "Battery capacity should cover that energy with a margin, because batteries should not be run completely flat and real fridges use more on hot days and when opened often." },
          { title: "Set the cut-off", text: "Set the low battery cut-off so the inverter shuts down cleanly before the voltage gets too low for the compressor to start." },
        ],
      },
      {
        kind: "list",
        heading: "Mistakes that damage fridges on backup power",
        items: [
          "Modified sine wave inverters, which can make compressors run hot and noisy and upset electronic boards",
          "An inverter too small for the start-up surge, causing repeated failed starts and clicking",
          "Batteries run down so far that the voltage sags and the compressor cannot start",
          "Switching the fridge between mains and inverter repeatedly in a short time, so the compressor tries to start against high pressure",
          "No fridge guard between the supply and the fridge when the mains comes back",
          "Putting a fridge and a freezer on one small inverter so both compressors start together",
        ],
        columns: 1,
      },
      {
        kind: "feature",
        eyebrow: "Solar",
        heading: "Solar systems and solar DC fridges",
        paragraphs: [
          "A normal mains fridge on a solar system is really a fridge on an inverter, with the panels charging the batteries. Everything above applies, and the batteries need to carry the fridge through the night. On cloudy days in the rainy season the panels may not fully recharge the batteries, so leave a margin.",
          "Solar DC fridges and freezers run straight from 12 or 24 volt batteries without an inverter and are built to use very little energy. They suit farms, rural homes and anywhere without reliable mains. We repair those too: see our solar fridge repairs page.",
        ],
        picture: "chestFreezer",
        pictureAlt: "Chest freezer of the kind often run from solar power and batteries",
        reverse: true,
      },
      {
        kind: "text",
        heading: "Tips for getting through load shedding",
        paragraphs: [
          "Keep the doors shut as much as possible during an outage: a closed, well-filled fridge stays cold for hours, and a full chest freezer much longer. Keep the condenser clean and the door seals sound, because a fridge that runs less uses less battery. If your fridge is old and inefficient, it may be using far more energy than a modern one, which matters a great deal when every kilowatt-hour comes from a battery. Our guide to how much electricity a fridge uses shows how to check.",
          "If your fridge clicks, hums or will not start on backup power, switch it off to protect the compressor and call us. We test the start parts, the compressor and the board, and tell you whether the fault is in the fridge or the supply.",
        ],
      },
      {
        kind: "chips",
        heading: "Read next",
        items: [
          { href: "/protect-fridge-from-power-cuts", label: "Protecting your fridge from power cuts" },
          { href: "/fridge-guard-guide", label: "Fridge guard guide" },
          { href: "/fridge-electricity-use", label: "How much electricity a fridge uses" },
          { href: "/inverter-fridge-repairs", label: "Inverter fridge repairs" },
          { href: "/solar-fridge-repairs", label: "Solar fridge repairs" },
          { href: "/problems/fridge-clicking-on-and-off", label: "Fridge clicking on and off" },
        ],
      },
    ],
    faqs: [
      {
        question: "Why does my fridge click on the inverter but work on mains?",
        answer:
          "The inverter is probably struggling with the compressor's start-up surge, or the battery voltage is low. The overload trips and the compressor tries again a minute later. Switch the fridge off and have the inverter size, the batteries and the fridge's start parts checked.",
      },
      {
        question: "Is a pure sine wave inverter really necessary for a fridge?",
        answer:
          "It is strongly recommended. Compressor motors and the electronic boards on modern fridges are designed for a clean sine wave. Modified sine wave power can make them run hot, noisy and less reliably.",
      },
      {
        question: "Are inverter fridges better for solar?",
        answer:
          "Often, yes. Their variable speed compressors start gently and use less energy over a day, which suits batteries. Their boards still need clean power and protection from spikes.",
      },
      {
        question: "Can you install my inverter or solar system?",
        answer:
          "No. We repair fridges and freezers only. A qualified electrician or solar installer should design and fit the system. We can tell you the fridge's power figures and check the fridge if it misbehaves on backup power.",
      },
    ],
    cta: {
      title: "Fridge misbehaving on backup power?",
      text: "Call 0782 886 252 or WhatsApp us. We test the fridge at your address in Harare and tell you whether the fault is in the fridge or the supply.",
    },
  },

  // 6. "chest freezer vs upright freezer"
  {
    slug: "chest-freezer-vs-upright-freezer",
    shortName: "Chest freezer vs upright freezer",
    cardText: "Which freezer suits a Harare home or business, and how each one behaves in load shedding and when it fails.",
    path: "/chest-freezer-vs-upright-freezer",
    title: "Chest Freezer vs Upright Freezer: Which Is Better?",
    description:
      "Chest freezer or upright freezer? An honest comparison of space, energy, load shedding, defrosting and repairs from technicians who fix both across Harare.",
    eyebrow: "Fridge advice",
    h1: "Chest Freezer vs Upright Freezer: Which Should You Choose?",
    lead:
      "Whether you are buying a freezer for the family or for a tuck shop, the first choice is the shape: a chest freezer that opens from the top, or an upright freezer that opens like a fridge. We repair both every week across Harare, and each has real strengths. This comparison sets out the differences that matter in daily use, during load shedding and when something goes wrong.",
    quickAnswer: {
      question: "Is a chest freezer or an upright freezer better?",
      answer:
        "A chest freezer is usually better for storing lots of food, holding its cold during load shedding and keeping running costs down, because cold air stays in when the lid opens. An upright freezer is better for easy access, organising food on shelves and saving floor space, and many are frost free. For long power cuts and bulk storage, most Harare households are better served by a chest freezer.",
    },
    points: [
      "Chest: holds cold better when opened and in power cuts",
      "Upright: easier to organise, smaller footprint",
      "Chest freezers usually need manual defrosting",
      "Both are repaired at your address",
    ],
    picture: "chestFreezer",
    pictureAlt: "Chest freezer and upright freezer compared for a Harare home",
    crumbs: [{ name: "Chest freezer vs upright freezer", path: "/chest-freezer-vs-upright-freezer" }],
    whatsappMessage: "Hi Harare Fridge Repairs, I have a question about my freezer. Type: chest / upright. My suburb is: ___",
    sections: [
      {
        kind: "list",
        heading: "Chest freezer: the strengths and the drawbacks",
        items: [
          "Cold air is heavy and stays in the cabinet when the lid opens, so less cold is lost each time",
          "Holds its temperature for longer during load shedding, especially when full",
          "Usually more storage for the money and the floor space it takes",
          "Simple construction with fewer electronic parts on most models",
          "Needs manual defrosting on most models, as ice slowly builds on the walls",
          "Food at the bottom is hard to reach and easy to forget without baskets",
          "Needs a wide space and room to open the lid fully",
        ],
        columns: 1,
      },
      {
        kind: "list",
        heading: "Upright freezer: the strengths and the drawbacks",
        items: [
          "Shelves and drawers make food easy to see, organise and reach",
          "Takes up less floor space for its height, which suits small kitchens",
          "Many are frost free, so they never need defrosting",
          "More cold air falls out every time the door is opened",
          "Warms up faster in a long power cut than a chest freezer of similar size",
          "Frost free models have fans, heaters and sensors that can fail",
        ],
        columns: 1,
      },
      {
        kind: "text",
        heading: "Which freezer handles load shedding better?",
        paragraphs: [
          "In most cases, a chest freezer. Its lid opens upward, so the cold air stays inside, and its thick walls are surrounded by food that is already frozen. A full chest freezer kept closed rides out a long power cut far better than an upright model. If you rely on a freezer to protect stock or bulk buys through load shedding, that is a strong reason to choose a chest.",
          "Whichever you choose, keep it full (bottles of water fill gaps well), keep the lid or door closed during outages, and plug it into a fridge guard so it is not damaged when the power comes back.",
        ],
      },
      {
        kind: "feature",
        eyebrow: "From the repair side",
        heading: "How each type fails, and what repairs cost",
        paragraphs: [
          "Chest freezers are simple and reliable, and the faults we see most are thermostats, start relays, lid seals and, in time, gas leaks. Many chest freezers have their condenser pipes inside the outer walls, which is why the sides feel warm. That is normal, but a leak in those hidden pipes is harder to repair than one in an exposed pipe, and sometimes the repair has to bypass them with an external condenser.",
          "Upright frost free freezers add defrost heaters, timers, sensors and fans. When one of those fails, ice builds up behind the panel and the freezer stops freezing even though the compressor runs. Those repairs are routine for us. Upright freezers with no frost free system behave more like a chest freezer and need defrosting by hand.",
        ],
        picture: "uprightFreezer",
        pictureAlt: "Technician repairing an upright freezer at a customer's home in Harare",
        reverse: true,
      },
      {
        kind: "steps",
        heading: "Which one should you buy?",
        items: [
          { title: "For bulk storage and power cuts", text: "Choose a chest freezer. It holds more for the money and keeps food frozen longer when the power goes." },
          { title: "For a small kitchen", text: "Choose an upright freezer. It fits a narrow space and keeps food organised on shelves." },
          { title: "If you hate defrosting", text: "Choose a frost free upright freezer, and keep it on a fridge guard to protect its electronics." },
          { title: "For a shop or butchery", text: "Chest and display freezers are the usual choice for stock. Ask us about commercial freezers before you buy." },
        ],
      },
      {
        kind: "chips",
        heading: "Read next",
        items: [
          { href: "/chest-freezer-repairs", label: "Chest freezer repairs" },
          { href: "/upright-freezer-repairs", label: "Upright freezer repairs" },
          { href: "/freezer-repairs", label: "Freezer repairs in Harare" },
          { href: "/how-to-defrost-a-freezer", label: "How to defrost a freezer" },
          { href: "/problems/fridge-hot-on-the-sides", label: "Freezer hot on the sides" },
          { href: "/problems/freezer-not-freezing", label: "Freezer not freezing" },
        ],
      },
    ],
    faqs: [
      {
        question: "Does a chest freezer use less electricity than an upright?",
        answer:
          "Often, yes, because less cold air escapes when it is opened. The real figure depends on the model, so compare the kWh per year on each freezer's energy label.",
      },
      {
        question: "Why are the sides of my chest freezer hot?",
        answer:
          "On many chest freezers the condenser pipes run inside the outer walls and give off heat there. Warm sides are normal; very hot sides with poor freezing are not. Our page on freezers hot on the sides explains the difference.",
      },
      {
        question: "Can an upright freezer be laid down to transport it?",
        answer:
          "It is best kept upright. If it must lie down, let it stand upright for several hours before switching it on, so the oil drains back into the compressor. Our guide to moving a fridge has the details.",
      },
      {
        question: "Do you repair both types?",
        answer:
          "Yes. We repair chest freezers, upright freezers and commercial display freezers of every common brand at your address anywhere in Harare.",
      },
    ],
    cta: {
      title: "Chest or upright, if it stops freezing we fix it",
      text: "Call 0782 886 252 or 0719 227 718, or WhatsApp us. Harare Fridge Repairs repairs freezers at your home or business, 24 hours a day.",
    },
  },

  // 7. "how long does a fridge last"
  {
    slug: "how-long-does-a-fridge-last",
    shortName: "How long does a fridge last?",
    cardText: "What decides how long a fridge lasts, the signs it is wearing out and how to make yours last longer.",
    path: "/how-long-does-a-fridge-last",
    title: "How Long Does a Fridge Last? Lifespan & Signs of Wear",
    description:
      "How long should a fridge last? What shortens a fridge's life in Harare, the signs it is wearing out, and simple habits that add years. Advice from local technicians.",
    eyebrow: "Fridge advice",
    h1: "How Long Does a Fridge Last, and How Can You Make It Last Longer?",
    lead:
      "A fridge is one of the few appliances that runs every hour of every day, so it is fair to wonder how long it should keep going. There is no fixed number. Two identical fridges can have very different lives depending on how they are installed, how they are treated and, in Harare, how well they are protected from the power supply.",
    quickAnswer: {
      question: "How long does a fridge last?",
      answer:
        "A well-kept household fridge commonly lasts ten years or more, and simple fridges often go well beyond that. Heat, dust on the condenser, worn door seals and damage from power cuts shorten that life. Most faults along the way, such as a thermostat, start relay, fan or door seal, are repairable, so age alone is not a reason to replace a fridge.",
    },
    points: [
      "Commonly ten years or more for a household fridge",
      "Power surges and heat are the big life shorteners in Harare",
      "Most faults are repairable at any age",
      "A few habits add years to any fridge",
    ],
    picture: "condenser",
    pictureAlt: "Technician cleaning a fridge condenser coil to help the fridge last longer",
    crumbs: [{ name: "How long does a fridge last?", path: "/how-long-does-a-fridge-last" }],
    whatsappMessage: "Hi Harare Fridge Repairs, my fridge is getting old and I want advice. Brand: ___ Age: ___ My suburb is: ___",
    sections: [
      {
        kind: "text",
        heading: "What decides how long a fridge lasts",
        paragraphs: [
          "The compressor does most of the work and is usually the part that decides a fridge's life. Anything that makes it run longer or start under stress wears it out sooner: a hot kitchen, a fridge boxed into a cupboard with no air around it, a condenser coated in dust, a leaking door seal, or a dial turned to maximum. Each of those makes the compressor run for more of the day.",
          "In Harare the power supply is the other big factor. Restarts on low voltage after load shedding, repeated power cuts in a short time and surges when power returns are hard on compressors, start relays and electronic boards. A fridge on a good fridge guard, in a cool, ventilated spot, will usually outlive the same fridge without one.",
          "Design matters too. Simple direct cool fridges with mechanical thermostats have few parts to fail and are cheap to keep running. Frost free, inverter and smart fridges are more efficient and more convenient, but they have fans, sensors, heaters and boards that may need attention over their life.",
        ],
      },
      {
        kind: "list",
        heading: "Signs a fridge is wearing out",
        intro: "Some of these are cheap fixes and some point to the end of a fridge's life. A technician can tell which.",
        items: [
          "The compressor runs almost all the time and the fridge still struggles to stay cold",
          "It has needed regassing more than once, which means a leak was never properly repaired or new leaks keep appearing",
          "Rust through the cabinet or a cracked inner liner",
          "Wet or failed insulation, shown by sweating on the outside of the cabinet",
          "Door seals and hinges worn to the point that doors no longer close properly",
          "One big repair after another in a short time",
        ],
        columns: 1,
      },
      {
        kind: "steps",
        heading: "Habits that make a fridge last longer",
        items: [
          { title: "Give it air", text: "Leave space behind and above the fridge so the condenser can shed heat, and keep it away from the stove and direct sun." },
          { title: "Clean the condenser", text: "Unplug the fridge and brush or vacuum the coils twice a year. In dusty suburbs this prevents more compressor failures than anything else." },
          { title: "Use a fridge guard", text: "A voltage protector with a start delay protects the compressor and the electronics every time the power comes back." },
          { title: "Look after the seals", text: "Keep the door gaskets clean and replace a torn one promptly, so the fridge is not working to cool the kitchen." },
          { title: "Set it sensibly", text: "3 to 5 °C in the fridge and about minus 18 °C in the freezer. The maximum setting only makes the compressor run longer." },
          { title: "Fix small faults early", text: "A new noise, a hum and click or ice where there should not be any are early warnings. They are cheaper to fix now than after they cause a bigger failure." },
        ],
      },
      {
        kind: "feature",
        eyebrow: "Repair or replace",
        heading: "An old fridge is not always a lost cause",
        paragraphs: [
          "Age alone is a poor reason to throw a fridge away. A ten or fifteen year old fridge with a sound cabinet and a healthy compressor can often be put right with a thermostat, a start relay, a fan or a door seal for far less than a new fridge. On the other hand, a fridge with a rusting cabinet, a history of leaks and a tired compressor may not be worth a big repair.",
          "Our technician tells you which side of that line your fridge is on, and our repair or replace guide sets out the questions to ask. If you do replace it, an energy-efficient model will use noticeably less electricity, which matters if you run it on an inverter or solar.",
        ],
        picture: "diagnostics",
        pictureAlt: "Technician assessing an older fridge to advise whether it is worth repairing",
        reverse: true,
      },
      {
        kind: "chips",
        heading: "Read next",
        items: [
          { href: "/fridge-repair-or-replace", label: "Repair or replace?" },
          { href: "/fridge-servicing", label: "Fridge servicing" },
          { href: "/tips", label: "Fridge care tips" },
          { href: "/fridge-guard-guide", label: "Fridge guard guide" },
          { href: "/fridge-electricity-use", label: "How much electricity a fridge uses" },
          { href: "/fridge-repair-cost-harare", label: "Fridge repair cost" },
        ],
      },
    ],
    faqs: [
      {
        question: "Do commercial fridges last as long as household fridges?",
        answer:
          "Commercial fridges work much harder, with doors opening all day and heavy loads, so their parts wear faster. Regular servicing and quick repairs keep them going, and their compressors are usually worth replacing when they fail.",
      },
      {
        question: "Is a 15 year old fridge worth repairing?",
        answer:
          "Often, if the cabinet and compressor are sound and the fault is a part such as a thermostat, relay or seal. It is less likely to be worth a compressor or major gas repair. We give you an honest opinion at your address.",
      },
      {
        question: "Does regular servicing make a fridge last longer?",
        answer:
          "Yes. Cleaning the condenser, checking the seals, drains and fans and catching small faults early all reduce the strain on the compressor. Our fridge servicing page explains what a service includes.",
      },
      {
        question: "Do newer fridges last as long as old ones?",
        answer:
          "Newer fridges are more efficient but have more electronic parts, which are sensitive to Harare's power supply. With a fridge guard and good care they give long service, and most of their faults are repairable.",
      },
    ],
    cta: {
      title: "Want to know if your fridge has years left in it?",
      text: "Call 0782 886 252 or WhatsApp us. A technician will check your fridge at your home in Harare and tell you honestly what it needs.",
    },
  },

  // 8. "how much electricity does a fridge use"
  {
    slug: "fridge-electricity-use",
    shortName: "How much electricity a fridge uses",
    cardText: "How to work out your fridge's electricity use from its label, and the faults that make it use more.",
    path: "/fridge-electricity-use",
    title: "How Much Electricity Does a Fridge Use? Check Yours",
    description:
      "How much electricity does your fridge use? How to read the energy label and rating plate, work out daily kWh, and spot the faults that push your bill up.",
    eyebrow: "Fridge advice",
    h1: "How Much Electricity Does a Fridge Use?",
    lead:
      "A fridge runs day and night, so even a modest one is a steady part of your electricity use. With prepaid tokens, and with many households running fridges on inverters and solar through load shedding, it helps to know what yours uses. You can work it out from the fridge's own label in a few minutes, and a fridge that suddenly uses more is often telling you something is wrong.",
    quickAnswer: {
      question: "How do I know how much electricity my fridge uses?",
      answer:
        "Look for the energy figure on the fridge's energy label or rating plate, usually given in kWh per year. Divide it by 365 to get kWh per day, and multiply by your tariff for the cost. Real use is often higher than the label in a hot kitchen, with frequent door opening or when the fridge has a fault such as a worn seal, dusty condenser or failing defrost system.",
    },
    points: [
      "The energy label gives kWh per year",
      "Divide by 365 for a daily figure",
      "Heat, dust and worn seals push use up",
      "A sudden rise often means a fault",
    ],
    picture: "temperature",
    pictureAlt: "Technician checking a fridge's temperature and running time to judge its energy use",
    crumbs: [{ name: "How much electricity a fridge uses", path: "/fridge-electricity-use" }],
    whatsappMessage: "Hi Harare Fridge Repairs, my fridge seems to be using a lot of electricity. Brand: ___ My suburb is: ___",
    sections: [
      {
        kind: "steps",
        heading: "Working out your fridge's electricity use",
        intro: "You only need the label on the fridge and a calculator.",
        items: [
          { title: "Find the label", text: "Look for the energy label (often a sticker on the door when new, or in the manual) or the rating plate inside the fridge, low on a side wall." },
          { title: "Read the energy figure", text: "The energy label gives the expected use in kWh per year, or sometimes per 24 hours. The rating plate may give watts or amps instead." },
          { title: "Get a daily figure", text: "Divide the yearly kWh by 365. For example, a label showing 365 kWh per year means about 1 kWh a day, in test conditions." },
          { title: "Work out the cost", text: "Multiply the daily kWh by the price per kWh on your electricity tokens or bill to see roughly what the fridge costs to run each day." },
        ],
      },
      {
        kind: "text",
        heading: "Why a rating in watts is not the whole story",
        paragraphs: [
          "The watts on a rating plate tell you how much power the fridge draws while the compressor is running, not how much energy it uses in a day. The compressor cycles on and off, so a fridge that draws, say, 100 watts while running does not use 100 watts every hour. The energy label's kWh figure already allows for that cycling, which is why it is the better number for working out running costs and battery size.",
          "Label figures come from standard laboratory tests. In a warm Harare kitchen in October, with children opening the door all afternoon, a fridge will use more than the label says. Treat the label as a fair comparison between fridges and a starting point for your own estimate.",
        ],
      },
      {
        kind: "list",
        heading: "Faults that make a fridge use more electricity",
        intro: "If your fridge seems to be running more than it used to, one of these is often the reason. Most are quick repairs.",
        items: [
          "A torn or hardened door seal that lets warm air in all day",
          "A condenser coated in dust, so the fridge cannot shed its heat",
          "A failed condenser fan on fridges that have one",
          "Ice build up on the evaporator from a failed defrost heater, timer or sensor",
          "A faulty thermostat or sensor that keeps the compressor running",
          "A low gas charge from a slow leak, which makes the compressor run almost constantly",
          "A door that does not close by itself because the fridge is not level or a hinge is worn",
        ],
        columns: 1,
      },
      {
        kind: "feature",
        eyebrow: "Old versus new",
        heading: "Do older fridges use more electricity?",
        paragraphs: [
          "Often they do. Older fridges were built to less strict efficiency standards, and years of wear on seals and insulation add to that. Modern fridges with inverter compressors and better insulation usually use noticeably less for the same size. Compare the kWh per year on the labels to see the real difference.",
          "That does not mean an old fridge must go. If it is otherwise sound, a new door seal, a clean condenser and a working thermostat can bring its use back down. If you are running it on an inverter or solar, though, a more efficient fridge can make a big difference to how long your batteries last.",
        ],
        picture: "doorSeal",
        pictureAlt: "Worn fridge door seal of the kind that makes a fridge use more electricity",
        reverse: true,
      },
      {
        kind: "text",
        heading: "Simple ways to cut your fridge's electricity use",
        paragraphs: [
          "Keep the fridge away from the stove and out of direct sun, with space behind and above it. Clean the condenser twice a year. Keep the fridge at 3 to 5 °C and the freezer at about minus 18 °C rather than on the coldest setting. Let hot food cool before it goes in, and keep the door shut. Defrost a manual freezer before the ice gets thick. Each of these reduces how long the compressor runs every day.",
        ],
      },
      {
        kind: "chips",
        heading: "Read next",
        items: [
          { href: "/problems/fridge-running-constantly", label: "Fridge running constantly" },
          { href: "/fridge-temperature-settings", label: "Correct fridge temperatures" },
          { href: "/fridge-on-inverter-or-solar", label: "Running a fridge on an inverter or solar" },
          { href: "/fridge-door-seal-replacement", label: "Door seal replacement" },
          { href: "/fridge-servicing", label: "Fridge servicing" },
          { href: "/how-long-does-a-fridge-last", label: "How long does a fridge last?" },
        ],
      },
    ],
    faqs: [
      {
        question: "Why has my fridge started using more electricity?",
        answer:
          "Common reasons are a worn door seal, a dusty condenser, ice on the evaporator from a defrost fault, a faulty thermostat or a slow gas leak. If the fridge is running almost all the time, have it checked before the extra running wears out the compressor.",
      },
      {
        question: "Does a fridge use more electricity after a power cut?",
        answer:
          "Yes, for a while. After an outage the fridge runs for longer to bring the food back down to temperature. Keeping the door closed during the outage reduces that.",
      },
      {
        question: "Do inverter fridges really use less electricity?",
        answer:
          "Generally, yes. Their compressors change speed instead of switching fully on and off, which is usually more efficient. Compare the kWh figures on the labels to see the difference for specific models.",
      },
      {
        question: "Can you check whether my fridge is using too much power?",
        answer:
          "We check for the faults that make a fridge run too long: seals, condenser, fans, defrost system, thermostat and gas. If one has failed, we repair it at your address.",
      },
    ],
    cta: {
      title: "Fridge running all the time?",
      text: "Call 0782 886 252 or WhatsApp us. We find out why it is working so hard and fix it at your address anywhere in Harare.",
    },
  },
]
