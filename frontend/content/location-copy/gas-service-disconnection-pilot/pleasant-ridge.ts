import type { LocationServiceCopy } from '@/components/LocationServicePage';

export const pleasantRidge: LocationServiceCopy = {
  localParagraph:
    'Unpermitted gas pipe from some earlier owner’s project, discovered during a sale or a routine safety visit, accounts for a good share of the locked meters we meet along Montgomery Road and Ridge Avenue in Pleasant Ridge, and the lock stays until a licensed plumber brings that pipe up to code and the system passes a gauge test. Just over half the homes in the neighborhood date from 1939 or earlier, Census figures show, so the original joints often turn up weak alongside the unapproved section. Close to three in four households heat with gas, so a lock in winter chills the rooms as well as the taps, and we find every fault and settle a written price first.',
  emergencyParagraph:
    'Catch the scent of gas indoors in Pleasant Ridge and your household should file straight out, nobody reaching for a light switch or the thermostat, and the call to 911 or Duke Energy Ohio waits until all of you are standing outside. If that scent hangs on after the meter was shut, gas is still caught somewhere in the pipe. Furnaces here mostly burn gas, so a winter shutoff cools the rooms fast, and we answer most shutoff calls the same day, weekends included.',
  commonIntro:
    'Pleasant Ridge holds a lot of houses from before 1940 plus plenty of two-families, and the gas shutoffs we straighten out there usually stem from one of these:',
  localFaqs: [
    {
      q: 'An inspector flagged unpermitted gas pipe in my house in Pleasant Ridge. What comes next?',
      a: 'Your meter remains locked until that pipe has been brought to code or swapped out and the whole system holds on a gauge. We look over what the earlier installer did, correct or replace it, file with the Department of Buildings & Inspections and walk the inspector through it, and after approval the utility reopens service.',
    },
    {
      q: 'Only one side of our two-family in Pleasant Ridge lost gas. Must the entire building be tested?',
      a: 'Not necessarily. Most two-families here carry a separate meter and pipe run per unit, so we begin at the meter feeding the dark side and follow its line to that unit’s appliances. If the fault turns out to sit in shared pipe, the owner hears what else needs testing, and why, before we close anything.',
    },
  ],
  overrides: {
    ctaLine: 'Locked gas meters along Montgomery Road and Ridge Avenue reopened and relit',
    band1Heading: 'Why Gas Service Gets Shut Off in Pleasant Ridge',
    commonSituations: [
      'Unpermitted pipe from an earlier owner, found at a sale or safety visit',
      'One unit of a two-family closed after its own run leaked',
      'A gas furnace sidelined by a split heat exchanger in a prewar house',
      'A main replaced under the street, with this address left dark',
    ],
    proseSections: [
      {
        title: 'Getting Your Gas Turned Back On in Pleasant Ridge',
        body: 'With the meter at your house in Pleasant Ridge already locked, our crew sets up beside it and tests each coupling, valve and hookup from there to every appliance, and you get the whole story before approving a single repair. That story can be one unsafe stove connector or a long run of unapproved or rusted pipe that has to come out. When a worn gas furnace or tank heater figures in, we show what mending it costs next to what replacing it costs. Once the work is finished, we cap the pipe, bring it to test pressure and read the dial, which is the evidence the utility asks for, and after inspection the reconnect gets scheduled while we light every pilot.',
      },
      {
        title: 'Red-Tagged Gas Appliances and Meter Locks in Pleasant Ridge',
        body: 'A technician visiting Pleasant Ridge will tag a gas furnace or tank heater upon spotting a split heat exchanger, exhaust spilling back from the flue or a brittle supply hookup, and will lock the meter over an active leak or over pipe that bypassed its permit or failed review. Neither comes off until the defect is cured, the dial holds steady and the inspector, where a permit was pulled, signs. Keep the tag or door hanger in a kitchen drawer, because the reason scrawled on it narrows our search considerably. Removing a meter lock is a crime under Ohio law, and lighting a tagged furnace on your own invites the hazard right back indoors.',
      },
      {
        title: 'Vacant Homes and Gas Restoration in Pleasant Ridge',
        body: 'A house in Pleasant Ridge bought or inherited after standing empty, or one half of a two-family left idle between tenants, often carries old pipe that loses pressure the first time anybody tests it. The utility wants a passing reading before supplying a property shut that long, a quick formality for sound pipe and an honest repair job for pipe that leaks.',
      },
    ],
    whyTitle: 'Why Homeowners and Landlords in Pleasant Ridge Call Us After a Gas Shutoff',
    whyParagraph:
      'Licensed gas plumbers explain to owners in Pleasant Ridge, without hedging, why the meter got locked and what reopening it will take, and the written price comes before any work. We cover the dial test, permit and utility forms, hurry because most homes here lose heat, and light every pilot.',
    sharedFaqs: [
      {
        q: 'What gets my gas turned back on in Pleasant Ridge?',
        a: 'Service returns once a licensed plumber has corrected the defect beyond your meter and the pipe holds its charge on a gauge, and nobody at the gas company makes exceptions to that sequence. We pinpoint the problem, repair it, run the test, carry it through inspection and set the reconnect date.',
      },
      {
        q: 'May I break the lock and reopen my gas meter in Pleasant Ridge?',
        a: 'You may not. Ohio law forbids breaking a utility lock, and the danger is just as real as the penalty, because a meter closed over a leak reopens straight into that leak while your family is home. The lock belongs on the meter until our repair passes its test.',
      },
      {
        q: 'Why does a gauge test decide when my gas returns?',
        a: 'Because the utility will not supply pipe it cannot vouch for. We isolate your system, pump it to test pressure and watch whether the needle stays put, and if it drifts we keep searching until it holds. That reading is what the utility waits on, which explains why a repaired house can still be without gas that afternoon.',
      },
    ],
  },
};
