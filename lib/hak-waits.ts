// SAMODEJNO ZAJETO: zive cakalne dobe na mejnih prehodih (HAK / MUP RH).
// Objavljeni le prehodi s trenutnim cakanjem. ulaz=vstop v HR, izlaz=izstop iz HR (osebna vozila).
export interface HakWait { id: string; name: string; ulazMin: number | null; izlazMin: number | null; ulazTxt: string; izlazTxt: string; truckUlazMin: number | null; truckIzlazMin: number | null; truckUlazTxt: string; truckIzlazTxt: string; level: string; waitMinutes: number | null; ulazTs: string; izlazTs: string; ulazTsISO: string; izlazTsISO: string; ts: string; tsISO: string }
export const HAK_WAITS: HakWait[] = [
 {
  "id": "ba-orasje",
  "name": "Županja (Orašje)",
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
  "izlazTs": "22.12.2026 19:42:18",
  "ulazTsISO": "",
  "izlazTsISO": "2026-12-22T19:42:18+02:00",
  "ts": "22.12.2026 19:42:18",
  "tsISO": "2026-12-22T19:42:18+02:00"
 },
 {
  "id": "hr-bajakovo",
  "name": "Bajakovo (Batrovci)",
  "ulazMin": null,
  "izlazMin": 30,
  "ulazTxt": "-",
  "izlazTxt": "do 30 min.",
  "truckUlazMin": 30,
  "truckIzlazMin": 0,
  "truckUlazTxt": "do 30 min.",
  "truckIzlazTxt": "Višesatna čekanja",
  "level": "low",
  "waitMinutes": 30,
  "ulazTs": "Nema podataka",
  "izlazTs": "22.12.2026 21:12:48",
  "ulazTsISO": "",
  "izlazTsISO": "2026-12-22T21:12:48+02:00",
  "ts": "22.12.2026 21:12:48",
  "tsISO": "2026-12-22T21:12:48+02:00"
 }
];
