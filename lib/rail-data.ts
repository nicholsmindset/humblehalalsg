// LTA system map SM-26-01-EN, checked 16 December 2026.
// https://www.lta.gov.sg/content/ltagov/en/getting_around/public_transport/rail_network.html
// One row per name, including all interchange codes. Add TE30, TE31/DT37
// and DT36 only after checking the announced 26 December opening.
// This describes line membership, not journey times or service availability.
const codes = {
  Admiralty: "NS10",
  Aljunied: "EW9",
  "Ang Mo Kio": "NS16",
  Bakau: "SE3",
  Bangkit: "BP9",
  Bartley: "CC12",
  Bayfront: "CC34 DT16",
  Bayshore: "TE29",
  "Beauty World": "DT5",
  Bedok: "EW5",
  "Bedok North": "DT29",
  "Bedok Reservoir": "DT30",
  Bencoolen: "DT21",
  Bendemeer: "DT23",
  Bishan: "NS17 CC15",
  "Boon Keng": "NE9",
  "Boon Lay": "EW27",
  "Botanic Gardens": "CC19 DT9",
  Braddell: "NS18",
  "Bras Basah": "CC2",
  "Bright Hill": "TE7",
  Buangkok: "NE15",
  Bugis: "EW12 DT14",
  "Bukit Batok": "NS2",
  "Bukit Gombak": "NS3",
  "Bukit Panjang": "DT1 BP6",
  "Buona Vista": "EW21 CC22",
  Caldecott: "CC17 TE9",
  Canberra: "NS12",
  Cantonment: "CC31",
  Cashew: "DT2",
  "Changi Airport": "CG2",
  "Cheng Lim": "SW1",
  Chinatown: "NE4 DT19",
  "Chinese Garden": "EW25",
  "Choa Chu Kang": "NS4 BP1",
  "City Hall": "NS25 EW13",
  "Clarke Quay": "NE5",
  Clementi: "EW23",
  Commonwealth: "EW20",
  Compassvale: "SE1",
  "Coral Edge": "PE3",
  Cove: "PE1",
  Dakota: "CC8",
  Damai: "PE7",
  "Dhoby Ghaut": "NS24 NE6 CC1",
  Dover: "EW22",
  Downtown: "DT17",
  Esplanade: "CC3",
  Eunos: "EW7",
  Expo: "CG1 DT35",
  Fajar: "BP10",
  Farmway: "SW2",
  "Farrer Park": "NE8",
  "Farrer Road": "CC20",
  Fernvale: "SW5",
  "Fort Canning": "DT20",
  "Gardens by the Bay": "TE22",
  "Geylang Bahru": "DT24",
  "Great World": "TE15",
  "Gul Circle": "EW30",
  HarbourFront: "NE1 CC29",
  Havelock: "TE16",
  "Haw Par Villa": "CC25",
  Hillview: "DT3",
  "Holland Village": "CC21",
  Hougang: "NE14",
  Hume: "DT4",
  "Jalan Besar": "DT22",
  Jelapang: "BP12",
  "Joo Koon": "EW29",
  "Jurong East": "NS1 EW24",
  Kadaloor: "PE5",
  "Kaki Bukit": "DT28",
  Kallang: "EW10",
  Kangkar: "SE4",
  "Katong Park": "TE24",
  "Keat Hong": "BP3",
  Kembangan: "EW6",
  "Kent Ridge": "CC24",
  Keppel: "CC30",
  Khatib: "NS14",
  "King Albert Park": "DT6",
  Kovan: "NE13",
  Kranji: "NS7",
  Kupang: "SW3",
  "Labrador Park": "CC27",
  Lakeside: "EW26",
  Lavender: "EW11",
  Layar: "SW6",
  Lentor: "TE5",
  "Little India": "NE7 DT12",
  "Lorong Chuan": "CC14",
  MacPherson: "CC10 DT26",
  "Marina Bay": "NS27 CC33 TE20",
  "Marina South Pier": "NS28",
  "Marine Parade": "TE26",
  "Marine Terrace": "TE27",
  Marsiling: "NS8",
  Marymount: "CC16",
  Mattar: "DT25",
  Maxwell: "TE18",
  Mayflower: "TE6",
  Meridian: "PE2",
  Mountbatten: "CC7",
  Napier: "TE12",
  Newton: "NS21 DT11",
  Nibong: "PW5",
  "Nicoll Highway": "CC5",
  Novena: "NS20",
  Oasis: "PE6",
  "one-north": "CC23",
  Orchard: "NS22 TE14",
  "Orchard Boulevard": "TE13",
  "Outram Park": "EW16 NE3 TE17",
  "Pasir Panjang": "CC26",
  "Pasir Ris": "EW1",
  "Paya Lebar": "EW8 CC9",
  Pending: "BP8",
  Petir: "BP7",
  Phoenix: "BP5",
  Pioneer: "EW28",
  "Potong Pasir": "NE10",
  "Prince Edward Road": "CC32",
  Promenade: "CC4 DT15",
  Punggol: "NE17 PTC",
  "Punggol Coast": "NE18",
  "Punggol Point": "PW3",
  Queenstown: "EW19",
  "Raffles Place": "NS26 EW14",
  Ranggung: "SE5",
  Redhill: "EW18",
  Renjong: "SW8",
  Riviera: "PE4",
  Rochor: "DT13",
  Rumbia: "SE2",
  "Sam Kee": "PW1",
  Samudera: "PW4",
  Segar: "BP11",
  Sembawang: "NS11",
  Sengkang: "NE16 STC",
  Senja: "BP13",
  Serangoon: "NE12 CC13",
  "Shenton Way": "TE19",
  Siglap: "TE28",
  Simei: "EW3",
  "Sixth Avenue": "DT7",
  Somerset: "NS23",
  "Soo Teck": "PW7",
  "South View": "BP2",
  Springleaf: "TE4",
  Stadium: "CC6",
  Stevens: "DT10 TE11",
  Sumang: "PW6",
  "Tai Seng": "CC11",
  Tampines: "EW2 DT32",
  "Tampines East": "DT33",
  "Tampines West": "DT31",
  "Tan Kah Kee": "DT8",
  "Tanah Merah": "EW4 CG",
  "Tanjong Katong": "TE25",
  "Tanjong Pagar": "EW15",
  "Tanjong Rhu": "TE23",
  "Teck Lee": "PW2",
  "Teck Whye": "BP4",
  "Telok Ayer": "DT18",
  "Telok Blangah": "CC28",
  Thanggam: "SW4",
  "Tiong Bahru": "EW17",
  "Toa Payoh": "NS19",
  Tongkang: "SW7",
  "Tuas Crescent": "EW31",
  "Tuas Link": "EW33",
  "Tuas West Road": "EW32",
  Ubi: "DT27",
  "Upper Changi": "DT34",
  "Upper Thomson": "TE8",
  Woodlands: "NS9 TE2",
  "Woodlands North": "TE1",
  "Woodlands South": "TE3",
  Woodleigh: "NE11",
  "Yew Tee": "NS5",
  "Yio Chu Kang": "NS15",
  Yishun: "NS13",
} as const;

