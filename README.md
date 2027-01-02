# Interactive Cyclone Impact Map

A web map of the impact of two cyclones in 2025, district by district: Cyclone Ditwah in Sri Lanka (25 districts) and India (13 districts), and Cyclone Montha in India (24 districts).

**Open the map:** https://jaseemk-gis.github.io/cyclone-impact-map/

## About the project
I researched and compiled the original district data, and developed interactive Felt-based impact and response maps for cyclone events across India and Sri Lanka, including Cyclone Montha, integrating spatial and text-based data to show damage and response.

## How I built the data
1. **Collected:** For each cyclone, I compiled quantitative and qualitative data by district from official reports and news stories, such as deaths, people affected, damaged homes and crops, and designed the map.
2. **Filtered:** in India, only districts with a published impact figure are shown. Where a figure was not published, the map says "No data" or lists it as not published.
3. **Checked:** the figures shown were compared with official reports and news reports, and each one links to its source.
4. **Mapped:** the figures were joined to district boundaries, and the storm paths, landfall points and main landslides were added.

Design by me. The UI and code were created with the help of AI.

## Features
- Choose Montha or Ditwah on the world map, or with the switch on the map, to zoom in smoothly to its districts
- Only the chosen cyclone's path, districts and figures are shown
- Ditwah shows Sri Lanka and India in one view, with separate totals for each country
- Satellite background, with a switch to natural terrain
- Hover over a district, or tap it on a phone, to see people affected, deaths, damaged homes, crops and other losses
- Colour both countries by one measure: people affected, deaths, people in shelters, relief camps, homes damaged or flooded farmland
- See where each cyclone made landfall, and nine of the main landslides in Sri Lanka, each with its source
- See country borders on the world map, state borders as you zoom in, and districts closer still (in Sri Lanka, Andhra Pradesh, Odisha, Tamil Nadu and Telangana)
- Switch the cyclone path, landfall and landslides, boundaries and district names on and off
- Add `?embed=1` to the address to show only the map inside another page, such as my portfolio. `&cyclone=montha` opens Montha first
- Open the source links beside the figures, or see every figure in one table

## Tools
Leaflet, JavaScript, HTML and CSS. The original maps were made in Felt.

## Data sources
- **Sri Lanka:** Disaster Management Centre situation reports of [11 December 2025](https://www.dmc.gov.lk/images/dmcreports/Situation_Report_at_0600hrs_on_2025__1765414348.pdf) and [5 December 2025](https://www.dmc.gov.lk/images/dmcreports/Situation_Report_at_1800hrs_on_2025__1764939507.pdf)
- **Flooded paddy land in Sri Lanka:** Department of Agriculture and FAO, reported in the [Daily Mirror](https://www.dailymirror.lk/breaking-news/175-000-hectares-of-croplands-destroyed-will-there-be-a-food-security-crisis/108-328289)
- **Montha in India:** news reports, mostly quoting district officials, and India Meteorological Department rainfall, each linked on the map
- **Ditwah in India:** India Meteorological Department rainfall and news reports, mostly quoting Tamil Nadu's disaster management minister, each linked on the map
- **Path of Ditwah:** 21 positions from India Meteorological Department bulletins and its journal, Mausam
- **Path of Montha:** 12 positions from my own track file

## About the data
- Sri Lankan figures are as of 11 December 2025. People and families affected in Gampaha are as of 5 December (the 11 December report lists 888 people).
- India's figures are early and partial, mostly from October to December 2025.
- Ditwah's figures for India are never added to Sri Lanka's. Each measure uses one colour scale across both countries. People in relief camps, homes damaged and cattle were reported only for the whole of Tamil Nadu, so the map shows them as one state figure and does not split them between districts. No published count of people affected in India was found.
- Only Indian districts with a published impact figure are shown. Rainfall alone is not counted as impact. A striped district has other figures, but not the chosen one.
- Ditwah's landfall in Sri Lanka is from the India Meteorological Department's [journal, Mausam](https://mausamjournal.imd.gov.in/index.php/MAUSAM/article/download/7775/5949/34928), which puts the centre over the coast on 27 November 2025. Sri Lanka's needs assessment gives 28 November. No landfall is marked in India, because the storm weakened off the Tamil Nadu coast.
- Landslide points are approximate. Each is a village or nearby town named in a news report, placed with [OpenStreetMap](https://www.openstreetmap.org/copyright) or Wikipedia coordinates. Sri Lanka recorded 1,991 landslides, so these nine are only some of the worst.
- The cyclone path shows only the storm's centre. Rain, floods and landslides reached much further, as Sri Lanka's [Post-Disaster Needs Assessment](http://www.dmc.gov.lk/images/pdfs/PDNA_Executive%20Summary_Final_Published_on_%2021_May.pdf) describes.
- Telangana's crop losses for Montha are from the state Agriculture Department's list of 27 districts, [published on 12 November 2025](https://www.manatelangana.news/telangana-breaking-news/cyclone-montha-crop-damage-1539183). It counts losses above 33%, so it is lower than the first estimates.
- Some of India's crop figures for Ditwah are early news reports of fields under water, not official counts. Areas published in acres are converted to hectares.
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
- Landslide village positions: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, ODbL.

## Contact
Jaseem K: https://jaseemk-gis.github.io/
