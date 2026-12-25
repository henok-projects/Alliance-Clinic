# Launch questions
- Confirm registered name, Specialty versus Speciality, “Hosea Real State” against signage, Ayat 49 map pin, phone and email.
- Verify weekday and Saturday hours, Sunday and holiday exceptions, walk-ins (the homepage invites them more broadly than Contact), and request confirmation process.
- Approve all eight categories and each of the 29 entries in foundation/catalog.ts, including item 13, antenatal and licence checks. Confirm “Emergency” title, urgent assessment limits, emergency instructions and local number, home-care radius, languages, roles and chart.
- Obtain photo releases, vector logo and approved social accounts. Confirm whether any feedback may be published separately from permission to contact.
- Request the three original articles or a redirect plan before domain replacement.
- Require qualified legal approval of hosting location, data flows, retention, any cross-border transfers and providers including Resend and OpenAI before launch. Review the legacy forms and assistant before enabling any production traffic.

## Stage 4 decisions
The appointment picker uses whole hours from the previous form and excludes closing time. These are preferences only. Confirm slot intervals, lead time, blackout dates and the Ethiopian calendar wording. Confirm the simplified chart and linked services. The privacy page remains draft copy pending legal review. Confirm how to handle entry 13 before approving an English label or routing.

The site owner confirmed the four figures. Confirm the label “Patients served” for 16k+ and retain the underlying sources. Check the supplied facilities list and Amharic translations, especially the urgent-care unit description.

## Launch gates for Stages 5 and 6
- Require qualified clinician and Amharic language review of the emergency notice in foundation/pages.ts, the phrase list in foundation/guide.ts and the Care Guide answers. The phrase list cannot detect every emergency.
- Obtain qualified local legal review of storage, retention, provider terms, proxy logs and cross-border processing before launch. Confirm the inbox, sender, hosting and consent workflow. Keep both provider settings empty until approved.
- Use a single Node host with persistent private SQLite storage shared between workers. Counters expire after one minute and expired records are removed on the next request. Without a trusted proxy all visitors share the same limit. Multiple hosts need a shared atomic store before launch. Disable request body logging and redact request paths in hosting logs.
- Verify canonical origin, then set SITE_PUBLIC=true and rebuild only for the public site.
