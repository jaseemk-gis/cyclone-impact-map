# Interactive Cyclone Impact Map

A web map of the impact of two cyclones in 2025, district by district: Cyclone Ditwah in Sri Lanka (25 districts) and Cyclone Montha in India (17 districts).

**Open the map:** https://jaseemk-gis.github.io/cyclone-impact-map/

## About the project
I researched and compiled the original district data, and developed interactive Felt-based impact and response maps for cyclone events across India and Sri Lanka, including Cyclone Montha, integrating spatial and text-based data to show damage and response.

This free version was rebuilt with Leaflet with the help of AI, which also helped check the figures against published sources.

## Features
- Choose a cyclone on the world map to zoom in to its districts
- Hover over a district, or tap it on a phone, to see people affected, deaths, damaged homes, crops and other losses
- Colour the map by different measures
- Switch the cyclone path, boundaries and district names on and off
- Open the source links beside the figures, or see every figure in one table

## Tools
Leaflet, JavaScript, HTML and CSS. The original maps were made in Felt.

## Data sources
- **Sri Lanka:** Disaster Management Centre situation reports of [11 December 2025](https://www.dmc.gov.lk/images/dmcreports/Situation_Report_at_0600hrs_on_2025__1765414348.pdf) and [5 December 2025](https://www.dmc.gov.lk/images/dmcreports/Situation_Report_at_1800hrs_on_2025__1764939507.pdf)
- **Flooded paddy land in Sri Lanka:** Department of Agriculture and FAO, reported in the [Daily Mirror](https://www.dailymirror.lk/breaking-news/175-000-hectares-of-croplands-destroyed-will-there-be-a-food-security-crisis/108-328289)
- **India:** news reports, mostly quoting district officials, each linked on the map
- **Path of Ditwah:** 21 positions from India Meteorological Department bulletins and its journal, Mausam
- **Path of Montha:** 12 positions from the author's track file

## About the data
- Sri Lankan figures are as of 11 December 2025. People and families affected in Gampaha are as of 5 December (the 11 December report lists 888 people).
- India's figures are early and partial, mostly from October and November 2025.
- "No data" means no published figure was found, not that there was no damage. "At least" means the source gave a minimum or covered only part of the district.
- India's districts are the 2011 ones. Where a district has since been split, the note on the map says which part a figure covers.
- The last point on Montha's path is a probable forecast, so it is drawn hollow with a dashed line.
- The two cyclones have different kinds of sources, so their figures are not directly comparable.

## Map credits
- World map and Sri Lankan districts: [Natural Earth](https://www.naturalearthdata.com), public domain. The world map is its India point of view edition.
- Indian districts: [DataMeet](https://datameet.org) India community, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), simplified for the web. This is not a Survey of India certified map.
- Leaflet 1.9.4: BSD 2-Clause licence, in `vendor/LICENSE`.

## Contact
Jaseem K: https://jaseemk-gis.github.io/
