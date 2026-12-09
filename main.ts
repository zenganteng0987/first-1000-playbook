// Fixed version: one consistent funnel. The agent builds one demo template,
// personalises it for the 40 clinics with the clearest booking flaws, and
// handles outreach lists, reminders, and delivery checklists; the human
// takes the calls and closes. Fees, start cost, and the 2-close fallback
// are all shown, and the plan stays within 900 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Sell a 48-hour booking rescue to implant/med-spa clinics; one patient is worth $500+, so $375 is an easy test.
Day 1: agent lists 150 clinics on Google Maps, flags no online booking, broken forms, or slow replies, then personalises one demo booking page (logo, services, calendar, reminders) for the 40 worst cases.
Days 2-3: send each owner/manager their demo link plus the flaw it fixes, by email/Instagram; follow up once. Agent writes every message; you take calls.
Offer: $375 upfront by Stripe/Wise, live in 48 hours, 14-day fix guarantee, no retainer pitch yet. Agent runs delivery Days 3-7.
Math: 40 demos -> 12 replies -> 7 calls -> 3 buyers = $1,125. Less ~$33 fees and $20 tools/domain = ~$1,072 kept in week 1. Start cost $0-20.
Risk: if only 2 close ($750), Day 5 agent personalises 40 more demos from the same list; offer $299 to warm non-buyers, never discount earlier.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry.length);
