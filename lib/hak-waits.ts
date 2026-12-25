// SAMODEJNO ZAJETO: zive cakalne dobe na mejnih prehodih (HAK / MUP RH).
// Objavljeni le prehodi s trenutnim cakanjem. ulaz=vstop v HR, izlaz=izstop iz HR (osebna vozila).
export interface HakWait { id: string; name: string; ulazMin: number | null; izlazMin: number | null; ulazTxt: string; izlazTxt: string; truckUlazMin: number | null; truckIzlazMin: number | null; truckUlazTxt: string; truckIzlazTxt: string; level: string; waitMinutes: number | null; ulazTs: string; izlazTs: string; ulazTsISO: string; izlazTsISO: string; ts: string; tsISO: string }
export const HAK_WAITS: HakWait[] = [
 {
  "id": "ba-kostajnica",
  "name": "Hrvatska Kostajnica (Bosanska Kostajnica)",
  "ulazMin": null,
  "izlazMin": 30,
  "ulazTxt": "-",
  "izlazTxt": "do 30 min.",
  "truckUlazMin": null,
  "truckIzlazMin": null,
  "truckUlazTxt": "-",
  "truckIzlazTxt": "-",
  "level": "low",
  "waitMinutes": 30,
  "ulazTs": "Nema podataka",
  "izlazTs": "25.12.2026. 14:26:21",
  "ulazTsISO": "",
  "izlazTsISO": "2026-12-25T14:26:21+02:00",
  "ts": "25.12.2026. 14:26:21",
  "tsISO": "2026-12-25T14:26:21+02:00"
 },
 {
  "id": "hr-bajakovo",
  "name": "Bajakovo (Batrovci)",
  "ulazMin": 30,
  "izlazMin": 30,
  "ulazTxt": "do 30 min.",
  "izlazTxt": "do 30 min.",
  "truckUlazMin": 30,
  "truckIzlazMin": 240,
  "truckUlazTxt": "do 30 min.",
  "truckIzlazTxt": "4 h",
  "level": "low",
  "waitMinutes": 30,
  "ulazTs": "25.12.2026. 17:18:14",
  "izlazTs": "25.12.2026. 17:18:46",
  "ulazTsISO": "2026-12-25T17:18:14+02:00",
  "izlazTsISO": "2026-12-25T17:18:46+02:00",
  "ts": "25.12.2026. 17:18:14",
  "tsISO": "2026-12-25T17:18:14+02:00"
 }
];
