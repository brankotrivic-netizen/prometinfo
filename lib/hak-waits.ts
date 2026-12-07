// SAMODEJNO ZAJETO: zive cakalne dobe na mejnih prehodih (HAK / MUP RH).
// Objavljeni le prehodi s trenutnim cakanjem. ulaz=vstop v HR, izlaz=izstop iz HR (osebna vozila).
export interface HakWait { id: string; name: string; ulazMin: number | null; izlazMin: number | null; ulazTxt: string; izlazTxt: string; truckUlazMin: number | null; truckIzlazMin: number | null; truckUlazTxt: string; truckIzlazTxt: string; level: string; waitMinutes: number | null; ulazTs: string; izlazTs: string; ulazTsISO: string; izlazTsISO: string; ts: string; tsISO: string }
export const HAK_WAITS: HakWait[] = [
 {
  "id": "hr-bajakovo",
  "name": "Bajakovo (Batrovci)",
  "ulazMin": 30,
  "izlazMin": null,
  "ulazTxt": "do 30 min.",
  "izlazTxt": "-",
  "truckUlazMin": 120,
  "truckIzlazMin": 60,
  "truckUlazTxt": "2 h",
  "truckIzlazTxt": "1 h",
  "level": "low",
  "waitMinutes": 30,
  "ulazTs": "7.12.2026. 13:38:41",
  "izlazTs": "Nema podataka",
  "ulazTsISO": "2026-12-07T13:38:41+02:00",
  "izlazTsISO": "",
  "ts": "7.12.2026. 13:38:41",
  "tsISO": "2026-12-07T13:38:41+02:00"
 }
];
