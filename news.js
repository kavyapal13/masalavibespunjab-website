const links = [
  "hindi/punjab/135310/Brews-beyond-by-coffee-solutions-brings-coffee-enthusiasts-and-caf-business-owners-in-ludhiana-onto-a-single-platform",
  "hindi/punjab/135298/Bhagwant-Mann-Govt-Will-Crush-Those-Destroying-Lives-Of-Youth-Through-Drugs-Dr-Balbir-Singh",
  "hindi/sports/135295/CTU-Wushu-Players-Shine-At-35th-Senior-National-Championship-2026",
  "hindi/punjab/135286/PUNJAB-GOVT-HONOURS-TEAMS-OF-27-BEST-PERFORMING-AAM-AADMI-CLINICS-AT-STATE-LEVEL-AWARD-CEREMONY",
  "hindi/crime/135285/GANGSTRAN-TE-VAAR-91K-INDIVIDUALS-ARRESTED-IN-11-MONTHS",
  "hindi/punjab/135284/HEALTH-MINISTER-DR-BALBIR-SINGH-REVIEWS-HEALTHCARE-PREPARATIONS-AHEAD-OF-SHAHEEDI-SABHA-AT-FATEHGARH-SAHIB",
  "hindi/punjab/135277/Revival-Of-Bullock-Cart-Races-Is-Major-Victory-For-Punjab-s-Heritage-CM-Bhagwant-Singh-Mann",
  "hindi/punjab/135270/FM-Harpal-Singh-Cheema-Holds-Marathon-Meeting-With-Employee-Unions-Directs-Officers-To-Expedited-Resolution-Of-Demands",
  "hindi/punjab/135265/JCI-LUDHIANA-CENTRAL-ELECTS-JC-KULJEET-SINGH-AS-ITS-51ST-PRESIDENT-FOR-2027",
  "hindi/punjab/135235/Minister-Harjot-Singh-Bains-Moves-Urgent-Resolution-In-Vidhan-Sabha-Demanding-Removal-Of-Gujarat-CM-High-Level-Impartial-Probe-Into-Sri-Gurdwara-Sahib-Demolition-In-Visnagar",
  "hindi/politics/135123/Another-Blow-To-AAP-Before-The-Punjab-Assembly-Elections",
  "hindi/punjab/135127/Begampura-Nagar-Kirtan-Taken-Out-From-Sri-Charan-Chhoh-Ganga-To-Tap-Asthan-Sri-Khuralgarh-Sahib-To-Mark-650th-Parkash-Purab-Of-Sri-Guru-Ravidass-Ji-Maharaj",
  "hindi/crime/135118/Heavy-Gunfire-At-Punjabi-Singer-Singga-s-Home-Gangsters-Claim-Responsibility-Via-Social-Media-Post",
  "hindi/punjab/135103/Sri-Akhand-Path-Sahib-Commences-At-Tap-Asthan-Sri-Khuralgarh-Sahib-To-Mark-650th-Parkash-Purab-Of-Sri-Guru-Ravidass-Ji-Maharaj",
  "hindi/punjab/135148/Bhagwant-Mann-Govt-Plant-Saplings-At-Sri-Khuralgarh-Sahib-To-Mark-650th-Parkash-Purab-Of-Sri-Guru-Ravidass-Ji-Maharaj",
  "hindi/punjab/135092/Bhagwant-Mann-Govt-s-No-Tolerance-Against-Negligence-Or-Public-Harassment-2-PSPCL-Employees-Suspended-3-Chargesheeted-After-Consumer-s-Complaint-Tarunpreet-Singh-Sond",
  "hindi/punjab/135097/Ministers-MLAs-Pay-Obeisance-At-Commencement-Of-Sri-Akhand-Path-Sahib-During-650th-Parkash-Purab-Celebrations-Of-Sri-Guru-Ravidass-Ji-Maharaj-At-Sri-Khuralgarh-Sahib-Greet-Devotees",
];
const stories = [
  [
    "Punjab",
    "At Amritsar’s Golden Temple, a tradition of service brings people together",
    "From the marble walkways around the sacred pool to the bustling community kitchen, a look at the traditions that bring people together at Sri Harmandir Sahib.",
    "temple",
  ],
  [
    "Business",
    "Ludhiana’s coffee lovers and café owners meet at Brews & Beyond",
    "Kaapi Solutions brought café operators and coffee enthusiasts together in Ludhiana for a conversation about the coffee business.",
    1,
  ],
  [
    "Punjab",
    "Those destroying young lives through drugs will face action, says Balbir Singh",
    "Punjab’s health minister outlined the state government’s commitment to tackling drug abuse among young people.",
    2,
  ],
  [
    "Sports",
    "CT University wushu players shine at senior national championship",
    "The university’s athletes represented their institution at the 35th Senior National Wushu Championship.",
    3,
  ],
  [
    "Health",
    "Punjab honours teams from 27 top-performing Aam Aadmi Clinics",
    "The state recognised clinic teams for their work delivering primary care at a statewide awards ceremony.",
    4,
  ],
  [
    "Crime",
    "Punjab Police report over 91,000 arrests in 11 months",
    "The figures were released as part of the state’s Gangstran Te Vaar campaign.",
    5,
  ],
  [
    "Health",
    "Health minister reviews preparations for Shaheedi Sabha",
    "Dr Balbir Singh visited Fatehgarh Sahib to check arrangements for medical care during the gathering.",
    6,
  ],
  [
    "Sports",
    "Revival of bullock cart races a victory for Punjab’s heritage, says CM Mann",
    "The chief minister welcomed the return of a rural sport long associated with Punjab’s village fairs.",
    7,
  ],
  [
    "Politics",
    "Finance Minister Cheema meets employee unions over pending demands",
    "Harpal Singh Cheema directed officers to speed up work on the issues raised during the meeting.",
    8,
  ],
  [
    "Punjab",
    "JCI Ludhiana Central elects Kuljeet Singh as president",
    "Kuljeet Singh will serve as the organisation’s 51st president for 2027.",
    9,
  ],
  [
    "Politics",
    "Punjab minister seeks inquiry into Gujarat gurdwara demolition",
    "Minister Harjot Singh Bains introduced an urgent resolution calling for an independent inquiry into the demolition in Visnagar.",
    10,
  ],
  [
    "Politics",
    "AAP faces another setback ahead of Punjab Assembly elections",
    "The party faces fresh political challenges ahead of the state polls.",
    11,
  ],
  [
    "Religion",
    "Nagar Kirtan marks Guru Ravidas Ji’s 650th Parkash Purab",
    "The procession travelled from Sri Charan Chhoh Ganga to Tap Asthan Sri Khuralgarh Sahib.",
    16,
  ],
  [
    "Entertainment",
    "Punjabi singer Singga’s home comes under gunfire",
    "A group claimed responsibility for the shooting in a social media post.",
    13,
  ],
  [
    "Religion",
    "Sri Akhand Path Sahib begins at Khuralgarh Sahib",
    "Devotees gathered for the start of the continuous reading to mark Guru Ravidas Ji’s birth anniversary.",
    17,
  ],
  [
    "Punjab",
    "Saplings planted at Khuralgarh Sahib for Parkash Purab",
    "The planting marked the 650th birth anniversary of Guru Ravidas Ji.",
    18,
  ],
];
stories.push(
  [
    "India",
    "Special postage stamp marks 25 years of the Indian School of Business",
    "A commemorative stamp celebrates a quarter century of the business school, whose two campuses are in Hyderabad and Mohali.",
    15,
  ],
  [
    "World",
    "Planning to study in Canada? What to check before applying for a permit",
    "A guide for students in Punjab comparing Canadian universities and colleges.",
    "canada",
  ],
);
links[15] =
  "hindi/punjab/135311/Special-Postage-Stamp-Released-To-Mark-ISB-s-25th-Anniversary";
