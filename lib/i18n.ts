/* Lightweight UI i18n for high-visibility strings (EN + Bahasa Melayu).
   Covers the app chrome that appears on every page — nav, hero, common CTAs
   and the full site footer. Long-form page/body copy is still English; a
   real per-page localization would need locale routing (see the i18n plan). */
import type { Lang } from "./types";

export type Key =
  | "plan.regions"
  | "plan.markets"
  | "plan.matches"
  | "plan.byFloor"
  | "plan.moreLocal"
  | "plan.byStop"
  | "plan.getting"
  | "plan.familyPrayer"
  | "plan.scope"
  | "plan.services"
  | "plan.offsite"
  | "plan.mosqueNote"
  | "plan.update"

  | "plan.dates"
  | "plan.calendar2027"
  | "plan.mufti"
  | "plan.prayerTable"
  | "plan.hostTip"
  | "plan.tableTip"
  | "plan.stationTip"
  | "plan.mapLink"
  | "plan.portionsTip"
  | "plan.pastTip"
  | "plan.dir"
  | "plan.openChecks"
  | "plan.routeTip"
  | "plan.branch"
  | "plan.go"
  | "plan.storage"
  | "plan.format0"
  | "plan.format1"
  | "plan.format2"
  | "plan.format3"
  | "plan.format4"
  | "plan.format5"
  | "plan.format6"
  | "plan.format7"
  | "plan.format8"
  | "plan.checkAgain"

  | "plan.credit"
  | "plan.near"
  | "plan.explore"
  | "plan.search"
  | "plan.savedTab"
  | "plan.series"
  | "plan.under"
  | "plan.underText"
  | "plan.geylang"
  | "plan.five"
  | "plan.fiveText"
  | "plan.bedok"
  | "plan.changes"
  | "plan.changesText"
  | "plan.weekTitle"
  | "plan.weekText"
  | "plan.friday"
  | "plan.fridayText"
  | "plan.bugis"
  | "plan.family"
  | "plan.familyText"
  | "plan.queue"
  | "plan.queueText"
  | "plan.mosques"
  | "plan.menu"
  | "plan.before"
  | "plan.trust"
  | "plan.history"
  | "plan.published"
  | "plan.recheck"
  | "plan.breakChange"
  | "plan.directions"
  | "plan.proof"
  | "plan.shareVia"
  | "plan.picks"
  | "plan.hoursNote"
  | "plan.trailSend"
  | "plan.mapArea"
  | "plan.yourStop"
  | "plan.allStops"
  | "plan.options"
  | "plan.compareTool"
  | "plan.units"
  | "plan.compareMala"
  | "plan.grams"
  | "plan.per100"
  | "plan.minFee"
  | "plan.portion"
  | "plan.seeTimes"
  | "plan.guidePrice"
  | "plan.homeTitle"
  | "plan.homeIntro"
  | "plan.title.mrt"
  | "plan.intro.mrt"
  | "plan.title.malls"
  | "plan.intro.malls"
  | "plan.title.breakfast"
  | "plan.intro.breakfast"
  | "plan.title.buffets"
  | "plan.intro.buffets"
  | "plan.title.ramadan-2027"
  | "plan.intro.ramadan-2027"
  | "plan.title.catering"
  | "plan.intro.catering"
  | "plan.title.food-trails"
  | "plan.intro.food-trails"
  | "plan.title.weekends"
  | "plan.intro.weekends"
  | "plan.title.outlet-checks"
  | "plan.intro.outlet-checks"
  | "plan.title.my-list"
  | "plan.intro.my-list"
  | "plan.firstFast"
  | "plan.nuzul"
  | "plan.raya"
  | "plan.hosting"
  | "plan.meeting"
  | "plan.costGuest"
  | "plan.compareTwo"
  | "plan.whenMinimum"
  | "plan.task0"
  | "plan.task1"
  | "plan.task2"
  | "plan.task3"
  | "plan.task4"
  | "plan.task5"
  | "plan.task6"
  | "plan.task7"
  | "plan.task8"
  | "plan.task9"
  | "plan.task10"
  | "plan.task11"
  | "plan.air0"
  | "plan.air1"
  | "plan.air2"
  | "plan.air3"
  | "plan.air4"
  | "plan.air5"
  | "plan.air6"
  | "plan.air7"
  | "plan.air8"
  | "plan.departures"
  | "plan.buffetLink"
  | "plan.calendarLink"
  | "plan.methodLink"
  | "plan.plan"
  | "plan.my"
  | "plan.temp"
  | "plan.save"
  | "plan.saved"
  | "plan.blank"
  | "plan.remove"
  | "plan.share"
  | "plan.copy"
  | "plan.copied"
  | "plan.manual"
  | "plan.checked"
  | "plan.mallFind"
  | "plan.stationFind"
  | "plan.stations"
  | "plan.malls"
  | "plan.empty"
  | "plan.claim"
  | "plan.source"
  | "plan.when"
  | "plan.breakfastCount"
  | "plan.readStory"
  | "plan.oneStation"
  | "plan.oneMall"
  | "plan.oneBreakfast"
  | "plan.details"
  | "plan.all"
  | "plan.searchBreakfast"
  | "plan.review"
  | "plan.checkSearch"
  | "plan.entries"
  | "plan.where"
  | "plan.compare"
  | "plan.quote"
  | "plan.guests"
  | "plan.offer"
  | "plan.rate"
  | "plan.min"
  | "plan.fees"
  | "plan.enter"
  | "plan.invalid"
  | "plan.portions"
  | "plan.per"
  | "plan.same"
  | "plan.less"
  | "plan.extras"
  | "plan.deposit"
  | "plan.mrt"
  | "plan.mall"
  | "plan.ramadan"
  | "plan.trails"
  | "plan.weekends"
  | "plan.browse"
  | "plan.lodging"
  | "plan.weekend"
  | "mag.areasShort"
  | "mag.cuisines"
  | "mag.breakfast"
  | "mag.mala"
  | "mag.mookata"
  | "mag.catering"
  | "mag.buffets"
  | "mag.suntec"
  | "mag.popular"
  | "mag.checkHalal"
  | "mag.guides"
  | "mag.restaurants"
  | "mag.eat"
  | "mag.areas"
  | "mag.basics"
  | "mag.life"
  | "mag.season"
  | "mag.ask"
  | "home.mrt"
  | "home.malls"
  | "home.stops"
  | "home.vivo"
  | "home.nex"
  | "home.vivoDek"
  | "home.nexDek"
  | "mag.homeTitle"
  | "mag.around"
  | "hh.check"
  | "hh.weekend"
  | "hh.pick"
  | "hh.updated"
  | "mag.latest"
  | "mag.browse"
  | "mag.all"
  | "mag.open"
  | "mag.close"
  | "mag.find"
  | "mag.search"
  | "mag.empty"
  | "mag.explore"
  | "mag.topics"
  | "mag.by"
  | "mag.updated"
  | "mag.minutes"
  | "mag.read"
  | "mag.quick"
  | "mag.jump"
  | "mag.floor"
  | "mag.mall"
  | "mag.check"
  | "mag.verify"
  | "mag.method"
  | "mag.report"
  | "mag.ads"
  | "mag.clear"
  | "mag.more"
  | "mag.cookies"
  | "mag.see"
  | "mag.matches"
  | "mag.bedok"
  | "mag.bedokDek"
  | "mag.paya"
  | "mag.geylang"
  | "mag.airport"
  | "mag.intro"
  | "mag.related"
  | "mag.questions"
  | "mag.standards"
  | "mag.readGuide"

  | "nav.explore" | "nav.events" | "nav.forBusiness" | "nav.pricing"
  | "nav.login" | "nav.listBusiness" | "nav.certifiedOnly"
  | "hero.eyebrow" | "hero.h1" | "hero.sub" | "hero.search"
  | "chip.nearMe" | "chip.openNow" | "chip.prayer" | "chip.family"
  | "common.seeAll" | "common.ramadan" | "tab.home" | "tab.search"
  | "tab.add" | "tab.saved" | "tab.profile"
  // Footer — column titles
  | "footer.col.discover" | "footer.col.community" | "footer.col.business"
  | "footer.col.trust" | "footer.col.company"
  // Footer — link labels
  | "footer.link.deals" | "footer.link.map" | "footer.link.travel"
  | "footer.link.flights" | "footer.link.trips" | "footer.link.tools"
  | "footer.link.mosques" | "footer.link.prayerRooms" | "footer.link.saved"
  | "footer.link.blog" | "footer.link.ownerStart" | "footer.link.advertise"
  | "footer.link.hostEvent" | "footer.link.claim" | "footer.link.quote"
  | "footer.link.verify" | "footer.link.isHalal" | "footer.link.report"
  | "footer.link.suggest" | "footer.link.about" | "footer.link.contact"
  | "footer.link.faq"
  // Footer — brand + clouds + legal + base
  | "footer.intro" | "footer.newsletter" | "footer.newsletterDetails" | "footer.operatedBy" | "footer.growthBy"
  | "footer.browseCategory" | "footer.halalGuides" | "footer.halalDirectory"
  | "footer.allCategories" | "footer.allGuides"
  | "footer.legal.terms" | "footer.legal.privacy" | "footer.legal.pdpa"
  | "footer.legal.cookies" | "footer.legal.accessibility" | "footer.legal.disclaimer"
  | "footer.base.copyright" | "footer.base.verify";