export const railStations = Object.keys(codes);

export function stationCodes(name: string): string {
  return Object.hasOwn(codes, name) ? codes[name as keyof typeof codes] : "";
}

// CG is the airport branch. SK and PG distinguish the two town loops.
const family: Record<string, string> = {
  CG: "EW",
  SE: "SK",
  SW: "SK",
  ST: "SK",
  PE: "PG",
  PW: "PG",
  PT: "PG",
};
const lineNames: Record<string, string> = {
  EW: "East-West",
  NS: "North-South",
  NE: "North East",
  DT: "Downtown",
  TE: "Thomson-East Coast",
  CC: "Circle",
  BP: "Bukit Panjang LRT",
  PG: "Punggol LRT",
  SK: "Sengkang LRT",
};

function lines(name: string) {
  return new Set(
    stationCodes(name)
      .split(" ")
      .filter(Boolean)
      .map((code) => {
        const prefix = code.slice(0, 2);
        return family[prefix] ?? prefix;
      }),
  );
}

const services = new Map(railStations.map((name) => [name, lines(name)]));

export function guideConnections(origin: string, guides: string[]) {
  // Each group names a line that both stops share. When the line has no
  // guides, look at its interchanges and label the transfer explicitly.
  const seen = new Set<string>();
  function options(line: string) {
    return guides.filter((name) => {
      if (!services.get(name)?.has(line) || seen.has(name)) return false;
      seen.add(name);
      return true;
    });
  }
  const result: { line: string; via?: string; stops: string[] }[] = [];
  const originLines = services.get(origin);
  if (!originLines) return result;
  for (const line of originLines) {
    const stops = options(line);
    if (stops.length) result.push({ line: lineNames[line], stops });
  }
  if (result.length) return result;
  for (const [via, otherLines] of services) {
    if (otherLines.size < 2 || ![...otherLines].some((l) => originLines.has(l))) continue;
    for (const line of otherLines) {
      if (originLines.has(line)) continue;
      const stops = options(line);
      if (stops.length) result.push({ via, line: lineNames[line], stops });
    }
  }
  return result;
}

const compact = (s: string) => s.toLowerCase().replace(/[\s-]+/g, "");
// A complete code or station name takes precedence over unrelated place names.
// The keys are local and do not require a geolocation service or a network call.
const railKeys = new Map<string, string>();
for (const name of railStations) {
  railKeys.set(compact(name), name);
  for (const code of stationCodes(name).split(" ")) railKeys.set(compact(code), name);
}
export function exactStation(query: string) {
  return railKeys.get(compact(query.replace(/\b(mrt|lrt|station|stesen)\b/gi, "")));
}

export function railMatches(query: string) {
  const key = compact(query.replace(/\b(mrt|lrt)\b/gi, ""));
  if (!key) return railStations;
  return railStations.filter(
    (name) =>
      compact(name).includes(key) ||
      stationCodes(name)
        .split(" ")
        .some((code) => compact(code) === key),
  );
}