const canada =
  "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html";
links.splice(
  17,
  0,
  ...[
    "hindi/sports/135220/Punjab-Cyclists-Win-Three-Medals-At-Khelo-India-Cycling-Events",
    "hindi/sports/135196/PUNJAB-TEAMS-TRIALS-FOR-ALL-INDIA-CIVIL-SERVICES-BASKETBALL-MEN-WOMEN-TOURNAMENT-TO-BE-HELD-ON-DECEMBER-22",
    "hindi/sports/135170/Nav-Bharti-Public-School-And-Sacred-Heart-Sr-Sec-School-Sector-26-Crowned-Winners-Of-The-ACG-Jr-NBA-3v3-Tournament-In-Ludhiana",
    "hindi/politics/135085/AAP-Candidate-From-Gill-Parmveer-Singh-Cheema-Leads-Workers-Meeting-Senior-Party-Leaders-Address-Gathering",
    "hindi/crime/135141/DAY-320-OF-GANGSTRAN-TE-VAAR-PUNJAB-POLICE-CONDUCTS-614-RAIDS-222-HELD",
    "hindi/crime/135095/DAY-317-OF-GANGSTRAN-TE-VAAR-PUNJAB-POLICE-CONDUCTS-510-RAIDS-178-HELD",
    "hindi/religion/135084/4-Grand-Shobha-Yatras-Dedicated-To-650th-Parkash-Purab-Of-Sri-Guru-Ravidass-Ji-Maharaj-Culminate-At-Sri-Khuralgarh-Sahib-Sangat-From-Across-Country-Pays-Obeisance",
    "hindi/business/135089/Punjab-Records-Over-5-000-Crore-Investments-In-November-Creating-Potential-For-25-000-Jobs-Aman-Arora",
    "hindi/punjab/135092/Bhagwant-Mann-Govt-s-No-Tolerance-Against-Negligence-Or-Public-Harassment-2-PSPCL-Employees-Suspended-3-Chargesheeted-After-Consumer-s-Complaint-Tarunpreet-Singh-Sond",
    "hindi/punjab/135097/Ministers-MLAs-Pay-Obeisance-At-Commencement-Of-Sri-Akhand-Path-Sahib-During-650th-Parkash-Purab-Celebrations-Of-Sri-Guru-Ravidass-Ji-Maharaj-At-Sri-Khuralgarh-Sahib-Greet-Devotees",
    "hindi/punjab/135223/Cabinet-Minister-Aman-Arora-Inaugurates-C-PYTE-Camp-Built-At-A-Cost-Of-Rs-28-70-Crore-In-Kheri-Village",
    "hindi/punjab/135226/LUDHIANA-S-NIDHI-WINS-DISTRICT-LEVEL-PUNJAB-DA-CROREPATI-COMPETITION",
  ],
);
const extraReports = [
  [
    "Sports",
    "Punjab cyclists bring home three Khelo India medals",
    "Punjab’s cycling squad secured three podium finishes at the Khelo India cycling events.",
  ],
  [
    "Sports",
    "Punjab sets December 22 for civil services basketball trials",
    "Men’s and women’s squads will be selected to represent Punjab at the All India Civil Services Basketball Tournament.",
  ],
  [
    "Sports",
    "Two schools take junior NBA titles in Ludhiana",
    "Nav Bharti Public School and Sacred Heart Senior Secondary School, Sector 26, took the honours in the three-on-three tournament.",
  ],
  [
    "Politics",
    "Parmveer Singh Cheema leads AAP workers’ meeting in Gill",
    "Senior party leaders spoke at a gathering organised by AAP’s candidate for the Gill constituency.",
  ],
  [
    "Crime",
    "Punjab Police report 222 arrests after 614 raids",
    "Police reported the figures on day 320 of the Gangstran Te Vaar campaign.",
  ],
  [
    "Crime",
    "Police detain 178 in statewide operation",
    "Officers carried out 510 raids on day 317 of the state’s anti-gang campaign.",
  ],
  [
    "Religion",
    "Four processions converge at Sri Khuralgarh Sahib",
    "Devotees from across India joined the celebrations marking Guru Ravidas Ji’s 650th birth anniversary.",
  ],
  [
    "Business",
    "Punjab recorded over ₹5,000 crore in November investments, says Arora",
    "Aman Arora said the investments could generate 25,000 jobs. The figure is an estimate of potential employment.",
  ],
  [
    "Punjab",
    "Power utility suspends two employees after consumer complaint",
    "Minister Tarunpreet Singh Sond said three other PSPCL employees had been issued chargesheets.",
  ],
  [
    "Religion",
    "Ministers join prayers at Khuralgarh Sahib",
    "Punjab ministers and legislators joined devotees as the Sri Akhand Path Sahib began.",
  ],
  [
    "Punjab",
    "Aman Arora opens ₹28.7 crore training camp in Kheri",
    "The minister inaugurated the new Centre for Training and Employment of Punjab Youth facility in Kheri village.",
  ],
  [
    "Entertainment",
    "Ludhiana’s Nidhi wins district round of Punjab Da Crorepati",
    "Nidhi emerged as the district winner in the Punjab Da Crorepati competition held in Ludhiana.",
  ],
];
extraReports.forEach((item, i) => stories.push([...item, "x" + (18 + i)]));
