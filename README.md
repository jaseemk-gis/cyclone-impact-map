# Interactive Cyclone Impact Map

A web map of the impact of two cyclones in 2025, district by district: Cyclone Ditwah in Sri Lanka (25 districts) and India (18 districts), and Cyclone Montha in India (29 districts).

**Open the map:** https://jaseemk-gis.github.io/cyclone-impact-map/

## About the project
I researched and compiled the original district data, and developed interactive Felt-based impact and response maps for cyclone events across India and Sri Lanka, including Cyclone Montha, integrating spatial and text-based data to show damage and response.

This free version was rebuilt with Leaflet with the help of AI, which also helped check the figures against published sources.

## Features
- Choose Montha or Ditwah on the world map, or with the switch on the map, to zoom in smoothly to its districts
- Only the chosen cyclone's path, districts and figures are shown
- Ditwah shows Sri Lanka and India in one view, with separate totals for each country
- Satellite background, with a switch to natural terrain
- Hover over a district, or tap it on a phone, to see people affected, deaths, damaged homes, crops and other losses
- Colour the map by different measures
- See country borders on the world map, state borders as you zoom in, and districts closer still (in Sri Lanka, Andhra Pradesh, Odisha, Tamil Nadu and Telangana)
- Switch the cyclone path, boundaries and district names on and off
- Open the source links beside the figures, or see every figure in one table

## Tools
Leaflet, JavaScript, HTML and CSS. The original maps were made in Felt.

## Data sources
- **Sri Lanka:** Disaster Management Centre situation reports of [11 December 2025](https://www.dmc.gov.lk/images/dmcreports/Situation_Report_at_0600hrs_on_2025__1765414348.pdf) and [5 December 2025](https://www.dmc.gov.lk/images/dmcreports/Situation_Report_at_1800hrs_on_2025__1764939507.pdf)
- **Flooded paddy land in Sri Lanka:** Department of Agriculture and FAO, reported in the [Daily Mirror](https://www.dailymirror.lk/breaking-news/175-000-hectares-of-croplands-destroyed-will-there-be-a-food-security-crisis/108-328289)
- **Montha in India:** news reports, mostly quoting district officials, and India Meteorological Department rainfall, each linked on the map
- **Ditwah in India:** India Meteorological Department rainfall and news reports, mostly quoting Tamil Nadu's disaster management minister, each linked on the map
- **Path of Ditwah:** 21 positions from India Meteorological Department bulletins and its journal, Mausam
- **Path of Montha:** 12 positions from the author's track file

## About the data
- Sri Lankan figures are as of 11 December 2025. People and families affected in Gampaha are as of 5 December (the 11 December report lists 888 people).
- India's figures are early and partial, mostly from October to December 2025.
- Ditwah's figures for India are never added to Sri Lanka's. Deaths and flooded farmland share one colour scale across both countries. The other measures were published for one country only. Its cattle and home losses in India were reported only for the whole of Tamil Nadu.
- The cyclone path shows only the storm's centre. Rain, floods and landslides reached much further, as Sri Lanka's [Post-Disaster Needs Assessment](http://www.dmc.gov.lk/images/pdfs/PDNA_Executive%20Summary_Final_Published_on_%2021_May.pdf) describes.
- Rainfall is the wettest place reported in each district, not the district average.
- "No data" means no published figure was found, not that there was no damage. "At least" means the source gave a minimum or covered only part of the district.
- India's districts are the 2011 ones. Where a district has since been split, the note on the map says which part a figure covers.
- The last point on Montha's path is a probable forecast, so it is drawn hollow with a dashed line.
- The two cyclones have different kinds of sources, so their figures are not directly comparable.

## Map credits
- World map, state borders outside India and Sri Lankan districts: [Natural Earth](https://www.naturalearthdata.com), public domain. The world map is its India point of view edition.
- Indian districts: [DataMeet](https://datameet.org) India community, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), simplified for the web. This is not a Survey of India certified map.
- Satellite, world: [NASA Blue Marble Next Generation](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/), NASA Earth Observatory. The sea was recoloured.
- Satellite, South Asia: [ESA WorldCover](https://esa-worldcover.org) Sentinel-2 composite, © ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Resized, with colours adjusted.
- Terrain: made from [Natural Earth](https://www.naturalearthdata.com) land cover (public domain) and [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) elevation data by Mapzen, which includes SRTM and GMTED2010 from the U.S. Geological Survey and ETOPO1 from NOAA.
- Leaflet 1.9.4: BSD 2-Clause licence, in `vendor/LICENSE`.

## Contact
Jaseem K: https://jaseemk-gis.github.io/
