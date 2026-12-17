import type { GalleryPhoto, Trail } from '@/types/content';

/**
 * Trail grades on the Trails page. Descriptions come from the original site.
 * The hire-bike advice only names bikes from the client's hire list
 * (adult hardtail, adult road bike, junior hardtail): check it with the client.
 */
export const trails: Trail[] = [
   {
      id: 'green',
      name: 'Green',
      difficulty: 'Easy',
      colour: 'var(--grade-green)',
      description:
         'Wide, smooth trails with gentle climbs and descents. Small rollers and berms add some fun, and any rocks or potholes are easy to ride around.',
      goodFor: 'Beginners, families and first rides off-road.',
      hireBike: 'An adult or junior hardtail.',
   },
   {
      id: 'blue',
      name: 'Blue',
      difficulty: 'Moderate',
      colour: 'var(--grade-blue)',
      description:
         'Moderate climbs and descents on a changing surface, with tree roots, small rock steps, berms and small jumps you can roll over at a steady speed.',
      goodFor: 'Riders with basic off-road skills and reasonable fitness.',
      hireBike: 'An adult or junior hardtail.',
   },
   {
      id: 'red',
      name: 'Red',
      difficulty: 'Difficult',
      colour: 'var(--grade-red)',
      description:
         'Steep climbs and technical descents with large rocks, roots, drop-offs, and bigger jumps and berms. The surface changes a lot, so expect to work for it.',
      goodFor: 'Confident mountain bikers with good bike handling and fitness.',
      hireBike: 'An adult hardtail.',
   },
   {
      id: 'black',
      name: 'Black',
      difficulty: 'Severe',
      colour: 'var(--grade-black)',
      description:
         'Long, steep climbs and fast descents with big jumps, drop-offs and features you can’t ride around. The surface changes quickly, and mistakes are costly.',
      goodFor: 'Expert riders who are fit and fully committed.',
      hireBike: 'Ask us first: our hire bikes are hardtails, and this grade suits a full-suspension bike.',
   },
   {
      id: 'free-ride',
      name: 'Free-ride area',
      difficulty: 'All levels',
      colour: 'var(--grade-free-ride)',
      description:
         'Jump lines, drops and berms graded from easy to expert, all in one place. Start on the smaller lines and step up once you’re landing them cleanly.',
      goodFor: 'Anyone who wants to practise jumps and drops, from first hops to big air.',
      hireBike: 'An adult hardtail for the smaller lines. A full-face helmet and pads are a good idea on the bigger ones.',
   },
   {
      id: 'fort-invers',
      name: 'Fort Invers',
      difficulty: 'Nearby',
      colour: 'var(--grade-nearby)',
      description:
         'Famous downhill and cross-country trails, a short hop from the shop. The downhill runs are for experts on full-suspension bikes; the cross-country trails suit a wider range of riders.',
      goodFor: 'A second day of riding, or anyone chasing longer descents.',
      hireBike: 'Ask us about routes and trail conditions, and we’ll match you to the right bike.',
   },
];

/** Photos for the trail gallery, in grade order. */
export const galleryPhotos: GalleryPhoto[] = [
   {
      name: 'trail-green',
      alt: 'A rider on a wide gravel forest track, passing a green marker post',
      caption: 'Green: wide and smooth, with gentle climbs and descents.',
      full: { width: 1536, height: 1024 },
      thumb: { width: 640, height: 427 },
   },
   {
      name: 'trail-blue',
      alt: 'A rider cornering on a rooty forest trail past a blue marker post, with a loch below',
      caption: 'Blue: tree roots, small rock steps, berms and small jumps.',
      full: { width: 1536, height: 1024 },
      thumb: { width: 640, height: 427 },
   },
   {
      name: 'trail-red',
      alt: 'A rider climbing over rocks and roots in a pine forest, next to a red marker post',
      caption: 'Red: steep climbs and technical descents over large rocks.',
      full: { width: 1536, height: 1024 },
      thumb: { width: 640, height: 427 },
   },
   {
      name: 'trail-black',
      alt: 'A rider on a rocky ridge at sunset, high above a valley',
      caption: 'Black: long, steep climbs and fast descents.',
      full: { width: 1536, height: 1024 },
      thumb: { width: 640, height: 427 },
   },
   {
      name: 'trail-free-ride',
      alt: 'A rider in the air over a dirt jump, with a wooden start ramp and pine forest behind',
      caption: 'Free-ride area: jump lines, drops and berms for every level.',
      full: { width: 1536, height: 1024 },
      thumb: { width: 640, height: 427 },
   },
];
