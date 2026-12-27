// SAMODEJNO ZAJETO: zive cakalne dobe na mejnih prehodih (HAK / MUP RH).
// Objavljeni le prehodi s trenutnim cakanjem. ulaz=vstop v HR, izlaz=izstop iz HR (osebna vozila).
export interface HakWait { id: string; name: string; ulazMin: number | null; izlazMin: number | null; ulazTxt: string; izlazTxt: string; truckUlazMin: number | null; truckIzlazMin: number | null; truckUlazTxt: string; truckIzlazTxt: string; level: string; waitMinutes: number | null; ulazTs: string; izlazTs: string; ulazTsISO: string; izlazTsISO: string; ts: string; tsISO: string }
export const HAK_WAITS: HakWait[] = [
 {
  "id": "ba-velika-kladusa",
  "name": "Maljevac (Velika Kladuša)",
  "ulazMin": 30,
  "izlazMin": 30,
  "ulazTxt": "do 30 min.",
  "izlazTxt": "do 30 min.",
  "truckUlazMin": null,
  "truckIzlazMin": null,
  "truckUlazTxt": "-",
  "truckIzlazTxt": "-",
  "level": "low",
  "waitMinutes": 30,
  "ulazTs": "L: 0 km T: 27.12.2026. 21:12:11",
  "izlazTs": "L: 0 km T: 27.12.2026. 21:12:21",
  "ulazTsISO": "2026-12-27T21:12:11+02:00",
  "izlazTsISO": "2026-12-27T21:12:21+02:00",
  "ts": "L: 0 km T: 27.12.2026. 21:12:11",
  "tsISO": "2026-12-27T21:12:11+02:00"
 },
 {
  "id": "",
  "name": "Bogovolja (Hadžin Potok)",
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
  "ulazTs": "27.12.2026. 20:08:16",
  "izlazTs": "Nema podataka",
  "ulazTsISO": "2026-12-27T20:08:16+02:00",
  "izlazTsISO": "",
  "ts": "27.12.2026. 20:08:16",
  "tsISO": "2026-12-27T20:08:16+02:00"
 }
];
