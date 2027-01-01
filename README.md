# Interactive Cyclone Impact Map

A map of what two cyclones did in 2025, district by district: Cyclone Ditwah in Sri Lanka (25 districts) and Cyclone Montha in India (17 districts).

**Open the map:** https://jaseemk-gis.github.io/cyclone-impact-map/

Choose a cyclone on the world map, then hover over a district, or tap it on a phone, to see people affected, deaths, damaged homes, crops and other losses. Each figure links to its source. "No data" means no published figure was found.

## How it was made
I compiled the first data from news reports and disaster authority notices, and made the first maps in Felt. This version uses [Leaflet](https://leafletjs.com), a free mapping library.

It was built with help from Claude, an AI assistant. Claude also checked the figures against published reports on 1 January 2027, corrected them, and removed those with no source it could find.

## Where the figures come from
- **Sri Lanka:** mostly the [Disaster Management Centre report of 11 December 2025](https://www.dmc.gov.lk/images/dmcreports/Situation_Report_at_0600hrs_on_2025__1765414348.pdf). People and families affected in Gampaha come from its [5 December report](https://www.dmc.gov.lk/images/dmcreports/Situation_Report_at_1800hrs_on_2025__1764939507.pdf), because the later report had dropped to 888 people.
- **Flooded paddy land in Sri Lanka:** Department of Agriculture and FAO, reported in the [Daily Mirror](https://www.dailymirror.lk/breaking-news/175-000-hectares-of-croplands-destroyed-will-there-be-a-food-security-crisis/108-328289). Only five districts have a figure.
- **India:** news reports, mostly quoting district officials. Each one is linked on the map.

## Limits
- Later reports changed some Sri Lankan numbers, so the totals are not final.
- India's figures are early and incomplete. I found no single official table by district.
- India's districts are the 2011 ones. Where a district has since been split, a figure may cover only part of it, and the note on the map says so.
- The two cyclones should not be compared directly, because their sources differ.

## Cyclone paths
- **Ditwah:** 21 positions from India Meteorological Department bulletins and its journal, Mausam.
- **Montha:** 12 positions from my own track file. The last one is probably a forecast, so it is drawn hollow with a dashed line.

## Map credits
- World map and Sri Lankan districts: [Natural Earth](https://www.naturalearthdata.com), public domain. The world map is its India point of view edition.
- Indian districts: [DataMeet](https://datameet.org) India community, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), simplified for the web. This is not a Survey of India certified map.
- Leaflet 1.9.4: BSD 2-Clause licence, in `vendor/LICENSE`.

## Files
- `index.html`: the page
- `data.js`: the figures and their sources
- `tracks.js`: the cyclone paths
- `districts-lk.js`, `districts-in.js`, `world.js`: the map shapes

To run it, download the folder and open `index.html`. It needs no account or server.

Made by Jaseem K: https://jaseemk-gis.github.io/