const DICT: Record<Lang, Record<Key, string>> = {
  en: {
    "plan.credit": "Photo and source",
    "plan.near": "Food near me",
    "plan.explore": "Explore",
    "plan.search": "Search",
    "plan.savedTab": "Saved",
    "plan.series": "From the editors",
    "plan.under": "Under S$10",
    "plan.underText": "The Original Vadai lists a prawn vadai online at S$1.60. For a market stop, check the counter price at stall #02-166.",
    "plan.geylang": "Geylang Serai",
    "plan.five": "One MRT, five eats",
    "plan.fiveText": "Bedok has three options on the MRT level. Go up one floor for fishball noodles and another for ice cream.",
    "plan.bedok": "Bedok Mall",
    "plan.changes": "Halal certification updates",
    "plan.changesText": "The Tree Cafe at 100AM was listed as pending in our July guide. We matched #01-01 in the MUIS directory on 16 December. The date of first certification is unknown.",
    "plan.weekTitle": "The weekend food trail",
    "plan.weekText": "Walk from Bugis MRT to Arab Street, explore Geylang Serai by floor or cross three malls at Paya Lebar.",
    "plan.friday": "After Friday prayers",
    "plan.fridayText": "Agree on a meeting point around Sultan Mosque. Check the mosque details before choosing a table on Arab Street.",
    "plan.bugis": "Bugis and Arab Street",
    "plan.family": "Eating with the family",
    "plan.familyText": "At Downtown East, relatives who skip the water park can still meet for lunch in the public shopping area.",
    "plan.queue": "Worth the queue?",
    "plan.queueText": "Before joining a buffet queue, ask whether your time starts at the reservation or when you sit down. Deduct the wait from the time left to eat.",
    "plan.mosques": "Find a mosque",
    "plan.menu": "Menu prices",
    "plan.before": "Before you visit",
    "plan.trust": "Check the exact unit or stall before travelling. A branch listing does not cover the whole food court, a different branch or a delivery kitchen. Muslim ownership alone does not confirm certification.",
    "plan.history": "What changed",
    "plan.published": "First published",
    "plan.recheck": "Matched the listed units and stall numbers against MUIS.",
    "plan.breakChange": "Updated the Pasir Ris breakfast stop and rechecked all ten MUIS records.",
    "plan.directions": "Directions",
    "plan.proof": "MUIS directory match",
    "plan.shareVia": "Share on WhatsApp",
    "plan.picks": "Editor’s picks",
    "plan.hoursNote": "Times refer to the published opening or service start. Confirm holidays and last orders with the branch.",
    "plan.trailSend": "Share this route",
    "plan.mapArea": "View on map",
    "plan.yourStop": "Pick a station",
    "plan.allStops": "All stations",
    "plan.options": "See branch details",
    "plan.compareTool": "Compare buffet quotes",
    "plan.units": "Check the exact branch",
    "plan.compareMala": "Estimate the bowl price",
    "plan.grams": "Weight in grams",
    "plan.per100": "Price per 100 g (S$)",
    "plan.minFee": "Minimum charge (S$)",
    "plan.portion": "Enter weight and rate for one price band. Add broth and other charges separately.",
    "plan.seeTimes": "Compare by opening time",
    "plan.guidePrice": "Plan a group meal",
    "plan.homeTitle": "Plan a halal meal in Singapore",
    "plan.homeIntro": "Pick a station for lunch, work out the cost of feeding a group or put together a shortlist for the weekend.",
    "plan.title.mrt": "Halal food near me by MRT station",
    "plan.intro.mrt": "Choose your nearest MRT station to find Singapore food guides. Results are grouped by station, without tracking your location.",
    "plan.title.malls": "Halal food by shopping mall",
    "plan.intro.malls": "Find a shopping centre, see which station serves the area and open the guide for that mall.",
    "plan.title.breakfast": "Singapore breakfast finder",
    "plan.intro.breakfast": "Compare breakfast and brunch by start time, station and dish, with branch references and links to opening hours.",
    "plan.title.buffets": "Compare halal buffets in Singapore",
    "plan.intro.buffets": "Choose between a hotel spread, steamboat and high tea. Compare two quotes for your group, including the extras.",
    "plan.title.ramadan-2027": "Ramadan 2027 in Singapore",
    "plan.intro.ramadan-2027": "Plan an iftar at home or a meal out, check the Singapore calendar and keep track of what to book.",
    "plan.title.catering": "Halal catering calculator",
    "plan.intro.catering": "Check a quote in Singapore dollars. See how the minimum order, delivery and setup change the cost per guest.",
    "plan.title.food-trails": "Singapore neighbourhood food trails",
    "plan.intro.food-trails": "Choose a starting point and follow a short route. Save the stops you want to try and share them with a friend.",
    "plan.title.weekends": "Weekend dining itineraries",
    "plan.intro.weekends": "Plan Saturday or Sunday around a family swim, a flight arrival or a walk through Kampong Gelam.",
    "plan.title.outlet-checks": "Dated halal outlet checks",
    "plan.intro.outlet-checks": "See which branches our guides matched to the MUIS directory, when they were checked and where to repeat the check.",
    "plan.title.my-list": "My saved places",
    "plan.intro.my-list": "Collect places from different guides on this browser and copy the list to share with friends.",
    "plan.dates": "Dates follow the",
    "plan.calendar2027": "MUIS 2027 Singapore calendar",
    "plan.mufti": "Follow the Mufti’s announcements for the start and end of Ramadan. For iftar, check Maghrib for your date in the",
    "plan.prayerTable": "MUIS prayer timetable",
    "plan.hostTip": "Count children and adults separately, confirm how many portions the supplier requires and allow time to lay out the food before Maghrib.",
    "plan.tableTip": "Ask when the first seating ends, whether the table is held until Maghrib and where your group can pray. Check the restaurant branch before paying a deposit.",
    "plan.stationTip": "Stations are starting points for the published guides. Some malls require a walk or another connection. For current service information see",
    "plan.mapLink": "LTA’s train map",
    "plan.portionsTip": "A quote for 25 portions still costs 25 times the menu rate if only 20 people attend. The calculator divides your full bill by the number attending. Enter a single combined amount for extras and leave included items out.",
    "plan.pastTip": "A past match is not a promise of current certification. Check the exact outlet and unit in the",
    "plan.dir": "MUIS HalalSG directory",
    "plan.openChecks": "Each heading opens the guide that recorded the check.",
    "plan.routeTip": "These are suggested routes. Check current opening times, cleaning closures and",
    "plan.branch": "branch certification",
    "plan.go": "before travelling.",
    "plan.storage": "Only the item identifiers are saved in this browser. Remove an item below or clear the site’s local storage. If storage is blocked, your picks last until you reload.",
    "plan.format0": "Hotel buffet",
    "plan.format1": "Mixed tastes and large groups",
    "plan.format2": "Check the restaurant inside the hotel and the seating window.",
    "plan.format3": "Steamboat or grill",
    "plan.format4": "A shared meal at the table",
    "plan.format5": "Ask about soup bases, shared equipment and the last round of orders.",
    "plan.format6": "High tea",
    "plan.format7": "A shorter afternoon gathering",
    "plan.format8": "Check whether the menu is unlimited or a fixed set and whether drinks cost extra.",
    "plan.checkAgain": "Confirm hours and certification before visiting.",
    "plan.regions": "By region",
    "plan.markets": "Market closures",
    "plan.matches": "outlets checked",
    "plan.byFloor": "Find a floor",
    "plan.moreLocal": "More places to explore",
    "plan.byStop": "Choose your stop",
    "plan.getting": "Getting here",
    "plan.familyPrayer": "Family and prayer",
    "plan.scope": "We matched the names and units below in the MUIS directory. The check covers each listed outlet only. Recheck the unit and hours before travelling.",
    "plan.services": "Mall facilities",
    "plan.offsite": "Off-site mosque",
    "plan.mosqueNote": "Plan a separate trip. We have not confirmed a prayer room in the mall. Check the mosque page before travelling.",
    "plan.update": "Report a move or correction",
    "plan.firstFast": "First fast · Monday",
    "plan.nuzul": "Nuzul Al-Quran · Wednesday",
    "plan.raya": "Hari Raya Aidilfitri · Wednesday",
    "plan.hosting": "Hosting at home",
    "plan.meeting": "Meeting for iftar",
    "plan.costGuest": "Work out the cost per guest",
    "plan.compareTwo": "Compare two buffet quotes",
    "plan.whenMinimum": "When the minimum matters",
    "plan.task0": "My iftar checklist",
    "plan.task1": "Choose a date and check Maghrib for Singapore.",
    "plan.task2": "Confirm the branch or supplying kitchen on HalalSG.",
    "plan.task3": "Agree on a meeting point and prayer arrangements.",
    "plan.task4": "Confirm the headcount, deposit and cancellation terms.",
    "plan.task5": "Confirm which restaurant and kitchen supply the buffet.",
    "plan.task6": "Check the time limit and any weekend surcharge.",
    "plan.task7": "Confirm child prices and cancellation terms.",
    "plan.task8": "Match the supplying kitchen on HalalSG.",
    "plan.task9": "Check delivery, setup and clearing charges.",
    "plan.task10": "Confirm the final headcount deadline and cancellation policy.",
    "plan.task11": "Ask the caterer how they handle allergies.",
    "plan.air0": "Level 3",
    "plan.air1": "Level 2",
    "plan.air2": "Level 2M",
    "plan.air3": "Public side",
    "plan.air4": "West side of the departure transit hall, near the Cactus Garden.",
    "plan.air5": "Central departure transit hall, opposite Lift Lobby 21.",
    "plan.air6": "South side of the departure transit hall, near the baby care room.",
    "plan.air7": "In the departure transit hall, near the smoking room.",
    "plan.air8": "Jewel has no prayer room. The terminal rooms are beyond departure immigration and cannot be reached from the public arrivals hall.",
    "plan.departures": "Departure transit",
    "plan.buffetLink": "Compare buffet formats and two group quotes",
    "plan.calendarLink": "Ramadan 2027 calendar and iftar planner",
    "plan.methodLink": "How we check outlets",
    "plan.plan": "Plan a meal",
    "plan.my": "My list",
    "plan.temp": "This session only",
    "plan.save": "Save",
    "plan.saved": "Saved",
    "plan.blank": "Save a place or article to start your list.",
    "plan.remove": "Remove",
    "plan.share": "Your list to share",
    "plan.copy": "Copy list",
    "plan.copied": "Copied",
    "plan.manual": "Select and copy the text above.",
    "plan.checked": "Outlet checks",
    "plan.mallFind": "Search by mall or station",
    "plan.stationFind": "Search by station or area",
    "plan.stations": "stations",
    "plan.malls": "malls",
    "plan.empty": "No match. Clear the search or try another filter.",
    "plan.claim": "Reported in July 2026 —",
    "plan.source": "Venue source",
    "plan.when": "Breakfast start times",
    "plan.breakfastCount": "breakfast options",
    "plan.readStory": "Skip to the article",
    "plan.oneStation": "station",
    "plan.oneMall": "mall",
    "plan.oneBreakfast": "breakfast option",
    "plan.details": "Read the full entry",
    "plan.all": "All",
    "plan.searchBreakfast": "Search by street, café or dish",
    "plan.review": "These details are being reviewed. Check the original guide below.",
    "plan.checkSearch": "Search by outlet, mall or unit",
    "plan.entries": "outlet records",
    "plan.where": "Where are you?",
    "plan.compare": "Compare two quotes",
    "plan.quote": "Check a quote",
    "plan.guests": "Guests",
    "plan.offer": "Quote",
    "plan.rate": "Price per person (S$)",
    "plan.min": "Minimum portions",
    "plan.fees": "All extra charges (S$)",
    "plan.enter": "Enter guests and the price per person.",
    "plan.invalid": "Use positive whole guest counts and amounts with up to two decimal places. Check for negative values.",
    "plan.portions": "portions",
    "plan.per": "per guest",
    "plan.same": "Both quotes cost the same.",
    "plan.less": "less overall",
    "plan.extras": "Enter the group total for extras, including any tax still due. For minimum spend or tiered pricing, confirm the total with the supplier.",
    "plan.deposit": "Before paying a deposit",
    "plan.mrt": "By MRT station",
    "plan.mall": "By shopping mall",
    "plan.ramadan": "Ramadan 2027",
    "plan.trails": "Food trails",
    "plan.weekends": "Weekend plans",
    "plan.browse": "More ways to plan",
    "plan.lodging": "Keep this guide",
    "plan.weekend": "Weekend 9am",
    "mag.areasShort": "Areas",
    "mag.cuisines": "Cuisines",
    "mag.breakfast": "Breakfast",
    "mag.mala": "Mala",
    "mag.mookata": "Mookata",
    "mag.catering": "Catering",
    "mag.buffets": "Buffets",
    "mag.suntec": "Suntec City",
    "mag.popular": "Popular guides",
    "mag.checkHalal": "Is it halal?",
    "mag.guides": "Guides",
    "mag.restaurants": "Restaurants & cafés",
    "mag.eat": "Where to eat",
    "mag.areas": "Areas & malls",
    "mag.basics": "Halal basics",
    "mag.life": "Muslim life",
    "mag.season": "Seasonal guides",
    "mag.ask": "Halal questions",
    "home.mrt": "MRT",
    "home.malls": "Malls",
    "home.stops": "places",
    "home.vivo": "Where to eat halal at VivoCity",
    "home.nex": "Where to eat halal at NEX",
    "home.vivoDek": "Pick up a wrap on B2, sit down for roast chicken on Level 1 or head upstairs for a family buffet.",
    "home.nexDek": "Meeting at Pepper Lunch? The restaurant is on B1. The Express stall is at Food Junction on Level 4.",
    "mag.homeTitle": "Where to eat halal in Singapore",
    "mag.around": "Around Singapore",
    "hh.check": "Is it halal?",
    "hh.weekend": "Weekend reading",
    "hh.pick": "Save a guide for your next meal.",
    "hh.updated": "Updated",
    "mag.latest": "Latest from Humble Halal",
    "mag.browse": "Browse by neighbourhood",
    "mag.all": "All guides",
    "mag.open": "Open menu",
    "mag.close": "Close menu",
    "mag.find": "Find food by MRT, mall or dish",
    "mag.search": "Search guides",
    "mag.empty": "No matching guide. Try another place or browse all guides.",
    "mag.explore": "What would you like to explore?",
    "mag.topics": "Browse by topic",
    "mag.by": "By",
    "mag.updated": "Updated",
    "mag.minutes": "min read",
    "mag.read": "Keep reading",
    "mag.quick": "At a glance",
    "mag.jump": "Jump to a section",
    "mag.floor": "Find by floor",
    "mag.mall": "Find by mall",
    "mag.check": "MUIS directory checked",
    "mag.verify": "Check the current listing on HalalSG",
    "mag.method": "How we check outlets",
    "mag.report": "Report a correction",
    "mag.ads": "Advertisements",
    "mag.clear": "Clear search",
    "mag.more": "More guides",
    "mag.cookies": "Cookie settings",
    "mag.see": "See all results",
    "mag.matches": "Matching guides",
    "mag.bedok": "Lunch at Bedok Mall, floor by floor",
    "mag.bedokDek": "Stay on the MRT level for nasi lemak or a curry puff. Go up one floor for fishball noodles.",
    "mag.paya": "Three malls at Paya Lebar MRT",
    "mag.geylang": "Four stalls at Geylang Serai Market",
    "mag.airport": "Prayer rooms at Changi Airport",
    "mag.intro": "Independent guides to halal food and Muslim life in Singapore.",
    "mag.related": "More on this topic",
    "mag.questions": "Frequently asked questions",
    "mag.standards": "Editorial standards",
    "mag.readGuide": "Read the guide",
    "nav.explore": "Explore",
    "nav.events": "Events",
    "nav.forBusiness": "For Business",
    "nav.pricing": "Pricing",
    "nav.login": "Log in",
    "nav.listBusiness": "List your business",
    "nav.certifiedOnly": "Certified / listed",
    "hero.eyebrow": "Singapore-first halal guide",
    "hero.h1": "Find halal you can trust — across Singapore.",
    "hero.sub": "MUIS-certified kitchens, Muslim-owned cafés, hawker stalls and services — every listing labelled and scored, so you always know what's verified.",
    "hero.search": "Search halal food, places near you, or a halal-friendly hotel…",
    "chip.nearMe": "Near me",
    "chip.openNow": "Open now",
    "chip.prayer": "Prayer space",
    "chip.family": "Family friendly",
    "common.seeAll": "See all",
    "common.ramadan": "Ramadan mode",
    "tab.home": "Home",
    "tab.search": "Search",
    "tab.add": "Add",
    "tab.saved": "Saved",
    "tab.profile": "Profile",
    "footer.col.discover": "Discover",
    "footer.col.community": "Community & tools",
    "footer.col.business": "For business",
    "footer.col.trust": "Trust & safety",
    "footer.col.company": "Company",
    "footer.link.deals": "Deals & coupons",
    "footer.link.map": "Map view",
    "footer.link.travel": "Halal travel & hotels",
    "footer.link.flights": "Flights",
    "footer.link.trips": "My trips",
    "footer.link.tools": "Islamic tools",
    "footer.link.mosques": "Mosques in Singapore",
    "footer.link.prayerRooms": "Prayer rooms (musollah)",
    "footer.link.saved": "Saved places",
    "footer.link.blog": "Blog & guides",
    "footer.link.ownerStart": "Owner getting-started",
    "footer.link.advertise": "Advertise with us",
    "footer.link.hostEvent": "Host an event",
    "footer.link.claim": "Claim a listing",
    "footer.link.quote": "Request a quote",
    "footer.link.verify": "How we verify",
    "footer.link.isHalal": "Is it halal? checker",
    "footer.link.report": "Report an issue",
    "footer.link.suggest": "Suggest a place",
    "footer.link.about": "About us",
    "footer.link.contact": "Contact us",
    "footer.link.faq": "FAQ",
    "footer.intro": "Singapore’s most trusted halal & Muslim-owned business directory. A discovery platform, not a certifier.",
    "footer.newsletter": "Get the free weekend planner",
    "footer.newsletterDetails": "Get the planner when you sign up, then a guide to your halal weekend every Friday.",
    "footer.operatedBy": "Operated by",
    "footer.growthBy": "Growth services by",
    "footer.browseCategory": "Browse by category",
    "footer.halalGuides": "Halal guides",
    "footer.halalDirectory": "Halal directory",
    "footer.allCategories": "All categories →",
    "footer.allGuides": "All guides →",
    "footer.legal.terms": "Terms",
    "footer.legal.privacy": "Privacy",
    "footer.legal.pdpa": "PDPA",
    "footer.legal.cookies": "Cookies",
    "footer.legal.accessibility": "Accessibility",
    "footer.legal.disclaimer": "Halal disclaimer",
    "footer.base.copyright": "© 2026 Humble Halal. Built for the Singapore Muslim community.",
    "footer.base.verify": "Always verify certification on MUIS HalalSG.",
  },
  ms: {
    "plan.credit": "Foto dan sumber",
    "plan.near": "Makanan berdekatan",
    "plan.explore": "Teroka",
    "plan.search": "Cari",
    "plan.savedTab": "Disimpan",
    "plan.series": "Pilihan editor",
    "plan.under": "Bawah S$10",
    "plan.underText": "Harga vadai udang dalam talian ialah S$1.60. Semak harga di gerai #02-166.",
    "plan.geylang": "Geylang Serai",
    "plan.five": "Satu MRT, lima pilihan",
    "plan.fiveText": "Ada tiga pilihan di aras MRT Bedok. Naik satu aras untuk mi bebola ikan dan satu aras lagi untuk aiskrim.",
    "plan.bedok": "Bedok Mall",
    "plan.changes": "Berita pensijilan halal",
    "plan.changesText": "Pada Julai, permohonan The Tree Cafe di 100AM masih diproses. Kami menemui #01-01 dalam direktori MUIS pada 16 Disember. Tarikh pensijilan pertama tidak diketahui.",
    "plan.weekTitle": "Jejak makanan hujung minggu",
    "plan.weekText": "Berjalan dari MRT Bugis ke Arab Street, terokai Geylang Serai atau kunjungi tiga pusat beli-belah di Paya Lebar.",
    "plan.friday": "Selepas solat Jumaat",
    "plan.fridayText": "Tetapkan tempat pertemuan di sekitar Masjid Sultan. Semak maklumat masjid sebelum memilih tempat makan di Arab Street.",
    "plan.bugis": "Bugis dan Arab Street",
    "plan.family": "Makan bersama keluarga",
    "plan.familyText": "Di Downtown East, ahli keluarga yang tidak ke taman air masih boleh makan bersama di kawasan awam.",
    "plan.queue": "Berbaloi beratur?",
    "plan.queueText": "Tanya bila waktu bufet bermula. Tolak masa menunggu daripada tempoh yang ada untuk makan.",
    "plan.mosques": "Cari masjid",
    "plan.menu": "Harga menu",
    "plan.before": "Sebelum berkunjung",
    "plan.trust": "Semak unit atau gerai yang tepat. Pensijilan cawangan tidak meliputi seluruh medan selera, cawangan lain atau dapur penghantaran. Pemilikan Muslim sahaja tidak mengesahkan pensijilan.",
    "plan.history": "Perubahan",
    "plan.published": "Pertama kali diterbitkan",
    "plan.recheck": "Unit dan nombor gerai dipadankan dengan direktori MUIS.",
    "plan.breakChange": "Pilihan sarapan di Pasir Ris dikemas kini dan sepuluh rekod MUIS disemak semula.",
    "plan.directions": "Arah jalan",
    "plan.proof": "Padanan direktori MUIS",
    "plan.shareVia": "Kongsi di WhatsApp",
    "plan.picks": "Pilihan editor",
    "plan.hoursNote": "Waktu merujuk kepada waktu buka atau mula perkhidmatan. Semak waktu cuti dan pesanan terakhir dengan cawangan.",
    "plan.trailSend": "Kongsi laluan ini",
    "plan.mapArea": "Lihat peta",
    "plan.yourStop": "Pilih stesen",
    "plan.allStops": "Semua stesen",
    "plan.options": "Lihat butiran cawangan",
    "plan.compareTool": "Bandingkan harga bufet",
    "plan.units": "Semak cawangan yang tepat",
    "plan.compareMala": "Anggar harga semangkuk",
    "plan.grams": "Berat dalam gram",
    "plan.per100": "Harga bagi 100 g (S$)",
    "plan.minFee": "Caj minimum (S$)",
    "plan.portion": "Masukkan berat dan harga untuk satu kadar. Kira caj sup dan caj lain berasingan.",
    "plan.seeTimes": "Bandingkan ikut waktu buka",
    "plan.guidePrice": "Rancang jamuan berkumpulan",
    "plan.homeTitle": "Rancang hidangan halal di Singapura",
    "plan.homeIntro": "Pilih stesen untuk makan tengah hari, kira kos jamuan atau senaraikan tempat makan untuk hujung minggu.",
    "plan.title.mrt": "Makanan halal mengikut stesen MRT",
    "plan.intro.mrt": "Cari stesen anda, kemudian pilih pusat beli-belah atau kawasan dalam panduan makanan Singapura kami.",
    "plan.title.malls": "Makanan halal mengikut pusat beli-belah",
    "plan.intro.malls": "Cari pusat beli-belah, semak stesen berdekatan dan buka panduan yang berkaitan.",
    "plan.title.breakfast": "Cari sarapan di Singapura",
    "plan.intro.breakfast": "Bandingkan sarapan mengikut waktu, stesen dan hidangan. Semak rujukan cawangan dan waktu operasi.",
    "plan.title.buffets": "Bandingkan bufet halal di Singapura",
    "plan.intro.buffets": "Pilih bufet hotel, steamboat atau minum petang. Bandingkan dua sebut harga untuk kumpulan anda termasuk caj tambahan.",
    "plan.title.ramadan-2027": "Ramadan 2027 di Singapura",
    "plan.intro.ramadan-2027": "Rancang iftar di rumah atau di luar, semak takwim Singapura dan senaraikan tempahan yang diperlukan.",
    "plan.title.catering": "Kalkulator katering halal",
    "plan.intro.catering": "Semak sebut harga dalam dolar Singapura. Lihat kesan tempahan minimum, penghantaran dan persediaan terhadap kos setiap tetamu.",
    "plan.title.food-trails": "Jejak makanan di Singapura",
    "plan.intro.food-trails": "Pilih titik permulaan dan ikuti laluan ringkas. Simpan tempat pilihan anda dan kongsi dengan rakan.",
    "plan.title.weekends": "Rancangan makan hujung minggu",
    "plan.intro.weekends": "Rancang hari Sabtu atau Ahad bersama keluarga selepas berenang, ketika menyambut ketibaan di lapangan terbang atau sambil berjalan di Kampong Gelam.",
    "plan.title.outlet-checks": "Rekod semakan halal premis",
    "plan.intro.outlet-checks": "Lihat cawangan yang sepadan dengan direktori MUIS, tarikh semakan dan cara menyemaknya semula.",
    "plan.title.my-list": "Tempat simpanan saya",
    "plan.intro.my-list": "Simpan pilihan daripada beberapa panduan dalam pelayar ini dan salin senarai untuk dikongsi dengan rakan.",
    "plan.dates": "Tarikh mengikut",
    "plan.calendar2027": "Takwim Singapura MUIS 2027",
    "plan.mufti": "Ikuti pengumuman Mufti tentang permulaan dan akhir Ramadan. Semak waktu Maghrib bagi tarikh berbuka anda dalam",
    "plan.prayerTable": "jadual waktu solat MUIS",
    "plan.hostTip": "Kira kanak-kanak dan orang dewasa secara berasingan. Sahkan pesanan minimum dan sediakan masa untuk menghidang sebelum Maghrib.",
    "plan.tableTip": "Tanya waktu sesi pertama berakhir, sama ada meja ditempah hingga Maghrib dan tempat untuk bersolat. Semak cawangan sebelum membayar deposit.",
    "plan.stationTip": "Stesen ialah titik permulaan untuk panduan ini. Sesetengah pusat beli-belah memerlukan anda berjalan kaki atau menaiki pengangkutan lain. Semak",
    "plan.mapLink": "peta rangkaian kereta api LTA",
    "plan.portionsTip": "Jika pesanan minimum ialah 25 hidangan, anda tetap membayar untuk 25 walaupun hanya 20 orang hadir. Kalkulator membahagikan jumlah bil dengan bilangan tetamu yang hadir. Masukkan jumlah semua caj tambahan sekali sahaja.",
    "plan.pastTip": "Status pensijilan boleh berubah. Semak nama cawangan dan nombor unit dalam",
    "plan.dir": "direktori HalalSG MUIS",
    "plan.openChecks": "Pilih tajuk untuk membuka panduan yang mencatat semakan itu.",
    "plan.routeTip": "Ini ialah cadangan laluan. Semak waktu operasi, penutupan untuk pembersihan dan",
    "plan.branch": "pensijilan cawangan",
    "plan.go": "sebelum bertolak.",
    "plan.storage": "Pelayar ini hanya menyimpan ID pilihan anda. Buang pilihan di bawah atau kosongkan storan setempat laman ini. Jika storan disekat, pilihan hilang apabila halaman dimuat semula.",
    "plan.format0": "Bufet hotel",
    "plan.format1": "Kumpulan besar dengan pelbagai cita rasa",
    "plan.format2": "Semak restoran dalam hotel dan tempoh makan.",
    "plan.format3": "Steamboat atau panggang",
    "plan.format4": "Makan bersama di satu meja",
    "plan.format5": "Tanya tentang kuah, perkakas yang dikongsi dan waktu pesanan terakhir.",
    "plan.format6": "Minum petang",
    "plan.format7": "Pertemuan singkat pada waktu petang",
    "plan.format8": "Semak sama ada hidangan boleh ditambah atau dihidang sebagai set dan sama ada minuman dikenakan caj tambahan.",
    "plan.checkAgain": "Semak waktu operasi dan pensijilan sebelum berkunjung.",
    "plan.regions": "Ikut kawasan",
    "plan.markets": "Penutupan pasar",
    "plan.matches": "premis disemak",
    "plan.byFloor": "Cari aras",
    "plan.moreLocal": "Terokai tempat lain",
    "plan.byStop": "Pilih perhentian",
    "plan.getting": "Cara ke sini",
    "plan.familyPrayer": "Keluarga dan solat",
    "plan.scope": "Kami memadankan nama dan unit di bawah dalam direktori MUIS. Semakan hanya meliputi premis yang disenaraikan. Semak semula unit dan waktu operasi sebelum bertolak.",
    "plan.services": "Kemudahan pusat beli-belah",
    "plan.offsite": "Masjid di luar pusat beli-belah",
    "plan.mosqueNote": "Rancang perjalanan berasingan. Kami belum mengesahkan adanya surau di pusat beli-belah ini. Semak laman masjid sebelum bertolak.",
    "plan.update": "Laporkan perpindahan atau pembetulan",
    "plan.firstFast": "Puasa pertama · Isnin",
    "plan.nuzul": "Nuzul Al-Quran · Rabu",
    "plan.raya": "Hari Raya Aidilfitri · Rabu",
    "plan.hosting": "Berbuka di rumah",
    "plan.meeting": "Berbuka di luar",
    "plan.costGuest": "Kira kos bagi setiap tetamu",
    "plan.compareTwo": "Bandingkan dua sebut harga bufet",
    "plan.whenMinimum": "Kesan tempahan minimum",
    "plan.task0": "Senarai semak iftar saya",
    "plan.task1": "Pilih tarikh dan semak waktu Maghrib di Singapura.",
    "plan.task2": "Semak cawangan atau dapur pembekal di HalalSG.",
    "plan.task3": "Tetapkan tempat pertemuan dan aturkan tempat solat.",
    "plan.task4": "Sahkan jumlah tetamu, deposit dan syarat pembatalan.",
    "plan.task5": "Sahkan restoran dan dapur yang menyediakan bufet.",
    "plan.task6": "Semak had masa dan caj tambahan hujung minggu.",
    "plan.task7": "Sahkan harga untuk kanak-kanak dan syarat pembatalan.",
    "plan.task8": "Semak dapur pembekal di HalalSG.",
    "plan.task9": "Semak caj penghantaran, penyediaan dan pembersihan.",
    "plan.task10": "Sahkan tarikh akhir untuk jumlah tetamu dan dasar pembatalan.",
    "plan.task11": "Tanya pihak katering cara mereka mengendalikan alahan makanan.",
    "plan.air0": "Tingkat 3",
    "plan.air1": "Tingkat 2",
    "plan.air2": "Tingkat 2M",
    "plan.air3": "Kawasan awam",
    "plan.air4": "Bahagian barat dewan transit pelepasan, berhampiran Taman Kaktus.",
    "plan.air5": "Bahagian tengah dewan transit pelepasan, bertentangan Lobi Lif 21.",
    "plan.air6": "Bahagian selatan dewan transit pelepasan, berhampiran bilik penjagaan bayi.",
    "plan.air7": "Di dewan transit pelepasan, berhampiran bilik merokok.",
    "plan.air8": "Tiada bilik solat di Jewel. Bilik solat terminal terletak selepas imigresen pelepasan dan tidak boleh diakses dari dewan ketibaan awam.",
    "plan.departures": "Transit pelepasan",
    "plan.buffetLink": "Bandingkan jenis bufet dan dua sebut harga kumpulan",
    "plan.calendarLink": "Takwim Ramadan 2027 dan perancang iftar",
    "plan.methodLink": "Cara kami menyemak premis",
    "plan.plan": "Rancang makan",
    "plan.my": "Senarai saya",
    "plan.temp": "Sesi ini sahaja",
    "plan.save": "Simpan",
    "plan.saved": "Disimpan",
    "plan.blank": "Simpan tempat atau artikel untuk memulakan senarai anda.",
    "plan.remove": "Buang",
    "plan.share": "Senarai untuk dikongsi",
    "plan.copy": "Salin senarai",
    "plan.copied": "Disalin",
    "plan.manual": "Pilih dan salin teks di atas.",
    "plan.checked": "Semakan premis",
    "plan.mallFind": "Cari pusat beli-belah atau stesen",
    "plan.stationFind": "Cari stesen atau kawasan",
    "plan.stations": "stesen",
    "plan.malls": "pusat beli-belah",
    "plan.empty": "Tiada padanan. Kosongkan carian atau cuba penapis lain.",
    "plan.claim": "Dilaporkan pada Julai 2026 —",
    "plan.source": "Sumber premis",
    "plan.when": "Waktu mula sarapan",
    "plan.breakfastCount": "pilihan sarapan",
    "plan.readStory": "Terus ke artikel",
    "plan.oneStation": "stesen",
    "plan.oneMall": "pusat beli-belah",
    "plan.oneBreakfast": "pilihan sarapan",
    "plan.details": "Baca butiran penuh",
    "plan.all": "Semua",
    "plan.searchBreakfast": "Cari jalan, kafe atau hidangan",
    "plan.review": "Maklumat ini sedang disemak. Rujuk panduan asal di bawah.",
    "plan.checkSearch": "Cari premis, pusat beli-belah atau unit",
    "plan.entries": "rekod premis",
    "plan.where": "Anda di mana?",
    "plan.compare": "Bandingkan dua sebut harga",
    "plan.quote": "Semak sebut harga",
    "plan.guests": "Bilangan tetamu",
    "plan.offer": "Sebut harga",
    "plan.rate": "Harga seorang (S$)",
    "plan.min": "Hidangan minimum",
    "plan.fees": "Caj tambahan (S$)",
    "plan.enter": "Masukkan bilangan tetamu dan harga seorang.",
    "plan.invalid": "Gunakan bilangan tetamu bulat yang positif dan amaun sehingga dua tempat perpuluhan. Semak nilai negatif.",
    "plan.portions": "hidangan",
    "plan.per": "setiap tetamu",
    "plan.same": "Kedua-dua sebut harga sama.",
    "plan.less": "lebih murah secara keseluruhan",
    "plan.extras": "Masukkan jumlah caj tambahan termasuk cukai yang belum dibayar. Sahkan jumlah dengan pembekal jika ada perbelanjaan minimum atau harga bertingkat.",
    "plan.deposit": "Sebelum membayar deposit",
    "plan.mrt": "Ikut stesen MRT",
    "plan.mall": "Ikut pusat beli-belah",
    "plan.ramadan": "Ramadan 2027",
    "plan.trails": "Jejak makanan",
    "plan.weekends": "Rancangan hujung minggu",
    "plan.browse": "Pilihan perancangan lain",
    "plan.lodging": "Simpan panduan ini",
    "plan.weekend": "Hujung minggu 9 pagi",
    "mag.areasShort": "Kawasan",
    "mag.cuisines": "Masakan",
    "mag.breakfast": "Sarapan",
    "mag.mala": "Mala",
    "mag.mookata": "Mookata",
    "mag.catering": "Katering",
    "mag.buffets": "Bufet",
    "mag.suntec": "Suntec City",
    "mag.popular": "Panduan popular",
    "mag.checkHalal": "Halal atau tidak?",
    "mag.guides": "Panduan",
    "mag.restaurants": "Restoran dan kafe",
    "mag.eat": "Tempat makan",
    "mag.areas": "Kawasan",
    "mag.basics": "Asas halal",
    "mag.life": "Kehidupan Muslim",
    "mag.season": "Panduan bermusim",
    "mag.ask": "Soalan halal",
    "home.mrt": "MRT",
    "home.malls": "Pusat beli-belah",
    "home.stops": "tempat",
    "home.vivo": "Pilihan makanan halal di VivoCity",
    "home.nex": "Pilihan makanan halal di NEX",
    "home.vivoDek": "Beli wrap di B2, nikmati ayam panggang di Aras 1 atau naik ke Aras 2 untuk bufet keluarga.",
    "home.nexDek": "Berjumpa di Pepper Lunch? Restorannya di B1. Gerai Express pula di Food Junction di Aras 4.",
    "mag.homeTitle": "Tempat makan halal di Singapura",
    "mag.around": "Sekitar Singapura",
    "hh.check": "Halal atau tidak?",
    "hh.weekend": "Bacaan hujung minggu",
    "hh.pick": "Simpan panduan untuk hidangan seterusnya.",
    "hh.updated": "Dikemas kini",
    "mag.latest": "Terkini daripada Humble Halal",
    "mag.browse": "Cari mengikut kawasan",
    "mag.all": "Semua panduan",
    "mag.open": "Buka menu",
    "mag.close": "Tutup menu",
    "mag.find": "Cari makanan ikut MRT, pusat beli-belah atau hidangan",
    "mag.search": "Cari panduan",
    "mag.empty": "Tiada panduan yang sepadan. Cuba kawasan lain atau lihat semua panduan.",
    "mag.explore": "Apa yang anda ingin terokai?",
    "mag.topics": "Cari mengikut topik",
    "mag.by": "Oleh",
    "mag.updated": "Dikemas kini",
    "mag.minutes": "minit bacaan",
    "mag.read": "Teruskan membaca",
    "mag.quick": "Sepintas lalu",
    "mag.jump": "Lompat ke bahagian",
    "mag.floor": "Cari mengikut tingkat",
    "mag.mall": "Cari mengikut pusat beli-belah",
    "mag.check": "Direktori MUIS disemak pada",
    "mag.verify": "Semak penyenaraian terkini di HalalSG",
    "mag.method": "Cara kami menyemak premis",
    "mag.report": "Hantar pembetulan",
    "mag.ads": "Iklan",
    "mag.clear": "Kosongkan carian",
    "mag.more": "Panduan lain",
    "mag.cookies": "Tetapan kuki",
    "mag.see": "Lihat semua hasil",
    "mag.matches": "Panduan yang sepadan",
    "mag.bedok": "Makan tengah hari di Bedok Mall mengikut tingkat",
    "mag.bedokDek": "Nasi lemak dan karipap ada di aras MRT. Naik satu tingkat untuk mi bebola ikan.",
    "mag.paya": "Tiga pusat beli-belah di MRT Paya Lebar",
    "mag.geylang": "Empat gerai di Pasar Geylang Serai",
    "mag.airport": "Bilik solat di Lapangan Terbang Changi",
    "mag.intro": "Panduan bebas tentang makanan halal dan kehidupan Muslim di Singapura.",
    "mag.related": "Lagi tentang topik ini",
    "mag.questions": "Soalan lazim",
    "mag.standards": "Piawaian editorial",
    "mag.readGuide": "Baca panduan",
    "nav.explore": "Terokai",
    "nav.events": "Acara",
    "nav.forBusiness": "Untuk Bisnes",
    "nav.pricing": "Harga",
    "nav.login": "Log masuk",
    "nav.listBusiness": "Senaraikan bisnes anda",
    "nav.certifiedOnly": "Disahkan / tersenarai",
    "hero.eyebrow": "Panduan halal nombor satu Singapura",
    "hero.h1": "Cari halal yang anda percaya — di seluruh Singapura.",
    "hero.sub": "Dapur disahkan MUIS, kafe milik Muslim, gerai hawker dan perkhidmatan — setiap senarai dilabel dan diskor, supaya anda sentiasa tahu apa yang disahkan.",
    "hero.search": "Cari restoran, kafe, perkhidmatan, kedai…",
    "chip.nearMe": "Berdekatan",
    "chip.openNow": "Buka sekarang",
    "chip.prayer": "Ruang solat",
    "chip.family": "Mesra keluarga",
    "common.seeAll": "Lihat semua",
    "common.ramadan": "Mod Ramadan",
    "tab.home": "Utama",
    "tab.search": "Cari",
    "tab.add": "Tambah",
    "tab.saved": "Disimpan",
    "tab.profile": "Profil",
    "footer.col.discover": "Terokai",
    "footer.col.community": "Komuniti & alatan",
    "footer.col.business": "Untuk bisnes",
    "footer.col.trust": "Kepercayaan & keselamatan",
    "footer.col.company": "Syarikat",
    "footer.link.deals": "Tawaran & kupon",
    "footer.link.map": "Paparan peta",
    "footer.link.travel": "Pelancongan & hotel halal",
    "footer.link.flights": "Penerbangan",
    "footer.link.trips": "Perjalanan saya",
    "footer.link.tools": "Alatan Islam",
    "footer.link.mosques": "Masjid di Singapura",
    "footer.link.prayerRooms": "Bilik solat (musollah)",
    "footer.link.saved": "Tempat disimpan",
    "footer.link.blog": "Blog & panduan",
    "footer.link.ownerStart": "Panduan pemilik",
    "footer.link.advertise": "Iklan bersama kami",
    "footer.link.hostEvent": "Anjur acara",
    "footer.link.claim": "Tuntut senarai",
    "footer.link.quote": "Minta sebut harga",
    "footer.link.verify": "Cara kami mengesahkan",
    "footer.link.isHalal": "Penyemak: Halal?",
    "footer.link.report": "Laporkan isu",
    "footer.link.suggest": "Cadangkan tempat",
    "footer.link.about": "Tentang kami",
    "footer.link.contact": "Hubungi kami",
    "footer.link.faq": "Soalan lazim",
    "footer.intro": "Direktori halal & bisnes milik Muslim paling dipercayai di Singapura. Platform penemuan, bukan pensijil.",
    "footer.newsletter": "Dapatkan perancang hujung minggu percuma",
    "footer.newsletterDetails": "Daftar untuk menerima perancang sekarang dan panduan hujung minggu halal setiap Jumaat.",
    "footer.operatedBy": "Dikendalikan oleh",
    "footer.growthBy": "Perkhidmatan pertumbuhan oleh",
    "footer.browseCategory": "Lihat mengikut kategori",
    "footer.halalGuides": "Panduan halal",
    "footer.halalDirectory": "Direktori halal",
    "footer.allCategories": "Semua kategori →",
    "footer.allGuides": "Semua panduan →",
    "footer.legal.terms": "Terma",
    "footer.legal.privacy": "Privasi",
    "footer.legal.pdpa": "PDPA",
    "footer.legal.cookies": "Kuki",
    "footer.legal.accessibility": "Kebolehcapaian",
    "footer.legal.disclaimer": "Penafian halal",
    "footer.base.copyright": "© 2026 Humble Halal. Dibina untuk komuniti Muslim Singapura.",
    "footer.base.verify": "Sentiasa sahkan pensijilan di MUIS HalalSG.",
  },
};

export function t(lang: Lang | undefined, key: Key): string {
  return DICT[lang || "en"][key] ?? DICT.en[key];
}

export const LANG_LABEL: Record<Lang, string> = { en: "EN", ms: "BM" };
