import type { ServiceRecord } from "./services"

const coreServiceCards = [
  { href: "/fridge-repairs", label: "Fridge repairs", text: "Diagnosis and repair of any household or commercial fridge at your address." },
  { href: "/fridge-regassing", label: "Fridge regassing", text: "Leak repair, vacuum and recharge with the correct refrigerant." },
  { href: "/compressor-replacement", label: "Compressor replacement", text: "Seized, burnt out or weak compressors replaced on site." },
  { href: "/thermostat-replacement", label: "Thermostat replacement", text: "Mechanical thermostats and electronic sensors that no longer control temperature." },
]

/**
 * Dedicated pages for specific repairs. Each one targets a single job people
 * search for by name, and links back to the core services and fault guides.
 */
export const repairServices: ServiceRecord[] = [
  {
    slug: "fridge-door-seal-replacement",
    shortName: "Door seal replacement",
    cardText: "New door gaskets for fridges, freezers and commercial cabinets, fitted and adjusted at your address.",
    path: "/fridge-door-seal-replacement",
    title: "Fridge Door Seal Replacement Harare | Gaskets Fitted On Site",
    description:
      "Fridge door seal (gasket) replacement in Harare. Torn, hard or leaking seals on fridges, freezers and commercial units replaced at your address, 24/7.",
    eyebrow: "Door seal replacement in Harare",
    h1: "Fridge Door Seal Replacement in Harare",
    lead:
      "A torn or hardened door seal lets warm, humid air into the fridge all day. The result is frost, water, a fridge that never switches off and a compressor that wears out early. Harare Fridge Repairs measures, supplies and fits new door gaskets at your home or business, and adjusts the door so the new seal closes properly.",
    quickAnswer: {
      question: "How do I know if my fridge door seal needs replacing?",
      answer:
        "Close a strip of paper in the door and pull it. If it slides out easily anywhere around the gasket, the seal is leaking. Other signs are frost or water near the door, a torn or hardened gasket and a fridge that runs for longer than it used to. We fit new door seals on site across Harare.",
    },
    points: [
      "Household fridges, chest freezers and commercial cabinets",
      "Seal measured and matched to your model",
      "Door and hinges adjusted so the seal closes flat",
      "Fitted at your address anywhere in Harare",
    ],
    picture: "doorSeal",
    pictureAlt: "Technician fitting a new door seal on a fridge in Harare",
    crumbs: [{ name: "Door seal replacement", path: "/fridge-door-seal-replacement" }],
    whatsappMessage: "Hi Harare Fridge Repairs, I need a fridge door seal replaced. My suburb is: ___ and the fridge is: ___",
    sections: [
      {
        kind: "text",
        heading: "Why a door seal matters more than it looks",
        paragraphs: [
          "The door seal, or gasket, is a magnetic rubber strip that grips the cabinet and keeps cold air in. Every time the door opens it flexes, and after years of use in a warm kitchen it hardens, shrinks and tears, usually near the hinges. A seal that no longer grips all the way round leaks cold air out and humid air in, all day and all night.",
          "That leak is behind a surprising number of the faults we are called to: frost and ice near the door, water under the drawers, sweating on the outside of the cabinet, a fridge that runs constantly, higher electricity use and eventually a compressor that has worked itself to death. A new seal is one of the least expensive parts on a fridge and one of the most effective repairs.",
        ],
      },
      {
        kind: "list",
        heading: "Signs your fridge needs a new door seal",
        items: [
          "A strip of paper closed in the door slides out with no resistance",
          "Visible gaps, splits or flattened sections, often at the corners",
          "Frost or ice building up near the door opening",
          "Condensation or water droplets on the outside of the cabinet",
          "Black mould in the folds that does not clean off",
          "The fridge runs all day and the sides stay warm",
        ],
      },
      {
        kind: "feature",
        eyebrow: "Done properly",
        heading: "Fitting a seal is more than pushing it into a groove",
        paragraphs: [
          "Some seals push into a channel, others are held by screws under the door liner, and on many freezers the seal is part of the door panel. We identify the fixing method, measure the door, and source the correct profile and size for your fridge.",
          "Once the new seal is in, we check the door is level and square, adjust the hinges if the door has dropped, and warm the seal if needed so it settles and grips evenly. We finish with a paper test all the way round. If the door itself has warped or the hinge is broken, we tell you before you pay for a seal that cannot work.",
        ],
        picture: "doorSeal",
        pictureAlt: "Technician checking a fridge door gasket for gaps by hand",
        reverse: true,
      },
      {
        kind: "chips",
        heading: "Related guides",
        items: [
          { href: "/problems/fridge-door-seal-problems", label: "Door seal problems" },
          { href: "/problems/ice-build-up", label: "Ice build up" },
          { href: "/problems/fridge-running-constantly", label: "Fridge running constantly" },
          { href: "/problems/fridge-hot-on-the-sides", label: "Fridge hot on the sides" },
          { href: "/chest-freezer-repairs", label: "Chest freezer repairs" },
          { href: "/commercial-upright-fridge-repairs", label: "Commercial upright fridges" },
        ],
      },
      { kind: "cards", heading: "Other fridge services in Harare", items: coreServiceCards, columns: 4 },
    ],
    faqs: [
      {
        question: "Can I replace a fridge door seal myself?",
        answer:
          "On some fridges the seal pushes into a channel and a careful owner can fit one. The hard parts are getting the correct seal for your model and adjusting the door so it closes flat. If the door has dropped, a new seal alone will not fix the leak.",
      },
      {
        question: "Do you have seals for my fridge?",
        answer:
          "We source seals to suit the common household and commercial models in Harare. Send us the brand and model, or a photo of the rating plate inside the fridge, and we will confirm before we come.",
      },
      {
        question: "Can a door seal be repaired instead of replaced?",
        answer:
          "Sometimes. A seal that is dirty or has a fold can be cleaned and reshaped with gentle heat. A seal that is torn, brittle or shrunken needs replacing.",
      },
      {
        question: "Do you replace seals on commercial fridges?",
        answer:
          "Yes. Underbar fridges, commercial uprights, display fridges and cold room doors all have seals that wear out with heavy use, and we replace them on site.",
      },
    ],
    cta: {
      title: "Door not sealing? We can fit a new gasket.",
      text: "Call 0782 886 252 or WhatsApp a photo of the seal and the rating plate. We cover all of Harare, 24 hours a day.",
    },
    schema: {
      serviceName: "Fridge door seal replacement in Harare",
      serviceDescription: "Supply and fitting of door gaskets on household and commercial fridges and freezers at your address in Harare, Zimbabwe.",
      serviceType: "Refrigerator door gasket replacement",
    },
  },

  {
    slug: "fridge-fan-motor-replacement",
    shortName: "Fan motor replacement",
    cardText: "Noisy or failed evaporator and condenser fans on frost free and commercial fridges, replaced on site.",
    path: "/fridge-fan-motor-replacement",
    title: "Fridge Fan Motor Replacement Harare | Noisy & Failed Fans",
    description:
      "Fridge fan motor replacement in Harare. Noisy, seized or failed evaporator and condenser fans on frost free and commercial fridges, replaced on site, 24/7.",
    eyebrow: "Fan motor replacement in Harare",
    h1: "Fridge Fan Motor Replacement in Harare",
    lead:
      "On a frost free fridge the fans do as much work as the gas. When the evaporator fan in the freezer fails, cold air stops reaching the fridge section. When the condenser fan at the back fails, the compressor overheats. Harare Fridge Repairs tests and replaces fridge fan motors at your home or business.",
    quickAnswer: {
      question: "Why is my fridge fan noisy or not working?",
      answer:
        "A squealing, ticking or scraping fan usually has a worn bearing or a blade catching on ice. A fan that has stopped leaves the fridge warm while the freezer stays cold on frost free fridges, or makes the compressor overheat if it is the condenser fan. We find out why the fan failed, including any defrost fault behind the ice, and replace it on site.",
    },
    points: [
      "Evaporator fans in frost free freezers",
      "Condenser fans on household and commercial units",
      "Noise diagnosed before parts are replaced",
      "Fitted at your address across Harare, 24/7",
    ],
    picture: "fan",
    pictureAlt: "Technician inspecting a fridge evaporator fan motor",
    crumbs: [{ name: "Fan motor replacement", path: "/fridge-fan-motor-replacement" }],
    whatsappMessage: "Hi Harare Fridge Repairs, my fridge fan is noisy or not working. My suburb is: ___ and the fridge is: ___",
    sections: [
      {
        kind: "text",
        heading: "What the fans in your fridge do",
        paragraphs: [
          "Most frost free fridges have an evaporator fan, and many also have a condenser fan. The evaporator fan sits behind the back panel of the freezer and blows air across the cold evaporator into both compartments. The condenser fan, on many fridges and almost all commercial units, sits near the compressor and pulls air across the condenser so the heat taken out of the cabinet can escape.",
          "When the evaporator fan fails, the freezer may stay cold while the fridge section warms up, and frost may build up around the vent. When the condenser fan fails, the compressor runs hot, trips on its overload and the whole fridge cools poorly. Both usually give warning first: a chirp, a grind or a rattle that comes and goes.",
        ],
      },
      {
        kind: "list",
        heading: "Signs of a failing fridge fan",
        items: [
          "Chirping, squealing or grinding from inside the freezer that stops when the door opens",
          "Rattling or whirring from the back of the fridge at floor level",
          "Freezer cold but the fridge section warm",
          "Compressor very hot and cutting out on commercial units",
          "Frost building up around the freezer air vent",
          "No air movement at the vents when the door switch is pressed",
        ],
      },
      {
        kind: "feature",
        eyebrow: "Diagnosis first",
        heading: "Noise is not always a dead fan",
        paragraphs: [
          "A fan blade scraping on ice sounds just like a failed bearing, and the cure is completely different. If ice has built up around the fan, the defrost system has failed, and a new fan will soon be scraping again. Our technician removes the panel, checks for ice, tests the motor and its supply, and only then fits a new fan.",
          "We carry common universal and model-specific fan motors, and we source exact replacements for fridges with electronically controlled fans, where the board needs a matching motor.",
        ],
        picture: "noise",
        pictureAlt: "Technician shining a torch on the fan at the top of an open fridge compartment",
        reverse: true,
      },
      {
        kind: "chips",
        heading: "Related guides",
        items: [
          { href: "/problems/fridge-making-noise", label: "Fridge making noise" },
          { href: "/problems/fridge-warm-freezer-cold", label: "Fridge warm but freezer cold" },
          { href: "/problems/fridge-not-cooling", label: "Fridge not cooling" },
          { href: "/fridge-defrost-repairs", label: "Defrost system repairs" },
          { href: "/side-by-side-fridge-repairs", label: "Side by side fridges" },
          { href: "/beverage-chiller-repairs", label: "Beverage chillers" },
        ],
      },
      { kind: "cards", heading: "Other fridge services in Harare", items: coreServiceCards, columns: 4 },
    ],
    faqs: [
      {
        question: "Can a fridge work without the fan?",
        answer:
          "Not properly. Without the evaporator fan, a frost free fridge cannot move cold air into the fridge section. Without the condenser fan, the compressor overheats. Switching off a noisy fan to stop the sound will make the fridge warm.",
      },
      {
        question: "Why is my fridge fan noisy only sometimes?",
        answer:
          "Worn bearings are often noisy when cold and quieter once warm, and a fan touching ice gets louder as the ice grows. Both are worth checking before the fan stops completely.",
      },
      {
        question: "How long does a fan replacement take?",
        answer:
          "It depends on the model and on whether ice has to be cleared first, and the technician will tell you on site. If the fan has failed because of ice, the defrost fault is repaired in the same visit where parts allow.",
      },
      {
        question: "Do you replace fans on commercial fridges?",
        answer:
          "Yes. We replace condenser and evaporator fans on beverage chillers, display fridges, underbar units and cold rooms, where long running hours wear them out sooner.",
      },
    ],
    cta: {
      title: "Noisy or silent fridge fan? We can replace it.",
      text: "Call 0782 886 252 or WhatsApp a short video with the sound. We cover all of Harare, 24 hours a day.",
    },
    schema: {
      serviceName: "Fridge fan motor replacement in Harare",
      serviceDescription: "Diagnosis and replacement of evaporator and condenser fan motors on household and commercial fridges across Harare, Zimbabwe.",
      serviceType: "Refrigerator fan motor replacement",
    },
  },

  {
    slug: "fridge-defrost-repairs",
    shortName: "Defrost system repairs",
    cardText: "Defrost heaters, timers, sensors and drains on frost free fridges, repaired so the ice stays away.",
    path: "/fridge-defrost-repairs",
    title: "Fridge Defrost Repairs Harare | Heater, Timer & Sensor Fixes",
    description:
      "Defrost heater, timer, bimetal, sensor and drain repairs on frost free fridges and freezers in Harare, done at your home so the ice does not come back. 24/7.",
    eyebrow: "Defrost system repairs in Harare",
    h1: "Frost Free Fridge Defrost Repairs in Harare",
    lead:
      "A frost free fridge melts its own frost automatically, a few times a day. When one part of that defrost system fails, ice builds up behind the freezer panel until air stops flowing and the fridge goes warm. Harare Fridge Repairs clears the ice, finds the failed part and replaces it at your address, so the problem does not return in a fortnight.",
    quickAnswer: {
      question: "Why does my frost free fridge keep icing up?",
      answer:
        "A frost free fridge melts the frost off its evaporator a few times a day with a heater, controlled by a timer, a bimetal thermostat or a sensor. When one of those parts fails, ice builds up behind the freezer panel, airflow stops and the fridge section warms up. Defrosting it by hand only helps for a while: the failed part has to be found and replaced.",
    },
    points: [
      "Defrost heaters, timers, bimetals and sensors",
      "Frozen and blocked drains cleared and drain heaters replaced",
      "A test defrost cycle run before we leave",
      "Repaired at home across Harare, 24 hours a day",
    ],
    picture: "freezerIce",
    pictureAlt: "Ice built up on the evaporator of a frost free fridge awaiting defrost repair",
    crumbs: [{ name: "Defrost system repairs", path: "/fridge-defrost-repairs" }],
    whatsappMessage: "Hi Harare Fridge Repairs, my frost free fridge is icing up. My suburb is: ___ and the fridge is: ___",
    sections: [
      {
        kind: "text",
        heading: "How the defrost system works, and how it fails",
        paragraphs: [
          "Behind the back panel of a frost free freezer is the evaporator, the coldest part of the fridge. Moisture from the air freezes onto it as frost. A few times a day the fridge stops cooling and switches on a heater under the evaporator to melt that frost, and the water runs down a drain to a tray on the compressor, where it evaporates.",
          "The heater is switched by a timer or the control board, and protected by a bimetal thermostat or sensor that stops it once the coil is clear. If the heater burns out, the timer sticks, the bimetal fails or the sensor drifts, the frost is never melted. Within days the coil and the air duct are blocked with ice. A frozen or blocked drain causes a similar mess, leaving a sheet of ice in the bottom of the freezer or water in the fridge.",
        ],
      },
      {
        kind: "list",
        heading: "Signs the defrost system has failed",
        items: [
          "Thick frost or ice on the back panel of the freezer",
          "Freezer cold but the fridge section warm",
          "Fan scraping or grinding inside the freezer",
          "A sheet of ice in the bottom freezer drawer",
          "Water under the crisper drawers in the fridge section",
          "Cooling comes back for a while after a manual defrost, then fails again",
        ],
      },
      {
        kind: "feature",
        eyebrow: "Repairing the cause",
        heading: "A manual defrost is not a repair",
        paragraphs: [
          "Switching the fridge off for a day melts the ice, and the fridge will cool again for a week or two. That is useful to confirm the diagnosis, but the failed part is still there. We clear the ice safely with the panel off, then test the heater, the bimetal, the timer or board output and the sensor until we find the part that failed.",
          "We replace that part, clear and check the drain and fit a drain heater if the model has one, then force a defrost cycle to prove the system works before refitting the panel.",
        ],
        picture: "freezerIce",
        pictureAlt: "Technician clearing ice from a freezer evaporator during a defrost repair",
        reverse: true,
      },
      {
        kind: "chips",
        heading: "Related guides",
        items: [
          { href: "/problems/ice-build-up", label: "Ice build up" },
          { href: "/problems/fridge-warm-freezer-cold", label: "Fridge warm but freezer cold" },
          { href: "/problems/fridge-leaking-water", label: "Fridge leaking water" },
          { href: "/how-to-defrost-a-freezer", label: "How to defrost a freezer" },
          { href: "/combi-fridge-repairs", label: "Combi fridge repairs" },
          { href: "/upright-freezer-repairs", label: "Upright freezer repairs" },
        ],
      },
      { kind: "cards", heading: "Other fridge services in Harare", items: coreServiceCards, columns: 4 },
    ],
    faqs: [
      {
        question: "Why does my frost free fridge keep icing up?",
        answer:
          "Because something in the defrost system has failed: the heater, the timer or board output, the bimetal or the sensor. A door that does not seal can also overload the system with moisture. We test each part to find out which.",
      },
      {
        question: "Can you repair the defrost system at home?",
        answer:
          "Yes. Heaters, bimetals, timers, sensors and drain heaters are all replaced in your kitchen. The fridge does not need to go to a workshop.",
      },
      {
        question: "Do I need to defrost the fridge before you arrive?",
        answer:
          "It helps if you can. Switching the fridge off with the doors open for several hours before the visit means the technician can test the parts sooner. Put towels down for the water and move the food to a cool box.",
      },
      {
        question: "Does an iced up fridge need gas?",
        answer:
          "No. Ice on the evaporator shows the system is making cold. The problem is the defrost. Regassing an iced fridge wastes money and does not fix the fault.",
      },
    ],
    cta: {
      title: "Frost free fridge full of ice? We fix the defrost.",
      text: "Call 0782 886 252 or WhatsApp a photo of the ice. Technicians across Harare, 24 hours a day.",
    },
    schema: {
      serviceName: "Fridge defrost system repairs in Harare",
      serviceDescription: "Repair of defrost heaters, timers, bimetal thermostats, sensors and drains on frost free fridges and freezers across Harare, Zimbabwe.",
      serviceType: "Refrigerator defrost system repair",
    },
  },

  {
    slug: "fridge-control-board-repairs",
    shortName: "Control board repairs",
    cardText: "Electronic control boards, displays, sensors and inverter drivers on modern fridges, tested and repaired.",
    path: "/fridge-control-board-repairs",
    title: "Fridge Control Board Repairs Harare | PCB, Sensors, Inverters",
    description:
      "Fridge control board (PCB) repairs in Harare. Dead displays, error codes, failed sensors and inverter boards on Samsung, LG, Hisense, Defy and more, 24/7.",
    eyebrow: "Control board repairs in Harare",
    h1: "Fridge Control Board and Electronics Repairs in Harare",
    lead:
      "Modern fridges are run by an electronic control board that reads sensors, drives the fans, controls the defrost and, on inverter models, powers the compressor. Power surges are hard on these boards. Harare Fridge Repairs tests the board and everything around it at your address, so you only replace what has failed.",
    quickAnswer: {
      question: "Can a fridge control board be repaired?",
      answer:
        "Often the fault is not the board itself. Many board faults turn out to be a failed sensor or a burnt connector, which costs far less to fix. Our technician checks the supply, reads any fault codes, tests the sensors and the board outputs, and replaces only the part that has failed, including the board when it really is the cause.",
    },
    points: [
      "Main boards, display boards and inverter drivers",
      "Temperature sensors tested against their specification",
      "Error codes read and explained",
      "Diagnosed at your home across Harare",
    ],
    picture: "controlBoard",
    pictureAlt: "Technician testing a fridge electronic control board",
    crumbs: [{ name: "Control board repairs", path: "/fridge-control-board-repairs" }],
    whatsappMessage: "Hi Harare Fridge Repairs, my fridge display or control board has a problem. My suburb is: ___ and the fridge is: ___",
    sections: [
      {
        kind: "text",
        heading: "What the control board does",
        paragraphs: [
          "On an older fridge a mechanical thermostat switches the compressor on and off. On most fridges sold in Harare today, that job belongs to a control board. It reads temperature sensors in each compartment and on the evaporator, decides when to run the compressor and fans, when to defrost, and what to show on the display. On inverter fridges a separate driver board varies the compressor speed.",
          "Boards fail most often after a surge, when power returns after load shedding, or from moisture reaching connectors. But a board is also blamed for faults it did not cause. A failed sensor, fan or defrost heater can make a healthy board show an error or stop cooling. That is why we test the parts around the board before condemning it.",
        ],
      },
      {
        kind: "list",
        heading: "Signs of a control board or sensor fault",
        items: [
          "Display dead or flickering, or buttons not responding",
          "An error code or flashing light on the display",
          "Fridge or freezer temperature wildly wrong despite the setting",
          "Compressor not starting on an inverter fridge although the board has power",
          "Fans or defrost not working with no fault in the parts themselves",
          "Fridge dead straight after a power cut or a surge",
        ],
      },
      {
        kind: "feature",
        eyebrow: "Test before replace",
        heading: "Boards are expensive, so we prove the fault first",
        paragraphs: [
          "Our technician checks the supply to the board, reads any fault codes, measures the sensors against their resistance chart and checks the outputs to the compressor, fans and heater. Many 'board faults' turn out to be a sensor or connector repair that costs far less than a board.",
          "When the board really has failed, we explain the options: a replacement board for your model, or a repair of the damaged section of the board where that is reliable. You get the price before anything is ordered.",
        ],
        picture: "electronics",
        pictureAlt: "Technician using a multimeter on fridge electronics",
        reverse: true,
      },
      {
        kind: "chips",
        heading: "Related guides",
        items: [
          { href: "/problems/fridge-not-switching-on", label: "Fridge not switching on" },
          { href: "/problems/fridge-freezing-food", label: "Fridge freezing food" },
          { href: "/fridge-power-surge-repairs", label: "Power surge damage" },
          { href: "/protect-fridge-from-power-cuts", label: "Protecting your fridge from power cuts" },
          { href: "/samsung-fridge-repairs", label: "Samsung fridge repairs" },
          { href: "/lg-fridge-repairs", label: "LG fridge repairs" },
          { href: "/french-door-fridge-repairs", label: "French door fridges" },
        ],
      },
      { kind: "cards", heading: "Other fridge services in Harare", items: coreServiceCards, columns: 4 },
    ],
    faqs: [
      {
        question: "Can a fridge control board be repaired?",
        answer:
          "Sometimes. Burnt relays, fuses and some power supply components can be replaced on the board. Where the damage is widespread or the board is sealed, a replacement board for your model is the reliable option. We tell you which applies after testing.",
      },
      {
        question: "My fridge shows an error code. What does it mean?",
        answer:
          "Codes differ by brand and model, and often point to a sensor, fan or defrost circuit rather than the board itself. Send us a photo of the display and the model number and we can tell you what it usually means.",
      },
      {
        question: "Do you repair inverter fridges?",
        answer:
          "Yes. We test the inverter driver board and the compressor together, because a driver fault and a compressor fault can look the same. We work on Samsung, LG, Hisense and other inverter fridges.",
      },
      {
        question: "How do I protect my fridge board from surges?",
        answer:
          "A good surge protector or a voltage protector with a start delay, and switching the fridge off at the wall during long outages, make a real difference. Our guide on protecting your fridge from power cuts has the details.",
      },
    ],
    cta: {
      title: "Display dead or error code showing?",
      text: "Call 0782 886 252 or WhatsApp a photo of the display and the rating plate. We cover all of Harare, 24 hours a day.",
    },
    schema: {
      serviceName: "Fridge control board repairs in Harare",
      serviceDescription: "Testing and repair or replacement of fridge control boards, display boards, inverter drivers and temperature sensors across Harare, Zimbabwe.",
      serviceType: "Refrigerator electronic control repair",
    },
  },

  {
    slug: "fridge-power-surge-repairs",
    shortName: "Power surge damage repairs",
    cardText: "Fridges that died after load shedding or a surge: relays, boards, thermostats and compressors tested and repaired.",
    path: "/fridge-power-surge-repairs",
    title: "Fridge Power Surge Damage Repairs Harare | Load Shedding",
    description:
      "Fridge power surge and load shedding damage repairs in Harare. Start relays, overloads, fuses, boards and compressors tested and repaired on site, 24/7.",
    eyebrow: "Power surge damage repairs in Harare",
    h1: "Fridge Power Surge Damage Repairs in Harare",
    lead:
      "Load shedding and voltage swings are among the most common causes of sudden fridge failures in Harare. When the power comes back with a spike, or comes back too low, the most sensitive parts of the fridge take the damage. Harare Fridge Repairs tests each part in turn at your address and repairs only what the surge actually broke.",
    quickAnswer: {
      question: "Can a fridge be repaired after a power surge?",
      answer:
        "Usually, yes. A surge after load shedding most often damages the control or inverter board, a sensor, the start relay or the fridge guard, and sometimes the compressor. We test each part to find what failed, repair the fridge on site, and recommend a fridge guard with a start delay so it does not happen again.",
    },
    points: [
      "Start relays, overloads and capacitors",
      "Control boards, display boards and fuses",
      "Thermostats and compressors tested, not assumed",
      "Advice on protecting the fridge next time",
    ],
    picture: "compressorTest",
    pictureAlt: "Technician testing a fridge for power surge damage with a multimeter",
    crumbs: [{ name: "Power surge damage repairs", path: "/fridge-power-surge-repairs" }],
    whatsappMessage: "Hi Harare Fridge Repairs, my fridge stopped working after a power cut. My suburb is: ___ and the fridge is: ___",
    sections: [
      {
        kind: "text",
        heading: "What a power cut does to a fridge",
        paragraphs: [
          "Two things happen when power returns. First, there can be a brief voltage spike that electronic parts are not built to survive. Second, every fridge, freezer and pump on the line tries to start at the same moment, so the voltage can sag well below normal for a few seconds. A compressor trying to start at low voltage, or against high pressure because it was switched off only moments earlier, draws a heavy current that strains the start relay, the overload and the motor windings.",
          "The damage depends on the fridge. Older mechanical fridges usually lose a start relay or overload. Electronic and inverter fridges are more likely to lose a fuse, a power supply component or the whole control board. In the worst cases the compressor windings fail.",
        ],
      },
      {
        kind: "list",
        heading: "Common surge and power cut damage",
        items: [
          "Fridge completely dead, no light and no display",
          "Light and display work but the compressor never starts",
          "Hum and click every few minutes with no cooling",
          "Fridge trips the earth leakage when plugged in",
          "Burning smell from the back after the power returned",
          "Error code or flashing display on an electronic fridge",
        ],
      },
      {
        kind: "feature",
        eyebrow: "Test, then repair",
        heading: "Most surge damage is a modest repair",
        paragraphs: [
          "A fridge that has died after a power cut is rarely beyond repair. Our technician checks the supply and the socket, then works through the plug and cord, the start relay and overload, the thermostat or board, and the compressor windings and insulation, in that order. Usually the fault is found in the first few parts, which are inexpensive.",
          "Once the fridge is running, we talk through practical protection: a surge protector or a voltage protector with a start delay, waiting a few minutes before switching back on, and switching off at the wall during long outages.",
        ],
        picture: "compressor",
        pictureAlt: "Start relay and overload on a fridge compressor being inspected",
        reverse: true,
      },
      {
        kind: "chips",
        heading: "Related guides",
        items: [
          { href: "/protect-fridge-from-power-cuts", label: "Protecting your fridge from power cuts" },
          { href: "/problems/fridge-not-switching-on", label: "Fridge not switching on" },
          { href: "/problems/fridge-clicking-on-and-off", label: "Fridge clicking on and off" },
          { href: "/problems/fridge-tripping-power", label: "Fridge tripping the power" },
          { href: "/fridge-control-board-repairs", label: "Control board repairs" },
          { href: "/compressor-replacement", label: "Compressor replacement" },
        ],
      },
      { kind: "cards", heading: "Other fridge services in Harare", items: coreServiceCards, columns: 4 },
    ],
    faqs: [
      {
        question: "Which parts does a power surge usually damage?",
        answer:
          "Usually a start relay, an overload, a fuse or a component on the control board, all of which can be repaired or replaced. A failed compressor is the less common outcome and is confirmed with tests before any replacement is suggested.",
      },
      {
        question: "Can a power surge damage the compressor?",
        answer:
          "It can, but it is less common than relay, overload or board damage. Repeated low-voltage restarts are harder on a compressor than a brief spike. We measure the windings and insulation before a compressor is condemned.",
      },
      {
        question: "Does a surge protector really help?",
        answer:
          "A good one helps with spikes, and a voltage protector with a start delay also protects against the low-voltage restarts that damage compressors. Neither is a guarantee, but both reduce the risk considerably.",
      },
      {
        question: "How quickly can you come out?",
        answer:
          "We work 24 hours a day across Harare, and when you call we tell you honestly when we can arrive. Until then, keep the fridge closed and switched off at the wall.",
      },
    ],
    cta: {
      title: "Fridge damaged by a power surge? We can help.",
      text: "Call 0782 886 252 or WhatsApp us your suburb and what the fridge is doing. Technicians across Harare, 24 hours a day.",
    },
    schema: {
      serviceName: "Fridge power surge damage repairs in Harare",
      serviceDescription: "Testing and repair of fridges and freezers damaged by power cuts, load shedding and voltage surges across Harare, Zimbabwe.",
      serviceType: "Refrigerator electrical repair",
    },
  },

  {
    slug: "fridge-servicing",
    shortName: "Fridge servicing",
    cardText: "Preventive servicing for home fridges and planned maintenance for shops, restaurants and butcheries.",
    path: "/fridge-servicing",
    title: "Fridge Servicing & Maintenance Harare | Homes & Businesses",
    description:
      "Fridge and freezer servicing in Harare: condenser cleaning, seal, drain and fan checks, temperature and electrical tests, plus planned maintenance for shops.",
    eyebrow: "Fridge servicing in Harare",
    h1: "Fridge and Freezer Servicing in Harare",
    lead:
      "Most fridge breakdowns give plenty of warning: dust on the condenser, a tired seal, a drain starting to block, a fan beginning to chirp. A service catches those before they become a callout. Harare Fridge Repairs services household fridges and freezers and provides planned maintenance for commercial refrigeration across Harare.",
    quickAnswer: {
      question: "What does a fridge service include?",
      answer:
        "A service cleans the condenser coils, checks the condenser and evaporator fans, inspects and paper tests the door seals, flushes the defrost drain, measures the fridge and freezer temperatures and checks the compressor's current and start parts. It is done at your address, and the technician talks you through what was found. Businesses can book planned visits.",
    },
    points: [
      "Condenser coils cleaned and airflow checked",
      "Door seals, drains and fans inspected",
      "Temperatures and electrical draw measured",
      "Planned visits for shops, restaurants and butcheries",
    ],
    picture: "condenser",
    pictureAlt: "Technician cleaning the condenser coils of a fridge during a service",
    crumbs: [{ name: "Fridge servicing", path: "/fridge-servicing" }],
    whatsappMessage: "Hi Harare Fridge Repairs, I would like to book a fridge service. My suburb is: ___ and the units are: ___",
    sections: [
      {
        kind: "list",
        heading: "What a fridge service includes",
        intro: "Every service is carried out at your address, and the technician talks you through what was found.",
        items: [
          "Condenser coils cleaned and the fan checked so the compressor can shed heat",
          "Door seals inspected and paper tested all the way round",
          "Defrost drain flushed and the drain tray cleaned",
          "Evaporator and condenser fans checked for noise and wear",
          "Fridge and freezer temperatures measured against the settings",
          "Compressor current and start components checked",
          "Plug, cord and socket inspected for heat damage",
          "Level, door alignment and ventilation gaps checked",
        ],
      },
      {
        kind: "text",
        heading: "Why servicing makes sense in Harare",
        paragraphs: [
          "Dust, heat and power cuts are hard on fridges. Dust on the condenser makes the compressor work longer and hotter. Hot weather in October and November adds to the load, and every restart after load shedding stresses the start components. A fridge that is clean, sealing well and correctly ventilated copes far better with all three.",
          "For businesses the case is even stronger. A beverage chiller, display fridge, butchery counter or cold room that fails on a busy weekend costs far more in lost stock and sales than a planned service. We agree a visit schedule that suits your trading hours.",
        ],
      },
      {
        kind: "feature",
        eyebrow: "For businesses",
        heading: "Planned maintenance for commercial refrigeration",
        paragraphs: [
          "We service underbar fridges, beverage chillers, multideck chillers, display freezers, butchery counters, ice machines and small cold rooms for shops, bars, restaurants, hotels, butcheries and clinics across Harare. Visits can be scheduled early, late or on quieter days.",
          "Each visit covers coil cleaning, seal and door checks, drain and fan checks, temperature checks and electrical checks, and we report anything that needs attention before it fails, with a price, so you can plan the repair.",
        ],
        picture: "commercial",
        pictureAlt: "Technician checking a fridge compressor and wiring with a multimeter during a service",
        reverse: true,
      },
      {
        kind: "chips",
        heading: "Related pages",
        items: [
          { href: "/commercial-fridge-repairs", label: "Commercial fridge repairs" },
          { href: "/cold-room-repairs", label: "Cold room repairs" },
          { href: "/multideck-chiller-repairs", label: "Multideck chillers" },
          { href: "/tips", label: "Fridge care tips" },
          { href: "/fridge-temperature-settings", label: "Correct fridge temperatures" },
          { href: "/problems/fridge-running-constantly", label: "Fridge running constantly" },
        ],
      },
      { kind: "cards", heading: "Other fridge services in Harare", items: coreServiceCards, columns: 4 },
    ],
    faqs: [
      {
        question: "How often should a fridge be serviced?",
        answer:
          "For a household fridge in a clean kitchen, a check every year or two is plenty. Commercial units in busy, dusty or hot spaces benefit from a service every few months. We will suggest a sensible interval after the first visit.",
      },
      {
        question: "Can I clean the condenser myself?",
        answer:
          "Yes, carefully. Unplug the fridge, then use a soft brush or a vacuum on the coils at the back or underneath. Do not bend the fins or pipes. Our fridge care tips page explains how.",
      },
      {
        question: "Do you service several fridges at one business?",
        answer:
          "Yes. We can service all the refrigeration at a site in one visit, so recurring problems are spotted early.",
      },
      {
        question: "Is a service worth it on an old fridge?",
        answer:
          "Often it is the best value thing you can do for an old fridge. Cleaning the condenser and replacing a tired seal can noticeably reduce running time, and we will tell you honestly if the fridge is close to the end of its life.",
      },
    ],
    cta: {
      title: "Book a fridge service in Harare.",
      text: "Call 0782 886 252 or WhatsApp us the number and type of units and your suburb. We come to you.",
    },
    schema: {
      serviceName: "Fridge servicing and maintenance in Harare",
      serviceDescription: "Preventive servicing of household fridges and freezers and planned maintenance of commercial refrigeration across Harare, Zimbabwe.",
      serviceType: "Refrigerator maintenance",
    },
  },

  {
    slug: "fridge-start-relay-replacement",
    shortName: "Start relay and overload replacement",
    cardText: "Compressor start relays, overload protectors and capacitors tested and replaced, the usual fix for a humming, clicking fridge.",
    path: "/fridge-start-relay-replacement",
    title: "Fridge Start Relay Replacement Harare | Hum & Click Fixed",
    description:
      "Fridge start relay, overload and capacitor replacement in Harare. Humming, clicking, not cooling after a power cut? Tested and fixed at your home, 24/7.",
    eyebrow: "Start relay replacement in Harare",
    h1: "Fridge Start Relay and Overload Replacement in Harare",
    lead:
      "When a fridge hums, clicks and then goes quiet every few minutes without cooling, the compressor is trying to start and failing. The cause is often not the compressor at all but the small parts clipped to its side: the start relay, the overload protector and, on some models, a capacitor. Harare Fridge Repairs tests them at your address and replaces the one that has failed, usually in a single visit.",
    quickAnswer: {
      question: "Why does my fridge hum and click but not start?",
      answer:
        "A hum followed by a click every minute or two is usually the compressor trying to start and its overload cutting it off. The cause is often a failed start relay, overload or capacitor, low voltage after a power cut, or occasionally a seized compressor. We test the start parts and the compressor and replace the part that has failed, usually in one short visit.",
    },
    points: [
      "PTC and current relays, overloads and start capacitors",
      "Tested with a meter before anything is replaced",
      "Compressor windings checked at the same time",
      "Fixed speed household fridges and freezers, and most commercial units",
    ],
    picture: "compressorTest",
    pictureAlt: "Technician testing the start relay on a fridge compressor with a meter",
    crumbs: [{ name: "Start relay and overload replacement", path: "/fridge-start-relay-replacement" }],
    whatsappMessage: "Hi Harare Fridge Repairs, my fridge hums and clicks but does not cool. My suburb is: ___ and the fridge is: ___",
    sections: [
      {
        kind: "text",
        heading: "What the start relay and overload do",
        paragraphs: [
          "A standard fixed speed fridge compressor has two windings: a run winding that keeps it turning and a start winding that helps it get going. The start relay switches the start winding in for the first second or two, then out again once the motor is up to speed. The overload protector sits beside it and cuts the power if the compressor draws too much current or gets too hot, then resets itself when it cools. Some add a start capacitor for a stronger start, or a run capacitor that keeps the start winding working while the motor runs. Inverter fridges have no start relay: an electronic board starts the compressor, and those faults are covered on our inverter fridge page.",
          "These are the parts that take the strain every time the compressor starts, and in Harare many of those starts are much harder than the designers planned for. Each time power returns after load shedding, the compressor may try to start at low voltage or against pressure that has not had time to settle. The relay and overload get hot, contacts wear, and the ceramic element inside a PTC relay can crack. When they fail, the compressor cannot start, and the overload clicks it off again and again.",
        ],
      },
      {
        kind: "list",
        heading: "Signs of a failed start relay or overload",
        items: [
          "A hum from the back, then a loud click, every few minutes",
          "The light and display work but the fridge never gets cold",
          "On a PTC starter, a rattle when our technician takes it off and shakes it, a sign that the ceramic disc inside has cracked",
          "The compressor is hot to the touch but not running",
          "The fridge stopped cooling straight after a power cut or a storm",
          "A burnt smell or blackened plastic at the compressor terminals",
        ],
      },
      {
        kind: "feature",
        eyebrow: "Test, then replace",
        heading: "Why we never condemn a compressor on the click alone",
        paragraphs: [
          "A humming and clicking fridge is one of the most often misdiagnosed faults we see. It is easy to assume the compressor has died, and some people are told to buy a new fridge. In our experience a large share of these fridges only need a relay, an overload or a capacitor, which are among the least expensive parts on the fridge.",
          "So our technician measures before replacing: the supply voltage at the socket while the compressor tries to start, the relay and overload, the capacitor if there is one, and the resistance and insulation of the compressor windings. If the windings are sound, a matched relay and overload are fitted and the start is checked with a clamp meter. If the windings have failed, we explain the options on our compressor replacement page before you spend anything.",
        ],
        picture: "compressor",
        pictureAlt: "Start relay and overload protector on the side of a fridge compressor",
        reverse: true,
      },
      {
        kind: "steps",
        heading: "Keeping the new relay alive",
        intro: "A replacement relay faces the same Harare power supply as the old one. These habits help it last.",
        items: [
          { title: "Use a voltage protector", text: "A plug-in voltage protector with a start delay holds the fridge off until the supply is steady after a power cut." },
          { title: "Wait before switching back on", text: "If you switch the fridge off during an outage, give it a few minutes after power returns so the pressures in the system can settle." },
          { title: "Clean the condenser", text: "A dusty condenser makes the compressor run hot, which trips the overload and wears the relay. Brush it clean twice a year." },
          { title: "Avoid long extension leads", text: "Thin, long leads drop the voltage just when the compressor needs it most. Plug the fridge straight into a wall socket." },
        ],
      },
      {
        kind: "chips",
        heading: "Related guides",
        items: [
          { href: "/problems/fridge-clicking-on-and-off", label: "Fridge clicking on and off" },
          { href: "/problems/fridge-compressor-problems", label: "Compressor problems" },
          { href: "/problems/fridge-not-cooling", label: "Fridge not cooling" },
          { href: "/problems/fridge-guard-red-light", label: "Fridge guard red light" },
          { href: "/fridge-power-surge-repairs", label: "Power surge damage repairs" },
          { href: "/protect-fridge-from-power-cuts", label: "Protecting your fridge from power cuts" },
          { href: "/inverter-fridge-repairs", label: "Inverter fridge repairs" },
        ],
      },
      { kind: "cards", heading: "Other fridge services in Harare", items: coreServiceCards, columns: 4 },
    ],
    faqs: [
      {
        question: "How do I know if it is the relay or the compressor?",
        answer:
          "From the outside they can look the same: a hum, a click and no cooling. The only reliable way is to test the relay, the overload and the compressor windings with a meter. That is the first thing our technician does.",
      },
      {
        question: "Can I replace a fridge start relay myself?",
        answer:
          "It is a small part, but it sits on live terminals next to a hot compressor, and fitting the wrong type can damage the motor. A relay must match the compressor model. We recommend leaving it to a technician who can also test the windings.",
      },
      {
        question: "Why did my relay fail again after a few months?",
        answer:
          "Something is making the compressor start hard: low voltage, frequent power cuts with instant restarts, a dirty condenser or a compressor that is starting to weaken. We look for the cause, not only the failed part.",
      },
      {
        question: "Do you replace relays on chest freezers and commercial fridges?",
        answer:
          "Yes. Chest freezers, upright freezers, bar fridges, beverage chillers and most commercial cabinets use the same kind of start parts, and we carry the common types on the vehicle.",
      },
    ],
    cta: {
      title: "Fridge humming and clicking but not cooling?",
      text: "Call 0782 886 252 or WhatsApp the brand and what you hear. We test and replace start relays across Harare, 24 hours a day.",
    },
    schema: {
      serviceName: "Fridge start relay and overload replacement in Harare",
      serviceDescription: "Testing and replacement of fridge and freezer compressor start relays, overload protectors and capacitors at your address in Harare, Zimbabwe.",
      serviceType: "Refrigerator compressor start component replacement",
    },
  },
]
