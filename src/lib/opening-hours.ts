import { business } from '@/data/business';

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** Whether the shop is open, and a short line to show next to the hours. */
export interface OpenStatus {
   isOpen: boolean;
   message: string;
}

/**
 * Reads the day and time in the UK (Europe/London), not on the visitor's
 * own clock, so someone abroad still sees the shop's real hours.
 */
function ukDayAndMinutes(now: Date): { day: number; minutes: number } {
   const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/London',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
   }).formatToParts(now);
   const get = (type: string) => parts.find((part) => part.type === type)?.value ?? '';
   const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
   return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

/** Turns "09:30" into minutes after midnight (570). */
function toMinutes(time: string): number {
   const [hours = 0, minutes = 0] = time.split(':').map(Number);
   return hours * 60 + minutes;
}

/** Finds the opening hours line that covers a day (0 = Sunday). */
function hoursFor(day: number) {
   return business.hours.find((line) => line.days.includes(day));
}

/**
 * Works out whether the shop is open at a given moment, and when it next
 * opens or closes, e.g. "Open now, closes at 18:00".
 */
export function getOpenStatus(now: Date = new Date()): OpenStatus {
   const { day, minutes } = ukDayAndMinutes(now);
   const today = hoursFor(day);

   if (today && minutes >= toMinutes(today.opens) && minutes < toMinutes(today.closes)) {
      return { isOpen: true, message: `Open now, closes at ${today.closes}` };
   }
   if (today && minutes < toMinutes(today.opens)) {
      return { isOpen: false, message: `Closed now, opens today at ${today.opens}` };
   }

   // Look ahead up to a week for the next opening day
   for (let ahead = 1; ahead <= 7; ahead += 1) {
      const nextDay = (day + ahead) % 7;
      const next = hoursFor(nextDay);
      if (next) {
         const when = ahead === 1 ? 'tomorrow' : `on ${DAY_NAMES[nextDay]}`;
         return { isOpen: false, message: `Closed now, opens ${when} at ${next.opens}` };
      }
   }
   return { isOpen: false, message: 'Closed now' };
}
