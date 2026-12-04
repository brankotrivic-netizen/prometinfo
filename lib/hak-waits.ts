// SAMODEJNO ZAJETO: zive cakalne dobe na mejnih prehodih (HAK / MUP RH).
// Objavljeni le prehodi s trenutnim cakanjem. ulaz=vstop v HR, izlaz=izstop iz HR (osebna vozila).
export interface HakWait { id: string; name: string; ulazMin: number | null; izlazMin: number | null; ulazTxt: string; izlazTxt: string; truckUlazMin: number | null; truckIzlazMin: number | null; truckUlazTxt: string; truckIzlazTxt: string; level: string; waitMinutes: number | null; ulazTs: string; izlazTs: string; ulazTsISO: string; izlazTsISO: string; ts: string; tsISO: string }
export const HAK_WAITS: HakWait[] = [
 {
  "id": "ba-gradiska",
  "name": "Gornji Varoš (Gradiška (novi most))",
  "ulazMin": 30,
  "izlazMin": null,
  "ulazTxt": "do 30 min.",
  "izlazTxt": "-",
  "truckUlazMin": null,
  "truckIzlazMin": null,
  "truckUlazTxt": "-",
  "truckIzlazTxt": "-",
  "level": "low",
  "waitMinutes": 30,
  "ulazTs": "4.12.2026. 14:14:13",
  "izlazTs": "Nema podataka",
  "ulazTsISO": "2026-12-04T14:14:13+02:00",
  "izlazTsISO": "",
  "ts": "4.12.2026. 14:14:13",
  "tsISO": "2026-12-04T14:14:13+02:00"
 },
 {
  "id": "hr-bajakovo",
  "name": "Bajakovo (Batrovci)",
  "ulazMin": 180,
  "izlazMin": 90,
  "ulazTxt": "3 h",
  "izlazTxt": "1 h 30 min.",
  "truckUlazMin": null,
  "truckIzlazMin": 60,
  "truckUlazTxt": "-",
  "truckIzlazTxt": "1 h",
  "level": "severe",
  "waitMinutes": 180,
  "ulazTs": "4.12.2026. 14:52:57",
  "izlazTs": "4.12.2026. 14:53:18",
  "ulazTsISO": "2026-12-04T14:52:57+02:00",
  "izlazTsISO": "2026-12-04T14:53:18+02:00",
  "ts": "4.12.2026. 14:52:57",
  "tsISO": "2026-12-04T14:52:57+02:00"
 }
];
