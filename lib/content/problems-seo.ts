import type { ProblemRecord } from "./problems"

/**
 * Two fault guides from the December 2026 SEO pass (see advice-seo.ts for
 * the other eight pages). Each answers a symptom search that no other
 * guide on the site covers.
 */
export const seoProblems: ProblemRecord[] = [
  {
    slug: "fridge-light-not-working",
    name: "Fridge light not working",
    question: "Why is the light in my fridge not working?",
    quickAnswer:
      "If the fridge is still cold, a dead interior light is usually a blown bulb, a failed LED strip or a faulty door switch, and occasionally a loose connector or a fault on the control board. If the light is off and the fridge is warm and silent too, the problem is power to the whole fridge, not the light. A door switch fault is worth fixing quickly, because on many frost free fridges the same switch controls the fan.",
    cardText: "Dark inside but still cold? Usually a bulb, an LED strip or the door switch.",
    title: "Fridge Light Not Working? Bulb, LED & Door Switch Fixes",
    description:
      "Fridge light not working but the fridge still cold? It is usually a bulb, LED strip or door switch. How to tell, what is safe to try and when to call us in Harare.",
    h1: "Fridge Light Not Working? Here Is What to Check",
    lead:
      "Opening the fridge to darkness is annoying rather than urgent, as long as the food is still cold. But the light is wired through the same door switch and, on many fridges, the same control board that run other parts of the fridge, so it is worth knowing what has failed. This guide helps you tell a simple bulb from a fault that needs a technician.",
    points: [
      "Still cold? Usually a bulb, an LED or the door switch",
      "Dark, silent and warm? It is a power problem",
      "A stuck door switch can stop the fan on frost free fridges",
      "LED strips and boards are replaced on site",
    ],
    intro: [
      "Older and simpler fridges use a small appliance bulb behind a clear cover near the thermostat. When the door opens, a spring-loaded switch in the door frame closes and the bulb lights. Most newer fridges use LED strips or LED modules instead, which last far longer but cannot usually be changed like a bulb: the whole LED unit, and sometimes a small driver board, is replaced.",
      "On many frost free fridges the same door switch also tells the fridge the door is open, so it can stop the evaporator fan and avoid blowing cold air out into the kitchen. If that switch fails, the light may stay dark and the fan may not run properly with the door closed, and the fridge can slowly warm up. That is why a dead light together with poor cooling deserves a call rather than a new bulb.",
      "First, look at the rest of the fridge. If it is cold and you can hear it running, the fault is in the light circuit. If the display is dark, nothing hums and the food is warming, the fridge has lost power altogether and our guide to a fridge that is not switching on is the place to start.",
    ],
    causes: [
      { title: "Blown bulb", text: "The most common cause on fridges with a bulb. Unplug the fridge, remove the cover and fit a new appliance bulb of the same type and wattage." },
      { title: "Failed LED strip or module", text: "LEDs last a long time but do fail, often after a power surge. The LED unit, and on some models its driver, is replaced as a part." },
      { title: "Faulty door switch", text: "The switch in the door frame wears, sticks or corrodes. The light stays off, or stays on with the door closed, and on frost free fridges the fan can be affected." },
      { title: "Loose or corroded connector", text: "Moisture inside the fridge can corrode the lamp holder or the plug on the LED wiring, breaking the circuit." },
      { title: "Control or light board fault", text: "On electronic fridges the board switches the light. A surge after load shedding can damage that output while the fridge keeps cooling." },
      { title: "A mode or timer, not a fault", text: "Some models switch the light off by themselves if the door is left open for a long time, or have a holiday or Sabbath mode that turns it off. Check the manual or display." },
    ],
    checks: [
      "Is the fridge still cold, and can you hear it running?",
      "Is the display or control panel lit, if your fridge has one?",
      "Press the door switch in the frame with your finger. Does the light flicker or the fan inside stop or start?",
      "Does your fridge use a bulb behind a cover, or LED strips built into the walls or ceiling?",
      "Did the light stop working after a power cut or a storm?",
    ],
    dontDo: [
      "Do not change a bulb with the fridge plugged in. Switch off at the wall first, and let a hot bulb cool before you touch it.",
      "Do not fit a higher wattage bulb or an ordinary household bulb. It can melt the cover and adds heat inside the fridge. Use the same type of appliance bulb.",
      "Do not tape the door switch down or bypass it to make the light work. On many fridges it also controls the fan, and a bypassed switch can upset cooling.",
    ],
    faqs: [
      {
        question: "Is it safe to keep using a fridge with no light?",
        answer:
          "Usually, yes, as long as the fridge is cold. Keep an eye on the temperature, because a faulty door switch can also affect the fan on frost free fridges. If the fridge starts to warm up, call us.",
      },
      {
        question: "Can I replace an LED fridge light myself?",
        answer:
          "On most fridges the LED is a module or strip wired into the cabinet, sometimes with a separate driver, rather than a bulb you can screw in. It is a quick job for a technician with the right part.",
      },
      {
        question: "My fridge light stays on when the door is closed. Is that a problem?",
        answer:
          "Yes. A light that stays on adds heat inside the fridge and usually means the door switch is stuck or the board is not seeing the door close. On many frost free fridges the fan is affected too. Have the switch checked.",
      },
      {
        question: "The light is on but the fridge is not cooling. Is that related?",
        answer:
          "A working light only shows that power is reaching the fridge. A fridge that lights up but stays warm usually has a cooling fault such as a failed fan, defrost part, thermostat or start relay. See our fridge not cooling guide.",
      },
      {
        question: "Do you repair fridge lights on all brands?",
        answer:
          "Yes. We replace bulbs, LED strips, door switches and light boards on Samsung, LG, Hisense, Defy, Bosch and the other brands we repair, at your address anywhere in Harare.",
      },
    ],
    related: ["fridge-not-switching-on", "fridge-not-cooling", "fridge-warm-freezer-cold", "fridge-error-code"],
    services: [
      { href: "/fridge-repairs", label: "Fridge repairs" },
      { href: "/fridge-control-board-repairs", label: "Control board repairs" },
      { href: "/fridge-fan-motor-replacement", label: "Fan motor replacement" },
      { href: "/fridge-power-surge-repairs", label: "Power surge repairs" },
    ],
    picture: "electronics",
    pictureAlt: "Technician testing the light circuit and door switch on a fridge",
  },
  {
    slug: "fridge-beeping",
    name: "Fridge beeping",
    question: "Why is my fridge beeping?",
    quickAnswer:
      "Most beeping fridges are warning that a door is not fully closed, or that the fridge or freezer is too warm, often after a power cut or after loading warm food. Close the doors firmly and give it time to cool. If it keeps beeping with the doors shut, shows an error code, or beeps for no reason, there is a fault with a door, a sensor, the touch panel or the control board, and a technician should check it.",
    cardText: "Usually a door alarm or a temperature alarm. If it never stops, a sensor or board fault.",
    title: "Fridge Beeping? Door, Temperature & Error Alarms Explained",
    description:
      "Fridge beeping and will not stop? It is usually a door or temperature alarm, sometimes an error code or board fault. What each beep means and when to call.",
    h1: "Fridge Beeping? What the Alarm Is Telling You",
    lead:
      "Modern fridges talk. A beep can mean a door is open, the freezer has warmed up, a filter needs changing or the electronics have found a fault. Most beeps are the fridge doing its job, but a fridge that beeps non-stop with the doors shut, or beeps at random in the middle of the night, needs attention. This guide explains how to tell which is which.",
    points: [
      "Door alarm: a door is open or not sealing",
      "Temperature alarm: often after a power cut",
      "Error codes and constant beeping: a fault",
      "Sensors, switches and boards repaired on site",
    ],
    intro: [
      "Fridges with an electronic control board, which includes most Samsung, LG, Hisense, Bosch, Whirlpool and other frost free, side by side and French door models, use a buzzer to get your attention. The two alarms you will hear most are the door alarm, which sounds when a door has been open for a while, and the temperature alarm, which sounds when the inside of the fridge or freezer has risen above a safe level.",
      "In Harare the temperature alarm often follows load shedding. When power returns, the fridge has warmed up during the outage, so it beeps and may flash the temperature until it is cold again. That is normal and should stop once the fridge recovers. Many fridges also beep once when power comes back on. What is not normal is an alarm that carries on for hours, comes back every day, or sounds with every door closed.",
      "Simpler fridges with a mechanical thermostat have no buzzer at all. If one of those is making a beeping or chirping sound, it is more likely to be a fan, a relay or something nearby, and our guide to fridge noises will help.",
    ],
    causes: [
      { title: "A door not fully closed", text: "A shelf, a bottle or a drawer is stopping a door from shutting, the fridge is not level, or a worn seal or hinge leaves a door slightly open. The door alarm sounds after a short while." },
      { title: "Temperature alarm after a power cut", text: "The fridge or freezer warmed up during load shedding, or after a large load of warm food. The alarm stops once it cools. If it never cools, there is a cooling fault." },
      { title: "An error code", text: "The control board has detected a fault, such as a failed sensor, fan or defrost circuit, and is beeping with a code on the display. Note the code for the technician." },
      { title: "Faulty door switch or sensor", text: "The fridge thinks a door is open when it is closed, because the switch or magnetic sensor in the frame has failed. It beeps with every door shut." },
      { title: "Wet or faulty touch panel", text: "Condensation or a spill on a touch control panel can register phantom button presses, giving random beeps and changed settings." },
      { title: "Control board fault", text: "Random beeping, beeping with no code, or a buzzer that never stops can mean the board itself is failing, often after a power surge." },
    ],
    checks: [
      "Are all doors and drawers fully closed, with nothing pushing against them?",
      "Is a temperature or an error code flashing on the display? Write it down or take a photo.",
      "Has the power just come back after a cut, or has a lot of warm food just gone in?",
      "Does the beeping stop when you press the alarm button, and does it come back?",
      "Is the control panel wet, or has anything been spilled on it?",
    ],
    dontDo: [
      "Do not keep unplugging the fridge to silence it. Each restart is hard on the compressor and does not fix the cause. Use the alarm button, then find out why it is beeping.",
      "Do not disconnect the buzzer. The alarm is protecting your food; without it, a fridge that has stopped cooling can go unnoticed for days.",
      "Do not ignore a temperature alarm that lasts for hours. It means the fridge cannot reach its temperature, and the food inside may be at risk.",
    ],
    faqs: [
      {
        question: "How do I stop my fridge from beeping?",
        answer:
          "Close all doors firmly and press the alarm button on the display to silence it. If it was a door alarm, that is the end of it. If it was a temperature alarm, it may sound again until the fridge has cooled. If the beeping keeps coming back, there is a fault to find.",
      },
      {
        question: "Why does my fridge beep after load shedding?",
        answer:
          "Many fridges beep once when power returns, and the temperature alarm sounds if the inside warmed up during the outage. Both are normal. A fridge guard with a start delay protects the fridge each time the power comes back.",
      },
      {
        question: "My fridge beeps even with the doors closed. What is wrong?",
        answer:
          "The fridge probably thinks a door is open because a door switch or sensor has failed, or a door is not quite sealing. It can also be a temperature alarm from a cooling fault. A technician can test the switches, sensors and board.",
      },
      {
        question: "Is a beeping fridge dangerous?",
        answer:
          "Not in itself. The risk is to your food if the fridge has stopped cooling. If the beeping comes with a burning smell, sparks or a tingle from the doors, switch off at the wall and call us straight away.",
      },
      {
        question: "Do you repair beeping Samsung and LG fridges?",
        answer:
          "Yes. We read the error codes and repair the door switches, sensors, fans, defrost parts and control boards on Samsung, LG, Hisense, Bosch, Whirlpool and other brands at your address across Harare.",
      },
    ],
    related: ["fridge-error-code", "fridge-door-not-closing", "fridge-door-seal-problems", "fridge-not-cooling"],
    services: [
      { href: "/fridge-control-board-repairs", label: "Control board repairs" },
      { href: "/fridge-door-seal-replacement", label: "Door seal replacement" },
      { href: "/fridge-power-surge-repairs", label: "Power surge repairs" },
      { href: "/24-hour-fridge-repairs", label: "24 hour fridge repairs" },
    ],
    picture: "controlBoard",
    pictureAlt: "Technician checking a fridge control board and display after an alarm",
  },
]
