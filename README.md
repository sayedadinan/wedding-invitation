# Aysha Nidha & Favas: Wedding Invitation

A mobile-first wedding invitation with an opening envelope, falling petals and a pull-to-reveal date (very light burgundy, wine and gold), built with React, TypeScript, Vite, Tailwind CSS and Framer Motion. RSVPs (attendance and guest count) go to a private Google Sheet through a Google Apps Script web app. It's hosted on Netlify.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the build locally
```

Personalised links: `http://localhost:5173/?name=Adinan` shows "For Adinan" on the cover and pre-fills the RSVP name. The name is optional.

Autoplay: after the cover, the page moves through its scenes by itself and stops at the RSVP. A touch or scroll pauses it, and it carries on after 5 quiet seconds. Using a button, link, the form or the keyboard stops it until play is pressed (button at the bottom left). The time on each scene is `hold` in `src/components/Flow.tsx`. It does not start on phones set to reduce motion.

Colour themes: the normal link shows blush pink, wine and gold. Add `?theme=navy` (navy and rose gold), `?theme=green` (emerald and gold), `?theme=maroon`, `?theme=black`, `?theme=ivory` or `?theme=lavender` to show another, e.g. `/?name=Nidha&theme=green`. Change the default with `defaultTheme` in `src/config/wedding.ts`; the colours of each theme are in `themes`.

## Page structure

1. **Envelope**: sealed with "NF". After 2 seconds it opens by itself (a tap opens it sooner): the seal cracks, poppers go off, the card rises, and the scene fades into the page. Browsers block sound until the guest touches the screen, so the music starts on their first tap.
2. **Names**: Bismillah and the couple's names inside an arch that draws itself.
3. **The letter**: the wording of the printed card, and an ayah.
4. **Save the date**: a scroll that unrolls by itself when the guest reaches it, then a live countdown.
5. **The celebration**: Nikah and reception, with times.
6. **How to reach us**: Get directions, Copy address, Add to calendar, Call for details.
7. **RSVP**: Attending / Unable to attend / Not sure yet. "Attending" adds the guest count.
8. **Closing**: compliments, names, back to top.

The flowers, petals, envelope and route picture are drawn in code (`Flora.tsx`, `Petals.tsx`, `Cover.tsx`, `RouteArt.tsx`). `public/og.jpg` is the picture shown when the link is shared.

## Edit the wedding details

Everything lives in **`src/config/wedding.ts`**. Values in `[square brackets]` are placeholders.

| What | Field |
|---|---|
| Groom's name | `couple.groom` |
| Events (name, date/time, venue, map link) | `events` (add more entries for more events; mark one `main: true`) |
| Phone numbers for "Call for details" | `contact.phones` |
| Wording | `invitation.*` |
| Max guests per RSVP | `rsvp.maxAttendees` (also `MAX_ATTENDEES` in `apps-script/Code.gs`) |
| Music | `audio.src`, or `''` to disable |

## Google Sheets + Apps Script setup

1. Create a new Google Sheet at <https://sheets.new>. **Do not** share or publish it.
2. Open **Extensions → Apps Script**, replace the code with `apps-script/Code.gs`, and click **Save**.
3. Click **Deploy → New deployment → ⚙ Web app**. Set "Execute as" to **Me** and "Who has access" to **Anyone**, then click **Deploy** and **Authorize**. If you see "Google hasn't verified this app", click **Advanced → Go to … → Allow**. This is normal for your own script.
4. Copy the **Web app URL** (ends in `/exec`). Opening it should show `{"ok":true,"message":"RSVP endpoint is running."}`.
5. Test a write:
   ```bash
   curl -L -H "Content-Type: text/plain" -d '{"submissionId":"test-12345678","guestName":"Test","status":"attending","count":2,"website":""}' "YOUR_EXEC_URL"
   ```
   This should return `{"ok":true}` and add a row to the **RSVP** tab. Delete the test row afterwards.

**RSVP tab:** Guest Name | Status (Attending / Declined / Not sure yet) | Count of Members | Updated Date | Submission ID

**Summary tab:** created automatically, with live totals for guests attending, not sure and declined. The sheet is the host's private management view, and nothing is ever returned to the website.

> If you edit `Code.gs` later, use **Deploy → Manage deployments → ✎ → Version: New version**. That keeps the same URL.
> If you created the sheet with the older 3- or 5-column layout, delete the old RSVP and Summary tabs (or start a new sheet) so the new headers are created.

## Connect the frontend

Add the URL to `.env.local` (locally) or in Netlify under **Site configuration → Environment variables**:

```
VITE_RSVP_ENDPOINT=https://script.google.com/macros/s/XXXX/exec
```

**Without an endpoint**, the live site tells guests that RSVP is not connected yet, so no reply is silently lost. `npm run dev` lets you test the whole form without saving. (`rsvp.demoMode: true` pretends to send on the live site too; use it only for promo videos.) With an endpoint set, the thank-you screen appears only after the script confirms the row was written. The script validates everything server-side.

## Deploy to Netlify

Build settings come from `netlify.toml` (`npm run build`, publish folder `dist`). Either connect the GitHub repo in Netlify, or run `npm run build` and drag `dist` onto <https://app.netlify.com/drop>.

## Honest limitations

- The `?name=` value and the optional name field are labels, not proof of identity.
- Each browser gets a random Submission ID, so changing an answer in the same browser updates the same row. Replies from different phones can't be matched to the same person without a guest list.
- The Apps Script URL is public. Validation, length limits, formula-injection protection, a honeypot field and per-ID rate limiting reduce abuse but can't prevent fabricated submissions entirely.

## Testing checklist

- [ ] `/` shows "A letter for you"; `/?name=Adinan` shows "For Adinan" and pre-fills the name
- [ ] `/?name=<script>alert(1)</script>` is rejected (no name shown)
- [ ] Get directions opens the Maps link; Add to calendar downloads an .ics file with the correct date and time
- [ ] Attending: choose 4 → the review page shows 4 people
- [ ] Unable to attend / Not sure yet: no count asked; the sheet stores 0
- [ ] No endpoint: the live build says RSVP is not connected; `npm run dev` shows the thank-you screen
- [ ] Connected: a row appears in the sheet; with Wi-Fi off, an error and "Try again" appear (no false success)
- [ ] Double-tapping Send creates one row
- [ ] Narrow phone (360px): no sideways scrolling; reduce-motion setting respected
