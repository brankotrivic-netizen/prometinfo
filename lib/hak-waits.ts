// SAMODEJNO ZAJETO: zive cakalne dobe na mejnih prehodih (HAK / MUP RH).
// Objavljeni le prehodi s trenutnim cakanjem. ulaz=vstop v HR, izlaz=izstop iz HR (osebna vozila).
export interface HakWait { id: string; name: string; ulazMin: number | null; izlazMin: number | null; ulazTxt: string; izlazTxt: string; truckUlazMin: number | null; truckIzlazMin: number | null; truckUlazTxt: string; truckIzlazTxt: string; level: string; waitMinutes: number | null; ulazTs: string; izlazTs: string; ulazTsISO: string; izlazTsISO: string; ts: string; tsISO: string }
export const HAK_WAITS: HakWait[] = [
 {
  "id": "hr-bajakovo",
  "name": "Bajakovo (Batrovci)",
  "ulazMin": 90,
  "izlazMin": 30,
  "ulazTxt": "1 h 30 min.",
  "izlazTxt": "do 30 min.",
  "truckUlazMin": 90,
  "truckIzlazMin": 240,
  "truckUlazTxt": "1 h 30 min.",
  "truckIzlazTxt": "4 h",
  "level": "high",
  "waitMinutes": 90,
  "ulazTs": "28.11.2026. 13:05:20",
  "izlazTs": "28.11.2026. 13:04:26",
  "ulazTsISO": "2026-11-28T13:05:20+02:00",
  "izlazTsISO": "2026-11-28T13:04:26+02:00",
  "ts": "28.11.2026. 13:05:20",
  "tsISO": "2026-11-28T13:05:20+02:00"
 },
 {
  "id": "hr-tovarnik",
  "name": "Tovarnik (Šid)",
  "ulazMin": null,
  "izlazMin": null,
  "ulazTxt": "-",
  "izlazTxt": "-",
  "truckUlazMin": null,
  "truckIzlazMin": 300,
  "truckUlazTxt": "-",
  "truckIzlazTxt": "5 h",
  "level": "unknown",
  "waitMinutes": null,
  "ulazTs": "Nema podataka",
  "izlazTs": "Nema podataka",
  "ulazTsISO": "",
  "izlazTsISO": "",
  "ts": "",
  "tsISO": ""
 }
];
