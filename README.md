# PLAN 2017 website

Static website for the PLAN 2017 group.

## Pages

- `index.html` - introduction and purpose of the group
- `meetings.html` - meeting schedule and participation rules
- `history.html` - history of the group
- `activities.html` - planned and recurring activities
- `tips.html` - practical tips for participants
- `registration.html` - next-meeting registration and participant list
- `contact.html` - contact information

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- Google Apps Script Web App and Google Sheets for registration data

No build step or package installation is required.

## Project structure

```text
.
|-- assets/           # Photos used by the pages
|-- index.html        # Home page
|-- meetings.html     # Meeting details and rules
|-- history.html      # Group history
|-- activities.html   # Group activities
|-- tips.html         # Participant tips
|-- registration.html # Registration form and participant list
|-- contact.html      # Contact page
|-- style.css         # Shared styles
|-- app.js            # Registration API requests and DOM updates
`-- README.md
```
