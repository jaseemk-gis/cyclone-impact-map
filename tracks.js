// Cyclone centre positions. Times are UTC. Nothing here is estimated or filled in between points.
// Montha: the map author's own file, cyclone-tracks.geojson (coordinates rounded, wind in km/h).
// Ditwah: India Meteorological Department bulletins. Each point has a link to the bulletin it was read from.
const TRACKS = {
  montha: {
    source: "Track: map author's file",
    points: [
      {"time": "2025-10-26T12:00Z", "lat": 11.3, "lng": 86.1, "wind": "65 km/h"},
      {"time": "2025-10-26T18:00Z", "lat": 11.3, "lng": 85.4, "wind": "74 km/h"},
      {"time": "2025-10-27T00:00Z", "lat": 12.5, "lng": 85.3, "wind": "74 km/h"},
      {"time": "2025-10-27T06:00Z", "lat": 12.7, "lng": 84.3, "wind": "74 km/h"},
      {"time": "2025-10-27T12:00Z", "lat": 13.3, "lng": 84.0, "wind": "83 km/h"},
      {"time": "2025-10-27T18:00Z", "lat": 14.2, "lng": 83.5, "wind": "83 km/h"},
      {"time": "2025-10-28T00:00Z", "lat": 14.5, "lng": 83.1, "wind": "83 km/h"},
      {"time": "2025-10-28T06:00Z", "lat": 15.2, "lng": 82.6, "wind": "83 km/h"},
      {"time": "2025-10-28T12:00Z", "lat": 15.9, "lng": 82.1, "wind": "83 km/h"},
      {"time": "2025-10-28T18:00Z", "lat": 16.0, "lng": 81.3, "wind": "74 km/h"},
      {"time": "2025-10-29T00:00Z", "lat": 16.9, "lng": 81.4, "day": "bottom", "wind": "65 km/h"},
      {"time": "2025-10-29T00:00Z", "lat": 18.5, "lng": 80.5, "wind": "46 km/h", "forecast": true}
    ]
  },
  ditwah: {
    source: 'Track: <a href="https://rsmcnewdelhi.imd.gov.in">India Meteorological Department</a>',
    points: [
      {"time": "2025-11-26T18:00Z", "lat": 5.9, "lng": 82.6, "stage": "Depression", "source": "https://mausamjournal.imd.gov.in/index.php/MAUSAM/article/download/7775/5949/34928"},
      {"time": "2025-11-27T00:00Z", "lat": 6.3, "lng": 82.4, "stage": "Deep depression", "source": "https://mausamjournal.imd.gov.in/index.php/MAUSAM/article/download/7775/5949/34928"},
      {"time": "2025-11-27T06:00Z", "lat": 6.9, "lng": 81.9, "stage": "Cyclonic storm", "wind": "60 to 70 km/h", "source": "https://rsmcnewdelhi.imd.gov.in/uploads/archive/1/1_2e3027_15.National_Bulletin_No_15-27Nov2025_1130IST.pdf"},
      {"time": "2025-11-27T12:00Z", "lat": 7.6, "lng": 81.6, "stage": "Cyclonic storm", "wind": "about 65 km/h (35 knots)", "source": "https://rsmcnewdelhi.imd.gov.in/uploads/archive/23/23_5552f1_TCFP_Report_dated_27_Nov_2025.pdf"},
      {"time": "2025-11-27T18:00Z", "lat": 7.9, "lng": 81.3, "stage": "Cyclonic storm", "wind": "65 to 75 km/h", "source": "https://rsmcnewdelhi.imd.gov.in/uploads/archive/2/2_2a3242_TROPICAL_CYCLONE_ADVISORY_NO.15_based_1800_UTC_of_27.11.2025.pdf"},
      {"time": "2025-11-28T00:00Z", "lat": 8.2, "lng": 81.1, "stage": "Cyclonic storm", "wind": "65 to 75 km/h", "source": "https://rsmcnewdelhi.imd.gov.in/uploads/archive/2/2_77c2ae_TROPICAL_CYCLONE_ADVISORY_NO.17_based_0000_UTC_of_28.11.2025.pdf"},
      {"time": "2025-11-28T06:00Z", "lat": 8.4, "lng": 81.0, "stage": "Cyclonic storm", "wind": "65 to 75 km/h", "source": "https://rsmcnewdelhi.imd.gov.in/uploads/archive/2/2_242c34_TROPICAL_CYCLONE_ADVISORY_NO.19_based_0600_UTC_of_28.11.2025.pdf"},
      {"time": "2025-11-28T12:00Z", "lat": 8.7, "lng": 80.9, "stage": "Cyclonic storm", "wind": "65 to 75 km/h", "source": "https://rsmcnewdelhi.imd.gov.in/uploads/archive/2/2_bc2eec_TROPICAL_CYCLONE_ADVISORY_NO.21_based_1200_UTC_of_28.11.2025.pdf"},
      {"time": "2025-11-28T18:00Z", "lat": 9.0, "lng": 80.8, "stage": "Cyclonic storm", "wind": "about 65 km/h (35 knots)", "source": "https://rsmcnewdelhi.imd.gov.in/uploads/archive/2/2_0244d9_TROPICAL_CYCLONE_ADVISORY_NO.23_based_1800_UTC_of_28.11.2025.pdf"},
      {"time": "2025-11-29T00:00Z", "lat": 9.4, "lng": 80.7, "stage": "Cyclonic storm", "wind": "65 to 75 km/h", "source": "https://rsmcnewdelhi.imd.gov.in/uploads/archive/2/2_ddfa8f_TROPICAL_CYCLONE_ADVISORY_NO.25_based_0000_UTC_of_29.11.2025.pdf"},
      {"time": "2025-11-29T09:00Z", "lat": 10.1, "lng": 80.6, "stage": "Cyclonic storm", "wind": "about 74 km/h (40 knots)", "source": "https://rsmcnewdelhi.imd.gov.in/uploads/archive/23/23_ffa07a_TCFP_Report_dated_29_Nov_2025.pdf"},
      {"time": "2025-11-29T18:00Z", "lat": 10.7, "lng": 80.6, "stage": "Cyclonic storm", "wind": "70 to 80 km/h", "source": "https://rsmcnewdelhi.imd.gov.in/uploads/archive/2/2_170c11_TROPICAL_CYCLONE_ADVISORY_NO.31_based_1800_UTC_of_29.11.2025.pdf"},
      {"time": "2025-11-30T00:00Z", "lat": 11.1, "lng": 80.6, "stage": "Cyclonic storm", "wind": "70 to 80 km/h", "source": "https://rsmcnewdelhi.imd.gov.in/uploads/archive/2/2_931b24_TROPICAL_CYCLONE_ADVISORY_NO.33_based_0000_UTC_of_30.11.2025.pdf"},
      {"time": "2025-11-30T06:00Z", "lat": 11.5, "lng": 80.6, "stage": "Cyclonic storm", "wind": "65 to 75 km/h", "source": "https://rsmcnewdelhi.imd.gov.in/uploads/archive/2/2_a2cf1b_TROPICAL_CYCLONE_ADVISORY_NO.35_based_0600_UTC_of_30.11.2025.pdf"},
      {"time": "2025-11-30T12:00Z", "lat": 11.8, "lng": 80.6, "stage": "Deep depression", "wind": "about 56 km/h (30 knots)", "source": "https://rsmcnewdelhi.imd.gov.in/uploads/archive/2/2_59ad62_TROPICAL_CYCLONE_ADVISORY_NO.37_based_1200_UTC_of_30.11.2025.pdf"},
      {"time": "2025-11-30T18:00Z", "lat": 12.3, "lng": 80.6, "stage": "Deep depression", "wind": "about 56 km/h (30 knots)", "source": "https://rsmcnewdelhi.imd.gov.in/uploads/archive/2/2_62edb3_TROPICAL_CYCLONE_ADVISORY_NO.38_based_1800_UTC_of_30.11.2025.pdf"},
      {"time": "2025-12-01T06:00Z", "lat": 13.0, "lng": 80.6, "stage": "Deep depression", "wind": "50 to 60 km/h", "source": "https://rsmcnewdelhi.imd.gov.in/uploads/archive/2/2_3bfd28_Special_Tropical_Weather_Outlook_based_0600_UTC_of_01.12.2025.pdf"},
      {"time": "2025-12-01T18:00Z", "lat": 13.0, "lng": 80.6, "stage": "Deep depression", "wind": "50 to 60 km/h", "source": "https://rsmcnewdelhi.imd.gov.in/uploads/archive/2/2_739004_Special_Tropical_Weather_Outlook_based_1800_UTC_of_01.12.2025.pdf"},
      {"time": "2025-12-02T06:00Z", "lat": 12.5, "lng": 80.4, "stage": "Depression", "wind": "about 46 km/h (25 knots)", "source": "https://rsmcnewdelhi.imd.gov.in/uploads/archive/2/2_75eed6_Special_Tropical_Weather_Outlook_based_0600_UTC_of_02.12.2025.pdf"},
      {"time": "2025-12-02T12:00Z", "lat": 12.3, "lng": 80.3, "stage": "Depression", "source": "https://rsmcnewdelhi.imd.gov.in/uploads/archive/23/23_44ea47_TCFP_Report_dated_02_Dec_2025.pdf"},
      {"time": "2025-12-02T18:00Z", "lat": 12.1, "lng": 80.2, "stage": "Depression", "wind": "about 37 km/h (20 knots)", "source": "https://rsmcnewdelhi.imd.gov.in/uploads/archive/2/2_d4c06c_Special_Tropical_Weather_Outlook_based_1800_UTC_of_02.12.2025.pdf"}
    ]
  }
};
