/**
 * Real Baghdad landmarks at true 1:1 scale and real-world coordinates
 * (relative to Tahrir Square, 1 unit = 1 m). `reserve` clears generated
 * buildings, local streets and trees around each site.
 */
export interface LandmarkDef {
  id: string
  name: string
  /** Short map label. */
  label: string
  x: number
  z: number
  reserve: number
  district: string
  blurb: string
}

export const LANDMARKS: LandmarkDef[] = [
  {
    id: 'freedom', name: 'Freedom Monument (Nasb al-Hurriyah)', label: 'FREEDOM MONUMENT',
    x: 20, z: 0, reserve: 72, district: 'tahrir',
    blurb: 'Jawad Saleem’s 50-metre bronze-and-limestone monument at the heart of Tahrir Square.',
  },
  {
    id: 'mutanabbi', name: 'Mutanabbi Street', label: 'MUTANABBI STREET',
    x: -2100, z: -650, reserve: 140, district: 'rusafa',
    blurb: 'Baghdad’s famous riverside street of booksellers, cafés and the Friday book market.',
  },
  {
    id: 'abbasid', name: 'Abbasid Palace', label: 'ABBASID PALACE',
    x: -1850, z: -1100, reserve: 125, district: 'rusafa',
    blurb: 'Twelfth-century brick palace on the Rusafa bank, famed for its muqarnas vaulting.',
  },
  {
    id: 'abu-hanifa', name: 'Abu Hanifa Mosque', label: 'ABU HANIFA MOSQUE',
    x: -3950, z: -4700, reserve: 115, district: 'adhamiya',
    blurb: 'Landmark mosque of Adhamiya with its great brick dome and tall minaret.',
  },
  {
    id: 'kadhimiya', name: 'Al-Kadhimiya Shrine', label: 'KADHIMIYA SHRINE',
    x: -6600, z: -5500, reserve: 250, district: 'kadhimiya',
    blurb: 'Golden-domed shrine that anchors north-west Baghdad, ringed by a marble courtyard.',
  },
  {
    id: 'sadr-market', name: 'Sadr City Market', label: 'SADR CITY MARKET',
    x: 5000, z: -6900, reserve: 150, district: 'sadr',
    blurb: 'Covered neighbourhood market at the centre of Sadr City’s dense grid.',
  },
  {
    id: 'karrada-bazaar', name: 'Karrada Bazaar', label: 'KARRADA BAZAAR',
    x: 1900, z: 3200, reserve: 140, district: 'karrada',
    blurb: 'Bustling shopping lanes and late-night kebab stalls in the Tigris bend.',
  },
  {
    id: 'baghdad-mall', name: 'Baghdad Mall', label: 'BAGHDAD MALL',
    x: 5200, z: 1500, reserve: 170, district: 'newbaghdad',
    blurb: 'Modern shopping and cinema complex on the New Baghdad road.',
  },
  {
    id: 'republican-palace', name: 'Republican Palace', label: 'REPUBLICAN PALACE',
    x: -1800, z: 1500, reserve: 210, district: 'karkh',
    blurb: 'Grand riverside palace at the centre of the Green Zone.',
  },
  {
    id: 'baghdad-tower', name: 'Baghdad Tower', label: 'BAGHDAD TOWER',
    x: -7100, z: 1300, reserve: 140, district: 'mansour',
    blurb: '200-metre telecommunications tower with a revolving observation deck over Al-Mansour.',
  },
  {
    id: 'victory-arch', name: 'Victory Arch (Hands of Victory)', label: 'VICTORY ARCH',
    x: -4450, z: 380, reserve: 180, district: 'zawra',
    blurb: 'Monumental crossed swords rising from bronze hands at the Zawra parade ground.',
  },
  {
    id: 'zawra-fountain', name: 'Zawra Fountain', label: 'ZAWRA FOUNTAIN',
    x: -4600, z: 100, reserve: 100, district: 'zawra',
    blurb: 'Great park fountain where families gather on summer evenings.',
  },
  {
    id: 'hurriya-market', name: 'Hurriya Market', label: 'HURRIYA MARKET',
    x: -9673, z: -6011, reserve: 140, district: 'hurriya',
    blurb: 'Local produce market on the north-west edge of the city.',
  },
  {
    id: 'university', name: 'University of Baghdad', label: 'UNIVERSITY OF BAGHDAD',
    x: -2900, z: 6300, reserve: 380, district: 'jadriya',
    blurb: 'Sprawling campus on the west bank, crowned by its great central dome.',
  },
  {
    id: 'dora-refinery', name: 'Dora Refinery', label: 'DORA REFINERY',
    x: -2100, z: 10700, reserve: 360, district: 'dora',
    blurb: 'Oil refinery and storage tanks that dominate the southern skyline.',
  },
  {
    id: 'airport-terminal', name: 'Baghdad International Airport', label: 'BAGHDAD AIRPORT',
    x: -15400, z: 7460, reserve: 560, district: 'airport',
    blurb: 'Terminal hall and control tower beside the 4 km main runway.',
  },
  {
    id: 'al-shaheed', name: 'Al-Shaheed Monument', label: 'AL-SHAHEED MONUMENT',
    x: 3300, z: -1500, reserve: 200, district: 'shaab',
    blurb: 'The split turquoise dome of the Martyr’s Monument rising from an artificial lake.',
  },
  {
    id: 'al-mustansiriya', name: 'Al-Mustansiriya Madrasa', label: 'AL-MUSTANSIRIYA',
    x: -2050, z: -1000, reserve: 145, district: 'rusafa',
    blurb: 'Thirteenth-century Abbasid school on the Tigris, a masterpiece of brickwork.',
  },
  {
    id: 'firdos', name: 'Firdos Square', label: 'FIRDOS SQUARE',
    x: 860, z: 1580, reserve: 115, district: 'tahrir',
    blurb: 'Central roundabout and plaza on the road to Karrada and New Baghdad.',
  },
]

export function landmarkById(id: string): LandmarkDef | undefined {
  return LANDMARKS.find((l) => l.id === id)
}
