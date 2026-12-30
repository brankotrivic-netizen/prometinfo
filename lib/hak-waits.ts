// SAMODEJNO ZAJETO: zive cakalne dobe na mejnih prehodih (HAK / MUP RH).
// Objavljeni le prehodi s trenutnim cakanjem. ulaz=vstop v HR, izlaz=izstop iz HR (osebna vozila).
export interface HakWait { id: string; name: string; ulazMin: number | null; izlazMin: number | null; ulazTxt: string; izlazTxt: string; truckUlazMin: number | null; truckIzlazMin: number | null; truckUlazTxt: string; truckIzlazTxt: string; level: string; waitMinutes: number | null; ulazTs: string; izlazTs: string; ulazTsISO: string; izlazTsISO: string; ts: string; tsISO: string }
export const HAK_WAITS: HakWait[] = [
 {
  "id": "ba-kostajnica",
  "name": "Hrvatska Kostajnica (Bosanska Kostajnica)",
  "ulazMin": 30,
  "izlazMin": 60,
  "ulazTxt": "do 30 min.",
  "izlazTxt": "1 h",
  "truckUlazMin": null,
  "truckIzlazMin": null,
  "truckUlazTxt": "-",
  "truckIzlazTxt": "-",
  "level": "moderate",
  "waitMinutes": 60,
  "ulazTs": "30.12.2026 12:20:08",
  "izlazTs": "L: 1 km T: 30.12.2026 12:19:51",
  "ulazTsISO": "2026-12-30T12:20:08+02:00",
  "izlazTsISO": "2026-12-30T12:19:51+02:00",
  "ts": "30.12.2026 12:20:08",
  "tsISO": "2026-12-30T12:20:08+02:00"
 },
 {
  "id": "ba-samac",
  "name": "Slavonski Šamac (Bosanski Šamac)",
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
  "ulazTs": "30.12.2026 11:47:50",
  "izlazTs": "Nema podataka",
  "ulazTsISO": "2026-12-30T11:47:50+02:00",
  "izlazTsISO": "",
  "ts": "30.12.2026 11:47:50",
  "tsISO": "2026-12-30T11:47:50+02:00"
 }
];
