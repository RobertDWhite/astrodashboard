const topBarCenterText = `ASTRONOMY DASHBOARD`;

// Menu items
// [color code, menu text, target link, scale factor, side (optional — omit for Left, "R" for Right)]
const aURL = [
  ["add10d", "BACK", "#", "1"],
  ["add10d", "BACK", "#", "1", "R"],
  ["ff9100", "Refresh", "#", "1"],
  ["0dd1a7", "Help", "#", "1"],
  ["7c3aed", "APOD", "https://apod.nasa.gov/apod/", "1"],
  ["7c3aed", "SPACE WX", "https://www.swpc.noaa.gov/", "1"],
  ["7c3aed", "SDO", "https://sdo.gsfc.nasa.gov/", "1"],
  ["7c3aed", "SOHO", "https://soho.nascom.nasa.gov/", "1"],
  ["7c3aed", "TIME.IS", "https://time.is/", "1", "R"],
  ["7c3aed", "STELLARIUM", "https://stellarium-web.org/", "1", "R"],
  ["7c3aed", "HEAVENS", "https://www.heavens-above.com/", "1", "R"],
  ["7c3aed", "SPACEWX.COM", "https://www.spaceweather.com/", "1", "R"],
];

// Dashboard panels — [Title, Image URL, optional additional URLs (rotate every 30s)]
const aIMG = [
  [
    "SDO CORONA",
    "https://sdo.gsfc.nasa.gov/assets/img/latest/latest_1024_0171.jpg",
    "https://sdo.gsfc.nasa.gov/assets/img/latest/latest_1024_0193.jpg",
    "https://sdo.gsfc.nasa.gov/assets/img/latest/latest_1024_0304.jpg",
    "https://sdo.gsfc.nasa.gov/assets/img/latest/latest_1024_0211.jpg",
  ],
  [
    "SOHO CORONAGRAPH",
    "https://soho.nascom.nasa.gov/data/realtime/c3/1024/latest.jpg",
    "https://soho.nascom.nasa.gov/data/realtime/c2/1024/latest.jpg",
  ],
  [
    "SDO HMI",
    "https://sdo.gsfc.nasa.gov/assets/img/latest/latest_1024_HMII.jpg",
    "https://sdo.gsfc.nasa.gov/assets/img/latest/latest_1024_HMIB.jpg",
  ],
  [
    "GOES-19 SUVI",
    "https://services.swpc.noaa.gov/images/animations/suvi/primary/304/latest.png",
  ],
  [
    "AURORA FORECAST",
    "https://services.swpc.noaa.gov/images/aurora-forecast-northern-hemisphere.jpg",
  ],
  [
    "SPACE WEATHER",
    "https://services.swpc.noaa.gov/images/swx-overview-large.gif",
  ],
  [
    "SOLAR WIND",
    "https://services.swpc.noaa.gov/images/ace-mag-swepam-24-hour.gif",
  ],
  [
    "GEOSPACE 7-DAY",
    "https://services.swpc.noaa.gov/images/geospace/geospace_7_day.png",
  ],
  [
    "SATELLITE GEOCOLOR",
    "https://cdn.star.nesdis.noaa.gov/GOES19/ABI/CONUS/GEOCOLOR/GOES19-CONUS-GEOCOLOR-625x375.gif",
  ],
  [
    "LIGHTNING GLM",
    "https://cdn.star.nesdis.noaa.gov/GOES19/GLM/CONUS/EXTENT3/GOES19-CONUS-EXTENT3-625x375.gif",
  ],
  [
    "ISS POSITION",
    "https://www.heavens-above.com/orbitdisplay.aspx?icon=iss&width=600&height=300&mode=M&satid=25544",
  ],
  [
    "GREY LINE",
    "https://www.timeanddate.com/scripts/sunmap.php?iso=now",
  ],
];
