// Generated from the two user-confirmed approved mapping sources on 2026-08-17.
// Do not edit records manually; preserve source locators for demo and PDF evidence.

export type ApprovedMappingCourse = {
  code?: string;
  title?: string;
  units?: string;
  display?: string;
};

export type ApprovedModuleMappingRecord = {
  id: string;
  sourceId: string;
  sourceLabel: string;
  sourceDate: string;
  sourceLocator: string;
  approvalStatus: "approved";
  faculty?: string;
  partnerUniversity: string;
  partnerUniversityKey: string;
  nusCourses: ApprovedMappingCourse[];
  partnerCourses: ApprovedMappingCourse[];
};

export const approvedMappingSourceSummary = [
  { sourceId: "hkust-edurec-2026-08-17", sourceRecordCount: 277, searchableRecordCount: 277 },
  {
    sourceId: "bie-sep-2020-02-05",
    sourceRecordCount: 871,
    searchableRecordCount: 869,
    incompleteRows: [
      "Spreadsheet row 606 has no partner module value.",
      "Spreadsheet row 867 has no partner university value."
    ]
  }
] as const;

export const approvedModuleMappings: ApprovedModuleMappingRecord[] = [
  {
    "id": "4dac055f298ef1ac",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 2",
    "approvalStatus": "approved",
    "partnerUniversity": "Aalto University",
    "partnerUniversityKey": "aalto university",
    "nusCourses": [
      {
        "code": "BN4404",
        "title": "Biomicroelectronimechanical Systems- BioMEMs"
      }
    ],
    "partnerCourses": [
      {
        "display": "MT-0.6081 Microfluidics and BioMEMS",
        "code": "MT-0.6081",
        "title": "Microfluidics and BioMEMS"
      }
    ]
  },
  {
    "id": "fedc3c660fdedd49",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 3",
    "approvalStatus": "approved",
    "partnerUniversity": "AGH University of Science and Technology",
    "partnerUniversityKey": "agh university of science and technology",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Tissue and Genetic Engineering"
      }
    ]
  },
  {
    "id": "bb55bb582bb070c1",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 4",
    "approvalStatus": "approved",
    "partnerUniversity": "Arizona State University",
    "partnerUniversityKey": "arizona state university",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME350 - Introduction to Signals and Systems",
        "code": "BME350",
        "title": "Introduction to Signals and Systems"
      }
    ]
  },
  {
    "id": "b5f662eb62f92320",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 5",
    "approvalStatus": "approved",
    "partnerUniversity": "Arizona State University",
    "partnerUniversityKey": "arizona state university",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME200 - Conservative Principles in Bioengineering",
        "code": "BME200",
        "title": "Conservative Principles in Bioengineering"
      }
    ]
  },
  {
    "id": "d6b5c8a2b73c1aad",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 6",
    "approvalStatus": "approved",
    "partnerUniversity": "Arizona State University",
    "partnerUniversityKey": "arizona state university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME111 - Engineering Perspective of Biological Systems",
        "code": "BME111",
        "title": "Engineering Perspective of Biological Systems"
      }
    ]
  },
  {
    "id": "ca5e6e9b87e73696",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 7",
    "approvalStatus": "approved",
    "partnerUniversity": "Arizona State University",
    "partnerUniversityKey": "arizona state university",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME598 - Neural Engineering : Computational Neuroscience",
        "code": "BME598",
        "title": "Neural Engineering : Computational Neuroscience"
      }
    ]
  },
  {
    "id": "ff27f9fa9bf244b8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 8",
    "approvalStatus": "approved",
    "partnerUniversity": "Arizona State University",
    "partnerUniversityKey": "arizona state university",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME566 - Medical imaging instrumentation",
        "code": "BME566",
        "title": "Medical imaging instrumentation"
      }
    ]
  },
  {
    "id": "b39d9c0b755e3b5b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 9",
    "approvalStatus": "approved",
    "partnerUniversity": "Boston University",
    "partnerUniversityKey": "boston university",
    "nusCourses": [
      {
        "code": "BN3201",
        "title": "Introduction to Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "ENGBE420 Introduction to Solid Biomechanics",
        "code": "ENGBE420",
        "title": "Introduction to Solid Biomechanics"
      }
    ]
  },
  {
    "id": "2087cf29edb5201a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 10",
    "approvalStatus": "approved",
    "partnerUniversity": "Boston University",
    "partnerUniversityKey": "boston university",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE511 - Biomedical Instrumentation",
        "code": "BE511",
        "title": "Biomedical Instrumentation"
      }
    ]
  },
  {
    "id": "f91e2b2e3cf4ff94",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 11",
    "approvalStatus": "approved",
    "partnerUniversity": "Boston University",
    "partnerUniversityKey": "boston university",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "EK424 Thermodynamics",
        "code": "EK424",
        "title": "Thermodynamics"
      }
    ]
  },
  {
    "id": "f2fbb5c71e94b609",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 12",
    "approvalStatus": "approved",
    "partnerUniversity": "Boston University",
    "partnerUniversityKey": "boston university",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "CAS CH 352 Physical Chemistry II"
      }
    ]
  },
  {
    "id": "fe4e4a143fc5dfdf",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 13",
    "approvalStatus": "approved",
    "partnerUniversity": "Boston University",
    "partnerUniversityKey": "boston university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Introduction to Computational Vision"
      }
    ]
  },
  {
    "id": "bd1740ff4519d765",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 14",
    "approvalStatus": "approved",
    "partnerUniversity": "Boston University",
    "partnerUniversityKey": "boston university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE/EC 519. Speech Processing by Humans and Machines"
      }
    ]
  },
  {
    "id": "253ecd5bf686ab3e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 15",
    "approvalStatus": "approved",
    "partnerUniversity": "Boston University",
    "partnerUniversityKey": "boston university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "ENGBE500 Computational Systems Biology of Human Diseases",
        "code": "ENGBE500",
        "title": "Computational Systems Biology of Human Diseases"
      }
    ]
  },
  {
    "id": "4a3d410d69112f87",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 16",
    "approvalStatus": "approved",
    "partnerUniversity": "Boston University",
    "partnerUniversityKey": "boston university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "ENG BE 508 - Quantitative Studies of the Respiratory and Cardiovascular Systems"
      }
    ]
  },
  {
    "id": "67cf66699a56c866",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 17",
    "approvalStatus": "approved",
    "partnerUniversity": "Boston University",
    "partnerUniversityKey": "boston university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE575 Introduction to Neuroengineering",
        "code": "BE575",
        "title": "Introduction to Neuroengineering"
      }
    ]
  },
  {
    "id": "6a823638181f7bc2",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 18",
    "approvalStatus": "approved",
    "partnerUniversity": "Boston University",
    "partnerUniversityKey": "boston university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "ENG BE 437 Nanometer Scale Processes in Living Systems"
      }
    ]
  },
  {
    "id": "f2225eee412817a6",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 19",
    "approvalStatus": "approved",
    "partnerUniversity": "Boston University",
    "partnerUniversityKey": "boston university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "CAS BI 114 Human Infectious Disease: AIDS to Tuberculosis"
      }
    ]
  },
  {
    "id": "c7ca6b9e0f7e8e70",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 20",
    "approvalStatus": "approved",
    "partnerUniversity": "Boston University",
    "partnerUniversityKey": "boston university",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "ENGBE524/AM524 Skeletal Tissue Mechanics",
        "code": "ENGBE524/AM524",
        "title": "Skeletal Tissue Mechanics"
      }
    ]
  },
  {
    "id": "ec603d5790e24dd0",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 21",
    "approvalStatus": "approved",
    "partnerUniversity": "Boston University",
    "partnerUniversityKey": "boston university",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "ENG BE 527/727 Biomaterials and Tissue Engineering II"
      }
    ]
  },
  {
    "id": "2c454f83f1974b29",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 22",
    "approvalStatus": "approved",
    "partnerUniversity": "Boston University",
    "partnerUniversityKey": "boston university",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BN527 Principle and Application of Rissue Engineering",
        "code": "BN527",
        "title": "Principle and Application of Rissue Engineering"
      }
    ]
  },
  {
    "id": "10144a6ad93dbbbf",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 23",
    "approvalStatus": "approved",
    "partnerUniversity": "Boston University",
    "partnerUniversityKey": "boston university",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "CAS NE 204 Introduction to Computational Models of Brain and Behavior"
      }
    ]
  },
  {
    "id": "f9f0f6c92062ba15",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 24",
    "approvalStatus": "approved",
    "partnerUniversity": "Boston University",
    "partnerUniversityKey": "boston university",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics and Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "ENG BE 517 Optical Microscopy of Biological Materials"
      }
    ]
  },
  {
    "id": "b8e41cbd38ec7aa6",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 27",
    "approvalStatus": "approved",
    "partnerUniversity": "Carnegie Mellon University",
    "partnerUniversityKey": "carnegie mellon university",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "09-106 Modern Chemistry ll",
        "code": "09-106",
        "title": "Modern Chemistry ll"
      }
    ]
  },
  {
    "id": "d08b097b96e03f43",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 25",
    "approvalStatus": "approved",
    "partnerUniversity": "Carnegie Mellon University",
    "partnerUniversityKey": "carnegie mellon university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "42-444 Medical Devices",
        "code": "42-444",
        "title": "Medical Devices"
      }
    ]
  },
  {
    "id": "d2e5c9fa6a7ef477",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 26",
    "approvalStatus": "approved",
    "partnerUniversity": "Carnegie Mellon University",
    "partnerUniversityKey": "carnegie mellon university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "42-699G Computational Method in Biomedical Engineering",
        "code": "42-699G",
        "title": "Computational Method in Biomedical Engineering"
      }
    ]
  },
  {
    "id": "783419520bc92b9a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 28",
    "approvalStatus": "approved",
    "partnerUniversity": "Carnegie Mellon University",
    "partnerUniversityKey": "carnegie mellon university",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "42-648 Cardiovascular Mechanics",
        "code": "42-648",
        "title": "Cardiovascular Mechanics"
      }
    ]
  },
  {
    "id": "8f2105c892429a32",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 29",
    "approvalStatus": "approved",
    "partnerUniversity": "Carnegie Mellon University",
    "partnerUniversityKey": "carnegie mellon university",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "42-612/27-520 Tissue Engineering",
        "code": "42-612/27-520",
        "title": "Tissue Engineering"
      }
    ]
  },
  {
    "id": "5e04f713a5ed1dbc",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 30",
    "approvalStatus": "approved",
    "partnerUniversity": "City University of Hong Kong",
    "partnerUniversityKey": "city university of hong kong",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "AP3130 Biomaterials",
        "code": "AP3130",
        "title": "Biomaterials"
      }
    ]
  },
  {
    "id": "d5b4cd0603152f15",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 31",
    "approvalStatus": "approved",
    "partnerUniversity": "Delft University of Technology",
    "partnerUniversityKey": "delft university of technology",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BM1101 - Biomaterials",
        "code": "BM1101",
        "title": "Biomaterials"
      }
    ]
  },
  {
    "id": "57352c2ccb0eeb69",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 32",
    "approvalStatus": "approved",
    "partnerUniversity": "Delft University of Technology",
    "partnerUniversityKey": "delft university of technology",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BM1260 - Tissue Engineering",
        "code": "BM1260",
        "title": "Tissue Engineering"
      }
    ]
  },
  {
    "id": "9696c7242c75a0f4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 33",
    "approvalStatus": "approved",
    "partnerUniversity": "Durham University",
    "partnerUniversityKey": "durham university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOL3221 - Molecular Basis of Disease",
        "code": "BIOL3221",
        "title": "Molecular Basis of Disease"
      }
    ]
  },
  {
    "id": "c47e515324c826f7",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 34",
    "approvalStatus": "approved",
    "partnerUniversity": "Durham University",
    "partnerUniversityKey": "durham university",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOL3231 - Molecular and Cellular Physiology (LIT)",
        "code": "BIOL3231",
        "title": "Molecular and Cellular Physiology (LIT)"
      }
    ]
  },
  {
    "id": "3df3b21981ee27e0",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 40",
    "approvalStatus": "approved",
    "partnerUniversity": "Eindhoven University of Technology",
    "partnerUniversityKey": "eindhoven university of technology",
    "nusCourses": [
      {
        "code": "BN3202",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "8 TB00 Biomechanics"
      }
    ]
  },
  {
    "id": "34c8dfd5326fcc3b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 48",
    "approvalStatus": "approved",
    "partnerUniversity": "Eindhoven University of Technology",
    "partnerUniversityKey": "eindhoven university of technology",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "8B080 Biomaterials",
        "code": "8B080",
        "title": "Biomaterials"
      }
    ]
  },
  {
    "id": "f71d80220d50bd42",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 47",
    "approvalStatus": "approved",
    "partnerUniversity": "Eindhoven University of Technology",
    "partnerUniversityKey": "eindhoven university of technology",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "5LSC 0 Biomedical Sensing Technology"
      }
    ]
  },
  {
    "id": "b0333c654b5b07f9",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 43",
    "approvalStatus": "approved",
    "partnerUniversity": "Eindhoven University of Technology",
    "partnerUniversityKey": "eindhoven university of technology",
    "nusCourses": [
      {
        "code": "BN3402",
        "title": "Bio-Analytical Methods in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "3MN 210 Single molecule microscopy for nanomaterials"
      }
    ]
  },
  {
    "id": "39fd142e38cbf843",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 46",
    "approvalStatus": "approved",
    "partnerUniversity": "Eindhoven University of Technology",
    "partnerUniversityKey": "eindhoven university of technology",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "8CB 20 Synthetic and system biology"
      }
    ]
  },
  {
    "id": "aba934ff7e1cfaca",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 45",
    "approvalStatus": "approved",
    "partnerUniversity": "Eindhoven University of Technology",
    "partnerUniversityKey": "eindhoven university of technology",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "8TM 00 Bone structure and function"
      }
    ]
  },
  {
    "id": "1c67ee9dc37c03a3",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 49",
    "approvalStatus": "approved",
    "partnerUniversity": "Eindhoven University of Technology",
    "partnerUniversityKey": "eindhoven university of technology",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "8N020 - Physiological NMR",
        "code": "8N020",
        "title": "Physiological NMR"
      }
    ]
  },
  {
    "id": "b8b961267d8e4112",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 52",
    "approvalStatus": "approved",
    "partnerUniversity": "Eindhoven University of Technology",
    "partnerUniversityKey": "eindhoven university of technology",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "8MM00 Stem Cells",
        "code": "8MM00",
        "title": "Stem Cells"
      }
    ]
  },
  {
    "id": "13d85bceef998bfe",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 53",
    "approvalStatus": "approved",
    "partnerUniversity": "Eindhoven University of Technology",
    "partnerUniversityKey": "eindhoven university of technology",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "8VM800 Pathophysiology of the cardiovascular system",
        "code": "8VM800",
        "title": "Pathophysiology of the cardiovascular system"
      }
    ]
  },
  {
    "id": "5036946953146a83",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 54",
    "approvalStatus": "approved",
    "partnerUniversity": "Eindhoven University of Technology",
    "partnerUniversityKey": "eindhoven university of technology",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "8MT00 Bone structure and function",
        "code": "8MT00",
        "title": "Bone structure and function"
      }
    ]
  },
  {
    "id": "7e3e74d61473a99b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 35",
    "approvalStatus": "approved",
    "partnerUniversity": "Eindhoven University of Technology",
    "partnerUniversityKey": "eindhoven university of technology",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Tissue Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "Biomechanics and mechanobiology of cartilaginous tissues"
      }
    ]
  },
  {
    "id": "95c6f673edb10712",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 36",
    "approvalStatus": "approved",
    "partnerUniversity": "Eindhoven University of Technology",
    "partnerUniversityKey": "eindhoven university of technology",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Biothermodynamics & Transport Processes"
      }
    ],
    "partnerCourses": [
      {
        "display": "8W010 - Cartilage Mechanics",
        "code": "8W010",
        "title": "Cartilage Mechanics"
      }
    ]
  },
  {
    "id": "059674e158b41d9f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 37",
    "approvalStatus": "approved",
    "partnerUniversity": "Eindhoven University of Technology",
    "partnerUniversityKey": "eindhoven university of technology",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "8VM40 Cardiovascular fluid-structure interaction",
        "code": "8VM40",
        "title": "Cardiovascular fluid-structure interaction"
      }
    ]
  },
  {
    "id": "01bf1f45a9d235f1",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 50",
    "approvalStatus": "approved",
    "partnerUniversity": "Eindhoven University of Technology",
    "partnerUniversityKey": "eindhoven university of technology",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "8W090 - Cardiovascular Fluid Mechanics",
        "code": "8W090",
        "title": "Cardiovascular Fluid Mechanics"
      }
    ]
  },
  {
    "id": "0458b9eb435b00c0",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 51",
    "approvalStatus": "approved",
    "partnerUniversity": "Eindhoven University of Technology",
    "partnerUniversityKey": "eindhoven university of technology",
    "nusCourses": [
      {
        "code": "BN4203",
        "title": "Rehabilitation Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "4J610 - Injury Biomechanics",
        "code": "4J610",
        "title": "Injury Biomechanics"
      }
    ]
  },
  {
    "id": "383b69a265737cc1",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 38",
    "approvalStatus": "approved",
    "partnerUniversity": "Eindhoven University of Technology",
    "partnerUniversityKey": "eindhoven university of technology",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "8 TC20 Basic tissue engineering"
      }
    ]
  },
  {
    "id": "4ed2cc881999b040",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 39",
    "approvalStatus": "approved",
    "partnerUniversity": "Eindhoven University of Technology",
    "partnerUniversityKey": "eindhoven university of technology",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "5L130 - Electrophysiology",
        "code": "5L130",
        "title": "Electrophysiology"
      }
    ]
  },
  {
    "id": "b1289eaa6cbcf208",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 42",
    "approvalStatus": "approved",
    "partnerUniversity": "Eindhoven University of Technology",
    "partnerUniversityKey": "eindhoven university of technology",
    "nusCourses": [
      {
        "code": "BN4501",
        "title": "ENGINEERING BIOLOGY"
      }
    ],
    "partnerCourses": [
      {
        "display": "8CB 20 Synthetic and system biology"
      }
    ]
  },
  {
    "id": "e2c01ebb1403caee",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 41",
    "approvalStatus": "approved",
    "partnerUniversity": "Eindhoven University of Technology",
    "partnerUniversityKey": "eindhoven university of technology",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "8DM 20 Capita selecta in medical image analysis"
      }
    ]
  },
  {
    "id": "1086baa51dc34e86",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 44",
    "approvalStatus": "approved",
    "partnerUniversity": "Eindhoven University of Technology",
    "partnerUniversityKey": "eindhoven university of technology",
    "nusCourses": [
      {
        "code": "BN5210",
        "title": "BIOSENSORS AND BIOCHIPS"
      }
    ],
    "partnerCourses": [
      {
        "display": "5LSC0 Biomedical sensing technology",
        "code": "5LSC0",
        "title": "Biomedical sensing technology"
      }
    ]
  },
  {
    "id": "5cf7352a5602dada",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 324",
    "approvalStatus": "approved",
    "partnerUniversity": "Swiss Federal Institute of Technology, Lausanne",
    "partnerUniversityKey": "epfl",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG-442 Biomaterials",
        "code": "BIOENG-442",
        "title": "Biomaterials"
      }
    ]
  },
  {
    "id": "16003329fb55e3a2",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 325",
    "approvalStatus": "approved",
    "partnerUniversity": "Swiss Federal Institute of Technology, Lausanne",
    "partnerUniversityKey": "epfl",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "MSE-471 Biomat\u00e9riaux",
        "code": "MSE-471",
        "title": "Biomat\u00e9riaux"
      }
    ]
  },
  {
    "id": "1573ebed951dfdcd",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 326",
    "approvalStatus": "approved",
    "partnerUniversity": "Swiss Federal Institute of Technology, Lausanne",
    "partnerUniversityKey": "epfl",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG-442, Biomaterials",
        "code": "BIOENG-442,",
        "title": "Biomaterials"
      }
    ]
  },
  {
    "id": "9764d47dd4d0cee8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 327",
    "approvalStatus": "approved",
    "partnerUniversity": "Swiss Federal Institute of Technology, Lausanne",
    "partnerUniversityKey": "epfl",
    "nusCourses": [
      {
        "code": "BN3402",
        "title": "Bio-Analytical Methods in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "CH-413 Nanobiotechnology and biophysics",
        "code": "CH-413",
        "title": "Nanobiotechnology and biophysics"
      }
    ]
  },
  {
    "id": "d71bb7e705fd9ef4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 330",
    "approvalStatus": "approved",
    "partnerUniversity": "Swiss Federal Institute of Technology, Lausanne",
    "partnerUniversityKey": "epfl",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG-448 Fundamentals of Neuroengineering",
        "code": "BIOENG-448",
        "title": "Fundamentals of Neuroengineering"
      }
    ]
  },
  {
    "id": "73833f4f86484ba8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 331",
    "approvalStatus": "approved",
    "partnerUniversity": "Swiss Federal Institute of Technology, Lausanne",
    "partnerUniversityKey": "epfl",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "PHYS-438 Fundamentals of biomedical Imaging",
        "code": "PHYS-438",
        "title": "Fundamentals of biomedical Imaging"
      }
    ]
  },
  {
    "id": "d1d14f40a3e3aba5",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 332",
    "approvalStatus": "approved",
    "partnerUniversity": "Swiss Federal Institute of Technology, Lausanne",
    "partnerUniversityKey": "epfl",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MGT-403 Economics of innovation in the biomedical industry",
        "code": "MGT-403",
        "title": "Economics of innovation in the biomedical industry"
      }
    ]
  },
  {
    "id": "5fb6013797180590",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 333",
    "approvalStatus": "approved",
    "partnerUniversity": "Swiss Federal Institute of Technology, Lausanne",
    "partnerUniversityKey": "epfl",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MICRO-513 Signal Processing for functional brain imaging",
        "code": "MICRO-513",
        "title": "Signal Processing for functional brain imaging"
      }
    ]
  },
  {
    "id": "eff16ec15fbf868b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 334",
    "approvalStatus": "approved",
    "partnerUniversity": "Swiss Federal Institute of Technology, Lausanne",
    "partnerUniversityKey": "epfl",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG-448 Fundamentals of Neuroengineering",
        "code": "BIOENG-448",
        "title": "Fundamentals of Neuroengineering"
      }
    ]
  },
  {
    "id": "8eddd9f9549f6a56",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 328",
    "approvalStatus": "approved",
    "partnerUniversity": "Swiss Federal Institute of Technology, Lausanne",
    "partnerUniversityKey": "epfl",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG-449 Tissue Engineering",
        "code": "BIOENG-449",
        "title": "Tissue Engineering"
      }
    ]
  },
  {
    "id": "ca205aa22bed026e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 329",
    "approvalStatus": "approved",
    "partnerUniversity": "Swiss Federal Institute of Technology, Lausanne",
    "partnerUniversityKey": "epfl",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIO-382 Neuroscience for engineers",
        "code": "BIO-382",
        "title": "Neuroscience for engineers"
      }
    ]
  },
  {
    "id": "0b43776e19a8ab6c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 55",
    "approvalStatus": "approved",
    "partnerUniversity": "EPFL \u00c9cole polytechnique f\u00e9d\u00e9rale de Lausanne",
    "partnerUniversityKey": "epfl cole polytechnique f d rale de lausanne",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction To Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG 442 Biomaterials"
      }
    ]
  },
  {
    "id": "f74a00f82e151b7d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 58",
    "approvalStatus": "approved",
    "partnerUniversity": "EPFL \u00c9cole polytechnique f\u00e9d\u00e9rale de Lausanne",
    "partnerUniversityKey": "epfl cole polytechnique f d rale de lausanne",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MGT 403 Economics of innovation in the biomedical industry"
      }
    ]
  },
  {
    "id": "0340f5776cc329d6",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 59",
    "approvalStatus": "approved",
    "partnerUniversity": "EPFL \u00c9cole polytechnique f\u00e9d\u00e9rale de Lausanne",
    "partnerUniversityKey": "epfl cole polytechnique f d rale de lausanne",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG 404 Analysis and Modelling of locomotion"
      }
    ]
  },
  {
    "id": "52bab86fcd13207f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 60",
    "approvalStatus": "approved",
    "partnerUniversity": "EPFL \u00c9cole polytechnique f\u00e9d\u00e9rale de Lausanne",
    "partnerUniversityKey": "epfl cole polytechnique f d rale de lausanne",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MICRO 513 Signal processing for functional brain imaging"
      }
    ]
  },
  {
    "id": "a53dd0e6d5f2813c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 61",
    "approvalStatus": "approved",
    "partnerUniversity": "EPFL \u00c9cole polytechnique f\u00e9d\u00e9rale de Lausanne",
    "partnerUniversityKey": "epfl cole polytechnique f d rale de lausanne",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIO 478 Pharmacology and pharmacokinetics"
      }
    ]
  },
  {
    "id": "af4d3064ff972ca3",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 56",
    "approvalStatus": "approved",
    "partnerUniversity": "EPFL \u00c9cole polytechnique f\u00e9d\u00e9rale de Lausanne",
    "partnerUniversityKey": "epfl cole polytechnique f d rale de lausanne",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIO 382 Neuroscience for engineers"
      }
    ]
  },
  {
    "id": "6d435b842a3c8834",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 57",
    "approvalStatus": "approved",
    "partnerUniversity": "EPFL \u00c9cole polytechnique f\u00e9d\u00e9rale de Lausanne",
    "partnerUniversityKey": "epfl cole polytechnique f d rale de lausanne",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "PHYS 438 Fundamentals of biomedical imaging"
      }
    ]
  },
  {
    "id": "0ea5e6f5c0a5a643",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 62",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN2401",
        "title": "Biosignals Processing"
      }
    ],
    "partnerCourses": [
      {
        "display": "227-0046-10L Signal and System Theory II",
        "code": "227-0046-10L",
        "title": "Signal and System Theory II"
      }
    ]
  },
  {
    "id": "4088a0542661c05a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 63",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "376-1614-00L - Biocompatible Materials II: Principles in Tissue Engineering",
        "code": "376-1614-00L",
        "title": "Biocompatible Materials II: Principles in Tissue Engineering"
      }
    ]
  },
  {
    "id": "d33a19b07cb839e8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 81",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "376-1714-00L Biocompatible Materials",
        "code": "376-1714-00L",
        "title": "Biocompatible Materials"
      }
    ]
  },
  {
    "id": "a65f75760642c727",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 64",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "227-0393-00L Biosensors and Bioelectronics",
        "code": "227-0393-00L",
        "title": "Biosensors and Bioelectronics"
      }
    ]
  },
  {
    "id": "8119e2d09f07c207",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 65",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN3402",
        "title": "Bio-Analytical Methods in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "402-0674-00L Physics in Medical Research: From Atoms to Cells",
        "code": "402-0674-00L",
        "title": "Physics in Medical Research: From Atoms to Cells"
      }
    ]
  },
  {
    "id": "5f82ded799d15e4d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 66",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "376-1974-00L Colloquium in Biomechanics",
        "code": "376-1974-00L",
        "title": "Colloquium in Biomechanics"
      }
    ]
  },
  {
    "id": "4088bdd94076a0c3",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 67",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "227-0948-00L Magnetic Resonance Imaging in Medicine",
        "code": "227-0948-00L",
        "title": "Magnetic Resonance Imaging in Medicine"
      }
    ]
  },
  {
    "id": "b850f7753b90afc9",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 68",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "376-1392-00L Mechanobiology: Implications for Development, Regeneration and Tissue Engineering",
        "code": "376-1392-00L",
        "title": "Mechanobiology: Implications for Development, Regeneration and Tissue Engineering"
      }
    ]
  },
  {
    "id": "dbf9efbb5f23d8d8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 69",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MGT 403 Economics of innovation in the biomedical industry"
      }
    ]
  },
  {
    "id": "1d394a09ae4b165f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 70",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIO 478 Pharmacology and Pharmacokinetics"
      }
    ]
  },
  {
    "id": "de0dd12544071262",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 82",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG 448 Fundamentals of Neuroengineering"
      }
    ]
  },
  {
    "id": "b73248d3aae6ada5",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 84",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "376 1306-00L Clinical Neuroscience",
        "code": "376",
        "title": "1306-00L Clinical Neuroscience"
      }
    ]
  },
  {
    "id": "c241d372791be78f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 85",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "227-0973-00LTranslational Neuromodeling",
        "code": "227-0973-00LTranslational",
        "title": "Neuromodeling"
      }
    ]
  },
  {
    "id": "9755404394b2436e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 89",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "327-1103-00L Frontiers in Nanotechnology",
        "code": "327-1103-00L",
        "title": "Frontiers in Nanotechnology"
      }
    ]
  },
  {
    "id": "1acca7ef40f1b4f5",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 71",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "151-0397-00L Orthopaedic Biomechanics",
        "code": "151-0397-00L",
        "title": "Orthopaedic Biomechanics"
      }
    ]
  },
  {
    "id": "0d73fc0233e6e04c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 72",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "376-1397-00L Orthopaedic Biomechanics",
        "code": "376-1397-00L",
        "title": "Orthopaedic Biomechanics"
      }
    ]
  },
  {
    "id": "96736a059612a6ce",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 87",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "151-0980-00L Biofluiddynamics",
        "code": "151-0980-00L",
        "title": "Biofluiddynamics"
      }
    ]
  },
  {
    "id": "85a51633c5b147d6",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 73",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN4203",
        "title": "Rehabilitation Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "151-0217-00L Rehabilitation Engineering",
        "code": "151-0217-00L",
        "title": "Rehabilitation Engineering"
      }
    ]
  },
  {
    "id": "99eaa0b222117759",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 74",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN4203",
        "title": "Rehabilitation Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "376-1217-00L Rehabilitation Engineering I: Motor Functions",
        "code": "376-1217-00L",
        "title": "Rehabilitation Engineering I: Motor Functions"
      }
    ]
  },
  {
    "id": "ad242c5cde5cb65b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 75",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "327-0614-00L Biocompatible Materials II: Principles in Tissue Engineering",
        "code": "327-0614-00L",
        "title": "Biocompatible Materials II: Principles in Tissue Engineering"
      }
    ]
  },
  {
    "id": "c82f1507af11c58b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 76",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "376-1614-00L - Biocompatible Materials II: Principles in Tissue Engineering",
        "code": "376-1614-00L",
        "title": "Biocompatible Materials II: Principles in Tissue Engineering"
      }
    ]
  },
  {
    "id": "b1c0334c4b10ee04",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 77",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG 449 Tissue Engineering"
      }
    ]
  },
  {
    "id": "b116e59c13c55f5c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 78",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "227-1046-00L Computer Simulations of Sensory Systems",
        "code": "227-1046-00L",
        "title": "Computer Simulations of Sensory Systems"
      }
    ]
  },
  {
    "id": "eb8e170e3ffb26fa",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 79",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics and Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "227-1046-00L Computer Simulations of Sensory Systems",
        "code": "227-1046-00L",
        "title": "Computer Simulations of Sensory Systems"
      }
    ]
  },
  {
    "id": "a91675251efc40c4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 80",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics and Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "151-0622-00L Measuring on the Nanometer Scale",
        "code": "151-0622-00L",
        "title": "Measuring on the Nanometer Scale"
      }
    ]
  },
  {
    "id": "1c21d6e57d5337aa",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 88",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN5205",
        "title": "Computational Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "636-0007-00L Computational Systems Biology",
        "code": "636-0007-00L",
        "title": "Computational Systems Biology"
      }
    ]
  },
  {
    "id": "53412be250946473",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 83",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "376 0022-00L Imaging and Computing in Medicine",
        "code": "376",
        "title": "0022-00L Imaging and Computing in Medicine"
      }
    ]
  },
  {
    "id": "84e0e8b7c6ab707d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 86",
    "approvalStatus": "approved",
    "partnerUniversity": "ETH Zurich",
    "partnerUniversityKey": "eth zurich",
    "nusCourses": [
      {
        "code": "BN5209",
        "title": "Neurosensors and Signal Processing"
      }
    ],
    "partnerCourses": [
      {
        "display": "227 0395-00L Neural Systems",
        "code": "227",
        "title": "0395-00L Neural Systems"
      }
    ]
  },
  {
    "id": "1701a8b838e622e1",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 90",
    "approvalStatus": "approved",
    "partnerUniversity": "Georgia Institute of Technology",
    "partnerUniversityKey": "georgia institute of technology",
    "nusCourses": [
      {
        "code": "BN2102",
        "title": "Bioengineering Data Analysis"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED 2400 Intro-Bioengr Stats"
      }
    ]
  },
  {
    "id": "2653699ab59cff3e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 91",
    "approvalStatus": "approved",
    "partnerUniversity": "Georgia Institute of Technology",
    "partnerUniversityKey": "georgia institute of technology",
    "nusCourses": [
      {
        "code": "BN2202",
        "title": "Introduction to Biotransport"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED 3300 Biotransport"
      }
    ]
  },
  {
    "id": "ec07d0a8b49071ca",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 92",
    "approvalStatus": "approved",
    "partnerUniversity": "Georgia Institute of Technology",
    "partnerUniversityKey": "georgia institute of technology",
    "nusCourses": [
      {
        "code": "BN2204",
        "title": "Fundamentals of Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED 3400 Intro to Biomechanics"
      }
    ]
  },
  {
    "id": "36aaf7bf40a3c35d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 93",
    "approvalStatus": "approved",
    "partnerUniversity": "Georgia Institute of Technology",
    "partnerUniversityKey": "georgia institute of technology",
    "nusCourses": [
      {
        "code": "BN3202",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED 4833 Introduction to Biomechanics"
      }
    ]
  },
  {
    "id": "4450ed170f9f0339",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 94",
    "approvalStatus": "approved",
    "partnerUniversity": "Georgia Institute of Technology",
    "partnerUniversityKey": "georgia institute of technology",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED/MSE 4751 Introduction to Biomaterials"
      }
    ]
  },
  {
    "id": "d065da69f3a265fa",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 101",
    "approvalStatus": "approved",
    "partnerUniversity": "Georgia Institute of Technology",
    "partnerUniversityKey": "georgia institute of technology",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED 4813BHI Biomedical & Health Informatics"
      }
    ]
  },
  {
    "id": "45a9bfb790a07b61",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 95",
    "approvalStatus": "approved",
    "partnerUniversity": "Georgia Institute of Technology",
    "partnerUniversityKey": "georgia institute of technology",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED 4757 Biofluid Mechanics"
      }
    ]
  },
  {
    "id": "32030695968e95b5",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 102",
    "approvalStatus": "approved",
    "partnerUniversity": "Georgia Institute of Technology",
    "partnerUniversityKey": "georgia institute of technology",
    "nusCourses": [
      {
        "code": "BN4203",
        "title": "Rehabilitation Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED 4813 ROB Robotic Caregivers: From Dreams to Reality"
      }
    ]
  },
  {
    "id": "4b3ab4655b068c62",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 96",
    "approvalStatus": "approved",
    "partnerUniversity": "Georgia Institute of Technology",
    "partnerUniversityKey": "georgia institute of technology",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "ChBE/CHE/BMED/ME 6794 Tissue Engineering"
      }
    ]
  },
  {
    "id": "40c59e5466c1f108",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 97",
    "approvalStatus": "approved",
    "partnerUniversity": "Georgia Institute of Technology",
    "partnerUniversityKey": "georgia institute of technology",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED 4781 Biomedical Instrumentation"
      }
    ]
  },
  {
    "id": "7b90d2bb2d5770e2",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 98",
    "approvalStatus": "approved",
    "partnerUniversity": "Georgia Institute of Technology",
    "partnerUniversityKey": "georgia institute of technology",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED 4784 Engr Electrophysiology"
      }
    ]
  },
  {
    "id": "668a7f59977ec205",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 103",
    "approvalStatus": "approved",
    "partnerUniversity": "Georgia Institute of Technology",
    "partnerUniversityKey": "georgia institute of technology",
    "nusCourses": [
      {
        "code": "BN5104",
        "title": "QUANTITATIVE PHYSIOLOGY PRINCIPLES IN BIOENGINEERING"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED 3600 Physio Cell & Mol Syst"
      }
    ]
  },
  {
    "id": "83bf7be7a6c98084",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 99",
    "approvalStatus": "approved",
    "partnerUniversity": "Georgia Institute of Technology",
    "partnerUniversityKey": "georgia institute of technology",
    "nusCourses": [
      {
        "code": "BN5202",
        "title": "Advanced Tissue Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED 4758 Biosolid Mechanics"
      }
    ]
  },
  {
    "id": "a8c5e987db70192a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 100",
    "approvalStatus": "approved",
    "partnerUniversity": "Georgia Institute of Technology",
    "partnerUniversityKey": "georgia institute of technology",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED 4750 Diagnostic Imaging Phys"
      }
    ]
  },
  {
    "id": "fa2a89ac4d6ca450",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 105",
    "approvalStatus": "approved",
    "partnerUniversity": "Grenoble INP",
    "partnerUniversityKey": "grenoble inp",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOMED UE Biology Physiology (S4)"
      }
    ]
  },
  {
    "id": "9acada205f333ae8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 104",
    "approvalStatus": "approved",
    "partnerUniversity": "Grenoble INP",
    "partnerUniversityKey": "grenoble inp",
    "nusCourses": [
      {
        "code": "BN4404",
        "title": "Biomicroelectronimechanical Systems- BioMEMs"
      }
    ],
    "partnerCourses": [
      {
        "display": "Bioelectronic"
      }
    ]
  },
  {
    "id": "8a61bd701e5c4b47",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 106",
    "approvalStatus": "approved",
    "partnerUniversity": "Grenoble Institute of Technology",
    "partnerUniversityKey": "grenoble institute of technology",
    "nusCourses": [
      {
        "code": "BN3402",
        "title": "Bio-Analytical Methods in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "4PMB NM46 Numerical methods : simulation project"
      }
    ]
  },
  {
    "id": "a91b79f4e5c8501c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 109",
    "approvalStatus": "approved",
    "partnerUniversity": "Hanyang University",
    "partnerUniversityKey": "hanyang university",
    "nusCourses": [
      {
        "code": "BN2202",
        "title": "Introduction to Biotransport"
      }
    ],
    "partnerCourses": [
      {
        "display": "MEE 3003 Fluid Mechanics"
      }
    ]
  },
  {
    "id": "11f8631396326d5f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 107",
    "approvalStatus": "approved",
    "partnerUniversity": "Hanyang University",
    "partnerUniversityKey": "hanyang university",
    "nusCourses": [
      {
        "code": "BN2204",
        "title": "Fundamentals of Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "PHE 1040 Sports Biomechanics"
      }
    ]
  },
  {
    "id": "0cdf313421be55d2",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 110",
    "approvalStatus": "approved",
    "partnerUniversity": "Hanyang University",
    "partnerUniversityKey": "hanyang university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "ISS 1095 Human Anatomy"
      }
    ]
  },
  {
    "id": "4c1458aab4b974f0",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 111",
    "approvalStatus": "approved",
    "partnerUniversity": "Hanyang University",
    "partnerUniversityKey": "hanyang university",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "ISS 1044Impact of Electromagnetic radiation"
      }
    ]
  },
  {
    "id": "bb3bf5a3c6c3fba2",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 108",
    "approvalStatus": "approved",
    "partnerUniversity": "Hanyang University",
    "partnerUniversityKey": "hanyang university",
    "nusCourses": [
      {
        "code": "EX2000",
        "title": "Dummy UEM"
      }
    ],
    "partnerCourses": [
      {
        "display": "ISS 1017 Art of Self Defense (Taekwondo)"
      }
    ]
  },
  {
    "id": "43fa0d595e41293e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 112",
    "approvalStatus": "approved",
    "partnerUniversity": "Hochschule Esslingen",
    "partnerUniversityKey": "hochschule esslingen",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "B4 - Tissue Engineering with Bioethics",
        "code": "B4",
        "title": "Tissue Engineering with Bioethics"
      }
    ]
  },
  {
    "id": "98ee03eb6f252cd1",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 113",
    "approvalStatus": "approved",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BN2102",
        "title": "Bioengineering Data Analysis"
      }
    ],
    "partnerCourses": [
      {
        "display": "141 Intro to Biostatistics",
        "code": "141",
        "title": "Intro to Biostatistics"
      }
    ]
  },
  {
    "id": "4af14dee64974205",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 16",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BN2102",
        "title": "Bioengineering Data Analysis",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "IEDA2540",
        "display": "IEDA2540 Statistics for Engineers",
        "title": "Statistics for Engineers",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "e0020c486661ba41",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 114",
    "approvalStatus": "approved",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BN2201",
        "title": "Quantitative Physiology for Bioengineers"
      }
    ],
    "partnerCourses": [
      {
        "display": "MCELLBI W32 Introduction to Human Physiology"
      }
    ]
  },
  {
    "id": "b3b79ccf3723623f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 115",
    "approvalStatus": "approved",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BN2201",
        "title": "Quantitative Physiology for Bioengineers"
      }
    ],
    "partnerCourses": [
      {
        "display": "INTEGBI 132 Survey of Human Physiology"
      }
    ]
  },
  {
    "id": "79a81df1bf25035c",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 14",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BN2201",
        "title": "Quantitative Physiology for Bi",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "BIEN2410",
        "display": "BIEN2410 Cellular and Systems Physiology for Engineers",
        "title": "Cellular and Systems Physiology for Engineers",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "d14b9678910003ba",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 12",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction To Biomaterials",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG4650",
        "display": "CENG4650 Biomaterials and Drug Delivery",
        "title": "Biomaterials and Drug Delivery",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "ece2358610ca5496",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 117",
    "approvalStatus": "approved",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "CENG131 - Chemical Engineering Thermodynamis",
        "code": "CENG131",
        "title": "Chemical Engineering Thermodynamis"
      }
    ]
  },
  {
    "id": "a728238cfed8e496",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 9",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Biopro",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG4620",
        "display": "CENG4620 Bioproducts and Processing",
        "title": "Bioproducts and Processing",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "202bdb3fc1c0717c",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 28",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topic In Bioengineerin",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "BIEN4310",
        "display": "BIEN4310 Statistical Signal Analysis and Application in Neural Engineering",
        "title": "Statistical Signal Analysis and Application in Neural Engineering",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "91b05231be6ef341",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 31",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topic In Bioengineerin",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "BIEN3300",
        "display": "BIEN3300 Data Science for Molecular Engineering",
        "title": "Data Science for Molecular Engineering",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "7f90bf0fa09581c2",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 34",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topic In Bioengineerin",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "BIEN3910",
        "display": "BIEN3910 Bioengineering Laboratory",
        "title": "Bioengineering Laboratory",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "de6a3d20d73ac560",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 18",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topic In Bioengineerin",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "BTEC534O",
        "display": "BTEC534O Biomarkers and Medical Devices",
        "title": "Biomarkers and Medical Devices",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "8c187796a083c7cd",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 6",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topic In Bioengineerin",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG4640",
        "display": "CENG4640 Biomolecular Engineering",
        "title": "Biomolecular Engineering",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "e1a675c1ca55066f",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 22",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "BIEN5010",
        "display": "BIEN5010 Molecular Biology for Bioengineering",
        "title": "Molecular Biology for Bioengineering",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "8adebfad4b010c7f",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 25",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "LIFS3310",
        "display": "LIFS3310 Biotechnological Applications of Recombinant DNA Techniques",
        "title": "Biotechnological Applications of Recombinant DNA Techniques",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "2ecad0872773c408",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 3",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "BIEN2160",
        "display": "BIEN2160 Chemical Biology for Engineers",
        "title": "Chemical Biology for Engineers",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "5e93bef46b1e2ed6",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 116",
    "approvalStatus": "approved",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BN4404",
        "title": "Biomicroelectronimechanical Systems- BioMEMs"
      }
    ],
    "partnerCourses": [
      {
        "display": "CENG366 - Introduction to Biomicrosystems",
        "code": "CENG366",
        "title": "Introduction to Biomicrosystems"
      }
    ]
  },
  {
    "id": "190f55ff02348b53",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 19",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BN4404",
        "title": "Bioelectromechanical Systems -",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ELEC4810",
        "display": "ELEC4810 Introduction to Biosensors and Bioinstrumentation",
        "title": "Introduction to Biosensors and Bioinstrumentation",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "43303cd036c75699",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 17",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BSP3701",
        "title": "Strategic Management",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MGMT4210",
        "display": "MGMT4210 CORPORATE STRATEGY",
        "title": "CORPORATE STRATEGY",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "f6cb682901aa3a42",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 25",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BT2101",
        "title": "Econometrics Modeling for Busi",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ECON4274",
        "display": "ECON4274 Programing Econometrics with R",
        "title": "Programing Econometrics with R",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "34e34342124bc8a0",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 21",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BT2102",
        "title": "Data Management and Visualisat",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM3260",
        "display": "ISOM3260 Database Design and adminstration",
        "title": "Database Design and adminstration",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "5752d9ad451ab0a6",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 15",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BT2102",
        "title": "Data Management and Visualisat",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP3311",
        "display": "COMP3311 Database Management Systems",
        "title": "Database Management Systems",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "a9855e655a562b55",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 31",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BT4012",
        "title": "Fraud Analytics",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "IEDA4510",
        "display": "IEDA4510 System Risk Management",
        "title": "System Risk Management",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "b2faca1a27575ff1",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 14",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BT4013",
        "title": "Analytics for Capital Market T",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM3350",
        "display": "ISOM3350 FinTech and Cryptoventures",
        "title": "FinTech and Cryptoventures",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "5ec469645fb44d6b",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 18",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BT4013",
        "title": "Analytics for Capital Market T",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "FINA4003",
        "display": "FINA4003 Wealth Management",
        "title": "Wealth Management",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "1cb872e992104fb6",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 32",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BT4013",
        "title": "Analytics for Capital Market T",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "IEDA4520",
        "display": "IEDA4520 Numerical Methods for Financial Engineering",
        "title": "Numerical Methods for Financial Engineering",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "65fecd685a58b61b",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 9",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BT4015",
        "title": "Geospatial Analytics",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "SOSC3240",
        "display": "SOSC3240 Application of Geographical Information Systems",
        "title": "Application of Geographical Information Systems",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "99faf82ad4c7094b",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 15",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BT4016",
        "title": "Risk Analytics for Financial S",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "RMBI4210",
        "display": "RMBI4210 Quantitative Methods for Risk Management",
        "title": "Quantitative Methods for Risk Management",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "4c860c3706e22bf7",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 16",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BT4016",
        "title": "Risk Analytics for Financial S",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "IEDA3330",
        "display": "IEDA3330 Introduction to Financial Engineering",
        "title": "Introduction to Financial Engineering",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "92baa17f9b3df5ba",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 18",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BT4016",
        "title": "Risk Analytics for Financial S",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM4520",
        "display": "ISOM4520 Statistics For Financial Risk ManagemenT",
        "title": "Statistics For Financial Risk ManagemenT",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "83fc5c06b5db4359",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 29",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BT4221",
        "title": "Advanced Analytics with Big Da",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP4332",
        "display": "COMP4332 Big Data Mining and Management",
        "title": "Big Data Mining and Management",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "49f858e10228ce68",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 34",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BT4221",
        "title": "Advanced Analytics with Big Da",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP4651",
        "display": "COMP4651 Cloud Computing and Big Data Systems",
        "title": "Cloud Computing and Big Data Systems",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "8db12fc461bb57e7",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 10",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BT4221",
        "title": "Advanced Analytics with Big Da",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "FINA4713",
        "display": "FINA4713 Introduction to Artificial Intelligence and Big Data in Finance",
        "title": "Introduction to Artificial Intelligence and Big Data in Finance",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "699ec1874130442f",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 11",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BT4222",
        "title": "Mining Web Data for Business I",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM3360",
        "display": "ISOM3360 Data Mining for Business Analytics",
        "title": "Data Mining for Business Analytics",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "6fd82c5cb5e2a04e",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 30",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BT4222",
        "title": "Mining Web Data for Business I",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "RMBI4310",
        "display": "RMBI4310 Advanced Data Mining for Risk Management and Business Intelligence",
        "title": "Advanced Data Mining for Risk Management and Business Intelligence",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "65a275896731fc87",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 5",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BT4222",
        "title": "Mining Web Data for Business I",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ECON4305",
        "display": "ECON4305 Applied Machine Learning for Economic and Financial Analysis",
        "title": "Applied Machine Learning for Economic and Financial Analysis",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "6bce8f8d55420f82",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 8",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BT4222",
        "title": "Mining Web Data for Business I",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP4331",
        "display": "COMP4331 Data Mining",
        "title": "Data Mining",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "11a08947983cc693",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 13",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "BT4240",
        "title": "Machine Learning for Predictiv",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "IEDA3360",
        "display": "IEDA3360 Predictive Analytics",
        "title": "Predictive Analytics",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "a7afac29faf3caa5",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 32",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CE2134",
        "title": "Fluid Mechanics",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CIVL2501",
        "display": "CIVL2501 Fluid Mechanics",
        "title": "Fluid Mechanics",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "ec97e2877480ee48",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 10",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CE2409",
        "title": "Computer Applications in Civil",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CIVL2020",
        "display": "CIVL2020 Industrial and BIM Training",
        "title": "Industrial and BIM Training",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "c7854a42a04b5faf",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 4",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CE3121",
        "title": "Urban Transportation Engineeri",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CIVL3610",
        "display": "CIVL3610 Traffic and Transportation Engineering",
        "title": "Traffic and Transportation Engineering",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "8c9943e1227565e5",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 1",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CE3132",
        "title": "Hydrology and Free Surface Flo",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CIVL3510",
        "display": "CIVL3510 Hydrosystems Engineering",
        "title": "Hydrosystems Engineering",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "0c8dc41dd4e0f301",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 7",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CE3165",
        "title": "Concrete Design for Urban Infr",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CIVL3320",
        "display": "CIVL3320 Design of Reinforced Concrete",
        "title": "Design of Reinforced Concrete",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "116cf45b71924851",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 26",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CE3166",
        "title": "Structural Steel Design & Syst",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CE4320",
        "display": "CE4320 Structural Steel Design",
        "title": "Structural Steel Design",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "902b996687cd2ff9",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 19",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN2104",
        "title": "Chemical Engineering Thermodyn",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG2210",
        "display": "CENG2210 Chemical & Biological Engineering Thermodynamics",
        "title": "Chemical & Biological Engineering Thermodynamics",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "8456c95e355fb968",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 1",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN3103",
        "title": "Mass Transfer and Separation P",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG3210",
        "display": "CENG3210 Separation Processes",
        "title": "Separation Processes",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "046777d31cc8feab",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 20",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN4101",
        "title": "Process Control and Safety",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG3110",
        "display": "CENG3110 Process Dymanics & Control",
        "title": "Process Dymanics & Control",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "dcc01d9dc066a504",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 34",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN4102",
        "title": "Chemical Engineering Lab",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG3950",
        "display": "CENG3950 Chemical & Environmental Engineering Laboratory",
        "title": "Chemical & Environmental Engineering Laboratory",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "7691ea940ac4fe85",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 11",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN4205R",
        "title": "Pinch Analysis and Process Int",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CBME5810",
        "display": "CBME5810 Energy Integration & Optimzation For Process Industry",
        "title": "Energy Integration & Optimzation For Process Industry",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "99af7ccc418ccc1d",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 7",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN4215R",
        "title": "Food Technology and Engineerin",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG4630",
        "display": "CENG4630 Food Processing Technology",
        "title": "Food Processing Technology",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "d9b0606e59ea44f8",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 2",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN4250",
        "title": "Chemical Product Design",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG3150",
        "display": "CENG3150 Integrated Chemical Process & Product Designs",
        "title": "Integrated Chemical Process & Product Designs",
        "units": "5.00"
      }
    ]
  },
  {
    "id": "83ecfbdb65bf10eb",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 31",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN4991",
        "title": "Exchange Technical Elective Co",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG4540",
        "display": "CENG4540 Nanomaterials and Applications in Chemical Engineering",
        "title": "Nanomaterials and Applications in Chemical Engineering",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "acda6b05e5f5dbcd",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 32",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN4991",
        "title": "Exchange Technical Elective Co",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG4140",
        "display": "CENG4140 Energy Resources, Conversions and Technologies",
        "title": "Energy Resources, Conversions and Technologies",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "b77dcc61b549c588",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 33",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN4991",
        "title": "Exchange Technical Elective Co",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "BIEN3300",
        "display": "BIEN3300 Data Science for Molecular Engineering",
        "title": "Data Science for Molecular Engineering",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "c0ac9d92836fbd33",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 10",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN4991",
        "title": "Exchange Technical Elective Co",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG4670",
        "display": "CENG4670 Pharmaceutical Engineering",
        "title": "Pharmaceutical Engineering",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "418f58b6f1c5152c",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 12",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN4991",
        "title": "Exchange Technical Elective Co",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG4710",
        "display": "CENG4710 Environmental Control",
        "title": "Environmental Control",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "5d4cabcba6ebdfd4",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 13",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN4991",
        "title": "Exchange Technical Elective Co",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG4720",
        "display": "CENG4720 Environmental Impact Assessment & Management Systems",
        "title": "Environmental Impact Assessment & Management Systems",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "b3b28882f83effa8",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 14",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN4991",
        "title": "Exchange Technical Elective Co",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG5320",
        "display": "CENG5320 Water Quality Assessment",
        "title": "Water Quality Assessment",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "7778bb068ceef72a",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 15",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN4991",
        "title": "Exchange Technical Elective Co",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG5530",
        "display": "CENG5530 Physical & Rheological Behavior of Polymers",
        "title": "Physical & Rheological Behavior of Polymers",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "2b1c7284269d4ae7",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 16",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN4991",
        "title": "Exchange Technical Elective Co",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG6000B",
        "display": "CENG6000B Polymer Physics & Advanced Applications",
        "title": "Polymer Physics & Advanced Applications",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "c7ff77aeb2aae1a9",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 18",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN4991",
        "title": "Exchange Technical Elective Co",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "BIEN2610",
        "display": "BIEN2610 Chemical Biology for Engineers",
        "title": "Chemical Biology for Engineers",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "aabfa53eef3e6ec7",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 21",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN4991",
        "title": "Exchange Technical Elective Co",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CIVL5470",
        "display": "CIVL5470 Industrial Wastewater Treatment",
        "title": "Industrial Wastewater Treatment",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "a6290cbf8fd09351",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 22",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN4991",
        "title": "Exchange Technical Elective Co",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CIVL3420",
        "display": "CIVL3420 Water and Wastewater Engineering",
        "title": "Water and Wastewater Engineering",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "4da6b8d15e834ee5",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 3",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN4991",
        "title": "Exchange Technical Elective Co",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG4130",
        "display": "CENG4130 Plant Design and Economics",
        "title": "Plant Design and Economics",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "7eab50b3ad729a67",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 4",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN4991",
        "title": "Exchange Technical Elective Co",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG4620",
        "display": "CENG4620 Biproducts and Processing",
        "title": "Biproducts and Processing",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "8f21c442afa37713",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 5",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN4991",
        "title": "Exchange Technical Elective Co",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG4680",
        "display": "CENG4680 Bioproduct Engineering and Biorefineries",
        "title": "Bioproduct Engineering and Biorefineries",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "5c90d339618bdbc6",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 6",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN4991",
        "title": "Exchange Technical Elective Co",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG4630",
        "display": "CENG4630 Food Processing Technology",
        "title": "Food Processing Technology",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "dc1a5df14178e99c",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 8",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN4991",
        "title": "Exchange Technical Elective Co",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG4640",
        "display": "CENG4640 Biomolecular Engineering",
        "title": "Biomolecular Engineering",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "c7f94bb17527d538",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 9",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN4991",
        "title": "Exchange Technical Elective Co",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG4660",
        "display": "CENG4660 Introduction to Biomicrosystem",
        "title": "Introduction to Biomicrosystem",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "04e454bc9ab9f9e6",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 17",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CN5173",
        "title": "DOWNSTREAM PROCESSING OF BIOCH",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CENG4620",
        "display": "CENG4620 Bioproducts & Processing",
        "title": "Bioproducts & Processing",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "38566af8f98b3443",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 5",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS1231",
        "title": "Discrete Structures",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP2711",
        "display": "COMP2711 Discrete Mathematical Tools for Computer Science",
        "title": "Discrete Mathematical Tools for Computer Science",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "4a113c0582dbf71d",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 6",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS2030",
        "title": "Programming Methodology II",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP3021",
        "display": "COMP3021 \"Java Programming",
        "title": "\"Java Programming",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "1355d7a84507f4aa",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 25",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS2030DE",
        "title": "Programming Methodology II",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP3021",
        "display": "COMP3021 Java Programming",
        "title": "Java Programming",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "75134796bf5053fc",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 7",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS2100",
        "title": "Computer Organisation",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP2611",
        "display": "COMP2611 Computer Organization",
        "title": "Computer Organization",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "f35e6e652ba83e81",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 8",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS2100",
        "title": "Computer Organisation",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ELEC2300",
        "display": "ELEC2300 Computer Organization",
        "title": "Computer Organization",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "b00a6927c8cde6b4",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 21",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS2100DE",
        "title": "Computer Organisation",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP2611",
        "display": "COMP2611 Computer Organization",
        "title": "Computer Organization",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "d655b89b3c2a9194",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 10",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS2102",
        "title": "Database Systems",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP3311",
        "display": "COMP3311 Database Management Systems",
        "title": "Database Management Systems",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "25a2db5f8a6c3aff",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 11",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS2102",
        "title": "Database Systems",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM3260",
        "display": "ISOM3260 Database Design and Administration",
        "title": "Database Design and Administration",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "d9056ced98180ff5",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 4",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS2103",
        "title": "Software Engineering",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP3111",
        "display": "COMP3111 Software Engineering",
        "title": "Software Engineering",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "56602cffa4b4589a",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 26",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS2105",
        "title": "Introduction to Computer Netwo",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM3180",
        "display": "ISOM3180 Tele communications and Computer Networking Management",
        "title": "Tele communications and Computer Networking Management",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "d35a6aee2ce731ab",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 6",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS2105",
        "title": "Introduction to Computer Netwo",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP4621",
        "display": "COMP4621 Computer Communication Networks 1",
        "title": "Computer Communication Networks 1",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "6c675a1a7e95b791",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 2",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS2106",
        "title": "Introduction to Operating Syst",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP3511",
        "display": "COMP3511 Operating Systems",
        "title": "Operating Systems",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "7cebabfc9bc4f537",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 23",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS2107",
        "title": "Introduction to Information Se",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP3632",
        "display": "COMP3632 Principles of Cybersecurity",
        "title": "Principles of Cybersecurity",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "122677d892d93830",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 7",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS2107",
        "title": "Introduction to Information Se",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP4634",
        "display": "COMP4634 Principles of Cybersecurity",
        "title": "Principles of Cybersecurity",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "afde3a884f0d15d5",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 12",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS2109S",
        "title": "Introduction to AI and Machine",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP3211",
        "display": "COMP3211 Fundamentals of Artificial Intelligence",
        "title": "Fundamentals of Artificial Intelligence",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "bbbfa34ea39e380e",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 13",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS2109S",
        "title": "Introduction to AI and Machine",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP2111",
        "display": "COMP2111 Exploring Artificial Intelligence",
        "title": "Exploring Artificial Intelligence",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "3bacc4f0efd2d5b9",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 27",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS3210",
        "title": "Parallel Computing",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP5112",
        "display": "COMP5112 Parallel Programming",
        "title": "Parallel Programming",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "849e8ae66bed4062",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 9",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS3211",
        "title": "Concurrent Programming",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP4901G",
        "display": "COMP4901G High Performance Computing",
        "title": "High Performance Computing",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "16036d0939e2e7bd",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 26",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS3219",
        "title": "Software Design and Architectu",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP4111",
        "display": "COMP4111 Software Engineering Practices",
        "title": "Software Engineering Practices",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "5c77b30db2596e4e",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 10",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS3223",
        "title": "Database Systems Implementatio",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "DSAA5012",
        "display": "DSAA5012 Advanced Database Management for Data Science",
        "title": "Advanced Database Management for Data Science",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "3701c00319bf74bb",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 28",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS3223",
        "title": "Database Systems Implementatio",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP5311",
        "display": "COMP5311 Database Architecture and Implementation",
        "title": "Database Architecture and Implementation",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "72076210ca5e2956",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 8",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS3223",
        "title": "Database Systems Implementatio",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "DSA5012",
        "display": "DSA5012 Advanced Database Management for Data Science",
        "title": "Advanced Database Management for Data Science",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "3ab803528cf0895d",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 24",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS3230",
        "title": "Design and Analysis of Algorit",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP5711",
        "display": "COMP5711 Introduction to Advanced Algorithmic Techniques",
        "title": "Introduction to Advanced Algorithmic Techniques",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "8439e5545123b722",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 1",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS3240",
        "title": "Interaction Design",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP4461",
        "display": "COMP4461 Human-Computer Interaction",
        "title": "Human-Computer Interaction",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "d0eab33d957db443",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 1",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS3240",
        "title": "Interaction Design",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISDN3300",
        "display": "ISDN3300 Interaction Design",
        "title": "Interaction Design",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "e800d9b21557f0cf",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 12",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS3244",
        "title": "Machine Learning",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP5212",
        "display": "COMP5212 Machine Learning",
        "title": "Machine Learning",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "8e0fc177695e4fe2",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 17",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS3244",
        "title": "Machine Learning",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH4432",
        "display": "MATH4432 Statistical Machine Learning",
        "title": "Statistical Machine Learning",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "d7271fe911a1f64b",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 25",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS3245",
        "title": "Information Retrieval",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP4321",
        "display": "COMP4321 Search Engines for Web and Enterprise Data",
        "title": "Search Engines for Web and Enterprise Data",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "b0d30fa730430809",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 20",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS3264",
        "title": "Foundations of Machine Learnin",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP4211",
        "display": "COMP4211 Machine Learning",
        "title": "Machine Learning",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "e37e633caaf79cff",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 22",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS4225",
        "title": "Big Data Systems for Data Scie",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM3370",
        "display": "ISOM3370 Big Data Technologies",
        "title": "Big Data Technologies",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "6d363b75c027a378",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 31",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS4225",
        "title": "Big Data Systems for Data Scie",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP4332",
        "display": "COMP4332 Big Data Mining and Management",
        "title": "Big Data Mining and Management",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "68f5e13966587c87",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 29",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS4234",
        "title": "Optimisation Algorithms",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP5712",
        "display": "COMP5712 Introduction to Combinatorial Optimization",
        "title": "Introduction to Combinatorial Optimization",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "e2fa0a497909cb4f",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 11",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS4236",
        "title": "Cryptography in Practice: Syst",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP3631",
        "display": "COMP3631 Cryptography",
        "title": "Cryptography",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "a20eb538bf8d54e4",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 32",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS4243",
        "title": "Computer Vision and Pattern Re",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP5421",
        "display": "COMP5421 COMPUTER VISION",
        "title": "COMPUTER VISION",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "f875a563b02195b6",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 6",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS4243",
        "title": "Computer Vision and Pattern Re",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP4471",
        "display": "COMP4471 Deep Learning in Computer Vision",
        "title": "Deep Learning in Computer Vision",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "af3b2ae628e7f1f2",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 16",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS4248",
        "title": "Introduction to Large Language",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP5221",
        "display": "COMP5221 Natural Language Processing",
        "title": "Natural Language Processing",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "8b677ce91d59cb88",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 3",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "CS4880",
        "title": "Digital Entrepreneurship",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP4911",
        "display": "COMP4911 IT Entrepreneurship",
        "title": "IT Entrepreneurship",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "be538b43c1f408f3",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 12",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "DAO2703",
        "title": "Operations and Technology Mana",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM2700",
        "display": "ISOM2700 OPERATIONS MANAGEMENT",
        "title": "OPERATIONS MANAGEMENT",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "afc0e599b33f8cf0",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 26",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "DOS3701",
        "title": "Supply Chain Management",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM4770",
        "display": "ISOM4770 SUPPLY CHAIN MANAGEMENT",
        "title": "SUPPLY CHAIN MANAGEMENT",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "9d146a19ab2cbb89",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 29",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "DOS3713",
        "title": "Project Management",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM4750",
        "display": "ISOM4750 BUSINESS PROJECT MANAGEMENT",
        "title": "BUSINESS PROJECT MANAGEMENT",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "6bd6d64cdc023de0",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 28",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "DOS3761X",
        "title": "Topics in Operations & Supply",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM3730",
        "display": "ISOM3730 QUALITY & PROCESS MANAGEMENT",
        "title": "QUALITY & PROCESS MANAGEMENT",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "3c07511344e7840d",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 15",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "DSA2102",
        "title": "Essential Data Analytics Tools",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "DASC3250",
        "display": "DASC3250 Numerical Methods for Data Analytics in Science",
        "title": "Numerical Methods for Data Analytics in Science",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "22f4129b76e148d9",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 16",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "DSA2102",
        "title": "Essential Data Analytics Tools",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH3312",
        "display": "MATH3312 Numerical Analysis",
        "title": "Numerical Analysis",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "ee0a8abde4df6d74",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 18",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "DSA3102",
        "title": "Essential Data Analytics Tools",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ELEC5470",
        "display": "ELEC5470 Convex Optimization",
        "title": "Convex Optimization",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "ef2997ae1bff8a26",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 19",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "DSA3102",
        "title": "Essential Data Analytics Tools",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH4335",
        "display": "MATH4335 Introduction to Optimization",
        "title": "Introduction to Optimization",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "6dbdf2064ea9dc33",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 22",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "EE2012",
        "title": "Analytical Methods in Electric",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH2421",
        "display": "MATH2421 Probability",
        "title": "Probability",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "ca58fb24898d067d",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 23",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "EE2012",
        "title": "Analytical Methods in Electric",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ELEC2600",
        "display": "ELEC2600 Probability and Random Processes in Engineering",
        "title": "Probability and Random Processes in Engineering",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "6729956edcc99fc1",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 24",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "EE2022",
        "title": "Electrical Energy Systems",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ELEC3450",
        "display": "ELEC3450 Introduction to Smart Electric Power Systems",
        "title": "Introduction to Smart Electric Power Systems",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "6a12c36716b6b141",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 29",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "EE2023",
        "title": "Signals and Systems",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ELEC2100",
        "display": "ELEC2100 Signals and Systems",
        "title": "Signals and Systems",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "9627ccd8f86891b5",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 26",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "EE2026",
        "title": "Digital Design",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ELEC3310",
        "display": "ELEC3310 Digital Fundamentals and System Design",
        "title": "Digital Fundamentals and System Design",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "60d272a7efedaaac",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 27",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "EE2027",
        "title": "Electronic Circuits",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ELEC2420",
        "display": "ELEC2420 Basic Electronics",
        "title": "Basic Electronics",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "6e2ddabbdaff9741",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 30",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "EE2028",
        "title": "Microcontroller Programming an",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ELEC3300",
        "display": "ELEC3300 Introduction to Embedded Systems",
        "title": "Introduction to Embedded Systems",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "f56ad8516e0aa46f",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 28",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "EE3131C",
        "title": "Communication Systems",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ELEC3100",
        "display": "ELEC3100 Signal Processing and Communications",
        "title": "Signal Processing and Communications",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "02c9b3550d1bc3bb",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 19",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "EE3305",
        "title": "Robotic System Design",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ELEC3210",
        "display": "ELEC3210 Machine Learning and Information Processing for Robotics",
        "title": "Machine Learning and Information Processing for Robotics",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "4cbdc5138c38ec22",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 20",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "EE3331C",
        "title": "Feedback Control Systems",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ELEC3200",
        "display": "ELEC3200 System Modeling, Analysis and Control",
        "title": "System Modeling, Analysis and Control",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "a9b881c386c14d48",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 15",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "EE3408C",
        "title": "Integrated Analog Design",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ELEC4410",
        "display": "ELEC4410 CMOS VLSI Design",
        "title": "CMOS VLSI Design",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "7ecab1136044d8e2",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 13",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "EE3801",
        "title": "Data Engineering Principles",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP4331",
        "display": "COMP4331 Data Mining",
        "title": "Data Mining",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "2d33856abdc1b63b",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 11",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "EE4204",
        "title": "Computer Networks",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ELEC3120",
        "display": "ELEC3120 Computer Communication Networks",
        "title": "Computer Communication Networks",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "68e847d769bb6f33",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 17",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "EE4204",
        "title": "Computer Networks",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP4621",
        "display": "COMP4621 Computer and Communication Networks",
        "title": "Computer and Communication Networks",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "162b6731d6ca20a6",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 8",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "EE4210",
        "title": "Network Protocols and Applicat",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ELEC3120",
        "display": "ELEC3120 Computer Communication Networks",
        "title": "Computer Communication Networks",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "057d61e6271a54ad",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 5",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "EE4211",
        "title": "Data Science for the Internet",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP4531",
        "display": "COMP4531 IoT and Smart Sensing",
        "title": "IoT and Smart Sensing",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "65244be678ea8791",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 5, table row 2",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "EE4212",
        "title": "Computer Vision",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ELEC4240",
        "display": "ELEC4240 Deep Learning in Computer Vision",
        "title": "Deep Learning in Computer Vision",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "6a4aba085f76680c",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 33",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "EE4435",
        "title": "Modern Transistors and Memory",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ELEC4510",
        "display": "ELEC4510 Semiconductor Materials and Devices",
        "title": "Semiconductor Materials and Devices",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "dfdc8f462fb4ece7",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 30",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "EE4436",
        "title": "Fabrication Process Technology",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ELEC4520",
        "display": "ELEC4520 Integrated Circuit Fabrication Technology",
        "title": "Integrated Circuit Fabrication Technology",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "29a3d3483b19b2d0",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 27",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "EE4438",
        "title": "Solar Cells and Modules",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ELEC4530",
        "display": "ELEC4530 Fundamentals of Photovoltaic and Renewable Energy",
        "title": "Fundamentals of Photovoltaic and Renewable Energy",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "7845b5652a345e30",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 24",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "EE4505",
        "title": "Power Semiconductor Devices &",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ELEC4430",
        "display": "ELEC4430 Integrated Power Electronics",
        "title": "Integrated Power Electronics",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "1c1db3189712ce1f",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 21",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "EE4704",
        "title": "Image Processing and Analysis",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP4471",
        "display": "COMP4471 Deep Learning in Computer Vision",
        "title": "Deep Learning in Computer Vision",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "b147ff4dc9274153",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 29",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "ESE3401",
        "title": "Sustainable Urban Water Techno",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CIVL3420",
        "display": "CIVL3420 Water and Wastewater engineering",
        "title": "Water and Wastewater engineering",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "2cd8d0686fd6e033",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 20",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "ESE4408",
        "title": "Environmental Impact Assessmen",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CIVL4430",
        "display": "CIVL4430 Environmental Impact Assessment",
        "title": "Environmental Impact Assessment",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "b62f34e051ff3672",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 25",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "EX3885",
        "title": "Exchange UEM",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ENVR 2002C",
        "display": "ENVR 2002C Introduction to Environmental Risk Analysis",
        "title": "Introduction to Environmental Risk Analysis",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "aea9b35918751022",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 19",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "FIN3702",
        "title": "Investment Analysis and Portfo",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "FINA3104",
        "display": "FINA3104 INVESTMENT ANALYSIS AND PORTFOLIO MANAGEMENT",
        "title": "INVESTMENT ANALYSIS AND PORTFOLIO MANAGEMENT",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "ae36e4f63b4b72b6",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 20",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "FIN3703",
        "title": "Financial Markets",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "FINA3304",
        "display": "FINA3304 FINANCIAL MARKETS",
        "title": "FINANCIAL MARKETS",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "4f6ade9cb2e76f50",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 21",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "FIN3712",
        "title": "Options and Futures",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "FINA3203",
        "display": "FINA3203 DERIVATIVE SECURITIES",
        "title": "DERIVATIVE SECURITIES",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "6603895b8dc944ec",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 22",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "FIN3712",
        "title": "Options and Futures",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "FINA3204",
        "display": "FINA3204 DERIVATIVE SECURITIES",
        "title": "DERIVATIVE SECURITIES",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "a8bc1df06caa38a4",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 23",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "FIN3713",
        "title": "Bank Management",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "FINA3504",
        "display": "FINA3504 MANAGEMENT OF FINANCIAL INSTITUTIONS",
        "title": "MANAGEMENT OF FINANCIAL INSTITUTIONS",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "87801e398dccc61a",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 24",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "FIN3713",
        "title": "Bank Management",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "FINA4503",
        "display": "FINA4503 BANKING AND FINANCIAL INTERMEDIATION",
        "title": "BANKING AND FINANCIAL INTERMEDIATION",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "a36ddd4cacffb69a",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 11",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "FIN4717",
        "title": "Entrepreneurial Finance",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "FINA4603",
        "display": "FINA4603 VENTURE CAPITAL FINANCING",
        "title": "VENTURE CAPITAL FINANCING",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "6171b6f7534678b7",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 24",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "GEC1010",
        "title": "Clean Energy and Storage",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "PHYS1003",
        "display": "PHYS1003 Energy and Related Environmental Issues",
        "title": "Energy and Related Environmental Issues",
        "units": "6.00"
      }
    ]
  },
  {
    "id": "5cb8dbbd060f9b46",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 23",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "GEC1040",
        "title": "A Culture of Sustainability",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "SUST1010",
        "display": "SUST1010 Introduction to Sustainability",
        "title": "Introduction to Sustainability",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "0d69ab8caa3f220c",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 25",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "GEH1031",
        "title": "Understanding the Universe",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "PHYS1002",
        "display": "PHYS1002 Introduction to Astrophysics and Astronomy",
        "title": "Introduction to Astrophysics and Astronomy",
        "units": "6.00"
      }
    ]
  },
  {
    "id": "3e04f180ed5a31cc",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 26",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "GEH1031",
        "title": "Understanding the Universe",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "PHYS1006",
        "display": "PHYS1006 Astronomy for Beginners",
        "title": "Astronomy for Beginners",
        "units": "6.00"
      }
    ]
  },
  {
    "id": "76383ff130515b31",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 26",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IE3101",
        "title": "Statistics For Engineering App",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "IEDA 2540",
        "display": "IEDA 2540 Statistics for engineers",
        "title": "Statistics for engineers",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "233de0beac2ab09a",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 27",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IE3101",
        "title": "Statistics For Engineering App",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH 4424",
        "display": "MATH 4424 Multivariate statistical analysis",
        "title": "Multivariate statistical analysis",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "b493e7942c0f5dbf",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 2",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IE3101",
        "title": "Statistics For Engineering App",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "IEDA 4200",
        "display": "IEDA 4200 Design of logistics and manufacturing",
        "title": "Design of logistics and manufacturing",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "e19809a64b2f0f9c",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 24",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IE3110R",
        "title": "Simulation",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "IEDA4130",
        "display": "IEDA4130 System Simulation",
        "title": "System Simulation",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "26b77ac4c0330806",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 23",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IE4114",
        "title": "Exchange Elective",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "IELM3901",
        "display": "IELM3901 Transportation Systems",
        "title": "Transportation Systems",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "abba5fd42a5a47e6",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 29",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IE4211",
        "title": "Modelling & Analytics",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "IEDA3010",
        "display": "IEDA3010 Prescriptive analytics",
        "title": "Prescriptive analytics",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "6abbc86000784ea7",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 32",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IE4211",
        "title": "Modelling & Analytics",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "IEDA3560",
        "display": "IEDA3560 Predictive analytics",
        "title": "Predictive analytics",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "a834589de19b339c",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 33",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IE4211",
        "title": "Modelling & Analytics",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "IEDA 4000B",
        "display": "IEDA 4000B Decision making with machine learning",
        "title": "Decision making with machine learning",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "2ddae84cf133c203",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 34",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IE4211",
        "title": "Modelling & Analytics",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP 4211",
        "display": "COMP 4211 Machine Learning",
        "title": "Machine Learning",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "7ca6a9ee10649ecd",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 30",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IE4213",
        "title": "Learning from Data",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "IM5213701",
        "display": "IM5213701 Data Science",
        "title": "Data Science",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "cb30c30710adcb63",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 1",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IE4213",
        "title": "Learning from Data",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "IEDA 3560",
        "display": "IEDA 3560 Predictive analytics",
        "title": "Predictive analytics",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "6deddff2db87a680",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 3",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IE4213",
        "title": "Learning from Data",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "DASC3230",
        "display": "DASC3230 Statistical Modelling and Machine Learning",
        "title": "Statistical Modelling and Machine Learning",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "479c349fb3fa8582",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 4",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IE4213",
        "title": "Learning from Data",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH4432",
        "display": "MATH4432 Statistical Machine Learning",
        "title": "Statistical Machine Learning",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "97c08b5d01ed2531",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 5",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IE4213",
        "title": "Learning from Data",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP 4211",
        "display": "COMP 4211 Machine Learning",
        "title": "Machine Learning",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "99f5bc34c919138a",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 28",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IE4214",
        "title": "Revenue Management and Pricing",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "IEDA 4420",
        "display": "IEDA 4420 Dynamic Pricing and Revenue Optimisation",
        "title": "Dynamic Pricing and Revenue Optimisation",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "01f09be20140ab76",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 6, table row 31",
    "approvalStatus": "approved",
    "faculty": "College of Design and Eng",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IE4214",
        "title": "Revenue Management and Pricing",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "IEDA4420",
        "display": "IEDA4420 Dynamic pricing and Revenue",
        "title": "Dynamic pricing and Revenue",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "229c04922c3266df",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 18",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IS1108",
        "title": "Digital and AI Ethics",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP1944",
        "display": "COMP1944 Artificial Intelligence Ethics",
        "title": "Artificial Intelligence Ethics",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "ea8d719605c2db4e",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 19",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IS3103",
        "title": "Digital Transformation and Lea",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MGMT3120",
        "display": "MGMT3120 Managerial Leadership",
        "title": "Managerial Leadership",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "9e8def7f5fa748d1",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 16",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IS3107",
        "title": "Data Engineering",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP4331",
        "display": "COMP4331 Data Mining",
        "title": "Data Mining",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "7882500e226e240d",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 4",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IS3221",
        "title": "ERP Systems with Analytics Sol",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM4740",
        "display": "ISOM4740 Enterprise Resource Management",
        "title": "Enterprise Resource Management",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "f710642388745528",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 17",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IS3240",
        "title": "Digital Platform Strategy and",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "IEDA3302",
        "display": "IEDA3302 E-Commerce Technology and Applications",
        "title": "E-Commerce Technology and Applications",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "1dc104671bd38780",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 15",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IS3240",
        "title": "Digital Platform Strategy and",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM2310",
        "display": "ISOM2310 Fundamentals of E-Commerce: Business, Technology, and the Society",
        "title": "Fundamentals of E-Commerce: Business, Technology, and the Society",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "a48827783cdbe2f5",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 27",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IS4100",
        "title": "IT Project Management",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM3010",
        "display": "ISOM3010 Information Systems Project Management",
        "title": "Information Systems Project Management",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "0dbf1d7990069bb7",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 12",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IS4100",
        "title": "IT Project Management",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM4750",
        "display": "ISOM4750 Business Project Management",
        "title": "Business Project Management",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "6634577ca0f2fa70",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 24",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IS4226",
        "title": "Systematic Trading Strategies",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "IDEA3180",
        "display": "IDEA3180 Data-Driven Portfolio Optimization",
        "title": "Data-Driven Portfolio Optimization",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "f740bc71df5d77cc",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 33",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IS4226",
        "title": "Systematic Trading Strategies",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "FINA4103",
        "display": "FINA4103 Financial Markets Trading and Structure",
        "title": "Financial Markets Trading and Structure",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "2c3aa1e1b468d928",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 17",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IS4226",
        "title": "Systematic Trading Strategies",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "IEDA4331",
        "display": "IEDA4331 Quantitative Methods in Financial Engineering",
        "title": "Quantitative Methods in Financial Engineering",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "c81b2987e19bb18c",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 14",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IS4228",
        "title": "Information Technologies in Fi",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM3350",
        "display": "ISOM3350 FinTech and Cryptoventures",
        "title": "FinTech and Cryptoventures",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "8728383411aa9855",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 2",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IS4228",
        "title": "Information Technologies in Fi",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM4840",
        "display": "ISOM4840 Financial Service Operations Management",
        "title": "Financial Service Operations Management",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "36b7fba13a1987df",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 9",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IS4234",
        "title": "Governance, Regulation, and Co",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM4100",
        "display": "ISOM4100 Information Systems Auditing and Security",
        "title": "Information Systems Auditing and Security",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "2e298d8e67254058",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 34",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IS4236",
        "title": "Cloud Services and Infrastruct",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP4651",
        "display": "COMP4651 Cloud Computing and Big Data Systems",
        "title": "Cloud Computing and Big Data Systems",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "32e746162dbb58e4",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 3",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IS4240",
        "title": "Business Intelligence Systems",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM3360",
        "display": "ISOM3360 Data Mining for Business Analytics",
        "title": "Data Mining for Business Analytics",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "c12389a4f2c15148",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 5",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IS4241",
        "title": "Social Media Network Analysis",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "SOSC3720",
        "display": "SOSC3720 Introduction to Social Network Analysis\"",
        "title": "Introduction to Social Network Analysis\"",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "6158cf83123142de",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 28",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IS4241",
        "title": "Social Media Network Analysis",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP4641",
        "display": "COMP4641 Social Information Network Analysis and Engineering",
        "title": "Social Information Network Analysis and Engineering",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "ec84c72b9ddf4576",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 4, table row 13",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IS4246",
        "title": "Smart Systems and AI Governanc",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP2211",
        "display": "COMP2211 Exploring Artificial Intelligence",
        "title": "Exploring Artificial Intelligence",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "f40bb471da56fb4c",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 7",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IS4302",
        "title": "Blockchain and Distributed Led",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP4541",
        "display": "COMP4541 Blockchain, Cryptocurrencies and Smart Contracts",
        "title": "Blockchain, Cryptocurrencies and Smart Contracts",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "93f4fa63b8ef04a1",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 21",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IS4302",
        "title": "Blockchain and Distributed Led",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM3100H",
        "display": "ISOM3100H Blockchain Programming in Business Applications",
        "title": "Blockchain Programming in Business Applications",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "b127ce9d7f9ab96d",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 22",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IS4302",
        "title": "Blockchain and Distributed Led",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP4901W",
        "display": "COMP4901W Introduction to Blockchain, Cryptocurrencies and Smart Contracts",
        "title": "Introduction to Blockchain, Cryptocurrencies and Smart Contracts",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "3cd77e37205eea9e",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 23",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IS4302",
        "title": "Blockchain and Distributed Led",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM3350",
        "display": "ISOM3350 FinTech and Cryptoventures",
        "title": "FinTech and Cryptoventures",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "8e29191a6a518479",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 3, table row 14",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IT1244",
        "title": "Artificial Intelligence: Techn",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP2211",
        "display": "COMP2211 Exploring Artificial Intelligence",
        "title": "Exploring Artificial Intelligence",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "2ab4c8d2718caeb5",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 19",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IT2002",
        "title": "Database Technology and Manage",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "IEDA3300",
        "display": "IEDA3300 Industrial Data Systems",
        "title": "Industrial Data Systems",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "7eeb356480d74ffd",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 33",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IT2002",
        "title": "Database Technology and Manage",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP3311",
        "display": "COMP3311 Database Management Systems",
        "title": "Database Management Systems",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "52a9d482d0d627e6",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 20",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IT3010",
        "title": "Data Management for Business A",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "DASC4020",
        "display": "DASC4020 Structured Query Language for Data Analytics",
        "title": "Structured Query Language for Data Analytics",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "66ceb1b39426419b",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 30",
    "approvalStatus": "approved",
    "faculty": "School of Computing",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "IT3011",
        "title": "Introduction to Machine Learni",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "COMP4211",
        "display": "COMP4211 Machine Learning",
        "title": "Machine Learning",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "1040c030cc8c9d36",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 9, table row 1",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "LSM1301",
        "title": "General Biology",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "LIFS1010",
        "display": "LIFS1010 Appreciation of Biological Sciences",
        "title": "Appreciation of Biological Sciences",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "f87bdfed8c5c2dae",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 9, table row 2",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "LSM1301",
        "title": "General Biology",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "LIFS1901",
        "display": "LIFS1901 General Biology I",
        "title": "General Biology I",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "d9d096fdf11ed672",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 9, table row 5",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "LSM1991",
        "title": "Exchange Enrichment Course",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "LIFS1020",
        "display": "LIFS1020 Biology of Human Health",
        "title": "Biology of Human Health",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "852641502ab0d8da",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 9, table row 6",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "LSM2251",
        "title": "Ecology and Environment",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "LIFS3160",
        "display": "LIFS3160 Ecology",
        "title": "Ecology",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "e1852c0e9b39634c",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 9, table row 7",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "LSM2251",
        "title": "Ecology and Environment",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "LIFS1030",
        "display": "LIFS1030 Environmental Science",
        "title": "Environmental Science",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "fc114dc2de1d8b70",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 9, table row 15",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "LSM2252",
        "title": "Biodiversity",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "LIFS2060",
        "display": "LIFS2060 Biodiversity",
        "title": "Biodiversity",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "b74687b7b938b03a",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 6",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "LSM2254",
        "title": "Fundamentals of Plant Biology",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "LIFS2080",
        "display": "LIFS2080 Plant Biology",
        "title": "Plant Biology",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "78aec986a8d8470e",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 20",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "LSM3211",
        "title": "Fundamental Pharmacology",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "LIFS4380",
        "display": "LIFS4380 Pharmacology and Toxicology",
        "title": "Pharmacology and Toxicology",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "346f85285b8b3830",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 28",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "LSM3215",
        "title": "Neuronal Signaling and Memory",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "LIFS3240",
        "display": "LIFS3240 Introduction to Neurobiology",
        "title": "Introduction to Neurobiology",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "befba66d68af069d",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 3",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "LSM3223",
        "title": "Immunology",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "LIFS4060",
        "display": "LIFS4060 Immunobiology",
        "title": "Immunobiology",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "24c20a5ebb7fd406",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 7",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "LSM3231",
        "title": "Protein Structure and Function",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "LIFS4540",
        "display": "LIFS4540 Structure and Function of Proteins",
        "title": "Structure and Function of Proteins",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "ef27a0055f0e2ae3",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 8",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "LSM3232",
        "title": "Microbiology",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "LIFS3060",
        "display": "LIFS3060 Microbiology",
        "title": "Microbiology",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "76983c3037f0ef5f",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 10",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "LSM3233",
        "title": "Developmental Biology",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "LIFS4090",
        "display": "LIFS4090 Developmental Biology",
        "title": "Developmental Biology",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "80f1628986ad2da0",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 20",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "LSM3243",
        "title": "Molecular Biophysics",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "LIFS3070",
        "display": "LIFS3070 Biophysics and Physical Biochemistry",
        "title": "Biophysics and Physical Biochemistry",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "ffad0114861fd3f8",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 10",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "LSM3991",
        "title": "Exchange Enrichment Course",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "LIFS4150",
        "display": "LIFS4150 Plant Biotechnology",
        "title": "Plant Biotechnology",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "a62cb72a1a2a9dba",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 11",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "LSM3991",
        "title": "Exchange Enrichment Course",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "LIFS4200",
        "display": "LIFS4200 Concepts and Issues in Contemporary Biotechnology",
        "title": "Concepts and Issues in Contemporary Biotechnology",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "d889d9b1d7be88a8",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 7",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "LSM3991",
        "title": "Exchange Enrichment Course",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "LIFS4550",
        "display": "LIFS4550 Biochemistry of Nutrition",
        "title": "Biochemistry of Nutrition",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "3925aac2135880c8",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 8",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "LSM3991",
        "title": "Exchange Enrichment Course",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "LIFS4760",
        "display": "LIFS4760 Biochemistry of Diseases",
        "title": "Biochemistry of Diseases",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "51ea415bb67ef3d8",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 9",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "LSM3991",
        "title": "Exchange Enrichment Course",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ENVS3005",
        "display": "ENVS3005 Environmental Microbiology",
        "title": "Environmental Microbiology",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "3147c2ee8e7f7b05",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 12",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "LSM4243",
        "title": "Tumour Biology",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "LIFS4140",
        "display": "LIFS4140 Cancer Biology",
        "title": "Cancer Biology",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "b9da91bbb9f67c5e",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 21",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MA2001",
        "title": "Linear Algebra I",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH2111",
        "display": "MATH2111 Matrix Algebra and Applications",
        "title": "Matrix Algebra and Applications",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "87392177e017cfc1",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 22",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MA2101",
        "title": "Linear Algebra II",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH2121",
        "display": "MATH2121 Linear Algebra",
        "title": "Linear Algebra",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "564ebeacca7e15a1",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 4",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MA2104",
        "title": "Multivariable Calculus",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH2011",
        "display": "MATH2011 Introduction To Multivariable Calculus",
        "title": "Introduction To Multivariable Calculus",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "c7dbd10458a49dd5",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 5",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MA2104",
        "title": "Multivariable Calculus",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH2023",
        "display": "MATH2023 Multivariable Calculus",
        "title": "Multivariable Calculus",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "d87d7d7e8fa2d4bb",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 6",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MA2108",
        "title": "Mathematical Analysis I",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH2033",
        "display": "MATH2033 Mathematical Analysis",
        "title": "Mathematical Analysis",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "6bc41ddeae219a2d",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 9",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MA2213",
        "title": "Numerical Analysis I",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH3312",
        "display": "MATH3312 Numerical Analysis",
        "title": "Numerical Analysis",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "87aedbd2770c30db",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 11",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MA3201",
        "title": "Algebra II",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH3131",
        "display": "MATH3131 Honors in Linear and Abstract Algebra II",
        "title": "Honors in Linear and Abstract Algebra II",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "0643bc2dc0aef6c4",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 12",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MA3220",
        "title": "Ordinary Differential Equation",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH2352",
        "display": "MATH2352 Differential Equations",
        "title": "Differential Equations",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "a1fe0f004de1a5b5",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 13",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MA3220",
        "title": "Ordinary Differential Equation",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH2351",
        "display": "MATH2351 Introduction to Differential Equations",
        "title": "Introduction to Differential Equations",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "a1ab8801f2f459f5",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 14",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MA3220",
        "title": "Ordinary Differential Equation",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH4051",
        "display": "MATH4051 Theory of Ordinary Differential Equations",
        "title": "Theory of Ordinary Differential Equations",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "7d944aefe394f61d",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 17",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MA3236",
        "title": "Non-Linear Programming",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH4335",
        "display": "MATH4335 Introduction to Optimization",
        "title": "Introduction to Optimization",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "b016696f8a01af9a",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 21",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MA4211",
        "title": "Functional Analysis",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH4063",
        "display": "MATH4063 Functional Analysis",
        "title": "Functional Analysis",
        "units": "2.00"
      }
    ]
  },
  {
    "id": "3c1ecd104196c5f1",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 22",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MA4221",
        "title": "Partial Differential Equations",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH4052",
        "display": "MATH4052 Partial Differential Equations",
        "title": "Partial Differential Equations",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "5f8dce96e4505493",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 23",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MA4230",
        "title": "Matrix Computation",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH3322",
        "display": "MATH3322 Matrix Computation",
        "title": "Matrix Computation",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "9757d34a55f7d00d",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 27",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MA4264",
        "title": "Game Theory",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH4321",
        "display": "MATH4321 Game Theory",
        "title": "Game Theory",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "ca25095ab96e74fa",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 28",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MA4264",
        "title": "Game Theory",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ECON4124",
        "display": "ECON4124 Applied Game Theory",
        "title": "Applied Game Theory",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "5fd85528fd9fe9bb",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 29",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MA4266",
        "title": "Introduction to Algebraic Topo",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH4225",
        "display": "MATH4225 Topology",
        "title": "Topology",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "daa1c02672b4443f",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 30",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MA4268",
        "title": "Mathematics for Visual Data Pr",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH4336",
        "display": "MATH4336 Introduction to Mathematics of Image Processing",
        "title": "Introduction to Mathematics of Image Processing",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "4d07bca77352fc92",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 31",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MA4991",
        "title": "Exchange Enrichment Course",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH3332",
        "display": "MATH3332 Data Analytic Tools",
        "title": "Data Analytic Tools",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "99d13e201a44699c",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 32",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MA4991",
        "title": "Exchange Enrichment Course",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM3360",
        "display": "ISOM3360 Data Mining for Business Analytics",
        "title": "Data Mining for Business Analytics",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "e2444be6fe123f2e",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 33",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MA4991",
        "title": "Exchange Enrichment Course",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH4514",
        "display": "MATH4514 Financial Economics in Actuarial Science",
        "title": "Financial Economics in Actuarial Science",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "eca5695d8e576263",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 34",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MA4991",
        "title": "Exchange Enrichment Course",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH4513",
        "display": "MATH4513 Life Contingencies Models and Insurance Risk 3",
        "title": "Life Contingencies Models and Insurance Risk 3",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "0e83501940715547",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 25",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MKT3702",
        "title": "Consumer Behaviour",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MARK3420",
        "display": "MARK3420 CONSUMER BEHAVIOR",
        "title": "CONSUMER BEHAVIOR",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "978ab669665ba699",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 9",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MKT3711",
        "title": "Services Marketing",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MARK3470",
        "display": "MARK3470 SERVICES MARKETING",
        "title": "SERVICES MARKETING",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "759eae58f02d1811",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 1",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MKT3714",
        "title": "Digital Marketing",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MARK3610",
        "display": "MARK3610 DIGITAL MARKETING",
        "title": "DIGITAL MARKETING",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "d7929d77ded41e1c",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 3",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MKT3717",
        "title": "Product & Brand Management",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MARK4450",
        "display": "MARK4450 BRAND MANAGEMENT",
        "title": "BRAND MANAGEMENT",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "3ad465180de275eb",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 6",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MKT3718",
        "title": "Advertising & Promotion Manage",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MARK3410",
        "display": "MARK3410 PROMOTION AND ADVERTISING MANAGEMENT",
        "title": "PROMOTION AND ADVERTISING MANAGEMENT",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "0dea72f527db4be7",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 8",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MKT3722",
        "title": "Research for Marketing Insight",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MARK3220",
        "display": "MARK3220 MARKETING RESEARCH",
        "title": "MARKETING RESEARCH",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "4bc1cff1a78208a3",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 4",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MKT3761X",
        "title": "Topics in Marketing",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MARK1220",
        "display": "MARK1220 MARKETING AND SOCIETY",
        "title": "MARKETING AND SOCIETY",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "c825d56b40811739",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 2, table row 2",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MKT3761Y",
        "title": "Topics in Marketing",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MARK1230",
        "display": "MARK1230 CONSUMERISM & HAPPINESS",
        "title": "CONSUMERISM & HAPPINESS",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "61121f3096d21020",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 27",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MKT3761Z",
        "title": "Topics in Marketing",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MARK4210",
        "display": "MARK4210 STRATEGIC MARKETING",
        "title": "STRATEGIC MARKETING",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "0002fd85dec542e3",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 7",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MKT4811",
        "title": "Pricing Strategy",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MARK3480",
        "display": "MARK3480 PRICING STRATEGY",
        "title": "PRICING STRATEGY",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "e689acceadc6f2e5",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 13",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MNO1706",
        "title": "Organisational Behaviour",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MGMT1110",
        "display": "MGMT1110 INTRODUCTION TO MANAGEMENT",
        "title": "INTRODUCTION TO MANAGEMENT",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "8b93149b26c6aa97",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 14",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MNO1706",
        "title": "Organisational Behaviour",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MGMT2110",
        "display": "MGMT2110 ORGANIZATIONAL BEHAVIOUR",
        "title": "ORGANIZATIONAL BEHAVIOUR",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "ab3b00b140a5e3e8",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 15",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MNO1706X",
        "title": "Organisational Behaviour",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MGMT1110",
        "display": "MGMT1110 INTRODUCTION TO MANAGEMENT",
        "title": "INTRODUCTION TO MANAGEMENT",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "961fbbe3b13b9f7b",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 16",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MNO1706X",
        "title": "Organisational Behaviour",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MGMT2110",
        "display": "MGMT2110 ORGANIZATIONAL BEHAVIOUR",
        "title": "ORGANIZATIONAL BEHAVIOUR",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "81b71974fad4a18e",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 10",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MNO3701",
        "title": "Human Capital Management",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MGMT3110",
        "display": "MGMT3110 HUMAN RESOURCES MANAGEMENT",
        "title": "HUMAN RESOURCES MANAGEMENT",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "5562112a2bdea143",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 1, table row 18",
    "approvalStatus": "approved",
    "faculty": "NUS Business School",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "MNO3702",
        "title": "Negotiation and Conflict Manag",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MGMT3140",
        "display": "MGMT3140 NEGOTIATION",
        "title": "NEGOTIATION",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "b72b918f6441beb4",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 9, table row 3",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "PC1431",
        "title": "Physics IE",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "PHYS1112",
        "display": "PHYS1112 General Physics I with Calculus",
        "title": "General Physics I with Calculus",
        "units": "6.00"
      }
    ]
  },
  {
    "id": "cde94702ba32986a",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 9, table row 4",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "PC2020",
        "title": "Electromagnetics for Electrica",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ELEC-3600",
        "display": "ELEC-3600 Electromagnetics: From Wireless to Photonic Applications",
        "title": "Electromagnetics: From Wireless to Photonic Applications",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "6769f95ace72a240",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 9, table row 8",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "PC4253",
        "title": "Thin Film Technology",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "NANO5600",
        "display": "NANO5600 Nanoscale Thin Films and Nano-structured Materials",
        "title": "Nanoscale Thin Films and Nano-structured Materials",
        "units": "6.00"
      }
    ]
  },
  {
    "id": "7d64fd47323bb6ef",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 9, table row 9",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "PC4253",
        "title": "Thin Film Technology",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ELEC4520",
        "display": "ELEC4520 Integrated Circuit Fabrication Technology",
        "title": "Integrated Circuit Fabrication Technology",
        "units": "6.00"
      }
    ]
  },
  {
    "id": "d098e0696ed0e607",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 9, table row 10",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "PR1991",
        "title": "Exchange Enrichment Level 1000",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "CHEM1002",
        "display": "CHEM1002 Introduction to Chemistry of Cosmetics",
        "title": "Introduction to Chemistry of Cosmetics",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "80c2bf73e6b8609f",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 9, table row 11",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "QF1100",
        "title": "Introduction to Quantitative F",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH2511",
        "display": "MATH2511 Fundamentals of Actuarial Mathematics",
        "title": "Fundamentals of Actuarial Mathematics",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "33be676dc7832326",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 9, table row 12",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "QF2104",
        "title": "Fundamentals of Quantitative F",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH4514",
        "display": "MATH4514 Financial Economics in Actuarial Science",
        "title": "Financial Economics in Actuarial Science",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "24c7382ec939ae57",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 9, table row 13",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "QF2104",
        "title": "Fundamentals of Quantitative F",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH2511",
        "display": "MATH2511 Fundamentals of Actuarial Mathematics",
        "title": "Fundamentals of Actuarial Mathematics",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "3f7eb039b5e2542e",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 9, table row 14",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "QF2104",
        "title": "Fundamentals of Quantitative F",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "FINA3103",
        "display": "FINA3103 Intermediate Investments",
        "title": "Intermediate Investments",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "ee18c74d72ff4457",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 13",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "QF3101",
        "title": "Investment Instruments and Ris",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "FINA3203",
        "display": "FINA3203 Derivative Securities",
        "title": "Derivative Securities",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "08951bb1451402b9",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 14",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "QF3101",
        "title": "Investment Instruments and Ris",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH4514",
        "display": "MATH4514 Financial Economics in Actuarial Science",
        "title": "Financial Economics in Actuarial Science",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "9fec318040a96b3a",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 15",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "QF3101",
        "title": "Investment Instruments and Ris",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH4511",
        "display": "MATH4511 Quantitative Methods for Fixed Income Derivatives",
        "title": "Quantitative Methods for Fixed Income Derivatives",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "f377f56bbeec3e63",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 16",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "ST1131",
        "title": "Introduction to Statistics and",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH2411",
        "display": "MATH2411 Applied Statistics",
        "title": "Applied Statistics",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "c696d2bccc4f498d",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 17",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "ST2132",
        "title": "Mathematical Statistics",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH3423",
        "display": "MATH3423 Statistical Inference 3",
        "title": "Statistical Inference 3",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "a8c228a468d92ca1",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 18",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "ST2334",
        "title": "Probability and Statistics",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ELEC2600",
        "display": "ELEC2600 Probability and Random Processes in Engineering",
        "title": "Probability and Random Processes in Engineering",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "1bcca3db7b93ac16",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 19",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "ST3131",
        "title": "Regression Analysis",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH3424",
        "display": "MATH3424 Regression Analysis",
        "title": "Regression Analysis",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "408d5459bca53235",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 23",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "ST3234",
        "title": "Actuarial Statistics",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH4513",
        "display": "MATH4513 Life Contingencies Models and Insurance Risk",
        "title": "Life Contingencies Models and Insurance Risk",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "e1e1aba420459f07",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 24",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "ST3236",
        "title": "Stochastic Processes I",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH3425",
        "display": "MATH3425 Stochastic Modeling",
        "title": "Stochastic Modeling",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "c31feefb87d2f306",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 25",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "ST3239",
        "title": "Survey Methodology",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH3426",
        "display": "MATH3426 sampling",
        "title": "sampling",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "60a3c18c7ea18998",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 26",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "ST3246",
        "title": "Statistical Models for Actuari",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH4427",
        "display": "MATH4427 Loss Models and their Applications",
        "title": "Loss Models and their Applications",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "6a47507501609f7c",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 27",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "ST3247",
        "title": "Simulation",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM4720",
        "display": "ISOM4720 Simulation in Business and Management",
        "title": "Simulation in Business and Management",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "81532ab172e1f2ad",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 29",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "ST3991",
        "title": "Exchange Enrichment Course",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM3360",
        "display": "ISOM3360 Data Mining for Business Analytics",
        "title": "Data Mining for Business Analytics",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "591fbc7d3fab8d7b",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 30",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "ST4232",
        "title": "Nonparametric Statistics",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH4423",
        "display": "MATH4423 Nonparametric Statistics",
        "title": "Nonparametric Statistics",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "70e467da6e2c4757",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 31",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "ST4245",
        "title": "Statistical Methods for Financ",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH4512",
        "display": "MATH4512 Fundamentals of Mathematical Finance",
        "title": "Fundamentals of Mathematical Finance",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "b9ac73c812c3ca25",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 32",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "ST4245",
        "title": "Statistical Methods for Financ",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM4520",
        "display": "ISOM4520 Statistics for Financial Risk Management",
        "title": "Statistics for Financial Risk Management",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "993da569b731d04b",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 33",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "ST4250",
        "title": "Multivariate Statistical Analy",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH4424",
        "display": "MATH4424 Multivariate Analysis",
        "title": "Multivariate Analysis",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "a8a1194048ea3be5",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 7, table row 34",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "ST4252",
        "title": "Applied Survival Analysis",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH4426",
        "display": "MATH4426 Survival Analysis",
        "title": "Survival Analysis",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "7540c8a3da8698ad",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 1",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "ST4253",
        "title": "Applied Time Series Analysis",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "MATH4425",
        "display": "MATH4425 Introductory Time Series",
        "title": "Introductory Time Series",
        "units": "3.00"
      }
    ]
  },
  {
    "id": "2d9f5667c743e4c4",
    "sourceId": "hkust-edurec-2026-08-17",
    "sourceLabel": "HKUST.pdf",
    "sourceDate": "2026-08-17",
    "sourceLocator": "PDF page 8, table row 2",
    "approvalStatus": "approved",
    "faculty": "Faculty of Science",
    "partnerUniversity": "Hong Kong University of Science and Technology",
    "partnerUniversityKey": "hong kong university of science and technology",
    "nusCourses": [
      {
        "code": "ST4253",
        "title": "Applied Time Series Analysis",
        "units": "4.00"
      }
    ],
    "partnerCourses": [
      {
        "code": "ISOM4540",
        "display": "ISOM4540 Time Series Analysis and Forecasting",
        "title": "Time Series Analysis and Forecasting",
        "units": "4.00"
      }
    ]
  },
  {
    "id": "5db341d5ea6f3a34",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 118",
    "approvalStatus": "approved",
    "partnerUniversity": "IIT - Bombay",
    "partnerUniversityKey": "iit bombay",
    "nusCourses": [
      {
        "code": "BN5101",
        "title": "Engineering Principles in Medicine"
      }
    ],
    "partnerCourses": [
      {
        "display": "BM600 Introduction to Bioengineering",
        "code": "BM600",
        "title": "Introduction to Bioengineering"
      }
    ]
  },
  {
    "id": "9d24aa75f85ebeb5",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 119",
    "approvalStatus": "approved",
    "partnerUniversity": "Imperial College London",
    "partnerUniversityKey": "imperial college london",
    "nusCourses": [
      {
        "code": "BN3201",
        "title": "Introduction to Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE3-MBMX Biomechanics",
        "code": "BE3-MBMX",
        "title": "Biomechanics"
      }
    ]
  },
  {
    "id": "6941965daaf7fed2",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 120",
    "approvalStatus": "approved",
    "partnerUniversity": "Imperial College London",
    "partnerUniversityKey": "imperial college london",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "MSE 315 Biomaterials"
      }
    ]
  },
  {
    "id": "25a33b0ef206052a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 121",
    "approvalStatus": "approved",
    "partnerUniversity": "Imperial College London",
    "partnerUniversityKey": "imperial college london",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "EE3-21 Biomedical Electronics",
        "code": "EE3-21",
        "title": "Biomedical Electronics"
      }
    ]
  },
  {
    "id": "2255c3551e92494a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 122",
    "approvalStatus": "approved",
    "partnerUniversity": "Imperial College London",
    "partnerUniversityKey": "imperial college london",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "CE4-31 Transport Processes in Biological Systems",
        "code": "CE4-31",
        "title": "Transport Processes in Biological Systems"
      }
    ]
  },
  {
    "id": "2180975e79bd6944",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 136",
    "approvalStatus": "approved",
    "partnerUniversity": "Imperial College London",
    "partnerUniversityKey": "imperial college london",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE2-HHMT2-Heat and Mass Transfer II",
        "code": "BE2-HHMT2-Heat",
        "title": "and Mass Transfer II"
      }
    ]
  },
  {
    "id": "4b7c91758d7c203a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 132",
    "approvalStatus": "approved",
    "partnerUniversity": "Imperial College London",
    "partnerUniversityKey": "imperial college london",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE9-MHNCL Human Neuromechanical Control and Learning",
        "code": "BE9-MHNCL",
        "title": "Human Neuromechanical Control and Learning"
      }
    ]
  },
  {
    "id": "055ec575ca89e7cc",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 133",
    "approvalStatus": "approved",
    "partnerUniversity": "Imperial College London",
    "partnerUniversityKey": "imperial college london",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE9-MBIMG Biomedical Imaging",
        "code": "BE9-MBIMG",
        "title": "Biomedical Imaging"
      }
    ]
  },
  {
    "id": "369176c00b1728bc",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 134",
    "approvalStatus": "approved",
    "partnerUniversity": "Imperial College London",
    "partnerUniversityKey": "imperial college london",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE9-MAPMDA Advanced Physiological Monitoring and Data Analysis",
        "code": "BE9-MAPMDA",
        "title": "Advanced Physiological Monitoring and Data Analysis"
      }
    ]
  },
  {
    "id": "2e584d3e1cf6e6aa",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 135",
    "approvalStatus": "approved",
    "partnerUniversity": "Imperial College London",
    "partnerUniversityKey": "imperial college london",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE3-HPIM Physiological Imaging and Monitoring",
        "code": "BE3-HPIM",
        "title": "Physiological Imaging and Monitoring"
      }
    ]
  },
  {
    "id": "90541eea71dcb7c7",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 123",
    "approvalStatus": "approved",
    "partnerUniversity": "Imperial College London",
    "partnerUniversityKey": "imperial college london",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE9-MOBMX Orthopaedic Biomechanics",
        "code": "BE9-MOBMX",
        "title": "Orthopaedic Biomechanics"
      }
    ]
  },
  {
    "id": "5c518181679d18a9",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 131",
    "approvalStatus": "approved",
    "partnerUniversity": "Imperial College London",
    "partnerUniversityKey": "imperial college london",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE9-MCBMX Cellular Biomechanics",
        "code": "BE9-MCBMX",
        "title": "Cellular Biomechanics"
      }
    ]
  },
  {
    "id": "01a1db736a9ada51",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 124",
    "approvalStatus": "approved",
    "partnerUniversity": "Imperial College London",
    "partnerUniversityKey": "imperial college london",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE3-HPFM Physiological Fluid Mechanics",
        "code": "BE3-HPFM",
        "title": "Physiological Fluid Mechanics"
      }
    ]
  },
  {
    "id": "c853976fef73d5ad",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 125",
    "approvalStatus": "approved",
    "partnerUniversity": "Imperial College London",
    "partnerUniversityKey": "imperial college london",
    "nusCourses": [
      {
        "code": "BN4203",
        "title": "Rehabilitation Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE3-HHCARD Human Centred Design of Assistive and Rehabilitation Devices",
        "code": "BE3-HHCARD",
        "title": "Human Centred Design of Assistive and Rehabilitation Devices"
      }
    ]
  },
  {
    "id": "618a8764550a2106",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 126",
    "approvalStatus": "approved",
    "partnerUniversity": "Imperial College London",
    "partnerUniversityKey": "imperial college london",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MSE 418 Advanced Tissue Engineering"
      }
    ]
  },
  {
    "id": "f03a8d9846d22fa5",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 127",
    "approvalStatus": "approved",
    "partnerUniversity": "Imperial College London",
    "partnerUniversityKey": "imperial college london",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE3-HTERM \"Tissue Engineering and Regenerative Medicine",
        "code": "BE3-HTERM",
        "title": "\"Tissue Engineering and Regenerative Medicine"
      }
    ]
  },
  {
    "id": "03bcbf3c29ebe242",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 128",
    "approvalStatus": "approved",
    "partnerUniversity": "Imperial College London",
    "partnerUniversityKey": "imperial college london",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE4-MCNS Computational Neuroscience",
        "code": "BE4-MCNS",
        "title": "Computational Neuroscience"
      }
    ]
  },
  {
    "id": "b231d2c3ac3bd9a1",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 130",
    "approvalStatus": "approved",
    "partnerUniversity": "Imperial College London",
    "partnerUniversityKey": "imperial college london",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE9-MCBMX Cellular Biomechanics",
        "code": "BE9-MCBMX",
        "title": "Cellular Biomechanics"
      }
    ]
  },
  {
    "id": "41c58d44c150efb9",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 129",
    "approvalStatus": "approved",
    "partnerUniversity": "Imperial College London",
    "partnerUniversityKey": "imperial college london",
    "nusCourses": [
      {
        "code": "BN4404",
        "title": "Biomicroelectronimechanical Systems- BioMEMs"
      }
    ],
    "partnerCourses": [
      {
        "display": "EE4-55 MEMs and Nanotechnology",
        "code": "EE4-55",
        "title": "MEMs and Nanotechnology"
      }
    ]
  },
  {
    "id": "2472deb9b94287dc",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 137",
    "approvalStatus": "approved",
    "partnerUniversity": "Insa Lyon, France",
    "partnerUniversityKey": "insa lyon",
    "nusCourses": [
      {
        "code": "BN3402",
        "title": "Bio-Analytical Methods in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM-4-GERGN Gene expression and Regulatory Networks",
        "code": "BIM-4-GERGN",
        "title": "Gene expression and Regulatory Networks"
      }
    ]
  },
  {
    "id": "7c81ffcf1dbbce88",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 140",
    "approvalStatus": "approved",
    "partnerUniversity": "Insa Lyon, France",
    "partnerUniversityKey": "insa lyon",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BB-4-METFB Metabolic and Functional Biochemistry",
        "code": "BB-4-METFB",
        "title": "Metabolic and Functional Biochemistry"
      }
    ]
  },
  {
    "id": "eb5af51e14bb858a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 141",
    "approvalStatus": "approved",
    "partnerUniversity": "Insa Lyon, France",
    "partnerUniversityKey": "insa lyon",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BB-4-BIOCM Biotechnologies and Cell Imaging",
        "code": "BB-4-BIOCM",
        "title": "Biotechnologies and Cell Imaging"
      }
    ]
  },
  {
    "id": "82224e7132721360",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 142",
    "approvalStatus": "approved",
    "partnerUniversity": "Insa Lyon, France",
    "partnerUniversityKey": "insa lyon",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "GMD 5 BIOENG Bio-engineering"
      }
    ]
  },
  {
    "id": "3ba2feb1e5275726",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 287",
    "approvalStatus": "approved",
    "partnerUniversity": "National Institute of Applied Sciences of Lyon",
    "partnerUniversityKey": "insa lyon",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BB-4-BIOCM Biotechnologies and Cell Imaging",
        "code": "BB-4-BIOCM",
        "title": "Biotechnologies and Cell Imaging"
      }
    ]
  },
  {
    "id": "37188c4065cd8d33",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 139",
    "approvalStatus": "approved",
    "partnerUniversity": "Insa Lyon, France",
    "partnerUniversityKey": "insa lyon",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "GMD-4-INGSAN Engineering and Health",
        "code": "GMD-4-INGSAN",
        "title": "Engineering and Health"
      }
    ]
  },
  {
    "id": "efea07a57c698e39",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 283",
    "approvalStatus": "approved",
    "partnerUniversity": "National Institute of Applied Sciences of Lyon",
    "partnerUniversityKey": "insa lyon",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "GMD-4-INGSAN Engineering and Health",
        "code": "GMD-4-INGSAN",
        "title": "Engineering and Health"
      }
    ]
  },
  {
    "id": "ae5b50aab31ca4f5",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 284",
    "approvalStatus": "approved",
    "partnerUniversity": "National Institute of Applied Sciences of Lyon",
    "partnerUniversityKey": "insa lyon",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "4BIO-NEUPHT-2 Neurophysiology",
        "code": "4BIO-NEUPHT-2",
        "title": "Neurophysiology"
      }
    ]
  },
  {
    "id": "eb09c6c4fb0528f5",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 285",
    "approvalStatus": "approved",
    "partnerUniversity": "National Institute of Applied Sciences of Lyon",
    "partnerUniversityKey": "insa lyon",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "4BIO-EXPPHY-3 Experimental Physiology II and Pharmacodynamy",
        "code": "4BIO-EXPPHY-3",
        "title": "Experimental Physiology II and Pharmacodynamy"
      }
    ]
  },
  {
    "id": "cb72bdd256c4fef2",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 138",
    "approvalStatus": "approved",
    "partnerUniversity": "Insa Lyon, France",
    "partnerUniversityKey": "insa lyon",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM-3-CELCO Cellular communication and Immunology",
        "code": "BIM-3-CELCO",
        "title": "Cellular communication and Immunology"
      }
    ]
  },
  {
    "id": "2041b52e480002d1",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 286",
    "approvalStatus": "approved",
    "partnerUniversity": "National Institute of Applied Sciences of Lyon",
    "partnerUniversityKey": "insa lyon",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM-3-CELCO Cellular communication and Immunology",
        "code": "BIM-3-CELCO",
        "title": "Cellular communication and Immunology"
      }
    ]
  },
  {
    "id": "e6ab6c9b100696e8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 155",
    "approvalStatus": "approved",
    "partnerUniversity": "Johns Hopkins University",
    "partnerUniversityKey": "johns hopkins university",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "EN.510.316 Biomaterials I",
        "code": "EN.510.316",
        "title": "Biomaterials I"
      }
    ]
  },
  {
    "id": "5817fbdc36dc406e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 152",
    "approvalStatus": "approved",
    "partnerUniversity": "Johns Hopkins University",
    "partnerUniversityKey": "johns hopkins university",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "EN 540.202 Introduction to Chemical & Biological Process Analysis"
      }
    ]
  },
  {
    "id": "d7c6d0afd3cf9b91",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 153",
    "approvalStatus": "approved",
    "partnerUniversity": "Johns Hopkins University",
    "partnerUniversityKey": "johns hopkins university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topic In Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "EN. 580.485 Computational Medicine: Cardiology"
      }
    ]
  },
  {
    "id": "eb122de8aca71f7c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 145",
    "approvalStatus": "approved",
    "partnerUniversity": "Johns Hopkins University",
    "partnerUniversityKey": "johns hopkins university",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "EN530.426 Biofluid Mechanics",
        "code": "EN530.426",
        "title": "Biofluid Mechanics"
      }
    ]
  },
  {
    "id": "cb961b327d021c27",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 146",
    "approvalStatus": "approved",
    "partnerUniversity": "Johns Hopkins University",
    "partnerUniversityKey": "johns hopkins university",
    "nusCourses": [
      {
        "code": "BN4203",
        "title": "Rehabilitation Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "EN. 580.456 Introduction to Rehabilitation Engineering"
      }
    ]
  },
  {
    "id": "fc2d027233864d64",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 144",
    "approvalStatus": "approved",
    "partnerUniversity": "Johns Hopkins University",
    "partnerUniversityKey": "johns hopkins university",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "EN580.442 Tissue Engineering",
        "code": "EN580.442",
        "title": "Tissue Engineering"
      }
    ]
  },
  {
    "id": "ad5ba79e7ac3f5d8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 147",
    "approvalStatus": "approved",
    "partnerUniversity": "Johns Hopkins University",
    "partnerUniversityKey": "johns hopkins university",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "EN. 580.441 Cellular Engineering"
      }
    ]
  },
  {
    "id": "80ec05c920fa3c7a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 143",
    "approvalStatus": "approved",
    "partnerUniversity": "Johns Hopkins University",
    "partnerUniversityKey": "johns hopkins university",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "BIOPHOTONICS AND BIOIMAGING"
      }
    ],
    "partnerCourses": [
      {
        "display": "EN530.441 Introduction to Biophotonics",
        "code": "EN530.441",
        "title": "Introduction to Biophotonics"
      }
    ]
  },
  {
    "id": "c9ee81819a457907",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 148",
    "approvalStatus": "approved",
    "partnerUniversity": "Johns Hopkins University",
    "partnerUniversityKey": "johns hopkins university",
    "nusCourses": [
      {
        "code": "BN5201",
        "title": "Advanced Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "EN510.407 Biomaterials II: Host response and biomaterials applications",
        "code": "EN510.407",
        "title": "Biomaterials II: Host response and biomaterials applications"
      }
    ]
  },
  {
    "id": "606a64c8ed401a59",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 149",
    "approvalStatus": "approved",
    "partnerUniversity": "Johns Hopkins University",
    "partnerUniversityKey": "johns hopkins university",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "EN 580.473 Modern Biomedical Imaging Instrumentation and Techniques"
      }
    ]
  },
  {
    "id": "0c2c9d6c2884ffc2",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 151",
    "approvalStatus": "approved",
    "partnerUniversity": "Johns Hopkins University",
    "partnerUniversityKey": "johns hopkins university",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "EN.520.432 Medical Imaging Systems",
        "code": "EN.520.432",
        "title": "Medical Imaging Systems"
      }
    ]
  },
  {
    "id": "1f77d67dea96ce50",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 154",
    "approvalStatus": "approved",
    "partnerUniversity": "Johns Hopkins University",
    "partnerUniversityKey": "johns hopkins university",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "EN580.494 Build an Imager",
        "code": "EN580.494",
        "title": "Build an Imager"
      }
    ]
  },
  {
    "id": "db97dd9f51089e13",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 150",
    "approvalStatus": "approved",
    "partnerUniversity": "Johns Hopkins University",
    "partnerUniversityKey": "johns hopkins university",
    "nusCourses": [
      {
        "code": "BN5210",
        "title": "Biosensors and Biochips"
      }
    ],
    "partnerCourses": [
      {
        "display": "EN 580.471 Principles of Design of BME Instrumentation"
      }
    ]
  },
  {
    "id": "760a29aef4468ba1",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 177",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea Advanced Institute of Science and Technology",
    "partnerUniversityKey": "kaist",
    "nusCourses": [
      {
        "code": "BN2401",
        "title": "Biosignals Processing"
      }
    ],
    "partnerCourses": [
      {
        "display": "BiS 351 Bio-Signal Processing"
      }
    ]
  },
  {
    "id": "5be3acf6be7de72f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 178",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea Advanced Institute of Science and Technology",
    "partnerUniversityKey": "kaist",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "EE 403 Analog Electronic Circuits"
      }
    ]
  },
  {
    "id": "71b002599c42b23d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 179",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea Advanced Institute of Science and Technology",
    "partnerUniversityKey": "kaist",
    "nusCourses": [
      {
        "code": "BN3402",
        "title": "Bio-Analytical Methods in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIS321 Systems Biotechnology",
        "code": "BIS321",
        "title": "Systems Biotechnology"
      }
    ]
  },
  {
    "id": "bc781e1b6358c58c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 161",
    "approvalStatus": "approved",
    "partnerUniversity": "KAIST International Summer School",
    "partnerUniversityKey": "kaist",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIS 223 Physical Principles in Biological Engineering"
      }
    ]
  },
  {
    "id": "2ec2a41edc289eaa",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 157",
    "approvalStatus": "approved",
    "partnerUniversity": "KAIST International Summer School",
    "partnerUniversityKey": "kaist",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BiS452 - Biomedical Imaging",
        "code": "BiS452",
        "title": "Biomedical Imaging"
      }
    ]
  },
  {
    "id": "48c8c4ae49189346",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 159",
    "approvalStatus": "approved",
    "partnerUniversity": "KAIST International Summer School",
    "partnerUniversityKey": "kaist",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MS591 Emerging Nanofabrication Technology",
        "code": "MS591",
        "title": "Emerging Nanofabrication Technology"
      }
    ]
  },
  {
    "id": "200ac23f907f209c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 160",
    "approvalStatus": "approved",
    "partnerUniversity": "KAIST International Summer School",
    "partnerUniversityKey": "kaist",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Nano-Biomaterials"
      }
    ]
  },
  {
    "id": "1fd55f30be1ac6d5",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 185",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea Advanced Institute of Science and Technology",
    "partnerUniversityKey": "kaist",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BiS 328 Brain Science Fundamentals"
      }
    ]
  },
  {
    "id": "1328e537cdc224fd",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 186",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea Advanced Institute of Science and Technology",
    "partnerUniversityKey": "kaist",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIS 400 Special Topics in Bio and Brain Engineering<Advanced Intelligence>"
      }
    ]
  },
  {
    "id": "334860dacd9cebf4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 188",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea Advanced Institute of Science and Technology",
    "partnerUniversityKey": "kaist",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "ME404 Introduction to Simulation of Medical Procedures",
        "code": "ME404",
        "title": "Introduction to Simulation of Medical Procedures"
      }
    ]
  },
  {
    "id": "599d6a79771d0958",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 189",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea Advanced Institute of Science and Technology",
    "partnerUniversityKey": "kaist",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MS 431 Nano-Biomaterials"
      }
    ]
  },
  {
    "id": "e6f8664ad4719eff",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 180",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea Advanced Institute of Science and Technology",
    "partnerUniversityKey": "kaist",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIS 427 Computational Neuroscience"
      }
    ]
  },
  {
    "id": "fad495a42782357c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 156",
    "approvalStatus": "approved",
    "partnerUniversity": "KAIST International Summer School",
    "partnerUniversityKey": "kaist",
    "nusCourses": [
      {
        "code": "BN4404",
        "title": "Biomicroelectronimechanical Systems- BioMEMs"
      }
    ],
    "partnerCourses": [
      {
        "display": "MS591 Emerging Nanofabrication Technology",
        "code": "MS591",
        "title": "Emerging Nanofabrication Technology"
      }
    ]
  },
  {
    "id": "04f56cca78eb846d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 181",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea Advanced Institute of Science and Technology",
    "partnerUniversityKey": "kaist",
    "nusCourses": [
      {
        "code": "BN4404",
        "title": "Biomicroelectronimechanical Systems- BioMEMs"
      }
    ],
    "partnerCourses": [
      {
        "display": "MS 591 Emerging Nanofabrication Technology"
      }
    ]
  },
  {
    "id": "94b85f67a7e8b759",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 182",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea Advanced Institute of Science and Technology",
    "partnerUniversityKey": "kaist",
    "nusCourses": [
      {
        "code": "BN4404",
        "title": "Biomicroelectronimechanical Systems- BioMEMs"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIS 571 BioElectroMechanics"
      }
    ]
  },
  {
    "id": "efdba54a779ec8e8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 183",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea Advanced Institute of Science and Technology",
    "partnerUniversityKey": "kaist",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics and Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "BiS 553 Introduction to Biophotonics"
      }
    ]
  },
  {
    "id": "5761893b8c70c96c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 184",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea Advanced Institute of Science and Technology",
    "partnerUniversityKey": "kaist",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics and Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "BS435 Bio-Imaging",
        "code": "BS435",
        "title": "Bio-Imaging"
      }
    ]
  },
  {
    "id": "b104a5c0f08ededd",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 158",
    "approvalStatus": "approved",
    "partnerUniversity": "KAIST International Summer School",
    "partnerUniversityKey": "kaist",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BiS452 - Biomedical Imaging",
        "code": "BiS452",
        "title": "Biomedical Imaging"
      }
    ]
  },
  {
    "id": "13d64eed8f8fc38a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 187",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea Advanced Institute of Science and Technology",
    "partnerUniversityKey": "kaist",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIS 452 Biomedical Imaging"
      }
    ]
  },
  {
    "id": "256e75c4268c0170",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 162",
    "approvalStatus": "approved",
    "partnerUniversity": "Karlsruhe Institute of Technology",
    "partnerUniversityKey": "karlsruhe institute of technology",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "EE 403 Bioelectric Signals and Field"
      }
    ]
  },
  {
    "id": "8af4a516a92a5166",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 163",
    "approvalStatus": "approved",
    "partnerUniversity": "Karlsruhe Institute of Technology",
    "partnerUniversityKey": "karlsruhe institute of technology",
    "nusCourses": [
      {
        "code": "BN3402",
        "title": "Bio-Analytical Methods in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Modul 0004A Biotechnology"
      }
    ]
  },
  {
    "id": "33b3f566828e1041",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 170",
    "approvalStatus": "approved",
    "partnerUniversity": "Karlsruhe Institute of Technology",
    "partnerUniversityKey": "karlsruhe institute of technology",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIW-TTK-02 Thermodynamics II",
        "code": "BIW-TTK-02",
        "title": "Thermodynamics II"
      }
    ]
  },
  {
    "id": "59aa4f2460b9265f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 168",
    "approvalStatus": "approved",
    "partnerUniversity": "Karlsruhe Institute of Technology",
    "partnerUniversityKey": "karlsruhe institute of technology",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Modul: 32270 Bioverfahrenstechnik"
      }
    ]
  },
  {
    "id": "449f47c16bac9946",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 169",
    "approvalStatus": "approved",
    "partnerUniversity": "Karlsruhe Institute of Technology",
    "partnerUniversityKey": "karlsruhe institute of technology",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Manufacturing processes for microsystems technology [2143882]"
      }
    ]
  },
  {
    "id": "5a417cd7eb119b19",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 164",
    "approvalStatus": "approved",
    "partnerUniversity": "Karlsruhe Institute of Technology",
    "partnerUniversityKey": "karlsruhe institute of technology",
    "nusCourses": [
      {
        "code": "BN5206",
        "title": "Biosignal Processing and Analysis"
      }
    ],
    "partnerCourses": [
      {
        "display": "24641 Methods of Biosignals Processing",
        "code": "24641",
        "title": "Methods of Biosignals Processing"
      }
    ]
  },
  {
    "id": "fe3849179d9ddf75",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 165",
    "approvalStatus": "approved",
    "partnerUniversity": "Karlsruhe Institute of Technology",
    "partnerUniversityKey": "karlsruhe institute of technology",
    "nusCourses": [
      {
        "code": "BN5206",
        "title": "Biosignal Processing and Analysis"
      }
    ],
    "partnerCourses": [
      {
        "display": "Bioelectric Signals and Field"
      }
    ]
  },
  {
    "id": "c089ddf54cbc849f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 167",
    "approvalStatus": "approved",
    "partnerUniversity": "Karlsruhe Institute of Technology",
    "partnerUniversityKey": "karlsruhe institute of technology",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "Imaging in Medicine II"
      }
    ]
  },
  {
    "id": "c7ce6935db8ab24d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 166",
    "approvalStatus": "approved",
    "partnerUniversity": "Karlsruhe Institute of Technology",
    "partnerUniversityKey": "karlsruhe institute of technology",
    "nusCourses": [
      {
        "code": "BN5209",
        "title": "Neurosensors and Signal Processing"
      }
    ],
    "partnerCourses": [
      {
        "display": "24678 Human brain and central nervous system: anatomy, information transfer, signal processing, neurophysiology and therapy",
        "code": "24678",
        "title": "Human brain and central nervous system: anatomy, information transfer, signal processing, neurophysiology and therapy"
      }
    ]
  },
  {
    "id": "7b60864301d60cda",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 171",
    "approvalStatus": "approved",
    "partnerUniversity": "Karlsruhe Institute of Technology",
    "partnerUniversityKey": "karlsruhe institute of technology",
    "nusCourses": [
      {
        "code": "BN5209",
        "title": "Neurosensors and Signal Processing"
      }
    ],
    "partnerCourses": [
      {
        "display": "24641 Methods of Biosignals Processing",
        "code": "24641",
        "title": "Methods of Biosignals Processing"
      }
    ]
  },
  {
    "id": "2096327fcee084e9",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 174",
    "approvalStatus": "approved",
    "partnerUniversity": "King\u2019s College London",
    "partnerUniversityKey": "kings college london",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "5BBBMB28-Medical Microbiology",
        "code": "5BBBMB28-Medical",
        "title": "Microbiology"
      }
    ]
  },
  {
    "id": "904a69945b098bdd",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 175",
    "approvalStatus": "approved",
    "partnerUniversity": "King\u2019s College London",
    "partnerUniversityKey": "kings college london",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "5BBL0211-Physiological Control: Exercise & Environment",
        "code": "5BBL0211-Physiological",
        "title": "Control: Exercise & Environment"
      }
    ]
  },
  {
    "id": "a0f2c738550cb9ae",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 172",
    "approvalStatus": "approved",
    "partnerUniversity": "King\u2019s College London",
    "partnerUniversityKey": "kings college london",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "6BBL0343 Topics in Regenerative Medicine: Stem Cells, Cell Therapy, & Tissue Engineering for Human Disease",
        "code": "6BBL0343",
        "title": "Topics in Regenerative Medicine: Stem Cells, Cell Therapy, & Tissue Engineering for Human Disease"
      }
    ]
  },
  {
    "id": "2ce31b5e2bc7b310",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 173",
    "approvalStatus": "approved",
    "partnerUniversity": "King\u2019s College London",
    "partnerUniversityKey": "kings college london",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "6CCPMP36 - Medical Imaging and Measurement",
        "code": "6CCPMP36",
        "title": "Medical Imaging and Measurement"
      }
    ]
  },
  {
    "id": "8044ae2af3467a90",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 176",
    "approvalStatus": "approved",
    "partnerUniversity": "King\u2019s College London",
    "partnerUniversityKey": "kings college london",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "4ZSS 0175 3D Printing"
      }
    ]
  },
  {
    "id": "7d89156e6170400d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 203",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN2102",
        "title": "Bioengineering Data Analysis"
      }
    ],
    "partnerCourses": [
      {
        "display": "KHPH481-00 STATISTICS IN PHYSICAL THERAPY(English)",
        "code": "KHPH481-00",
        "title": "STATISTICS IN PHYSICAL THERAPY(English)"
      }
    ]
  },
  {
    "id": "64179ff51070c653",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 204",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN2102",
        "title": "Bioengineering Data Analysis"
      }
    ],
    "partnerCourses": [
      {
        "display": "KHSU180 ( 00 ) HEALTH STATISTICS & SPSS(English)",
        "code": "KHSU180",
        "title": "( 00 ) HEALTH STATISTICS & SPSS(English)"
      }
    ]
  },
  {
    "id": "fa04b6cc36d48f3d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 205",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN2102",
        "title": "Bioengineering Data Analysis"
      }
    ],
    "partnerCourses": [
      {
        "display": "4CCM141A Probability and Statistics I",
        "code": "4CCM141A",
        "title": "Probability and Statistics I"
      }
    ]
  },
  {
    "id": "6f802e6214c46bbb",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 230",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University International Summer Campus",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN2102",
        "title": "Bioengineering Data Analysis"
      }
    ],
    "partnerCourses": [
      {
        "display": "ISC207A Statistics,",
        "code": "ISC207A",
        "title": "Statistics,"
      }
    ]
  },
  {
    "id": "04fbe4ef8e99d155",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 206",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN2401",
        "title": "Biosignals Processing"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED 311 Biomedical Signals and Systems"
      }
    ]
  },
  {
    "id": "6f64b9363fee2684",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 199",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "AMSE 216 Introduction to biomaterials"
      }
    ]
  },
  {
    "id": "3c1de140465afde8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 202",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED 419 BIOCOMPATIBILITY"
      }
    ]
  },
  {
    "id": "1725a03cf5aa5334",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 207",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED 419(01) BIOCOMPATIBILITY(English)"
      }
    ]
  },
  {
    "id": "f8aa8a6839327ab6",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 208",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "AMSE407-00 Materials for biomedical applications",
        "code": "AMSE407-00",
        "title": "Materials for biomedical applications"
      }
    ]
  },
  {
    "id": "9f4bde28285f9bcd",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 209",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "KHBE343 - Biomaterials I",
        "code": "KHBE343",
        "title": "Biomaterials I"
      }
    ]
  },
  {
    "id": "3aa6e09b5093b802",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 210",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED313 Biomaterials (English)",
        "code": "BMED313",
        "title": "Biomaterials (English)"
      }
    ]
  },
  {
    "id": "d2b8581c4ef8b7bc",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 190",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "KHBE491 Laboratory Works for Biomedical Engineering IV",
        "code": "KHBE491",
        "title": "Laboratory Works for Biomedical Engineering IV"
      }
    ]
  },
  {
    "id": "49278c21828f86f7",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 211",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "KHBE231-00 BIOMEDICAL CIRCUIT THEORY I(English)",
        "code": "KHBE231-00",
        "title": "BIOMEDICAL CIRCUIT THEORY I(English)"
      }
    ]
  },
  {
    "id": "a9af446935edc7cb",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 212",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "KHBE491 LABORATORY WORKS FOR BIOMEDICAL ENGINEERING IV",
        "code": "KHBE491",
        "title": "LABORATORY WORKS FOR BIOMEDICAL ENGINEERING IV"
      }
    ]
  },
  {
    "id": "05bc45711d72f5cc",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 213",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED305 Electronic Circuits mapping to BN3401",
        "code": "BMED305",
        "title": "Electronic Circuits mapping to BN3401"
      }
    ]
  },
  {
    "id": "189690c1e1914f6c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 194",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "AMSE201 (02) PHYSICAL CHEMISTRY I(English)",
        "code": "AMSE201",
        "title": "(02) PHYSICAL CHEMISTRY I(English)"
      }
    ]
  },
  {
    "id": "617e7570387ea573",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 214",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "KHBE263 ( 00 ) PHYSICAL CHEMISTRY FOR BIOMEDICAL ENGINEERING I",
        "code": "KHBE263",
        "title": "( 00 ) PHYSICAL CHEMISTRY FOR BIOMEDICAL ENGINEERING I"
      }
    ]
  },
  {
    "id": "ef7fb2cded146082",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 228",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "AMSE 201 Physical Chemistry"
      }
    ]
  },
  {
    "id": "97cdcd771a04d897",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 229",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "CHBE 207 Physical Chemistry (English)"
      }
    ]
  },
  {
    "id": "76155d6f6a680987",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 195",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "LESA461(00) - Stem Cell Biology",
        "code": "LESA461(00)",
        "title": "Stem Cell Biology"
      }
    ]
  },
  {
    "id": "b62f4cfcd542e2ff",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 196",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "KHBE371-00 PRINCIPLES OF BIOMEDICAL OPTICS(English)",
        "code": "KHBE371-00",
        "title": "PRINCIPLES OF BIOMEDICAL OPTICS(English)"
      }
    ]
  },
  {
    "id": "a7f6ea4351cd8cbd",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 200",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "KHPH 239 PRINCIPLE AND TECHNIQUES OF PATIENT CARE"
      }
    ]
  },
  {
    "id": "d7e4701ca3884ffc",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 201",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "LIBT 311 CELL AND TISSUE ENGINEERING"
      }
    ]
  },
  {
    "id": "6d8c4f337d7ff7f9",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 215",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "KHPH233-00 DIAGNOSTICS FOR PHYSICAL THERAPY I (MUSCULOSKELETAL SYSTEM)(English)",
        "code": "KHPH233-00",
        "title": "DIAGNOSTICS FOR PHYSICAL THERAPY I (MUSCULOSKELETAL SYSTEM)(English)"
      }
    ]
  },
  {
    "id": "96a14f7e4cc79542",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 216",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BSMS 419 Bioinformatics"
      }
    ]
  },
  {
    "id": "01e2c8769b07949a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 217",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "LIST 307"
      }
    ]
  },
  {
    "id": "2335e86ec93cc645",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 224",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED 309"
      }
    ]
  },
  {
    "id": "6aa4ce50594d9a26",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 225",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "KHPH 239 Principles and Techniques of Patient Care"
      }
    ]
  },
  {
    "id": "f8020a8dc40779cc",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 226",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED409 Micro- & Nano- Technology",
        "code": "BMED409",
        "title": "Micro- & Nano- Technology"
      }
    ]
  },
  {
    "id": "ccee818ed74cb0f6",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 227",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BSMS 311 Enzyme Technology"
      }
    ]
  },
  {
    "id": "6f6c6edad0b3ca9f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 218",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "KHPH233-00 DIAGNOSTICS FOR PHYSICAL THERAPY I (MUSCULOSKELETAL SYSTEM)(English)",
        "code": "KHPH233-00",
        "title": "DIAGNOSTICS FOR PHYSICAL THERAPY I (MUSCULOSKELETAL SYSTEM)(English)"
      }
    ]
  },
  {
    "id": "a524c759047a22d5",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 219",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles Of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "LIBT311(00) CELL AND TISSUE ENGINEERING(English)",
        "code": "LIBT311(00)",
        "title": "CELL AND TISSUE ENGINEERING(English)"
      }
    ]
  },
  {
    "id": "91c563bc4d801211",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 220",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "BSMS403 Neuroscience",
        "code": "BSMS403",
        "title": "Neuroscience"
      }
    ]
  },
  {
    "id": "4987940e9eb7241d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 221",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN4404",
        "title": "Biomicroelectronimechanical Systems- BioMEMs"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED409 Micro- & Nano-Technology",
        "code": "BMED409",
        "title": "Micro- & Nano-Technology"
      }
    ]
  },
  {
    "id": "7fd7c9232cda5f5a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 222",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN4404",
        "title": "Biomicroelectronimechanical Systems- BioMEMs"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED 429 Bio-micro/nanadevices"
      }
    ]
  },
  {
    "id": "fb7e3340df95c95e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 223",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics and Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED403 FUNDAMENTALS OF BIOPHOTONICS",
        "code": "BMED403",
        "title": "FUNDAMENTALS OF BIOPHOTONICS"
      }
    ]
  },
  {
    "id": "1bfcda93fd28d8c5",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 191",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "KHBE323 (00) Biomedical Imaging I",
        "code": "KHBE323",
        "title": "(00) Biomedical Imaging I"
      }
    ]
  },
  {
    "id": "e96e78dd12c946ad",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 192",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED 309 BIOMEDICAL IMAGING(English)"
      }
    ]
  },
  {
    "id": "061c81129ec0ddd9",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 197",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BNCS 313(00) INTRODUCTION TO BRAIN AND MEDICAL ENGINEERING(English)"
      }
    ]
  },
  {
    "id": "4b0bf14269d2d38a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 198",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN5209",
        "title": "NEUROSENSORS AND SIGNAL PROCESSING"
      }
    ],
    "partnerCourses": [
      {
        "display": "BNCS 313 INTRODUCTION TO BRAIN AND MEDICAL ENGINEERING(English)"
      }
    ]
  },
  {
    "id": "e2cf52414ecb66cf",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 193",
    "approvalStatus": "approved",
    "partnerUniversity": "Korea University",
    "partnerUniversityKey": "korea university",
    "nusCourses": [
      {
        "code": "BN5210",
        "title": "Biosensors and Biochips"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMED 429 BIO-MICRO/NANODEVICES(English)"
      }
    ]
  },
  {
    "id": "21177e6541982f4d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 231",
    "approvalStatus": "approved",
    "partnerUniversity": "Kyoto Institute of Technology",
    "partnerUniversityKey": "kyoto institute of technology",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "11102224 Miicrobiology",
        "code": "11102224",
        "title": "Miicrobiology"
      }
    ]
  },
  {
    "id": "9c9f0ca84a4803bf",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 232",
    "approvalStatus": "approved",
    "partnerUniversity": "Kyoto University",
    "partnerUniversityKey": "kyoto university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "91190 - Systems Bioinformatics",
        "code": "91190",
        "title": "Systems Bioinformatics"
      }
    ]
  },
  {
    "id": "9328ad12a5f95af0",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 233",
    "approvalStatus": "approved",
    "partnerUniversity": "Kyoto University",
    "partnerUniversityKey": "kyoto university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "60730 - Man-Machine Systems Engineering",
        "code": "60730",
        "title": "Man-Machine Systems Engineering"
      }
    ]
  },
  {
    "id": "617c554dee2d3eb9",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 235",
    "approvalStatus": "approved",
    "partnerUniversity": "Linkoping University",
    "partnerUniversityKey": "linkoping university",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "TFMT 14 Measurement Technology"
      }
    ]
  },
  {
    "id": "2192970921e53c79",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 236",
    "approvalStatus": "approved",
    "partnerUniversity": "Linkoping University",
    "partnerUniversityKey": "linkoping university",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "TFMT 14 Measurement Technology"
      }
    ]
  },
  {
    "id": "ec4daaf63c4480c2",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 234",
    "approvalStatus": "approved",
    "partnerUniversity": "Linkoping University",
    "partnerUniversityKey": "linkoping university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "TFTM 14 Measurement Technology"
      }
    ]
  },
  {
    "id": "5e28fe32cf0487ff",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 237",
    "approvalStatus": "approved",
    "partnerUniversity": "Linkoping University",
    "partnerUniversityKey": "linkoping university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "TBMT 26 Technology in Intensive Care and Surger"
      }
    ]
  },
  {
    "id": "fe0fff9e71a0d77c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 870",
    "approvalStatus": "approved",
    "partnerUniversity": "Linkoping University",
    "partnerUniversityKey": "linkoping university",
    "nusCourses": [
      {
        "code": "EX2000",
        "title": "Dummy UEM"
      }
    ],
    "partnerCourses": [
      {
        "display": "TSEI 50 Linear Systems"
      }
    ]
  },
  {
    "id": "ec898881eebd8992",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 872",
    "approvalStatus": "approved",
    "partnerUniversity": "Linkoping University",
    "partnerUniversityKey": "linkoping university",
    "nusCourses": [
      {
        "code": "EX2000",
        "title": "Dummy UEM"
      }
    ],
    "partnerCourses": [
      {
        "display": "TEIE 44 Intellectual Property Rights"
      }
    ]
  },
  {
    "id": "f510dc40e4e2f164",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 238",
    "approvalStatus": "approved",
    "partnerUniversity": "Lowa State",
    "partnerUniversityKey": "lowa state",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BioE325 - Systems Biology",
        "code": "BioE325",
        "title": "Systems Biology"
      }
    ]
  },
  {
    "id": "4391d94fe62bca57",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 239",
    "approvalStatus": "approved",
    "partnerUniversity": "Lund University",
    "partnerUniversityKey": "lund university",
    "nusCourses": [
      {
        "code": "BN3201",
        "title": "Introduction to Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "FHL110 - Biomechanics",
        "code": "FHL110",
        "title": "Biomechanics"
      }
    ]
  },
  {
    "id": "f4e909529704526a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 240",
    "approvalStatus": "approved",
    "partnerUniversity": "Lund University",
    "partnerUniversityKey": "lund university",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "FKM070 - Advanced Materials Techonology",
        "code": "FKM070",
        "title": "Advanced Materials Techonology"
      }
    ]
  },
  {
    "id": "36741959bb31f248",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 241",
    "approvalStatus": "approved",
    "partnerUniversity": "Lund University",
    "partnerUniversityKey": "lund university",
    "nusCourses": [
      {
        "code": "BN3402",
        "title": "Bio-Analytical Methods in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "KBTN01 - Bio Analytical Chemistry",
        "code": "KBTN01",
        "title": "Bio Analytical Chemistry"
      }
    ]
  },
  {
    "id": "9d7f2ffa7d29f077",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 242",
    "approvalStatus": "approved",
    "partnerUniversity": "Lund University",
    "partnerUniversityKey": "lund university",
    "nusCourses": [
      {
        "code": "BN3402",
        "title": "Bio-Analytical Methods in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "FFFN20 Experimental Biophysics",
        "code": "FFFN20",
        "title": "Experimental Biophysics"
      }
    ]
  },
  {
    "id": "49a8d70eaa4c8d78",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 245",
    "approvalStatus": "approved",
    "partnerUniversity": "Lund University",
    "partnerUniversityKey": "lund university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "KBT115 - Bioprocess Technology",
        "code": "KBT115",
        "title": "Bioprocess Technology"
      }
    ]
  },
  {
    "id": "36f928c441ba04fd",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 246",
    "approvalStatus": "approved",
    "partnerUniversity": "Lund University",
    "partnerUniversityKey": "lund university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "KBT060 Separations in Biotechnology",
        "code": "KBT060",
        "title": "Separations in Biotechnology"
      }
    ]
  },
  {
    "id": "945498aa52636400",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 243",
    "approvalStatus": "approved",
    "partnerUniversity": "Lund University",
    "partnerUniversityKey": "lund university",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "FMAN01 Biomathematics",
        "code": "FMAN01",
        "title": "Biomathematics"
      }
    ]
  },
  {
    "id": "d41af65ef74c1e27",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 244",
    "approvalStatus": "approved",
    "partnerUniversity": "Lund University",
    "partnerUniversityKey": "lund university",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics and Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "FAF150 Medical Optics",
        "code": "FAF150",
        "title": "Medical Optics"
      }
    ]
  },
  {
    "id": "09544efe57b9aae9",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 247",
    "approvalStatus": "approved",
    "partnerUniversity": "Lund University",
    "partnerUniversityKey": "lund university",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "KFKN01 Magnetic Resonance - Spectroscopy and Imaging",
        "code": "KFKN01",
        "title": "Magnetic Resonance - Spectroscopy and Imaging"
      }
    ]
  },
  {
    "id": "80d93425252f8888",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 248",
    "approvalStatus": "approved",
    "partnerUniversity": "Mcgill University",
    "partnerUniversityKey": "mcgill university",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "MIME 470 - Engineering Biomaterials"
      }
    ]
  },
  {
    "id": "b943cda027d4a9e4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 258",
    "approvalStatus": "approved",
    "partnerUniversity": "Monash University",
    "partnerUniversityKey": "monash university",
    "nusCourses": [
      {
        "code": "BN3202",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "ECE 4084Biomechanics of Human Musculoskeletal Systems"
      }
    ]
  },
  {
    "id": "22ceb88a5650b330",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 268",
    "approvalStatus": "approved",
    "partnerUniversity": "Monash University",
    "partnerUniversityKey": "monash university",
    "nusCourses": [
      {
        "code": "BN3202",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMS 1031 Medical biophysics"
      }
    ]
  },
  {
    "id": "221fdbfc67544093",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 249",
    "approvalStatus": "approved",
    "partnerUniversity": "Monash University",
    "partnerUniversityKey": "monash university",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "MTE 2548 Biomaterials 1"
      }
    ]
  },
  {
    "id": "9e416f04b6f16de6",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 250",
    "approvalStatus": "approved",
    "partnerUniversity": "Monash University",
    "partnerUniversityKey": "monash university",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "ECE 4081Medical instrumentation"
      }
    ]
  },
  {
    "id": "b1c8c15ae941a248",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 266",
    "approvalStatus": "approved",
    "partnerUniversity": "Monash University",
    "partnerUniversityKey": "monash university",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "CHE3161 - Chemistry and chemical thermodynamics",
        "code": "CHE3161",
        "title": "Chemistry and chemical thermodynamics"
      }
    ]
  },
  {
    "id": "a206b6af92446800",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 259",
    "approvalStatus": "approved",
    "partnerUniversity": "Monash University",
    "partnerUniversityKey": "monash university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMS3021 Molecular Medicine and Biotechnnology",
        "code": "BMS3021",
        "title": "Molecular Medicine and Biotechnnology"
      }
    ]
  },
  {
    "id": "2f3a9df21fab511b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 260",
    "approvalStatus": "approved",
    "partnerUniversity": "Monash University",
    "partnerUniversityKey": "monash university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MIC 2011 Introduction to microbiology and microbial biotechnology"
      }
    ]
  },
  {
    "id": "a9488e06cae48427",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 262",
    "approvalStatus": "approved",
    "partnerUniversity": "Monash University",
    "partnerUniversityKey": "monash university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMS 2042Human genetics"
      }
    ]
  },
  {
    "id": "dfec3d3092ca3aae",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 263",
    "approvalStatus": "approved",
    "partnerUniversity": "Monash University",
    "partnerUniversityKey": "monash university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMS 3052 Biomedical basis and epidemiology of human disease"
      }
    ]
  },
  {
    "id": "3e394781f9e56b67",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 264",
    "approvalStatus": "approved",
    "partnerUniversity": "Monash University",
    "partnerUniversityKey": "monash university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MIC 2022 Microbes in health and disease"
      }
    ]
  },
  {
    "id": "b4c2ecbad3ec3ecb",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 252",
    "approvalStatus": "approved",
    "partnerUniversity": "Monash University",
    "partnerUniversityKey": "monash university",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "ME3451 Fluid mechanics 2",
        "code": "ME3451",
        "title": "Fluid mechanics 2"
      }
    ]
  },
  {
    "id": "6c52effc8841d6e0",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 251",
    "approvalStatus": "approved",
    "partnerUniversity": "Monash University",
    "partnerUniversityKey": "monash university",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles Of Tissue Engrg"
      }
    ],
    "partnerCourses": [
      {
        "display": "MTE5885 Biomaterials and Biomechanics",
        "code": "MTE5885",
        "title": "Biomaterials and Biomechanics"
      }
    ]
  },
  {
    "id": "7a0621cefbb687eb",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 253",
    "approvalStatus": "approved",
    "partnerUniversity": "Monash University",
    "partnerUniversityKey": "monash university",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "PHY 3012 Integrative neuroscience"
      }
    ]
  },
  {
    "id": "85084fea81e6c3ae",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 254",
    "approvalStatus": "approved",
    "partnerUniversity": "Monash University",
    "partnerUniversityKey": "monash university",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "PHY2011 Neuroscience of Sensation, Brain & Movement",
        "code": "PHY2011",
        "title": "Neuroscience of Sensation, Brain & Movement"
      }
    ]
  },
  {
    "id": "99dcc12be312dba4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 255",
    "approvalStatus": "approved",
    "partnerUniversity": "Monash University",
    "partnerUniversityKey": "monash university",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMS3021 Molecular medicine and biotechnology",
        "code": "BMS3021",
        "title": "Molecular medicine and biotechnology"
      }
    ]
  },
  {
    "id": "f189a7949bceacb6",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 256",
    "approvalStatus": "approved",
    "partnerUniversity": "Monash University",
    "partnerUniversityKey": "monash university",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MCB 2022 The dynamic cell"
      }
    ]
  },
  {
    "id": "222c14414d03765d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 261",
    "approvalStatus": "approved",
    "partnerUniversity": "Monash University",
    "partnerUniversityKey": "monash university",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMS 1021 Cells, tissues and organisms"
      }
    ]
  },
  {
    "id": "620aed3d774450b1",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 257",
    "approvalStatus": "approved",
    "partnerUniversity": "Monash University",
    "partnerUniversityKey": "monash university",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics and Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "ENG4700 Engineering technology for biomedical imaging and sensing",
        "code": "ENG4700",
        "title": "Engineering technology for biomedical imaging and sensing"
      }
    ]
  },
  {
    "id": "56c5cca81d30bb6b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 269",
    "approvalStatus": "approved",
    "partnerUniversity": "Monash University",
    "partnerUniversityKey": "monash university",
    "nusCourses": [
      {
        "code": "BN5104",
        "title": "QUANTITATIVE PHYSIOLOGY PRINCIPLES IN BIOENGINEERING"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMS 2031 Body systems"
      }
    ]
  },
  {
    "id": "1cef76d6d99b4bbb",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 265",
    "approvalStatus": "approved",
    "partnerUniversity": "Monash University",
    "partnerUniversityKey": "monash university",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "ECE4086 Medical Imaging Technology",
        "code": "ECE4086",
        "title": "Medical Imaging Technology"
      }
    ]
  },
  {
    "id": "a289ce80f82b8845",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 267",
    "approvalStatus": "approved",
    "partnerUniversity": "Monash University",
    "partnerUniversityKey": "monash university",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "RAD 2002Medical imaging anatomy"
      }
    ]
  },
  {
    "id": "6c742e102cd274c1",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 272",
    "approvalStatus": "approved",
    "partnerUniversity": "Nanyang Technological University",
    "partnerUniversityKey": "nanyang technological university",
    "nusCourses": [
      {
        "code": "BN3201",
        "title": "Introductions to Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "MA4800 Biomechanis",
        "code": "MA4800",
        "title": "Biomechanis"
      }
    ]
  },
  {
    "id": "9cf4e678e540effa",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 273",
    "approvalStatus": "approved",
    "partnerUniversity": "Nanyang Technological University",
    "partnerUniversityKey": "nanyang technological university",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "MS4013 Biomaterials",
        "code": "MS4013",
        "title": "Biomaterials"
      }
    ]
  },
  {
    "id": "b73aa2600bc0cc79",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 274",
    "approvalStatus": "approved",
    "partnerUniversity": "Nanyang Technological University",
    "partnerUniversityKey": "nanyang technological university",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "E492N Biomedical Instrumentation",
        "code": "E492N",
        "title": "Biomedical Instrumentation"
      }
    ]
  },
  {
    "id": "af036e4f3ed3139b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 275",
    "approvalStatus": "approved",
    "partnerUniversity": "Nanyang Technological University",
    "partnerUniversityKey": "nanyang technological university",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "EE4904 biomedical instrumentation",
        "code": "EE4904",
        "title": "biomedical instrumentation"
      }
    ]
  },
  {
    "id": "732cf7a9f591748b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 276",
    "approvalStatus": "approved",
    "partnerUniversity": "Nanyang Technological University",
    "partnerUniversityKey": "nanyang technological university",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BG3105 Biomedical Instrumentation",
        "code": "BG3105",
        "title": "Biomedical Instrumentation"
      }
    ]
  },
  {
    "id": "a28cba3734cb7c37",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 279",
    "approvalStatus": "approved",
    "partnerUniversity": "Nanyang Technological University",
    "partnerUniversityKey": "nanyang technological university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "M477 Biomechantronics",
        "code": "M477",
        "title": "Biomechantronics"
      }
    ]
  },
  {
    "id": "8f32c417fb96cc55",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 280",
    "approvalStatus": "approved",
    "partnerUniversity": "Nanyang Technological University",
    "partnerUniversityKey": "nanyang technological university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BG4234 Stem Cell Fundamentals",
        "code": "BG4234",
        "title": "Stem Cell Fundamentals"
      }
    ]
  },
  {
    "id": "b512d7925554835e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 281",
    "approvalStatus": "approved",
    "partnerUniversity": "Nanyang Technological University",
    "partnerUniversityKey": "nanyang technological university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "NA 4845 MANUFACTURING AUTOMATION"
      }
    ]
  },
  {
    "id": "b6338dc58d5cd22d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 282",
    "approvalStatus": "approved",
    "partnerUniversity": "Nanyang Technological University",
    "partnerUniversityKey": "nanyang technological university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BG4309 Drug Delivery and Tissue Engineering",
        "code": "BG4309",
        "title": "Drug Delivery and Tissue Engineering"
      }
    ]
  },
  {
    "id": "3578921700e82baa",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 270",
    "approvalStatus": "approved",
    "partnerUniversity": "Nanyang Technological University",
    "partnerUniversityKey": "nanyang technological university",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics And Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "BG 4214 Biomedical Optics"
      }
    ]
  },
  {
    "id": "f45629e68a149291",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 277",
    "approvalStatus": "approved",
    "partnerUniversity": "Nanyang Technological University",
    "partnerUniversityKey": "nanyang technological university",
    "nusCourses": [
      {
        "code": "BN5201",
        "title": "Advanced Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "MS476 Advanced Biomaterial",
        "code": "MS476",
        "title": "Advanced Biomaterial"
      }
    ]
  },
  {
    "id": "00f01af2a0946751",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 278",
    "approvalStatus": "approved",
    "partnerUniversity": "Nanyang Technological University",
    "partnerUniversityKey": "nanyang technological university",
    "nusCourses": [
      {
        "code": "BN5201",
        "title": "Advanced Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "MS4610 Advanced Biomaterials",
        "code": "MS4610",
        "title": "Advanced Biomaterials"
      }
    ]
  },
  {
    "id": "d198bd454e20a8cf",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 271",
    "approvalStatus": "approved",
    "partnerUniversity": "Nanyang Technological University",
    "partnerUniversityKey": "nanyang technological university",
    "nusCourses": [
      {
        "code": "BN5203",
        "title": "ADVANCED TISSUE ENGINEERING"
      }
    ],
    "partnerCourses": [
      {
        "display": "MA9030 Bioprinting: Principles and Applications",
        "code": "MA9030",
        "title": "Bioprinting: Principles and Applications"
      }
    ]
  },
  {
    "id": "eada5a5030db734b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 868",
    "approvalStatus": "approved",
    "partnerUniversity": "Nanyang Technological University",
    "partnerUniversityKey": "nanyang technological university",
    "nusCourses": [
      {
        "code": "EX2000",
        "title": "Dummy UEM"
      }
    ],
    "partnerCourses": [
      {
        "display": "DM 2008 Programming for Interaction"
      }
    ]
  },
  {
    "id": "964071b4206c5df2",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 288",
    "approvalStatus": "approved",
    "partnerUniversity": "National Polytechnic Institute of Grenoble",
    "partnerUniversityKey": "national polytechnic institute of grenoble",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "Module 4 - Biomaterials"
      }
    ]
  },
  {
    "id": "9e6d1f258c31c62b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 289",
    "approvalStatus": "approved",
    "partnerUniversity": "National Taiwan University of Science & Technology",
    "partnerUniversityKey": "national taiwan university of science and technology",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BB2005701 Introduction to Biomaterials",
        "code": "BB2005701",
        "title": "Introduction to Biomaterials"
      }
    ]
  },
  {
    "id": "69f2cb1f13679a91",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 290",
    "approvalStatus": "approved",
    "partnerUniversity": "National Taiwan University of Science & Technology",
    "partnerUniversityKey": "national taiwan university of science and technology",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "ME4212 - Introduction to Biomedical Engineering",
        "code": "ME4212",
        "title": "Introduction to Biomedical Engineering"
      }
    ]
  },
  {
    "id": "457889ec4c8170ad",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 291",
    "approvalStatus": "approved",
    "partnerUniversity": "Northwestern University",
    "partnerUniversityKey": "northwestern university",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME344-0 Biological Performance of Materials",
        "code": "BME344-0",
        "title": "Biological Performance of Materials"
      }
    ]
  },
  {
    "id": "dd0c105055ee417d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 292",
    "approvalStatus": "approved",
    "partnerUniversity": "Northwestern University",
    "partnerUniversityKey": "northwestern university",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME 346-0 01 Tissue Engineering"
      }
    ]
  },
  {
    "id": "d34397db44dc50be",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 297",
    "approvalStatus": "approved",
    "partnerUniversity": "Rice University",
    "partnerUniversityKey": "rice university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MSCI 555 MATERIALS IN NATURE AND BIO-MIMETIC STRATEGIES"
      }
    ]
  },
  {
    "id": "e14a63d342f69bf8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 298",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN2102",
        "title": "Bioengineering Data Analysis"
      }
    ],
    "partnerCourses": [
      {
        "display": "Combination of BB2490 - Analysis of Data from High-throughput Molecular Biology Experiments & DD2398 Quantitative Systems Biology"
      }
    ]
  },
  {
    "id": "c2f6679a5ea984b1",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 299",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN3201",
        "title": "Introduction to Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "SG2804 Biomechanics of Human Movement",
        "code": "SG2804",
        "title": "Biomechanics of Human Movement"
      }
    ]
  },
  {
    "id": "8c07d82bc70282fe",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 300",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "KD2270 Biomaterials",
        "code": "KD2270",
        "title": "Biomaterials"
      }
    ]
  },
  {
    "id": "9641fc139b53ca78",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 301",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "HL2005 Implants and Biomaterials",
        "code": "HL2005",
        "title": "Implants and Biomaterials"
      }
    ]
  },
  {
    "id": "48dcbb940747767e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 302",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "KD 2300 Biomedical Materials"
      }
    ]
  },
  {
    "id": "a89cc1bffb08fb23",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 303",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "KF2490 Biocomposite Materials",
        "code": "KF2490",
        "title": "Biocomposite Materials"
      }
    ]
  },
  {
    "id": "e4d5b118ca41e21e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 304",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "HL2006 Medical Engineering, Basic Course",
        "code": "HL2006",
        "title": "Medical Engineering, Basic Course"
      }
    ]
  },
  {
    "id": "e32523c75ac03027",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 322",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "BB2460 Biocatalysis",
        "code": "BB2460",
        "title": "Biocatalysis"
      }
    ]
  },
  {
    "id": "a6ff604bb3a668da",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 313",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "HL2008 Simulation Methods in Medical Engineering",
        "code": "HL2008",
        "title": "Simulation Methods in Medical Engineering"
      }
    ]
  },
  {
    "id": "dc52c1c2b3e0a7c6",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 314",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BB2400 Bionanotechnology",
        "code": "BB2400",
        "title": "Bionanotechnology"
      }
    ]
  },
  {
    "id": "70ff72db2899e8b8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 315",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "KF2180 Biopolymers",
        "code": "KF2180",
        "title": "Biopolymers"
      }
    ]
  },
  {
    "id": "00daafd626a26d4b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 316",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "KF2490 Biocomposite Materials",
        "code": "KF2490",
        "title": "Biocomposite Materials"
      }
    ]
  },
  {
    "id": "76371762bfcb9783",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 317",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topic In Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BB2510 Proteomics",
        "code": "BB2510",
        "title": "Proteomics"
      }
    ]
  },
  {
    "id": "ad7d3c2006c73910",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 318",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BB2290 MOLECULAR BIOMEDICINE",
        "code": "BB2290",
        "title": "MOLECULAR BIOMEDICINE"
      }
    ]
  },
  {
    "id": "69c5c4a66edab50b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 309",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "SE2121 Introduction to Biomechanics",
        "code": "SE2121",
        "title": "Introduction to Biomechanics"
      }
    ]
  },
  {
    "id": "35d25246f6d95e49",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 310",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "HL2035 \u2013 Biomechanics and Neuronics",
        "code": "HL2035",
        "title": "\u2013 Biomechanics and Neuronics"
      }
    ]
  },
  {
    "id": "799c243cfb2bd1b7",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 311",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "SG2212 Computational Fluid Dynamics",
        "code": "SG2212",
        "title": "Computational Fluid Dynamics"
      }
    ]
  },
  {
    "id": "8d16996023cf5b1f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 305",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "DD2401 Neuroscience",
        "code": "DD2401",
        "title": "Neuroscience"
      }
    ]
  },
  {
    "id": "dd0003778145466b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 306",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "HL2020 Tissue Physiology and Pharmacology",
        "code": "HL2020",
        "title": "Tissue Physiology and Pharmacology"
      }
    ]
  },
  {
    "id": "f6b73106ae09b064",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 319",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BB2400 Bionanotechnology",
        "code": "BB2400",
        "title": "Bionanotechnology"
      }
    ]
  },
  {
    "id": "95df1cda8171e0bc",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 307",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN4404",
        "title": "Biomicroelectronimechanical Systems- BioMEMs"
      }
    ],
    "partnerCourses": [
      {
        "display": "BB2530 Micro and Nanotechnologies for Biotechnology",
        "code": "BB2530",
        "title": "Micro and Nanotechnologies for Biotechnology"
      }
    ]
  },
  {
    "id": "b393d568cc9567c8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 308",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN4404",
        "title": "Biomicroelectronimechanical Systems- BioMEMs"
      }
    ],
    "partnerCourses": [
      {
        "display": "EK2350 Microsystem Technology",
        "code": "EK2350",
        "title": "Microsystem Technology"
      }
    ]
  },
  {
    "id": "12a6d24990b8f716",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 312",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics and Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "SK2560 Nanophotonics and Bionanophtonics",
        "code": "SK2560",
        "title": "Nanophotonics and Bionanophtonics"
      }
    ]
  },
  {
    "id": "82e9f154457d5819",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 320",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "HL2019 Ionising Radiation Imaging",
        "code": "HL2019",
        "title": "Ionising Radiation Imaging"
      }
    ]
  },
  {
    "id": "fdb3f3cc9b8f807f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 321",
    "approvalStatus": "approved",
    "partnerUniversity": "Royal Institute of Technology (Kungliga Tekniska Hogskolan), Sweden",
    "partnerUniversityKey": "royal institute of technology kungliga tekniska hogskolan sweden",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "SH 2314 Medical Imaging, Signals and Systems"
      }
    ]
  },
  {
    "id": "074def3e4fb6d271",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 293",
    "approvalStatus": "approved",
    "partnerUniversity": "Rheinisch Westfalische Technische Hochschule, Aachen, Germany",
    "partnerUniversityKey": "rwth aachen university",
    "nusCourses": [
      {
        "code": "BN3201",
        "title": "Introduction to Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "08WS-14521 Mechanics of Living Tissues",
        "code": "08WS-14521",
        "title": "Mechanics of Living Tissues"
      }
    ]
  },
  {
    "id": "2353603abcf608c7",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 294",
    "approvalStatus": "approved",
    "partnerUniversity": "Rheinisch Westfalische Technische Hochschule, Aachen, Germany",
    "partnerUniversityKey": "rwth aachen university",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "08WS-01614 Material Science for Biomedical Engineering",
        "code": "08WS-01614",
        "title": "Material Science for Biomedical Engineering"
      }
    ]
  },
  {
    "id": "4caa1c5dc5a0811a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 295",
    "approvalStatus": "approved",
    "partnerUniversity": "Rheinisch Westfalische Technische Hochschule, Aachen, Germany",
    "partnerUniversityKey": "rwth aachen university",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "MSBME-202/12 - Materials Science and Processing & Biomaterials/Biocompatibilty",
        "code": "MSBME-202/12",
        "title": "Materials Science and Processing & Biomaterials/Biocompatibilty"
      }
    ]
  },
  {
    "id": "15e33646e361d266",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 296",
    "approvalStatus": "approved",
    "partnerUniversity": "Rheinisch Westfalische Technische Hochschule, Aachen, Germany",
    "partnerUniversityKey": "rwth aachen university",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "09ss-05395 Cell Culture and Tissue Engineering",
        "code": "09ss-05395",
        "title": "Cell Culture and Tissue Engineering"
      }
    ]
  },
  {
    "id": "71ea961f7a5548f7",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 323",
    "approvalStatus": "approved",
    "partnerUniversity": "Seoul National University",
    "partnerUniversityKey": "seoul national university",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "4451.619(002) Topics in Hybrid Materials 1",
        "code": "4451.619(002)",
        "title": "Topics in Hybrid Materials 1"
      }
    ]
  },
  {
    "id": "ca3f0ed59cf9e5db",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 335",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology",
    "partnerUniversityKey": "tampere university of technology",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMT 74206 Tissue Engineering Applications"
      }
    ]
  },
  {
    "id": "2af8448a41c2ceaa",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 336",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology",
    "partnerUniversityKey": "tampere university of technology",
    "nusCourses": [
      {
        "code": "BN5209",
        "title": "Neurosensors and Signal Processing"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMT 54006 Introduction to Neuroinformatics"
      }
    ]
  },
  {
    "id": "04d0f03d49736cad",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 337",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN2403",
        "title": "Fn of Biosignals and Bioinstr"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMT61306 Basics of Medical Electronics",
        "code": "BMT61306",
        "title": "Basics of Medical Electronics"
      }
    ]
  },
  {
    "id": "5d9b2c5278a87c1f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 338",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOM1216 Introduction to medical Biomaterials",
        "code": "BIOM1216",
        "title": "Introduction to medical Biomaterials"
      }
    ]
  },
  {
    "id": "1829092538ed0a97",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 339",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "3400110 Intro to Medical Bio-materials",
        "code": "3400110",
        "title": "Intro to Medical Bio-materials"
      }
    ]
  },
  {
    "id": "0d7188c1971e3326",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 340",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME - 4016 - Introduction to Medical Biomaterials"
      }
    ]
  },
  {
    "id": "ac9065cff0c19e18",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 341",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "ELT-61226 \u2013 Biomedical Engineering: Biomaterials",
        "code": "ELT-61226",
        "title": "\u2013 Biomedical Engineering: Biomaterials"
      }
    ]
  },
  {
    "id": "ed340fb7ffb04f47",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 342",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "LTT-4100 \u2013 Processing of Physiological Signals",
        "code": "LTT-4100",
        "title": "\u2013 Processing of Physiological Signals"
      }
    ]
  },
  {
    "id": "76015461c531ab33",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 343",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "ELT-61306: Basics of Medical Electronics",
        "code": "ELT-61306:",
        "title": "Basics of Medical Electronics"
      }
    ]
  },
  {
    "id": "be162cd37a42f48b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 344",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMT61217 Biomedical Engineering Principles",
        "code": "BMT61217",
        "title": "Biomedical Engineering Principles"
      }
    ]
  },
  {
    "id": "1170bffbde6ef52d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 375",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "KEB-23206 Biocatalysis and Enzymology",
        "code": "KEB-23206",
        "title": "Biocatalysis and Enzymology"
      }
    ]
  },
  {
    "id": "1edab71c3a15f01f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 345",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "LTT-1120 - Measurements of Physiological System",
        "code": "LTT-1120",
        "title": "Measurements of Physiological System"
      }
    ]
  },
  {
    "id": "6587e7c77d4a295a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 346",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOM4106 - Multifunctional Biomaterials",
        "code": "BIOM4106",
        "title": "Multifunctional Biomaterials"
      }
    ]
  },
  {
    "id": "fc300a597767a53c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 347",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME-2516 Electronics in Bioelectrical Applications",
        "code": "BME-2516",
        "title": "Electronics in Bioelectrical Applications"
      }
    ]
  },
  {
    "id": "41b60f8a0a98975c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 348",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME-2636 Medical Image Analysis",
        "code": "BME-2636",
        "title": "Medical Image Analysis"
      }
    ]
  },
  {
    "id": "99282112862962f6",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 349",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "HN 2022 System Safety and Risk Management"
      }
    ]
  },
  {
    "id": "9dd4ef4de6b64103",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 350",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME-4606 Drug Delivery Devices",
        "code": "BME-4606",
        "title": "Drug Delivery Devices"
      }
    ]
  },
  {
    "id": "4ebee76bacacfbf4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 351",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOM-1406 Biodegradable Polymers",
        "code": "BIOM-1406",
        "title": "Biodegradable Polymers"
      }
    ]
  },
  {
    "id": "02d34b607f174693",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 352",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "ELT-62306 Research Project in Biomedical Engineering",
        "code": "ELT-62306",
        "title": "Research Project in Biomedical Engineering"
      }
    ]
  },
  {
    "id": "dfdc151a727fe31a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 353",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "ASE-7816 Biosensors",
        "code": "ASE-7816",
        "title": "Biosensors"
      }
    ]
  },
  {
    "id": "f15049485f3beaa1",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 370",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "ELT-64406 Methods of Radiotherapy",
        "code": "ELT-64406",
        "title": "Methods of Radiotherapy"
      }
    ]
  },
  {
    "id": "6f43f004bfdd7227",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 371",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMT 53007 Computational Diagnostics"
      }
    ]
  },
  {
    "id": "432cc0b605fa397f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 372",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMT 64416 Methods of Radiotherapy"
      }
    ]
  },
  {
    "id": "aac16f993ce4879a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 373",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME - 4106 BIODEGRADABLE POLYMERS"
      }
    ]
  },
  {
    "id": "fc3bc9bcdac7d402",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 376",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "ELT 73206 \u2013 Biodegradable Polymers"
      }
    ]
  },
  {
    "id": "6bba1dee2899f288",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 377",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMT73316 Nanomedicine and Advanced Drug Delivery Technologies",
        "code": "BMT73316",
        "title": "Nanomedicine and Advanced Drug Delivery Technologies"
      }
    ]
  },
  {
    "id": "43e68e5844e8ab08",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 378",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "SGN-55006 Introduction to Medical Image Processing",
        "code": "SGN-55006",
        "title": "Introduction to Medical Image Processing"
      }
    ]
  },
  {
    "id": "eecd48cfea037beb",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 354",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOM2106 Tissue Engineering I",
        "code": "BIOM2106",
        "title": "Tissue Engineering I"
      }
    ]
  },
  {
    "id": "58aaaac943a080be",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 355",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "3400161 Tissue Engineering",
        "code": "3400161",
        "title": "Tissue Engineering"
      }
    ]
  },
  {
    "id": "14a52c262a513092",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 356",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "ELT-74106 Tissue Engineering",
        "code": "ELT-74106",
        "title": "Tissue Engineering"
      }
    ]
  },
  {
    "id": "290e8794c3704714",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 357",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMT 70100 Introduction to Tissue Engineering"
      }
    ]
  },
  {
    "id": "f6609f707bc9cf8c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 360",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "EL7322 Introduction to Computational Neuroscience",
        "code": "EL7322",
        "title": "Introduction to Computational Neuroscience"
      }
    ]
  },
  {
    "id": "cf24b68b63ba3c37",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 361",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "ELT-63206 Bioelectronics",
        "code": "ELT-63206",
        "title": "Bioelectronics"
      }
    ]
  },
  {
    "id": "a665279fed08ebe6",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 379",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "ELT 72106 Cellular Interactions"
      }
    ]
  },
  {
    "id": "1099247d3d7c84d1",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 358",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics and Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "LTT-4206 Processing of medical images",
        "code": "LTT-4206",
        "title": "Processing of medical images"
      }
    ]
  },
  {
    "id": "3e252204a3b12cba",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 368",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics and Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "ELT-63256 Bio-Optoelectronic Instrumentation",
        "code": "ELT-63256",
        "title": "Bio-Optoelectronic Instrumentation"
      }
    ]
  },
  {
    "id": "df5605a9eb915b51",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 362",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN4501",
        "title": "ENGINEERING BIOLOGY"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMT 52406 Models of Gene Networks"
      }
    ]
  },
  {
    "id": "0418b27c1bcf31bf",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 363",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN5102",
        "title": "Clinical Instrumentation"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMT63206 Bioelectronics",
        "code": "BMT63206",
        "title": "Bioelectronics"
      }
    ]
  },
  {
    "id": "670df3066df64331",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 365",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN5104",
        "title": "QUANTITATIVE PHYSIOLOGY PRINCIPLES IN BIOENGINEERING"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMT 61116 Human Anatomy and Physiology"
      }
    ]
  },
  {
    "id": "5316c5b8bf89fc3f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 364",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN5201",
        "title": "Advanced Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMT 73206 Biodegradable Polymers"
      }
    ]
  },
  {
    "id": "0a7c0255db7f309e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 359",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "ELT-64206 Magnetic Resonance and Ultrasound Imaging",
        "code": "ELT-64206",
        "title": "Magnetic Resonance and Ultrasound Imaging"
      }
    ]
  },
  {
    "id": "24a29aa2bfa9884c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 374",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMT 55006 INTRODUCTION TO MEDICAL IMAGE PROCESSING"
      }
    ]
  },
  {
    "id": "409775c5fcc23cdb",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 380",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMT 64216 Medical Imaging Methods"
      }
    ]
  },
  {
    "id": "0dcda5ff7e13645d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 381",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMT 64256 Medical Ionizing imaging methods"
      }
    ]
  },
  {
    "id": "6e544c3a590fcbfd",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 367",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN5208",
        "title": "BIOMEDICAL QUALITY AND REGULATORY SYSTEMS"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMT-62236 Medical Device Research and Productization",
        "code": "BMT-62236",
        "title": "Medical Device Research and Productization"
      }
    ]
  },
  {
    "id": "9e8aec3c4b2372f4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 366",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN5210",
        "title": "Biosensors and Biochips"
      }
    ],
    "partnerCourses": [
      {
        "display": "ASE-7816 Biosensors",
        "code": "ASE-7816",
        "title": "Biosensors"
      }
    ]
  },
  {
    "id": "e3d6ac7bfcb852fa",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 369",
    "approvalStatus": "approved",
    "partnerUniversity": "Tampere University of Technology, Finland",
    "partnerUniversityKey": "tampere university of technology finland",
    "nusCourses": [
      {
        "code": "BN5210",
        "title": "Biosensors and Biochips"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMT 7816 BIOSENSORS"
      }
    ]
  },
  {
    "id": "d4f16478cd3d670e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 384",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Darmstadt",
    "partnerUniversityKey": "technical university of darmstadt",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "18 HO1020 Analog Integrated Circuit Design",
        "code": "18",
        "title": "HO1020 Analog Integrated Circuit Design"
      }
    ]
  },
  {
    "id": "c19beb60fa6469c8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 382",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Darmstadt",
    "partnerUniversityKey": "technical university of darmstadt",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Stem Cells and Tissue Engineering"
      }
    ]
  },
  {
    "id": "c4e3a7af5213c6d3",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 383",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Darmstadt",
    "partnerUniversityKey": "technical university of darmstadt",
    "nusCourses": [
      {
        "code": "BN4404",
        "title": "Biomicroelectronimechanical Systems- BioMEMs"
      }
    ],
    "partnerCourses": [
      {
        "display": "18-sl-2040-vl Microelectromechanical systems (MEMS)",
        "code": "18-sl-2040-vl",
        "title": "Microelectromechanical systems (MEMS)"
      }
    ]
  },
  {
    "id": "003825299aa95e1c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 388",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Hamburg - Harburg",
    "partnerUniversityKey": "technical university of hamburg harburg",
    "nusCourses": [
      {
        "code": "BN2401",
        "title": "BIOSIGNALS PROCESSING"
      }
    ],
    "partnerCourses": [
      {
        "display": "Signals and Systems"
      }
    ]
  },
  {
    "id": "894d824303502996",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 385",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Hamburg - Harburg",
    "partnerUniversityKey": "technical university of hamburg harburg",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMT 72106 Cellular Biophysics"
      }
    ]
  },
  {
    "id": "bccea1dd876796f8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 391",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Hamburg - Harburg",
    "partnerUniversityKey": "technical university of hamburg harburg",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Experimentelle Methoden der Biomechanik"
      }
    ]
  },
  {
    "id": "9c5c8b629a6fc71a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 392",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Hamburg - Harburg",
    "partnerUniversityKey": "technical university of hamburg harburg",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "CELL AND TISSUE ENGINEERING"
      }
    ]
  },
  {
    "id": "0c309de7cc05cad3",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 393",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Hamburg - Harburg",
    "partnerUniversityKey": "technical university of hamburg harburg",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Animal Cells Culture Technology"
      }
    ]
  },
  {
    "id": "d100ddae0dfb6fb7",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 394",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Hamburg - Harburg",
    "partnerUniversityKey": "technical university of hamburg harburg",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Cell and Tissue Engineering"
      }
    ]
  },
  {
    "id": "ba6290fd2b3ff1ca",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 386",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Hamburg - Harburg",
    "partnerUniversityKey": "technical university of hamburg harburg",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "Biomechanics of the Human Locomotor System II"
      }
    ]
  },
  {
    "id": "11e984c42f7e808a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 389",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Hamburg - Harburg",
    "partnerUniversityKey": "technical university of hamburg harburg",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "Molecular Modeling and Computational Fluid Dynamics"
      }
    ]
  },
  {
    "id": "98f0828eaf218746",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 390",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Hamburg - Harburg",
    "partnerUniversityKey": "technical university of hamburg harburg",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "Bioelectromagnetics: Principles and Applications"
      }
    ]
  },
  {
    "id": "db4884b61d049b98",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 387",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Hamburg - Harburg",
    "partnerUniversityKey": "technical university of hamburg harburg",
    "nusCourses": [
      {
        "code": "BN4501",
        "title": "ENGINEERING BIOLOGY"
      }
    ],
    "partnerCourses": [
      {
        "display": "Technical Microbiology"
      }
    ]
  },
  {
    "id": "2ec08da51e29cb02",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 395",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Hamburg - Harburg",
    "partnerUniversityKey": "technical university of hamburg harburg",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "Medical Imaging Systems"
      }
    ]
  },
  {
    "id": "5c6d61106255a5e0",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 396",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN3201",
        "title": "Introduction to Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "ZIMISS04 \u2013 Biomechanik",
        "code": "ZIMISS04",
        "title": "\u2013 Biomechanik"
      }
    ]
  },
  {
    "id": "72faf1ed44381db2",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 397",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN3201",
        "title": "Introduction to Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "SG 120023 Human Movement Science and Biomechanics"
      }
    ]
  },
  {
    "id": "43a0d879e258f76b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 398",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN3202",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "SG 860005 Methods in human movement science"
      }
    ]
  },
  {
    "id": "a0005b12ff3788e3",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 415",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN3202",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "SG 860004 Biomechanical methods and application"
      }
    ]
  },
  {
    "id": "29979fac51222931",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 399",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "MW2374 Introduction to Bioengineering: Bio-inspired Material Design",
        "code": "MW2374",
        "title": "Introduction to Bioengineering: Bio-inspired Material Design"
      }
    ]
  },
  {
    "id": "54b7cea52b5d670f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 400",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "LV2103 Structure of Materials",
        "code": "LV2103",
        "title": "Structure of Materials"
      }
    ]
  },
  {
    "id": "e257cb85a34c9326",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 401",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN3402",
        "title": "Bio-Analytical Methods in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Spectroskopische Method"
      }
    ]
  },
  {
    "id": "306ce7a9f094ed65",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 402",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN3402",
        "title": "Bio-Analytical Methods in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "WZ2439 Proteomics: Analytical Basics and Biomedical Applications",
        "code": "WZ2439",
        "title": "Proteomics: Analytical Basics and Biomedical Applications"
      }
    ]
  },
  {
    "id": "455843ae623dc685",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 416",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN3402",
        "title": "Bio-Analytical Methods in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "WZ2170 Proteomics: Analytical Basics and Biomedical Applications",
        "code": "WZ2170",
        "title": "Proteomics: Analytical Basics and Biomedical Applications"
      }
    ]
  },
  {
    "id": "8efa32fab4962268",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 403",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "Theoretical Molecular Biophysics"
      }
    ]
  },
  {
    "id": "a626091c310407d7",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 426",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "Theoretical Physics 4B (Thermodynamics and Elements of Statistical Mechanics)"
      }
    ]
  },
  {
    "id": "5dfcaea1cbcf9682",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 427",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "PH2018 Theoretical biophysics 2",
        "code": "PH2018",
        "title": "Theoretical biophysics 2"
      }
    ]
  },
  {
    "id": "38772a98c5b14402",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 428",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "CH 0247 Biocatalysis and Protein Technology"
      }
    ]
  },
  {
    "id": "073bb92b2c321a1b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 404",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "IN2022 - Computer Aided Medical Procedures II",
        "code": "IN2022",
        "title": "Computer Aided Medical Procedures II"
      }
    ]
  },
  {
    "id": "de5b4bcc8779d73b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 405",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Nanostructured Materials"
      }
    ]
  },
  {
    "id": "3b93bc298b243fb6",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 417",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "WZ 2410 Immunology 1"
      }
    ]
  },
  {
    "id": "676cfd49e23f14a4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 418",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "0000000 712 Electronic devices and Neuromorphic Computing beyond Silicon technology",
        "code": "0000000",
        "title": "712 Electronic devices and Neuromorphic Computing beyond Silicon technology"
      }
    ]
  },
  {
    "id": "be6343beff9d2a68",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 419",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "LV0135 Introduction to Biotechnology OR LV0130 Introduction to Bioinformatics I",
        "code": "LV0135",
        "title": "Introduction to Biotechnology OR LV0130 Introduction to Bioinformatics I"
      }
    ]
  },
  {
    "id": "f3b90a5a322628de",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 420",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Molecular Biotechnology"
      }
    ]
  },
  {
    "id": "13f8fb2ffafacd14",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 423",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Questions and Scientific approaches in Molecular Physiology"
      }
    ]
  },
  {
    "id": "90007a193ef50d60",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 424",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MW1141 Modelling of Cellular Systems",
        "code": "MW1141",
        "title": "Modelling of Cellular Systems"
      }
    ]
  },
  {
    "id": "a9c99e734ba1d247",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 425",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Fragestellungen und Forschungsans\u00e4tze der Molekularen Physiologie"
      }
    ]
  },
  {
    "id": "07099066c38e0365",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 430",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "WZ2682 Sensory Neurogenetics and Behavior",
        "code": "WZ2682",
        "title": "Sensory Neurogenetics and Behavior"
      }
    ]
  },
  {
    "id": "0d134c730d03d596",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 432",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "0000000173 Nanostructured Soft Materials II",
        "code": "0000000173",
        "title": "Nanostructured Soft Materials II"
      }
    ]
  },
  {
    "id": "f0b83830922aa1ae",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 435",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "0000000210 Cell and molecular bioelectronics and 920757262 Biotechnology",
        "code": "0000000210",
        "title": "Cell and molecular bioelectronics and 920757262 Biotechnology"
      }
    ]
  },
  {
    "id": "ffe4214949bccff7",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 436",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "534 Neural Engineering: Implants, Interfaces and Algorithms",
        "code": "534",
        "title": "Neural Engineering: Implants, Interfaces and Algorithms"
      }
    ]
  },
  {
    "id": "b3a55d1e0885c3d2",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 437",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "WZ 3055 Transgenic and Stem Cell Biotechnology"
      }
    ]
  },
  {
    "id": "1b680db4e99354e6",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 406",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "MW0376 Biofluid Mechanics",
        "code": "MW0376",
        "title": "Biofluid Mechanics"
      }
    ]
  },
  {
    "id": "1d8f26916b14928b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 407",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4203",
        "title": "Rehabilitation Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "SG860013 Human robotics",
        "code": "SG860013",
        "title": "Human robotics"
      }
    ]
  },
  {
    "id": "6ffb014c04500af0",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 408",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4203",
        "title": "Rehabilitation Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "SG860006 Methods in neuromechanics",
        "code": "SG860006",
        "title": "Methods in neuromechanics"
      }
    ]
  },
  {
    "id": "4134b87f67541cb8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 409",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4203",
        "title": "Rehabilitation Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Regenerative Medizin: Von der forschung zur klinischen Anwendung"
      }
    ]
  },
  {
    "id": "7442e338ac2521bb",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 429",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "WZ 3055 Transgenic and Stem Cell Biotechnology"
      }
    ]
  },
  {
    "id": "f7a4884985cea375",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 410",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "WZ 2211 Neurophysiology and -pharmacology"
      }
    ]
  },
  {
    "id": "7907c4b542af85d1",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 411",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "EL7322 - Introduction to Computational Neuroscience",
        "code": "EL7322",
        "title": "Introduction to Computational Neuroscience"
      }
    ]
  },
  {
    "id": "0f5a39b1e6c56e96",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 412",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "970 Introduction to Computational Neuroscience",
        "code": "970",
        "title": "Introduction to Computational Neuroscience"
      }
    ]
  },
  {
    "id": "6f7f6212ec4faa4a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 421",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "EI 7646 Computational Neuroscience: A lecture series from models to applications"
      }
    ]
  },
  {
    "id": "1e1fef8d088e275a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 433",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "0000000210 Cell and molecular bioelectronics 920757262 Biotechnology",
        "code": "0000000210",
        "title": "Cell and molecular bioelectronics 920757262 Biotechnology"
      }
    ]
  },
  {
    "id": "0ffa8669f3916458",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 422",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "WZ 0404 Animal Biotechnology 2"
      }
    ]
  },
  {
    "id": "7646cce89b5f910a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 434",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "WZ2220 Animal Biotechnology",
        "code": "WZ2220",
        "title": "Animal Biotechnology"
      }
    ]
  },
  {
    "id": "cf3ac82f690cd4fa",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 413",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4404",
        "title": "Biomicroelectronimechanical Systems- BioMEMs"
      }
    ],
    "partnerCourses": [
      {
        "display": "Projektpraktikum Bioelektronische Systeme (Practical course on Bioelectronic Systems)"
      }
    ]
  },
  {
    "id": "3ad07c8b8cf9452f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 414",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics and Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "WZ0004 Confocal Laser Scanning Microscopy - Theory and Function",
        "code": "WZ0004",
        "title": "Confocal Laser Scanning Microscopy - Theory and Function"
      }
    ]
  },
  {
    "id": "9ce3085de8c35bf0",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 431",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN5205",
        "title": "Computational Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "MW 0848 Computational Bioengineering"
      }
    ]
  },
  {
    "id": "530619ce3d95f58e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 440",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN5205",
        "title": "COMPUTATIONAL BIOMECHANICS"
      }
    ],
    "partnerCourses": [
      {
        "display": "MW 2247 Numerical Biomechanics Lab"
      }
    ]
  },
  {
    "id": "096d83c42b4def7a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 438",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "IN231900 Computational Physiology for Medical Image Computing",
        "code": "IN231900",
        "title": "Computational Physiology for Medical Image Computing"
      }
    ]
  },
  {
    "id": "174e18acb590c5b8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 439",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "PH 2226Chemistry in Biomedical Imaging for Physicists"
      }
    ]
  },
  {
    "id": "3e6fb199df32bf36",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 441",
    "approvalStatus": "approved",
    "partnerUniversity": "Technical University of Munich",
    "partnerUniversityKey": "technical university of munich",
    "nusCourses": [
      {
        "code": "BN5209",
        "title": "NEUROSENSORS AND SIGNAL PROCESSING"
      }
    ],
    "partnerCourses": [
      {
        "display": "WZ 2458 Sensory Physiology"
      }
    ]
  },
  {
    "id": "0e4e3ef2da0da329",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 442",
    "approvalStatus": "approved",
    "partnerUniversity": "The Hong Kong Polytechnic University",
    "partnerUniversityKey": "the hong kong polytechnic university",
    "nusCourses": [
      {
        "code": "BN3201",
        "title": "Introduction to Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME2121 INTRODUCTION TO BIOMECHANICS",
        "code": "BME2121",
        "title": "INTRODUCTION TO BIOMECHANICS"
      }
    ]
  },
  {
    "id": "cba2d161ea5a6d5e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 443",
    "approvalStatus": "approved",
    "partnerUniversity": "The Hong Kong Polytechnic University",
    "partnerUniversityKey": "the hong kong polytechnic university",
    "nusCourses": [
      {
        "code": "BN3202",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME21119 Fundamentals of Biomechanics",
        "code": "BME21119",
        "title": "Fundamentals of Biomechanics"
      }
    ]
  },
  {
    "id": "d8d77a3a02ae600d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 444",
    "approvalStatus": "approved",
    "partnerUniversity": "The Hong Kong Polytechnic University",
    "partnerUniversityKey": "the hong kong polytechnic university",
    "nusCourses": [
      {
        "code": "BN3202",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME31125 BIOMECHANICS",
        "code": "BME31125",
        "title": "BIOMECHANICS"
      }
    ]
  },
  {
    "id": "c4a644353d4f2e77",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 445",
    "approvalStatus": "approved",
    "partnerUniversity": "The Hong Kong Polytechnic University",
    "partnerUniversityKey": "the hong kong polytechnic university",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "EIE304 ELECTRONIC CIRCUITS",
        "code": "EIE304",
        "title": "ELECTRONIC CIRCUITS"
      }
    ]
  },
  {
    "id": "015f04bb6b33fa92",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 454",
    "approvalStatus": "approved",
    "partnerUniversity": "The Hong Kong Polytechnic University",
    "partnerUniversityKey": "the hong kong polytechnic university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME4121 INTRODUCTION TO TRANSPORT PROCESSES IN LIVING SYSTEMS",
        "code": "BME4121",
        "title": "INTRODUCTION TO TRANSPORT PROCESSES IN LIVING SYSTEMS"
      }
    ]
  },
  {
    "id": "638db2e1c77e384c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 456",
    "approvalStatus": "approved",
    "partnerUniversity": "The Hong Kong Polytechnic University",
    "partnerUniversityKey": "the hong kong polytechnic university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME32133 Physiological Modeling and Quantitative Analysis",
        "code": "BME32133",
        "title": "Physiological Modeling and Quantitative Analysis"
      }
    ]
  },
  {
    "id": "d6f601ba7ab50d3d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 457",
    "approvalStatus": "approved",
    "partnerUniversity": "The Hong Kong Polytechnic University",
    "partnerUniversityKey": "the hong kong polytechnic university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME5051 Molecular and Functional Imaging: From Body System to Molecules",
        "code": "BME5051",
        "title": "Molecular and Functional Imaging: From Body System to Molecules"
      }
    ]
  },
  {
    "id": "38c280744978df26",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 458",
    "approvalStatus": "approved",
    "partnerUniversity": "The Hong Kong Polytechnic University",
    "partnerUniversityKey": "the hong kong polytechnic university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME5110 Biomedical Microdevices",
        "code": "BME5110",
        "title": "Biomedical Microdevices"
      }
    ]
  },
  {
    "id": "7b900187205fd81f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 446",
    "approvalStatus": "approved",
    "partnerUniversity": "The Hong Kong Polytechnic University",
    "partnerUniversityKey": "the hong kong polytechnic university",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME5126 CLINICAL BIOMECHANICS",
        "code": "BME5126",
        "title": "CLINICAL BIOMECHANICS"
      }
    ]
  },
  {
    "id": "c59ffb05d18a0632",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 447",
    "approvalStatus": "approved",
    "partnerUniversity": "The Hong Kong Polytechnic University",
    "partnerUniversityKey": "the hong kong polytechnic university",
    "nusCourses": [
      {
        "code": "BN4203",
        "title": "Rehabilitation Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME5134 REHABILITATION ENGINEERING",
        "code": "BME5134",
        "title": "REHABILITATION ENGINEERING"
      }
    ]
  },
  {
    "id": "65dee7f920459062",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 448",
    "approvalStatus": "approved",
    "partnerUniversity": "The Hong Kong Polytechnic University",
    "partnerUniversityKey": "the hong kong polytechnic university",
    "nusCourses": [
      {
        "code": "BN4203",
        "title": "Rehabilitation Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME31134 Rehabilitation Engineering and Assistive Technology",
        "code": "BME31134",
        "title": "Rehabilitation Engineering and Assistive Technology"
      }
    ]
  },
  {
    "id": "ac92a9430731faa4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 452",
    "approvalStatus": "approved",
    "partnerUniversity": "The Hong Kong Polytechnic University",
    "partnerUniversityKey": "the hong kong polytechnic university",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MEDE 4604 Cell and Tissue engineering"
      }
    ]
  },
  {
    "id": "ce95ae54e0343a3b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 455",
    "approvalStatus": "approved",
    "partnerUniversity": "The Hong Kong Polytechnic University",
    "partnerUniversityKey": "the hong kong polytechnic university",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME31103 Applied Electrophysiology",
        "code": "BME31103",
        "title": "Applied Electrophysiology"
      }
    ]
  },
  {
    "id": "7802a450912e09b7",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 453",
    "approvalStatus": "approved",
    "partnerUniversity": "The Hong Kong Polytechnic University",
    "partnerUniversityKey": "the hong kong polytechnic university",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME32138 Cellular Engineering",
        "code": "BME32138",
        "title": "Cellular Engineering"
      }
    ]
  },
  {
    "id": "ddf0055c3a44e9af",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 449",
    "approvalStatus": "approved",
    "partnerUniversity": "The Hong Kong Polytechnic University",
    "partnerUniversityKey": "the hong kong polytechnic university",
    "nusCourses": [
      {
        "code": "BN4404",
        "title": "Biomicroelectronimechanical Systems- BioMEMs"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME3124 Microfabrication and Biomedical Microdevices",
        "code": "BME3124",
        "title": "Microfabrication and Biomedical Microdevices"
      }
    ]
  },
  {
    "id": "a6756f7bc30469e5",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 450",
    "approvalStatus": "approved",
    "partnerUniversity": "The Hong Kong Polytechnic University",
    "partnerUniversityKey": "the hong kong polytechnic university",
    "nusCourses": [
      {
        "code": "BN4404",
        "title": "Biomicroelectronimechanical Systems- BioMEMs"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME32128 Micro and Nano Technologies for Biomedicine and Biotechnology",
        "code": "BME32128",
        "title": "Micro and Nano Technologies for Biomedicine and Biotechnology"
      }
    ]
  },
  {
    "id": "6b52837530dc0c0b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 459",
    "approvalStatus": "approved",
    "partnerUniversity": "The Hong Kong Polytechnic University",
    "partnerUniversityKey": "the hong kong polytechnic university",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME42113 BIOMEDICAL IMAGING",
        "code": "BME42113",
        "title": "BIOMEDICAL IMAGING"
      }
    ]
  },
  {
    "id": "e2f8c847a4fd3750",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 451",
    "approvalStatus": "approved",
    "partnerUniversity": "The Hong Kong Polytechnic University",
    "partnerUniversityKey": "the hong kong polytechnic university",
    "nusCourses": [
      {
        "code": "BN5210",
        "title": "BIOSENSORS AND BIOCHIPS"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME 32115 Biosensors: Theories & Biomedical Applications"
      }
    ]
  },
  {
    "id": "9cd878b67c12c40e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 461",
    "approvalStatus": "approved",
    "partnerUniversity": "The University of Nottingham",
    "partnerUniversityKey": "the university of nottingham",
    "nusCourses": [
      {
        "code": "BN3202",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "MMME 3067 Biomechanics"
      }
    ]
  },
  {
    "id": "a828f15fe3fe4bd2",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 460",
    "approvalStatus": "approved",
    "partnerUniversity": "The University of Nottingham",
    "partnerUniversityKey": "the university of nottingham",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "LIFE 2016 Developmental Biology"
      }
    ]
  },
  {
    "id": "751c92f63460870c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 462",
    "approvalStatus": "approved",
    "partnerUniversity": "The University of Nottingham",
    "partnerUniversityKey": "the university of nottingham",
    "nusCourses": [
      {
        "code": "BN5202",
        "title": "Cell, Tissue and Body Mechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "MMME 3082 Stress Analysis & Material Models"
      }
    ]
  },
  {
    "id": "75881f1177c5ae60",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 463",
    "approvalStatus": "approved",
    "partnerUniversity": "The University of Sheffield",
    "partnerUniversityKey": "the university of sheffield",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIE 3411 Design of Medical Devices and Implants"
      }
    ]
  },
  {
    "id": "431b597fe94d304e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 464",
    "approvalStatus": "approved",
    "partnerUniversity": "The University of Texas at Austin",
    "partnerUniversityKey": "the university of texas at austin",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME352 Engineering Biomaterials",
        "code": "BME352",
        "title": "Engineering Biomaterials"
      }
    ]
  },
  {
    "id": "b4261932dc47bc2a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 465",
    "approvalStatus": "approved",
    "partnerUniversity": "Tohoku University",
    "partnerUniversityKey": "tohoku university",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "TMA-MEE 344E Kinetics in Reactions"
      }
    ]
  },
  {
    "id": "770cc2a50a28f010",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 466",
    "approvalStatus": "approved",
    "partnerUniversity": "Trinity College Dublin",
    "partnerUniversityKey": "trinity college dublin",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "EE3C3 Analogue Circuits",
        "code": "EE3C3",
        "title": "Analogue Circuits"
      }
    ]
  },
  {
    "id": "f4bd13f69c56c2dc",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 468",
    "approvalStatus": "approved",
    "partnerUniversity": "Trinity College Dublin",
    "partnerUniversityKey": "trinity college dublin",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "MEU 33B01 Thermodynamics"
      }
    ]
  },
  {
    "id": "17c643eaafeaaaab",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 469",
    "approvalStatus": "approved",
    "partnerUniversity": "Trinity College Dublin",
    "partnerUniversityKey": "trinity college dublin",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "4C13 Instrumentation Amplifiers and Transducers",
        "code": "4C13",
        "title": "Instrumentation Amplifiers and Transducers"
      }
    ]
  },
  {
    "id": "aec8d3c9f76b130e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 467",
    "approvalStatus": "approved",
    "partnerUniversity": "Trinity College Dublin",
    "partnerUniversityKey": "trinity college dublin",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "5BIO3TISSUE ENGINEERING",
        "code": "5BIO3TISSUE",
        "title": "ENGINEERING"
      }
    ]
  },
  {
    "id": "9316b62536704d4c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 470",
    "approvalStatus": "approved",
    "partnerUniversity": "Tulane University",
    "partnerUniversityKey": "tulane university",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMEN340 - Cell & Tissue Engineering",
        "code": "BMEN340",
        "title": "Cell & Tissue Engineering"
      }
    ]
  },
  {
    "id": "cc6cd84c13061c45",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 471",
    "approvalStatus": "approved",
    "partnerUniversity": "Universit\u00e9 de Technologie de Compi\u00e9gne",
    "partnerUniversityKey": "universit de technologie de compi gne",
    "nusCourses": [
      {
        "code": "BN3402",
        "title": "Bio-Analytical Methods in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MS01 \u2013 Methods in Physical and Chemical Analysis",
        "code": "MS01",
        "title": "\u2013 Methods in Physical and Chemical Analysis"
      }
    ]
  },
  {
    "id": "5e6e2452635ac6d7",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 472",
    "approvalStatus": "approved",
    "partnerUniversity": "Universit\u00e9 de Technologie de Compi\u00e9gne",
    "partnerUniversityKey": "universit de technologie de compi gne",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BT21 - Biotechnologies Et Produits Noveaux",
        "code": "BT21",
        "title": "Biotechnologies Et Produits Noveaux"
      }
    ]
  },
  {
    "id": "4738b799ade551d8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 473",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Auckland",
    "partnerUniversityKey": "university of auckland",
    "nusCourses": [
      {
        "code": "BN2102",
        "title": "Bioengineering Data Analysis"
      }
    ],
    "partnerCourses": [
      {
        "display": "ENGSCI 314 \u2013 Mathematical Modelling 3ES"
      }
    ]
  },
  {
    "id": "7a58c2e17c731ad6",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 474",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Auckland",
    "partnerUniversityKey": "university of auckland",
    "nusCourses": [
      {
        "code": "BN3202",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOMENG 771 Musculoskeletal and Orthopaedic Biomechanics"
      }
    ]
  },
  {
    "id": "76c161d40f7323d4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 475",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Auckland",
    "partnerUniversityKey": "university of auckland",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "MEDSCI 733 Advanced Methods in Cell Physiology"
      }
    ]
  },
  {
    "id": "db8ef45a867c532b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 476",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Auckland",
    "partnerUniversityKey": "university of auckland",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "MEDSCI 726 - Measurement in Biomedical Science"
      }
    ]
  },
  {
    "id": "cb3ebccd4cbb6467",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 481",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Auckland",
    "partnerUniversityKey": "university of auckland",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOMENG 361 \u2013 Tissue and molecular Bioengineering"
      }
    ]
  },
  {
    "id": "5ed1932f75ca9d46",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 485",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Auckland",
    "partnerUniversityKey": "university of auckland",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "MEDSCI 303 Drug Disposition and Kinetic"
      }
    ]
  },
  {
    "id": "19856e93593220f4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 482",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Auckland",
    "partnerUniversityKey": "university of auckland",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "ENGGEN 771 \u2013 Medical Devices practice"
      }
    ]
  },
  {
    "id": "ef3943c0d151a8eb",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 483",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Auckland",
    "partnerUniversityKey": "university of auckland",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MEDSCI704 Stem Cells and Development",
        "code": "MEDSCI704",
        "title": "Stem Cells and Development"
      }
    ]
  },
  {
    "id": "115c091019261304",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 477",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Auckland",
    "partnerUniversityKey": "university of auckland",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "MEDSCI 309 Biophysics of Nerve and Muscle"
      }
    ]
  },
  {
    "id": "29bf824873d52c12",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 484",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Auckland",
    "partnerUniversityKey": "university of auckland",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "MEDSCI 309 Biophysics of Nerve and Muscle"
      }
    ]
  },
  {
    "id": "1caf65489691326c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 480",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Auckland",
    "partnerUniversityKey": "university of auckland",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics and Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "PHYSICS 380 - Biophysical Technologies"
      }
    ]
  },
  {
    "id": "16bb26b70fc0369f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 478",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Auckland",
    "partnerUniversityKey": "university of auckland",
    "nusCourses": [
      {
        "code": "BN5201",
        "title": "Advanced Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "CHEMMAT 753 Biomaterials and Applications"
      }
    ]
  },
  {
    "id": "ded32304559e28f2",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 479",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Auckland",
    "partnerUniversityKey": "university of auckland",
    "nusCourses": [
      {
        "code": "BN5205",
        "title": "COMPUTATIONAL BIOMECHANICS"
      }
    ],
    "partnerCourses": [
      {
        "display": "ENGSCI 753 Computational Techniques in Mechanics and Bioengineering"
      }
    ]
  },
  {
    "id": "b31508889bfc973e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 486",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Auckland",
    "partnerUniversityKey": "university of auckland",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "MEDSCI 703 Advanced Biomedical Imaging"
      }
    ]
  },
  {
    "id": "7b086cad24a68103",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 487",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Birmingham",
    "partnerUniversityKey": "university of birmingham",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "04 17191 Biomaterials",
        "code": "04",
        "title": "17191 Biomaterials"
      }
    ]
  },
  {
    "id": "10c3410f01b8c62a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 489",
    "approvalStatus": "approved",
    "partnerUniversity": "University of British Columbia",
    "partnerUniversityKey": "university of british columbia",
    "nusCourses": [
      {
        "code": "BN3202",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "KIN351 Mechanical Properties of Tissues",
        "code": "KIN351",
        "title": "Mechanical Properties of Tissues"
      }
    ]
  },
  {
    "id": "06f6b27dcac18528",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 490",
    "approvalStatus": "approved",
    "partnerUniversity": "University of British Columbia",
    "partnerUniversityKey": "university of british columbia",
    "nusCourses": [
      {
        "code": "BN3202",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMEG 330 Biomechanics II"
      }
    ]
  },
  {
    "id": "16fea95de93bd544",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 488",
    "approvalStatus": "approved",
    "partnerUniversity": "University of British Columbia",
    "partnerUniversityKey": "university of british columbia",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "MTRL 495 - Biomaterials"
      }
    ]
  },
  {
    "id": "b7245bc23cb2a8e6",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 500",
    "approvalStatus": "approved",
    "partnerUniversity": "University of British Columbia",
    "partnerUniversityKey": "university of british columbia",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "CHBE 346 Chemical and Biological Engineering Thermodynamics"
      }
    ]
  },
  {
    "id": "099ad037a5e5ff7d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 496",
    "approvalStatus": "approved",
    "partnerUniversity": "University of British Columbia",
    "partnerUniversityKey": "university of british columbia",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "PHYS437 \u2013 Physics of Biocellular Structure",
        "code": "PHYS437",
        "title": "\u2013 Physics of Biocellular Structure"
      }
    ]
  },
  {
    "id": "9d783da4fa215a47",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 497",
    "approvalStatus": "approved",
    "partnerUniversity": "University of British Columbia",
    "partnerUniversityKey": "university of british columbia",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOC 304 Contemporary Biochemical Research"
      }
    ]
  },
  {
    "id": "affa36938967193c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 498",
    "approvalStatus": "approved",
    "partnerUniversity": "University of British Columbia",
    "partnerUniversityKey": "university of british columbia",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "EECE 230 - Selected Topics in Biomedical Engineering"
      }
    ]
  },
  {
    "id": "28cb307637ccb958",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 499",
    "approvalStatus": "approved",
    "partnerUniversity": "University of British Columbia",
    "partnerUniversityKey": "university of british columbia",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "APSC 278 Engineering Materials"
      }
    ]
  },
  {
    "id": "235f401f0996510a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 491",
    "approvalStatus": "approved",
    "partnerUniversity": "University of British Columbia",
    "partnerUniversityKey": "university of british columbia",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOL425 Biomechanics",
        "code": "BIOL425",
        "title": "Biomechanics"
      }
    ]
  },
  {
    "id": "d7cae3ce2495ad3b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 492",
    "approvalStatus": "approved",
    "partnerUniversity": "University of British Columbia",
    "partnerUniversityKey": "university of british columbia",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "MECH435 - Orthopaedic Biomechanics",
        "code": "MECH435",
        "title": "Orthopaedic Biomechanics"
      }
    ]
  },
  {
    "id": "f1db411d44b75705",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 493",
    "approvalStatus": "approved",
    "partnerUniversity": "University of British Columbia",
    "partnerUniversityKey": "university of british columbia",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "MECH 433 Biofluids"
      }
    ]
  },
  {
    "id": "1151bc1df108a5e7",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 494",
    "approvalStatus": "approved",
    "partnerUniversity": "University of British Columbia",
    "partnerUniversityKey": "university of british columbia",
    "nusCourses": [
      {
        "code": "BN4404",
        "title": "Biomicroelectronimechanical Systems- BioMEMs"
      }
    ],
    "partnerCourses": [
      {
        "display": "ELEC 473 Biological Micro Electro Mechanical Systems"
      }
    ]
  },
  {
    "id": "c0e05794f867e9de",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 495",
    "approvalStatus": "approved",
    "partnerUniversity": "University of British Columbia",
    "partnerUniversityKey": "university of british columbia",
    "nusCourses": [
      {
        "code": "BN5201",
        "title": "Advanced Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "MMAT595 \u2013 Advanced Biomaterials",
        "code": "MMAT595",
        "title": "\u2013 Advanced Biomaterials"
      }
    ]
  },
  {
    "id": "65d767aec52fa6ec",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 501",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Calgary",
    "partnerUniversityKey": "university of calgary",
    "nusCourses": [
      {
        "code": "BN3201",
        "title": "Introduction to Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "ENME523 - Biomechanics of Joints",
        "code": "ENME523",
        "title": "Biomechanics of Joints"
      }
    ]
  },
  {
    "id": "20affa31ebfc195b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 502",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Calgary",
    "partnerUniversityKey": "university of calgary",
    "nusCourses": [
      {
        "code": "BN3201",
        "title": "Introduction to Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "KNES263 - Quantitative Biomechanics",
        "code": "KNES263",
        "title": "Quantitative Biomechanics"
      }
    ]
  },
  {
    "id": "c146a168d4e63726",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 520",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Calgary",
    "partnerUniversityKey": "university of calgary",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMEN 511 Biomaterials and Biocompatibility"
      }
    ]
  },
  {
    "id": "f79db030c280edfd",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 503",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Calgary",
    "partnerUniversityKey": "university of calgary",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BEMN505 - Introduction to Biomedical Imaging and Application",
        "code": "BEMN505",
        "title": "Introduction to Biomedical Imaging and Application"
      }
    ]
  },
  {
    "id": "34a11fa31bbd2566",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 504",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Calgary",
    "partnerUniversityKey": "university of calgary",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "ENEL623 \u2013 Biomedical Instrumentation",
        "code": "ENEL623",
        "title": "\u2013 Biomedical Instrumentation"
      }
    ]
  },
  {
    "id": "9f6d241b6ea4f6d5",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 505",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Calgary",
    "partnerUniversityKey": "university of calgary",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "ENEL469 \u2013 Analog Electronic Circuits",
        "code": "ENEL469",
        "title": "\u2013 Analog Electronic Circuits"
      }
    ]
  },
  {
    "id": "bc73af84a265308f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 506",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Calgary",
    "partnerUniversityKey": "university of calgary",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "ENEL 569 Electronic Systems and Applications"
      }
    ]
  },
  {
    "id": "f6d47f913c610335",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 515",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Calgary",
    "partnerUniversityKey": "university of calgary",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMEN515 \u2013 Bioengineering Methods in Systems Biology and Physiology",
        "code": "BMEN515",
        "title": "\u2013 Bioengineering Methods in Systems Biology and Physiology"
      }
    ]
  },
  {
    "id": "8234ac071c86e05f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 509",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Calgary",
    "partnerUniversityKey": "university of calgary",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOL331- Introduction to Molecular and Cellula",
        "code": "BIOL331-",
        "title": "Introduction to Molecular and Cellula"
      }
    ]
  },
  {
    "id": "8dffc349e05101a8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 510",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Calgary",
    "partnerUniversityKey": "university of calgary",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMEN103 - Health Care Management",
        "code": "BMEN103",
        "title": "Health Care Management"
      }
    ]
  },
  {
    "id": "65cd21f815985748",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 511",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Calgary",
    "partnerUniversityKey": "university of calgary",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMEN515 - Bioengineering Systems Physiology Modiling",
        "code": "BMEN515",
        "title": "Bioengineering Systems Physiology Modiling"
      }
    ]
  },
  {
    "id": "a405cc6dfb6073d6",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 512",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Calgary",
    "partnerUniversityKey": "university of calgary",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMEN509 \u2013 Introduction to Biomedical Imaging and Applications",
        "code": "BMEN509",
        "title": "\u2013 Introduction to Biomedical Imaging and Applications"
      }
    ]
  },
  {
    "id": "4080ab42cab5eea7",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 513",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Calgary",
    "partnerUniversityKey": "university of calgary",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMEN309 \u2013 Anatomy and Physiology for Engineers",
        "code": "BMEN309",
        "title": "\u2013 Anatomy and Physiology for Engineers"
      }
    ]
  },
  {
    "id": "b22758ba6ae88af4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 514",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Calgary",
    "partnerUniversityKey": "university of calgary",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "ENEL563 \u2013 Biomedical Signal Analysis",
        "code": "ENEL563",
        "title": "\u2013 Biomedical Signal Analysis"
      }
    ]
  },
  {
    "id": "4551d7986fc60b8a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 516",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Calgary",
    "partnerUniversityKey": "university of calgary",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "KNES 259 Human Anatomy and Physiology I"
      }
    ]
  },
  {
    "id": "05c7c5423d52ee84",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 507",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Calgary",
    "partnerUniversityKey": "university of calgary",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMEN407 - Cell Culture & Tissue Engineering",
        "code": "BMEN407",
        "title": "Cell Culture & Tissue Engineering"
      }
    ]
  },
  {
    "id": "bf9b1ab6143c7bc9",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 508",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Calgary",
    "partnerUniversityKey": "university of calgary",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "ENCH541 - Intro Cell & Tissue Engineering",
        "code": "ENCH541",
        "title": "Intro Cell & Tissue Engineering"
      }
    ]
  },
  {
    "id": "b7a1abe3be3378ff",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 517",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Calgary",
    "partnerUniversityKey": "university of calgary",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "NEUR411 \u2013 Cellular and Systems Neuroscience",
        "code": "NEUR411",
        "title": "\u2013 Cellular and Systems Neuroscience"
      }
    ]
  },
  {
    "id": "c75fb61c09f5bca9",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 519",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Calgary",
    "partnerUniversityKey": "university of calgary",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMEN407 Cell Culture & Tissue Engineering",
        "code": "BMEN407",
        "title": "Cell Culture & Tissue Engineering"
      }
    ]
  },
  {
    "id": "df9c84cbbb715db2",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 521",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Calgary",
    "partnerUniversityKey": "university of calgary",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMEN 585 Molecular, Cellular and Tissue Engineering"
      }
    ]
  },
  {
    "id": "ffac1295aa504c16",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 518",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Calgary",
    "partnerUniversityKey": "university of calgary",
    "nusCourses": [
      {
        "code": "BN4404",
        "title": "Biomicroelectronimechanical Systems- BioMEMs"
      }
    ],
    "partnerCourses": [
      {
        "display": "ENMF 529 Introduction to Microelectromechanical Systems"
      }
    ]
  },
  {
    "id": "de360202b5fed15b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 522",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Calgary",
    "partnerUniversityKey": "university of calgary",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMEN509 \u2013 Introduction to Biomedical Imaging and Applications",
        "code": "BMEN509",
        "title": "\u2013 Introduction to Biomedical Imaging and Applications"
      }
    ]
  },
  {
    "id": "ddde61bd1537c603",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 527",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Berkeley)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN2102",
        "title": "Bioengineering Data Analysis"
      }
    ],
    "partnerCourses": [
      {
        "display": "141 Intro to Biostatistics",
        "code": "141",
        "title": "Intro to Biostatistics"
      }
    ]
  },
  {
    "id": "1459bb43a8756cc4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 528",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Berkeley)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN2102",
        "title": "Bioengineering Data Analysis"
      }
    ],
    "partnerCourses": [
      {
        "display": "PB HLTH 141 \u2013 Introduction to Biostatistics"
      }
    ]
  },
  {
    "id": "3cd5e3b2622c5e9e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 574",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (San Diego)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN2102",
        "title": "Bioengineering Data Analysis"
      }
    ],
    "partnerCourses": [
      {
        "display": "MA 186 - Probability Statistics for Bioinformatics (4)"
      }
    ]
  },
  {
    "id": "ba8e8e82b09214a1",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 529",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Berkeley)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN2201",
        "title": "Quantitative Physiology for Bioengineers"
      }
    ],
    "partnerCourses": [
      {
        "display": "MCELLBI W32 Introduction to Human Physiology"
      }
    ]
  },
  {
    "id": "2796e1f5b0e08037",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 530",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Berkeley)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN2201",
        "title": "Quantitative Physiology for Bioengineers"
      }
    ],
    "partnerCourses": [
      {
        "display": "INTEGBI 132L - Mammalian Physiology Laboratory"
      }
    ]
  },
  {
    "id": "b1273f641c67137a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 531",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Berkeley)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN2201",
        "title": "Quantitative Physiology for Bioengineers"
      }
    ],
    "partnerCourses": [
      {
        "display": "INTEGBI 132 Survey of Human Physiology"
      }
    ]
  },
  {
    "id": "693dfd02bd19822d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 595",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California, Irvine",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN2201",
        "title": "Quantitative Physiology for Bioengineers"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME 121 Quantitative Physiology: Organ Transport System"
      }
    ]
  },
  {
    "id": "cfa1cfcff69bcc13",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 532",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Berkeley)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3201",
        "title": "Introduction to Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "Bioengineering 102"
      }
    ]
  },
  {
    "id": "7774816d11203928",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 575",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (San Diego)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3201",
        "title": "Introduction to Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BENG 112A Biomechanics"
      }
    ]
  },
  {
    "id": "43bab66f53787fb9",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 525",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "MAT SCI CM180 Introduction to Biomaterials"
      }
    ]
  },
  {
    "id": "f6430e88468128cf",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 526",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIO ENG 111 Functional Biomaterial Development and Characterization"
      }
    ]
  },
  {
    "id": "ca85a10afe85ee83",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 533",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Berkeley)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG C118 Biological Performance of Materials"
      }
    ]
  },
  {
    "id": "2339fccfa061568e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 534",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Berkeley)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "MSE 118C Biological Performance of Materials"
      }
    ]
  },
  {
    "id": "56f2a3f79265ed1f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 543",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Davis)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM 109 - Biomaterials"
      }
    ]
  },
  {
    "id": "da85c5ef26c81545",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 556",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Davis)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM 120 Introduction to Material Science for Biomedical Engineers"
      }
    ]
  },
  {
    "id": "7920210a5875faa3",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 565",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Los Angeles)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG CM180 Introdcution to Biomaterials"
      }
    ]
  },
  {
    "id": "8826799a177f144a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 576",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (San Diego)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BENG186A - Principles of Biomaterials Design",
        "code": "BENG186A",
        "title": "Principles of Biomaterials Design"
      }
    ]
  },
  {
    "id": "52b235071dc5d483",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 598",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California, Irvine",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "CBEMS 119 Biomaterials Structural Biology and Assembly"
      }
    ]
  },
  {
    "id": "bb88a4c1343be665",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 535",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Berkeley)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOE101 Instrumentation in Biology and Medicine",
        "code": "BIOE101",
        "title": "Instrumentation in Biology and Medicine"
      }
    ]
  },
  {
    "id": "95398ef4c8842709",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 567",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Riverside)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "EE 100A Electronic Circuits"
      }
    ]
  },
  {
    "id": "902caa7363057d18",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 577",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (San Diego)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BENG186B - Principles of Bioinstrumentation Design",
        "code": "BENG186B",
        "title": "Principles of Bioinstrumentation Design"
      }
    ]
  },
  {
    "id": "78a71c1e011c47ba",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 596",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California, Irvine",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME 140. Design of Biomedical Electronics"
      }
    ]
  },
  {
    "id": "0684c8223b2f58ed",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 540",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Berkeley)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOE104. Biological Transport Phenomena.",
        "code": "BIOE104.",
        "title": "Biological Transport Phenomena."
      }
    ]
  },
  {
    "id": "c4f1eaae9a313e46",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 558",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Davis)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM 106 - Biotransport Phenomena"
      }
    ]
  },
  {
    "id": "f7fd858ab316285c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 571",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Riverside)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "CHE 100"
      }
    ]
  },
  {
    "id": "8b4f44f3bfbcdd3d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 578",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (San Diego)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "BENG103B - Bioengineering Mass Transfer",
        "code": "BENG103B",
        "title": "Bioengineering Mass Transfer"
      }
    ]
  },
  {
    "id": "b932ccdf6f42b95c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 584",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (San Diego)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG 110 Biotransport and Bioreaction Processes"
      }
    ]
  },
  {
    "id": "6351bfb9100f4cd3",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 585",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (San Diego)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "BENG 130. Molecular Physical Chemistry"
      }
    ]
  },
  {
    "id": "ad6252f7fe8855b2",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 591",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (San Diego)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "BENG161B \u2013 Biochemical Engineering",
        "code": "BENG161B",
        "title": "\u2013 Biochemical Engineering"
      }
    ]
  },
  {
    "id": "a0ae90e82d9fc5da",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 594",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California Los Angeles",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG 110 Biotransport and Reaction Processes"
      }
    ]
  },
  {
    "id": "f2c0708f9fcc0a9d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 601",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California, Irvine",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "CBEMS 125B Heat Transfer"
      }
    ]
  },
  {
    "id": "19f4fd0d8c9f4329",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 541",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Berkeley)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG164 - Optics and Microscopy",
        "code": "BIOENG164",
        "title": "Optics and Microscopy"
      }
    ]
  },
  {
    "id": "37f3e841316f1002",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 542",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Berkeley)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOE113. Stem Cells and Technologies",
        "code": "BIOE113.",
        "title": "Stem Cells and Technologies"
      }
    ]
  },
  {
    "id": "404552831893b463",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 559",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Davis)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM111. Biomedical Instrumentation Laboratory",
        "code": "BIM111.",
        "title": "Biomedical Instrumentation Laboratory"
      }
    ]
  },
  {
    "id": "5d136828594156b1",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 560",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Davis)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM 212. Biomedical Heat and Mass Transport Processes"
      }
    ]
  },
  {
    "id": "c1cb28580c2ceb81",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 561",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Davis)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM 145 Immuno-Engineering"
      }
    ]
  },
  {
    "id": "54bcc2a7a559dd20",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 562",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Davis)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM 202. Cell and Molecular Biology for Engineers"
      }
    ]
  },
  {
    "id": "538c09b896939742",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 563",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Davis)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "EMS 147 PRINCIPLES OF POLYMER MATERIALS"
      }
    ]
  },
  {
    "id": "d87a67d787c75837",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 573",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Riverside)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIEN 166 Bioinspired Engineering for Sustainable Energy"
      }
    ]
  },
  {
    "id": "0c9bfd8373d6e29d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 587",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (San Diego)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Foundations of Biomedical Imaging"
      }
    ]
  },
  {
    "id": "d568de6d11bf386f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 588",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (San Diego)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BENG 141 Biomedical Optics and Imaging"
      }
    ]
  },
  {
    "id": "150903e3f0cad715",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 589",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (San Diego)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BENG161B - Biochemical Engineering",
        "code": "BENG161B",
        "title": "Biochemical Engineering"
      }
    ]
  },
  {
    "id": "eb9d469488694e01",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 590",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (San Diego)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BENG/BIMM/CSE/Chem 184. Computational Molecular Biology"
      }
    ]
  },
  {
    "id": "53c5e039a4b501f6",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 523",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Tissue Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM 141 Cell & Tissue Mechanics"
      }
    ]
  },
  {
    "id": "1605bbf72362b9dc",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 524",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BENG 112A. Tissue Biomechanics (4)"
      }
    ]
  },
  {
    "id": "f1dea88da4a069e2",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 536",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Berkeley)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Biothermodynamics & Transport Processes"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOE C119. Orthopedic Biomechanics"
      }
    ]
  },
  {
    "id": "020e9c84fcb5369d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 544",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Davis)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM126. Tissue Mechanics",
        "code": "BIM126.",
        "title": "Tissue Mechanics"
      }
    ]
  },
  {
    "id": "89b1c3670890519c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 568",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Riverside)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIEN 137 Advanced Biomechanics (Technical Elective)"
      }
    ]
  },
  {
    "id": "505e920ec30a4a85",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 579",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (San Diego)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BENG 109 Bioengineering Statics and Dynamics"
      }
    ]
  },
  {
    "id": "29e34e8456e329e7",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 582",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (San Diego)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM 120 Tissue Mechanics"
      }
    ]
  },
  {
    "id": "8368cb4984693d5e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 545",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Davis)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM 212. Biomedical Heat and Mass Transport Processes"
      }
    ]
  },
  {
    "id": "e72c50c7d6842ef5",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 537",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Berkeley)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOE 116 Cell and Tissue Engineering"
      }
    ]
  },
  {
    "id": "6b71789b12942e62",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 580",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (San Diego)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG C185 Introduction to Tissue Engineering"
      }
    ]
  },
  {
    "id": "46f3f6647232e49c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 581",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (San Diego)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BENG241A - Foundations of Tissue Engineering Science",
        "code": "BENG241A",
        "title": "Foundations of Tissue Engineering Science"
      }
    ]
  },
  {
    "id": "0c14c9d1fd74f6b0",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 592",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California Los Angeles",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG C185 Introduction to Tissue Engineering"
      }
    ]
  },
  {
    "id": "aa8c62c5e25964a6",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 593",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California Los Angeles",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BENG 166A Cell and Tissue Engineering"
      }
    ]
  },
  {
    "id": "ef207ff1ed6b8a61",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 539",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Berkeley)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOE116 - Cell & Tissue Engineering",
        "code": "BIOE116",
        "title": "Cell & Tissue Engineering"
      }
    ]
  },
  {
    "id": "0e65dccee5ef5a5c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 546",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Davis)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM189A - Cell and Molecular Engineering",
        "code": "BIM189A",
        "title": "Cell and Molecular Engineering"
      }
    ]
  },
  {
    "id": "92ff170d70767f57",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 547",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Davis)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM 161A Biomolecular Engineering"
      }
    ]
  },
  {
    "id": "a96af96bb42a1ff0",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 548",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Davis)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM173 - Cell and Tissue Engineering",
        "code": "BIM173",
        "title": "Cell and Tissue Engineering"
      }
    ]
  },
  {
    "id": "98a88f243a0b2f63",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 549",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Davis)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM 212. Biomedical Heat and Mass Transport Processes"
      }
    ]
  },
  {
    "id": "2b6f6143c4e1bb3c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 550",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Davis)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM 216 Advanced Topics in Cellular Engineering"
      }
    ]
  },
  {
    "id": "d6ab2ee956040a67",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 557",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Davis)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM 202. Cell and Molecular Biology for Engineers"
      }
    ]
  },
  {
    "id": "55bb79f510dd06e2",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 572",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Riverside)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIEN 125 BIOTECHNOL&MOLEC BIOENGINEERNG"
      }
    ]
  },
  {
    "id": "b756738bce7ee992",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 586",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (San Diego)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "166A. Cell and Tissue Engineering",
        "code": "166A.",
        "title": "Cell and Tissue Engineering"
      }
    ]
  },
  {
    "id": "327bb531edf93692",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 538",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Berkeley)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4404",
        "title": "Biomicroelectronimechanical Systems- BioMEMs"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOE121 Introduction to Micro and Nanobiotechnology: BioMEMS",
        "code": "BIOE121",
        "title": "Introduction to Micro and Nanobiotechnology: BioMEMS"
      }
    ]
  },
  {
    "id": "f427d2aabf2744ae",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 551",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Davis)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4404",
        "title": "Biomicroelectronimechanical Systems- BioMEMs"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM 118 Micro-Nano Electromechanical Systems"
      }
    ]
  },
  {
    "id": "dc01e2805e4aa31d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 552",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Davis)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4404",
        "title": "Biomicroelectronimechanical Systems- BioMEMs"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM189C - Biomedical Engineering",
        "code": "BIM189C",
        "title": "Biomedical Engineering"
      }
    ]
  },
  {
    "id": "a5ad5346a773a2af",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 566",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Los Angeles)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4404",
        "title": "Biomicroelectronimechanical Systems- BioMEMs"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG M150L Introduction to Micromachining and Microelectromechanical Systems Laboratory"
      }
    ]
  },
  {
    "id": "a5512bf67c1fb134",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 597",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California, Irvine",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4404",
        "title": "Biomicroelectronimechanical Systems- BioMEMs"
      }
    ],
    "partnerCourses": [
      {
        "display": "ENGRMAE 153 Advanced BIOMEMS Manufacturing Techniques"
      }
    ]
  },
  {
    "id": "2c3d3cc6bec6d312",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 555",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Davis)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics and Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM 258 Adva Biophotonics"
      }
    ]
  },
  {
    "id": "28314e2447ba84c9",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 570",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Riverside)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics and Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIEN 142 Introductory Biomedical Optical Imaging"
      }
    ]
  },
  {
    "id": "07184d59eabbf50a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 599",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California, Irvine",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics and Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME 136 Engineering Optics for Medical Applications"
      }
    ]
  },
  {
    "id": "50d3245c4c14ff49",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 600",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California, Irvine",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics and Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME 138 Spectroscopy and Imaging of Biological Systems"
      }
    ]
  },
  {
    "id": "3aef78b1ff568bb1",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 553",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Davis)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN5104",
        "title": "QUANTITATIVE PHYSIOLOGY PRINCIPLES IN BIOENGINEERING"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM 116 BME Physiology"
      }
    ]
  },
  {
    "id": "ca191258d1f1aa94",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 554",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Davis)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN5201",
        "title": "Advanced Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM 211: Polymeric Biomaterials"
      }
    ]
  },
  {
    "id": "a2264fb8d7b51621",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 583",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (San Diego)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN5201",
        "title": "Advanced Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "186A-Principles of Biomaterials Design (4)",
        "code": "186A-Principles",
        "title": "of Biomaterials Design (4)"
      }
    ]
  },
  {
    "id": "540e049f1f45cc8f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 564",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Davis)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIM 242 Introduction to Medical Imaging"
      }
    ]
  },
  {
    "id": "88e8c101e576ec77",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 569",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California (Riverside)",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "BN5210",
        "title": "Biosensors and Biochips"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIEN 167 MEDICAL DIAGNOSTICS"
      }
    ]
  },
  {
    "id": "3fd80d2c34f83a06",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 871",
    "approvalStatus": "approved",
    "partnerUniversity": "University of California",
    "partnerUniversityKey": "university of california",
    "nusCourses": [
      {
        "code": "EX2000",
        "title": "Dummy UEM"
      }
    ],
    "partnerCourses": [
      {
        "display": "ANS 042 Introductory Companion Animal Biology"
      }
    ]
  },
  {
    "id": "e23bc49bf9e698b0",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 605",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Cambridge",
    "partnerUniversityKey": "university of cambridge",
    "nusCourses": [
      {
        "code": "BN2201",
        "title": "Quantitative Physiology for Bioengineers"
      }
    ],
    "partnerCourses": [
      {
        "display": "3G2: Mathematical Physiology",
        "code": "3G2:",
        "title": "Mathematical Physiology"
      }
    ]
  },
  {
    "id": "f2ca37b1e7c7bd50",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 604",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Cambridge",
    "partnerUniversityKey": "university of cambridge",
    "nusCourses": [
      {
        "code": "BN2401",
        "title": "Biosignals Processing"
      }
    ],
    "partnerCourses": [
      {
        "display": "3F1: Signals & Systems",
        "code": "3F1:",
        "title": "Signals & Systems"
      }
    ]
  },
  {
    "id": "b26bb4d01705fca4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 602",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Cambridge",
    "partnerUniversityKey": "university of cambridge",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "Module 3G5 - Biomaterials"
      }
    ]
  },
  {
    "id": "d7d4fb7d4b1397ea",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 603",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Cambridge",
    "partnerUniversityKey": "university of cambridge",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "3B3: Switch-mode Electronics",
        "code": "3B3:",
        "title": "Switch-mode Electronics"
      }
    ]
  },
  {
    "id": "f82bf8fc8facd686",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 607",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Cambridge",
    "partnerUniversityKey": "university of cambridge",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "3G3 Introduction to Neuroscience",
        "code": "3G3",
        "title": "Introduction to Neuroscience"
      }
    ]
  },
  {
    "id": "f2563bdcb16afc40",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 608",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Cambridge",
    "partnerUniversityKey": "university of cambridge",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "3G1: Introduction to Molecular Bioengineering",
        "code": "3G1:",
        "title": "Introduction to Molecular Bioengineering"
      }
    ]
  },
  {
    "id": "f1021035af6733d5",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 611",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Connecticut",
    "partnerUniversityKey": "university of connecticut",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME3700 Biomaterials",
        "code": "BME3700",
        "title": "Biomaterials"
      }
    ]
  },
  {
    "id": "dad51bf694cee8c2",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 610",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Connecticut",
    "partnerUniversityKey": "university of connecticut",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME4985-003 Special Topics: Computational Genomics",
        "code": "BME4985-003",
        "title": "Special Topics: Computational Genomics"
      }
    ]
  },
  {
    "id": "5b262ece56074f2e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 609",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Connecticut",
    "partnerUniversityKey": "university of connecticut",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME4710 Introduction to Tissue Engineering",
        "code": "BME4710",
        "title": "Introduction to Tissue Engineering"
      }
    ]
  },
  {
    "id": "620b5d6d5ec5343a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 612",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Glasgow",
    "partnerUniversityKey": "university of glasgow",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "0DMY - Materials Engineering M5"
      }
    ]
  },
  {
    "id": "cb0f8d7b7cb84a3e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 613",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Glasgow",
    "partnerUniversityKey": "university of glasgow",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "PHYS4013 Medical Imaging",
        "code": "PHYS4013",
        "title": "Medical Imaging"
      }
    ]
  },
  {
    "id": "900a07577ec29f53",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 616",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Hong Kong",
    "partnerUniversityKey": "university of hong kong",
    "nusCourses": [
      {
        "code": "BN2102",
        "title": "Bioengineering Data Analysis"
      }
    ],
    "partnerCourses": [
      {
        "display": "IMSE 2132 Statistical Analysis"
      }
    ]
  },
  {
    "id": "d4430b612a34b5c4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 615",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Hong Kong",
    "partnerUniversityKey": "university of hong kong",
    "nusCourses": [
      {
        "code": "BN2401",
        "title": "Biosignals Processing"
      }
    ],
    "partnerCourses": [
      {
        "display": "MEDE 2500 Biomedical Signals and Linear systems"
      }
    ]
  },
  {
    "id": "a4cc6221509c3da3",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 617",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Hong Kong",
    "partnerUniversityKey": "university of hong kong",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "MEDE 3600 Biomaterials science and engineering"
      }
    ]
  },
  {
    "id": "83d8b7a6a2fa5a39",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 618",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Hong Kong",
    "partnerUniversityKey": "university of hong kong",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "MEDE 4500 Biomedical instrumentation"
      }
    ]
  },
  {
    "id": "88b6b2726a36f89e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 619",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Hong Kong",
    "partnerUniversityKey": "university of hong kong",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MECH6040 - Foundations of Nanotechnology",
        "code": "MECH6040",
        "title": "Foundations of Nanotechnology"
      }
    ]
  },
  {
    "id": "22e451f8b6af8c63",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 620",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Hong Kong",
    "partnerUniversityKey": "university of hong kong",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MEDE 4602 Molecular and Cellular biomechanics"
      }
    ]
  },
  {
    "id": "21d53a4a393a2014",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 614",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Hong Kong",
    "partnerUniversityKey": "university of hong kong",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MEDE3001 - Tissue Engineering",
        "code": "MEDE3001",
        "title": "Tissue Engineering"
      }
    ]
  },
  {
    "id": "73d580a4e05fbf0b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 621",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Leeds",
    "partnerUniversityKey": "university of leeds",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "MECH1430 \u2013 Engineering Materials 1",
        "code": "MECH1430",
        "title": "\u2013 Engineering Materials 1"
      }
    ]
  },
  {
    "id": "372561c2b879a016",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 622",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Leeds",
    "partnerUniversityKey": "university of leeds",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "MECH1280 Engineering Materials",
        "code": "MECH1280",
        "title": "Engineering Materials"
      }
    ]
  },
  {
    "id": "85da38eb682c90b6",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 623",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Leeds",
    "partnerUniversityKey": "university of leeds",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "MECH5490 Biomaterials",
        "code": "MECH5490",
        "title": "Biomaterials"
      }
    ]
  },
  {
    "id": "6553b4afb4d6e1c7",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 629",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Leeds",
    "partnerUniversityKey": "university of leeds",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "CHEM 2290 Equilibrium and Analysis: from Ions to Proteins"
      }
    ]
  },
  {
    "id": "a539e1fc1ba036c5",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 632",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Leeds",
    "partnerUniversityKey": "university of leeds",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "CHEM 2152 Chemical Kinetics and Thermodynamics"
      }
    ]
  },
  {
    "id": "4692cc08a6d54202",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 626",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Leeds",
    "partnerUniversityKey": "university of leeds",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BLGY 2201 Introduction to Bioinformatics"
      }
    ]
  },
  {
    "id": "9d1c99132aa3685a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 627",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Leeds",
    "partnerUniversityKey": "university of leeds",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BLGY 1211 Applied Biology and Agriculture"
      }
    ]
  },
  {
    "id": "b554ba388a9900b7",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 628",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Leeds",
    "partnerUniversityKey": "university of leeds",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMSC2214 Introduction to Toxicology",
        "code": "BMSC2214",
        "title": "Introduction to Toxicology"
      }
    ]
  },
  {
    "id": "77c0a0595a8605a9",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 624",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Leeds",
    "partnerUniversityKey": "university of leeds",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MECH2100 \u2013 Medical Engineering 2",
        "code": "MECH2100",
        "title": "\u2013 Medical Engineering 2"
      }
    ]
  },
  {
    "id": "9369cf39e4b78fe0",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 625",
    "approvalStatus": "approved",
    "partnerUniversity": "University of leeds",
    "partnerUniversityKey": "university of leeds",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "SPSC3035 Neurobiological Bases of Motor Control",
        "code": "SPSC3035",
        "title": "Neurobiological Bases of Motor Control"
      }
    ]
  },
  {
    "id": "d820226c6b822f30",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 630",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Leeds",
    "partnerUniversityKey": "university of leeds",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "MEDP 3517 Radionuclide Imaging"
      }
    ]
  },
  {
    "id": "fa2128723d7b4f59",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 631",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Leeds",
    "partnerUniversityKey": "university of leeds",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "MEDP 1001 Introduction to Medical Imaging"
      }
    ]
  },
  {
    "id": "3beeb36ab513d7d9",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 633",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Leeds",
    "partnerUniversityKey": "university of leeds",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "MEDP 3517 Radionuclide Imaging"
      }
    ]
  },
  {
    "id": "82c5d59e9c5b6818",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 634",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Leeds",
    "partnerUniversityKey": "university of leeds",
    "nusCourses": [
      {
        "code": "BN5209",
        "title": "NEUROSENSORS AND SIGNAL PROCESSING"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMSC 1210 Biology of the Mind"
      }
    ]
  },
  {
    "id": "e3ecdf5125edd1d7",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 869",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Leeds",
    "partnerUniversityKey": "university of leeds",
    "nusCourses": [
      {
        "code": "EX2000",
        "title": "Dummy UEM"
      }
    ],
    "partnerCourses": [
      {
        "display": "BLGY 2296 Human Genetics"
      }
    ]
  },
  {
    "id": "1a4d479e04b1a409",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 635",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Link\u00f6ping",
    "partnerUniversityKey": "university of link ping",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "TFTB40 Biomedical Materials",
        "code": "TFTB40",
        "title": "Biomedical Materials"
      }
    ]
  },
  {
    "id": "88730b171d882d37",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 636",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Link\u00f6ping",
    "partnerUniversityKey": "university of link ping",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "TFYA63 Materials for Biomedical Engineering; from nano- to macro-level.",
        "code": "TFYA63",
        "title": "Materials for Biomedical Engineering; from nano- to macro-level."
      }
    ]
  },
  {
    "id": "0f166c0ec71e8836",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 642",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Link\u00f6ping",
    "partnerUniversityKey": "university of link ping",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "NVFA 09 Pharmacology"
      }
    ]
  },
  {
    "id": "fa8adc39b009fcac",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 643",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Link\u00f6ping",
    "partnerUniversityKey": "university of link ping",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "TBME 04 Anatomy and Physiology"
      }
    ]
  },
  {
    "id": "f18fc711b2859214",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 644",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Link\u00f6ping",
    "partnerUniversityKey": "university of link ping",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "TFYA62 Introduction to Biosensor Technology",
        "code": "TFYA62",
        "title": "Introduction to Biosensor Technology"
      }
    ]
  },
  {
    "id": "69562369c19689ce",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 645",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Link\u00f6ping",
    "partnerUniversityKey": "university of link ping",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "TBME 03 Biochemistry and Cell Biology"
      }
    ]
  },
  {
    "id": "3fb2c1d96efb3b99",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 646",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Link\u00f6ping",
    "partnerUniversityKey": "university of link ping",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "TBMI 19 Medical Information Systems"
      }
    ]
  },
  {
    "id": "84d396681ac5649a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 637",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Link\u00f6ping",
    "partnerUniversityKey": "university of link ping",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "TBMT09 Physiological Pressures and Flows",
        "code": "TBMT09",
        "title": "Physiological Pressures and Flows"
      }
    ]
  },
  {
    "id": "bf10bb6739c81a98",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 647",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Link\u00f6ping",
    "partnerUniversityKey": "university of link ping",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "NBID64 Molecular Physiology and Cell Signaling Mechanisms",
        "code": "NBID64",
        "title": "Molecular Physiology and Cell Signaling Mechanisms"
      }
    ]
  },
  {
    "id": "691fbcd7ade7e927",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 640",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Link\u00f6ping",
    "partnerUniversityKey": "university of link ping",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics And Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "TBMT 36 Biomedical Optics"
      }
    ]
  },
  {
    "id": "b07cdd2b8f35d719",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 641",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Link\u00f6ping",
    "partnerUniversityKey": "university of link ping",
    "nusCourses": [
      {
        "code": "BN5104",
        "title": "QUANTITATIVE PHYSIOLOGY PRINCIPLES IN BIOENGINEERING"
      }
    ],
    "partnerCourses": [
      {
        "display": "TBME 04Anatomy and Physiology"
      }
    ]
  },
  {
    "id": "3caccbd0e803f415",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 638",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Link\u00f6ping",
    "partnerUniversityKey": "university of link ping",
    "nusCourses": [
      {
        "code": "BN5205",
        "title": "Computational Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "TMHL63 Introduction to Computational Mechanics",
        "code": "TMHL63",
        "title": "Introduction to Computational Mechanics"
      }
    ]
  },
  {
    "id": "9ff9838f071b386a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 648",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Link\u00f6ping",
    "partnerUniversityKey": "university of link ping",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "MEDICAL IMAGING SYSTEMS"
      }
    ],
    "partnerCourses": [
      {
        "display": "TBMI 02 Medical Image Analysis"
      }
    ]
  },
  {
    "id": "322057d6c8cab3a9",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 639",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Link\u00f6ping",
    "partnerUniversityKey": "university of link ping",
    "nusCourses": [
      {
        "code": "BN5210",
        "title": "Biosensors and Biochips"
      }
    ],
    "partnerCourses": [
      {
        "display": "TFTB34 Biosensor Technology",
        "code": "TFTB34",
        "title": "Biosensor Technology"
      }
    ]
  },
  {
    "id": "4cd28633c6a64e65",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 649",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Link\u00f6ping",
    "partnerUniversityKey": "university of link ping",
    "nusCourses": [
      {
        "code": "BN5210",
        "title": "Biosensors and Biochips"
      }
    ],
    "partnerCourses": [
      {
        "display": "TFYA 62 Introduction to Biosensor Technology"
      }
    ]
  },
  {
    "id": "06e3a5f25f7574ca",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 657",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Melbourne",
    "partnerUniversityKey": "university of melbourne",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "411201 - Introduction to Transport Processes",
        "code": "411201",
        "title": "Introduction to Transport Processes"
      }
    ]
  },
  {
    "id": "a6ed6c471f651b2d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 650",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Melbourne",
    "partnerUniversityKey": "university of melbourne",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "ELEN 90052 Advanced Signal Processing"
      }
    ]
  },
  {
    "id": "8bf5c96931d0f6ad",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 651",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Melbourne",
    "partnerUniversityKey": "university of melbourne",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMEN 90026 Clinical Trials and Regulations"
      }
    ]
  },
  {
    "id": "284ed079f812bcb2",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 652",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Melbourne",
    "partnerUniversityKey": "university of melbourne",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "411-334 - Biochemical/Enviromental Engineering1A",
        "code": "411-334",
        "title": "Biochemical/Enviromental Engineering1A"
      }
    ]
  },
  {
    "id": "1121fea50203ec9f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 654",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Melbourne",
    "partnerUniversityKey": "university of melbourne",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "COMP 90016 Computational Genomics"
      }
    ]
  },
  {
    "id": "7f8a2c6105a49f17",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 655",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Melbourne",
    "partnerUniversityKey": "university of melbourne",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMEN 20029 Soft Tissue and Cellular Biomechanics"
      }
    ]
  },
  {
    "id": "549ccd4ce4861b49",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 656",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Melbourne",
    "partnerUniversityKey": "university of melbourne",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMEN 90027 Systems and Synthetic Biology"
      }
    ]
  },
  {
    "id": "354086bb8b6f3701",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 660",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Melbourne",
    "partnerUniversityKey": "university of melbourne",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BCMB 30002 Functional Genomics and Bioinformatics"
      }
    ]
  },
  {
    "id": "b44a18e6a6417606",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 653",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Melbourne",
    "partnerUniversityKey": "university of melbourne",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "ENGR 90024 Computational Fluid Dynamics"
      }
    ]
  },
  {
    "id": "898ab48cbd21d95d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 659",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Melbourne",
    "partnerUniversityKey": "university of melbourne",
    "nusCourses": [
      {
        "code": "BN5205",
        "title": "COMPUTATIONAL BIOMECHANICS"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMEN 90029 Soft Tissue and Cellular Biomechanics"
      }
    ]
  },
  {
    "id": "7581d75d30703c52",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 658",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Melbourne",
    "partnerUniversityKey": "university of melbourne",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMEN 90021 Medical Imaging"
      }
    ]
  },
  {
    "id": "a9b6b18dd38a2fbd",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 661",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Minnesota",
    "partnerUniversityKey": "university of minnesota",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMEN 3311 Biomaterials"
      }
    ]
  },
  {
    "id": "0c15feeb8eb959cb",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 662",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Minnesota",
    "partnerUniversityKey": "university of minnesota",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "ChEn 5751 BIOCHEMICAL ENGINEERING"
      }
    ]
  },
  {
    "id": "f82d064155867e30",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 663",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Minnesota",
    "partnerUniversityKey": "university of minnesota",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BBE 5713 Biological Process Engineering"
      }
    ]
  },
  {
    "id": "22c0fee61a799e55",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 664",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Minnesota",
    "partnerUniversityKey": "university of minnesota",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BBE 4713 Biological Process Engineering"
      }
    ]
  },
  {
    "id": "5d9f77aae9766077",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 665",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Minnesota",
    "partnerUniversityKey": "university of minnesota",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMEn 5151 - Intro to BioMEMS and Medical Microdevices"
      }
    ]
  },
  {
    "id": "abc6c892cd1a762c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 666",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Minnesota",
    "partnerUniversityKey": "university of minnesota",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMEn 3111 Biomedical Transport Processes"
      }
    ]
  },
  {
    "id": "26fe052d4f9337a3",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 667",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Minnesota",
    "partnerUniversityKey": "university of minnesota",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Bmen5101 - ADVANCED BIOELECTRICITY AND INSTRUMENTATION",
        "code": "Bmen5101",
        "title": "ADVANCED BIOELECTRICITY AND INSTRUMENTATION"
      }
    ]
  },
  {
    "id": "82201f2f804cbc6e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 668",
    "approvalStatus": "approved",
    "partnerUniversity": "University of New South Wales",
    "partnerUniversityKey": "university of new south wales",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOM9333 - Cell and Tissue Engineering",
        "code": "BIOM9333",
        "title": "Cell and Tissue Engineering"
      }
    ]
  },
  {
    "id": "df2ded2c64acb097",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 669",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Nottingham",
    "partnerUniversityKey": "university of nottingham",
    "nusCourses": [
      {
        "code": "BN3201",
        "title": "Introduction to Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "H3CBIO - Biomechanics",
        "code": "H3CBIO",
        "title": "Biomechanics"
      }
    ]
  },
  {
    "id": "566f6acffce4647c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 670",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Nottingham",
    "partnerUniversityKey": "university of nottingham",
    "nusCourses": [
      {
        "code": "BN3201",
        "title": "Introduction to Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "MM3BIO Biomechanics",
        "code": "MM3BIO",
        "title": "Biomechanics"
      }
    ]
  },
  {
    "id": "f597b40677fe00ee",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 671",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Nottingham",
    "partnerUniversityKey": "university of nottingham",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "MM 4CMI Cell \u2013 Material interactions"
      }
    ]
  },
  {
    "id": "9449ff4330351be4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 672",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Nottingham",
    "partnerUniversityKey": "university of nottingham",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "MMME 4040 Advanced Applicationsof Biomaterials and Biomechanics"
      }
    ]
  },
  {
    "id": "b670e3edfc6c0c0e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 673",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Nottingham",
    "partnerUniversityKey": "university of nottingham",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "MM1IMM - Introduction to Medical Materials",
        "code": "MM1IMM",
        "title": "Introduction to Medical Materials"
      }
    ]
  },
  {
    "id": "c6786cf293002c2c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 674",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Nottingham",
    "partnerUniversityKey": "university of nottingham",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "F33SB5 - Diagnostic Medical Physics",
        "code": "F33SB5",
        "title": "Diagnostic Medical Physics"
      }
    ]
  },
  {
    "id": "4ad2726c71280599",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 685",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Nottingham",
    "partnerUniversityKey": "university of nottingham",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "H83BRE Bioreaction Engineering",
        "code": "H83BRE",
        "title": "Bioreaction Engineering"
      }
    ]
  },
  {
    "id": "71451edc1ee9cb20",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 687",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Nottingham",
    "partnerUniversityKey": "university of nottingham",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "MM3HTR Heat Transfer",
        "code": "MM3HTR",
        "title": "Heat Transfer"
      }
    ]
  },
  {
    "id": "5bfa882935fda361",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 688",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Nottingham",
    "partnerUniversityKey": "university of nottingham",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "CHEE 1035 Thermodtnamics and Heat Transfer"
      }
    ]
  },
  {
    "id": "2695e7f39253455d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 682",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Nottingham",
    "partnerUniversityKey": "university of nottingham",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "C42443 Developmental Biology",
        "code": "C42443",
        "title": "Developmental Biology"
      }
    ]
  },
  {
    "id": "3264ea908658051b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 683",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Nottingham",
    "partnerUniversityKey": "university of nottingham",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "C13693 Bioethics",
        "code": "C13693",
        "title": "Bioethics"
      }
    ]
  },
  {
    "id": "a3bb2a93f7cfb497",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 684",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Nottingham",
    "partnerUniversityKey": "university of nottingham",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "C73MMI Molecular Microbiology and Infections",
        "code": "C73MMI",
        "title": "Molecular Microbiology and Infections"
      }
    ]
  },
  {
    "id": "d6320b149dd99af3",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 675",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Nottingham",
    "partnerUniversityKey": "university of nottingham",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "MM3BIO Biomechanics",
        "code": "MM3BIO",
        "title": "Biomechanics"
      }
    ]
  },
  {
    "id": "e5deec1fc9930e6c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 676",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Nottingham",
    "partnerUniversityKey": "university of nottingham",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "MM4SBI - Spinal Biomechanics and Instrumentation",
        "code": "MM4SBI",
        "title": "Spinal Biomechanics and Instrumentation"
      }
    ]
  },
  {
    "id": "3d1de47f91b8f29a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 680",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Nottingham",
    "partnerUniversityKey": "university of nottingham",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "MM4SBP Spinal Biomechanics and Instrumentation",
        "code": "MM4SBP",
        "title": "Spinal Biomechanics and Instrumentation"
      }
    ]
  },
  {
    "id": "756e95af069f31fe",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 677",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Nottingham",
    "partnerUniversityKey": "university of nottingham",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "C72443 - Signals & Metabolic Regulation",
        "code": "C72443",
        "title": "Signals & Metabolic Regulation"
      }
    ]
  },
  {
    "id": "c99cff6ce201c7a8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 681",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Nottingham",
    "partnerUniversityKey": "university of nottingham",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "C72ISM Introductory Signals and Metabolic Regulation",
        "code": "C72ISM",
        "title": "Introductory Signals and Metabolic Regulation"
      }
    ]
  },
  {
    "id": "3cabadd6ca0306d1",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 678",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Nottingham",
    "partnerUniversityKey": "university of nottingham",
    "nusCourses": [
      {
        "code": "BN5201",
        "title": "Advanced Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "J5DCMI - Cell-Material Interactions",
        "code": "J5DCMI",
        "title": "Cell-Material Interactions"
      }
    ]
  },
  {
    "id": "4fbbbcda88c26a0e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 679",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Nottingham",
    "partnerUniversityKey": "university of nottingham",
    "nusCourses": [
      {
        "code": "BN5201",
        "title": "Advanced Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "MM4CMI Cell-Material Interactions",
        "code": "MM4CMI",
        "title": "Cell-Material Interactions"
      }
    ]
  },
  {
    "id": "d98c210cff13dd08",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 686",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Nottingham",
    "partnerUniversityKey": "university of nottingham",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "PHYS 4010 Functional Medical Imaging"
      }
    ]
  },
  {
    "id": "10359c540f72a281",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 689",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Ottawa",
    "partnerUniversityKey": "university of ottawa",
    "nusCourses": [
      {
        "code": "BN3202",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "APA 2114 Biomechanical Analysis of Human Movement"
      }
    ]
  },
  {
    "id": "3427dcc79eea754c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 690",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Ottawa",
    "partnerUniversityKey": "university of ottawa",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "MCG 3143 Bio-Fluid Mechanics"
      }
    ]
  },
  {
    "id": "77b0c11fbe3f3770",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 696",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Oxford",
    "partnerUniversityKey": "university of oxford",
    "nusCourses": [
      {
        "code": "BN2102",
        "title": "Bioengineering Data Analysis"
      }
    ],
    "partnerCourses": [
      {
        "display": "B14 04 Inference",
        "code": "B14",
        "title": "04 Inference"
      }
    ]
  },
  {
    "id": "2af434661514ad86",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 698",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Oxford",
    "partnerUniversityKey": "university of oxford",
    "nusCourses": [
      {
        "code": "BN2202",
        "title": "INTRODUCTION TO BIOTRANSPORT"
      }
    ],
    "partnerCourses": [
      {
        "display": "B17 02 Biomedical Fluids Mechanics",
        "code": "B17",
        "title": "02 Biomedical Fluids Mechanics"
      }
    ]
  },
  {
    "id": "0a32cbfb84c70bd3",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 697",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Oxford",
    "partnerUniversityKey": "university of oxford",
    "nusCourses": [
      {
        "code": "BN2401",
        "title": "Biosignals Processing"
      }
    ],
    "partnerCourses": [
      {
        "display": "C22 02 Biomedical Signal Processing",
        "code": "C22",
        "title": "02 Biomedical Signal Processing"
      }
    ]
  },
  {
    "id": "ed614bc5abe82803",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 691",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Oxford",
    "partnerUniversityKey": "university of oxford",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "c2302: Solid Mechanics for Biomaterials",
        "code": "c2302:",
        "title": "Solid Mechanics for Biomaterials"
      }
    ]
  },
  {
    "id": "325125611c9c17ac",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 694",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Oxford",
    "partnerUniversityKey": "university of oxford",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "Paper B8: Materials"
      }
    ]
  },
  {
    "id": "497a956fe78123d4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 692",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Oxford",
    "partnerUniversityKey": "university of oxford",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "b1802: Medical Instrumentation",
        "code": "b1802:",
        "title": "Medical Instrumentation"
      }
    ]
  },
  {
    "id": "f91597aa9390f713",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 700",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Oxford",
    "partnerUniversityKey": "university of oxford",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "b1801: Quantitative Physiology",
        "code": "b1801:",
        "title": "Quantitative Physiology"
      }
    ]
  },
  {
    "id": "f9dd57c3796c5595",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 693",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Oxford",
    "partnerUniversityKey": "university of oxford",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "c2302: Solid Mechanics",
        "code": "c2302:",
        "title": "Solid Mechanics"
      }
    ]
  },
  {
    "id": "f47ea5f5ead11d3d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 695",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Oxford",
    "partnerUniversityKey": "university of oxford",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "C2303: Solid Mechanics for Biomaterials",
        "code": "C2303:",
        "title": "Solid Mechanics for Biomaterials"
      }
    ]
  },
  {
    "id": "32c7a97575f9e315",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 699",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Oxford",
    "partnerUniversityKey": "university of oxford",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "c2203: Magnetic Resonance and Nuclear Imaging",
        "code": "c2203:",
        "title": "Magnetic Resonance and Nuclear Imaging"
      }
    ]
  },
  {
    "id": "c19bd9a49bb1f971",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 701",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Oxford",
    "partnerUniversityKey": "university of oxford",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "B18 04 Medical Imaging",
        "code": "B18",
        "title": "04 Medical Imaging"
      }
    ]
  },
  {
    "id": "171295abbbde9438",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 702",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pennsylvania",
    "partnerUniversityKey": "university of pennsylvania",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE 200 Introduction to Biomechanics and Biomaterials"
      }
    ]
  },
  {
    "id": "795a95668d300fe1",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 721",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pennsylvania",
    "partnerUniversityKey": "university of pennsylvania",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE 220 Biomaterials"
      }
    ]
  },
  {
    "id": "728397b30325e3c0",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 703",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pennsylvania",
    "partnerUniversityKey": "university of pennsylvania",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE 483 - Molecular Imaging"
      }
    ]
  },
  {
    "id": "137fadb8731701d1",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 704",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pennsylvania",
    "partnerUniversityKey": "university of pennsylvania",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "CBE 231 Thermodynamics of Fluids"
      }
    ]
  },
  {
    "id": "8fd5fe08bbbadba8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 709",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pennsylvania",
    "partnerUniversityKey": "university of pennsylvania",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE502: Biomedical Science to Market Place",
        "code": "BE502:",
        "title": "Biomedical Science to Market Place"
      }
    ]
  },
  {
    "id": "232482e293d59990",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 710",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pennsylvania",
    "partnerUniversityKey": "university of pennsylvania",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE 400 Clinical Preceptorship in Bioengineering"
      }
    ]
  },
  {
    "id": "bc7834faa89e7812",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 711",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pennsylvania",
    "partnerUniversityKey": "university of pennsylvania",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "IPD 527 Industrial Design I"
      }
    ]
  },
  {
    "id": "9b096adf864dd890",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 712",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pennsylvania",
    "partnerUniversityKey": "university of pennsylvania",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE 562 Drug Discovery and Development"
      }
    ]
  },
  {
    "id": "e3aa28e5d7efebe5",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 713",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pennsylvania",
    "partnerUniversityKey": "university of pennsylvania",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE515: Case Studies in Bioengineering",
        "code": "BE515:",
        "title": "Case Studies in Bioengineering"
      }
    ]
  },
  {
    "id": "76ed85812173adf0",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 714",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pennsylvania",
    "partnerUniversityKey": "university of pennsylvania",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE554: Engineering Biotechnology",
        "code": "BE554:",
        "title": "Engineering Biotechnology"
      }
    ]
  },
  {
    "id": "95e3fb974863d57c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 719",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pennsylvania",
    "partnerUniversityKey": "university of pennsylvania",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE 510 Biomechanics and Biotransport"
      }
    ]
  },
  {
    "id": "b88d8116400e8588",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 720",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pennsylvania",
    "partnerUniversityKey": "university of pennsylvania",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE 550 Continuum Tissue Mechanics"
      }
    ]
  },
  {
    "id": "5e7a884c60c6fb2e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 705",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pennsylvania",
    "partnerUniversityKey": "university of pennsylvania",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE553 Introduction to Tissue Engineering",
        "code": "BE553",
        "title": "Introduction to Tissue Engineering"
      }
    ]
  },
  {
    "id": "0d122c81c8d96991",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 706",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pennsylvania",
    "partnerUniversityKey": "university of pennsylvania",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE552 Cellular Bioengineering",
        "code": "BE552",
        "title": "Cellular Bioengineering"
      }
    ]
  },
  {
    "id": "ebb21c10e56ce986",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 708",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pennsylvania",
    "partnerUniversityKey": "university of pennsylvania",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE540 - Biomolecular and Cellular Engineering",
        "code": "BE540",
        "title": "Biomolecular and Cellular Engineering"
      }
    ]
  },
  {
    "id": "9c75c52e3c5438f8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 724",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pennsylvania",
    "partnerUniversityKey": "university of pennsylvania",
    "nusCourses": [
      {
        "code": "BN5104",
        "title": "QUANTITATIVE PHYSIOLOGY PRINCIPLES IN BIOENGINEERING"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE 305 Engineering Principles of Human Physiology"
      }
    ]
  },
  {
    "id": "4f023f228912c613",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 707",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pennsylvania",
    "partnerUniversityKey": "university of pennsylvania",
    "nusCourses": [
      {
        "code": "BN5202",
        "title": "Advanced Tissue Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE 510 Biomechanics and Biotransport"
      }
    ]
  },
  {
    "id": "0c40aaf897c4ec9c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 718",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pennsylvania",
    "partnerUniversityKey": "university of pennsylvania",
    "nusCourses": [
      {
        "code": "BN5205",
        "title": "COMPUTATIONAL BIOMECHANICS"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE 510 Biomechanics and Biotransport"
      }
    ]
  },
  {
    "id": "7c07c69394f34a41",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 715",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pennsylvania",
    "partnerUniversityKey": "university of pennsylvania",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE 546 Fundamental Techniques of Imaging I"
      }
    ]
  },
  {
    "id": "e108fadc663f904e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 716",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pennsylvania",
    "partnerUniversityKey": "university of pennsylvania",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE547 Fundamental Techniques of Imaging 2",
        "code": "BE547",
        "title": "Fundamental Techniques of Imaging 2"
      }
    ]
  },
  {
    "id": "2b2315485db113ad",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 717",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pennsylvania",
    "partnerUniversityKey": "university of pennsylvania",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE 480 Introduction to Biomedical Imaging"
      }
    ]
  },
  {
    "id": "5e4b1c5c8f89f7da",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 722",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pennsylvania",
    "partnerUniversityKey": "university of pennsylvania",
    "nusCourses": [
      {
        "code": "BN5209",
        "title": "NEUROSENSORS AND SIGNAL PROCESSING"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE 521 Brain-Computer Interfaces"
      }
    ]
  },
  {
    "id": "073cdbdc57d0d370",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 723",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pennsylvania",
    "partnerUniversityKey": "university of pennsylvania",
    "nusCourses": [
      {
        "code": "BN5209",
        "title": "NEUROSENSORS AND SIGNAL PROCESSING"
      }
    ],
    "partnerCourses": [
      {
        "display": "BE 530 Theoretical Neuroscience."
      }
    ]
  },
  {
    "id": "d5708834912be3d4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 725",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pittsburgh",
    "partnerUniversityKey": "university of pittsburgh",
    "nusCourses": [
      {
        "code": "BN3202",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "Biomechanics 3 - Biodynamics of Movement"
      }
    ]
  },
  {
    "id": "f91bfb2789379968",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 726",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pittsburgh",
    "partnerUniversityKey": "university of pittsburgh",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "Biomaterials and Biocompatibility"
      }
    ]
  },
  {
    "id": "b1836fdea5fe5a4b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 727",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pittsburgh",
    "partnerUniversityKey": "university of pittsburgh",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "ECE 0257 Analysis and Design of Electronic Circuits"
      }
    ]
  },
  {
    "id": "eac1ccbe2c143637",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 733",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pittsburgh",
    "partnerUniversityKey": "university of pittsburgh",
    "nusCourses": [
      {
        "code": "BN3402",
        "title": "Bio-Analytical Methods in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG 1070 Introductory Cell Biology 1"
      }
    ]
  },
  {
    "id": "b155e7169aef4444",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 734",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pittsburgh",
    "partnerUniversityKey": "university of pittsburgh",
    "nusCourses": [
      {
        "code": "BN3402",
        "title": "Bio-Analytical Methods in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG 1075 Introduction to Cell and Molecular Biology Laboratory"
      }
    ]
  },
  {
    "id": "a5d5f3a5f5780ce5",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 738",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pittsburgh",
    "partnerUniversityKey": "university of pittsburgh",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG 1210 Bioengineering Thermodynamics"
      }
    ]
  },
  {
    "id": "91f3a0572b80d154",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 740",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pittsburgh",
    "partnerUniversityKey": "university of pittsburgh",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG 1220 Biotransport Phenomena"
      }
    ]
  },
  {
    "id": "7fe07e741e5876cb",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 737",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pittsburgh",
    "partnerUniversityKey": "university of pittsburgh",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topic"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG 1255 Dynamic Systems: A Physiological Perspective"
      }
    ]
  },
  {
    "id": "12fb9b1b11045248",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 735",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pittsburgh",
    "partnerUniversityKey": "university of pittsburgh",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG 1220 BIOTRANSPORT PHENOMENA"
      }
    ]
  },
  {
    "id": "80d3395e4e92edb6",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 728",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pittsburgh",
    "partnerUniversityKey": "university of pittsburgh",
    "nusCourses": [
      {
        "code": "BN4203",
        "title": "Robotics in Rehabilitation"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG 2705 PRACT REHAB ENGR & ASSISTV TECHN"
      }
    ]
  },
  {
    "id": "6e21aaa8e3929679",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 729",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pittsburgh",
    "partnerUniversityKey": "university of pittsburgh",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG 1620 Introduction to Tissue Engineering"
      }
    ]
  },
  {
    "id": "ae5247fbba294761",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 736",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pittsburgh",
    "partnerUniversityKey": "university of pittsburgh",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG 1615 Introduction to Neural Engineering"
      }
    ]
  },
  {
    "id": "2ea2155b3894cb20",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 730",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pittsburgh",
    "partnerUniversityKey": "university of pittsburgh",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics And Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG 1383 Biomedical Optical Microscopy"
      }
    ]
  },
  {
    "id": "0dfca39da60a8069",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 731",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pittsburgh",
    "partnerUniversityKey": "university of pittsburgh",
    "nusCourses": [
      {
        "code": "BN5201",
        "title": "Advanced Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG 1050/51/52 Artificial Organs"
      }
    ]
  },
  {
    "id": "d021bb91b5bc85a6",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 732",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pittsburgh",
    "partnerUniversityKey": "university of pittsburgh",
    "nusCourses": [
      {
        "code": "BN5201",
        "title": "Advanced Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOEND 1810 Biomaterials and Biocompatibility"
      }
    ]
  },
  {
    "id": "94c27714ecca855b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 739",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Pittsburgh",
    "partnerUniversityKey": "university of pittsburgh",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "MEDICAL IMAGING SYSTEMS"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOENG 1340 Introduction to Medical Imaging and Analysis"
      }
    ]
  },
  {
    "id": "64709975cf01d1f9",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 741",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Sheffield",
    "partnerUniversityKey": "university of sheffield",
    "nusCourses": [
      {
        "code": "BN2102",
        "title": "Bioengineering Data Analysis"
      }
    ],
    "partnerCourses": [
      {
        "display": "MAS273 Statistical Modelling",
        "code": "MAS273",
        "title": "Statistical Modelling"
      }
    ]
  },
  {
    "id": "01d0178f0721c12e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 742",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Sheffield",
    "partnerUniversityKey": "university of sheffield",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "MAT2410 Biomaterials II",
        "code": "MAT2410",
        "title": "Biomaterials II"
      }
    ]
  },
  {
    "id": "5416816d5bdf7fae",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 743",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Sheffield",
    "partnerUniversityKey": "university of sheffield",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "MAT291 Biomedical Instrumentation",
        "code": "MAT291",
        "title": "Biomedical Instrumentation"
      }
    ]
  },
  {
    "id": "d624f41fdc20bca3",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 752",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Sheffield",
    "partnerUniversityKey": "university of sheffield",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MAT3410 Design of Medical Devices and Implant",
        "code": "MAT3410",
        "title": "Design of Medical Devices and Implant"
      }
    ]
  },
  {
    "id": "5c9257c940070496",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 744",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Sheffield",
    "partnerUniversityKey": "university of sheffield",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "MEC407 Fundamental Biomechanics",
        "code": "MEC407",
        "title": "Fundamental Biomechanics"
      }
    ]
  },
  {
    "id": "57ed197f53a78e36",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 749",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Sheffield",
    "partnerUniversityKey": "university of sheffield",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "MEC 434 Biomechanics of the Cardiovascular System"
      }
    ]
  },
  {
    "id": "d0b7ad53850c8565",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 750",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Sheffield",
    "partnerUniversityKey": "university of sheffield",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "MEC 323 Fluid Biomechanics"
      }
    ]
  },
  {
    "id": "c48bfdca18f044aa",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 753",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Sheffield",
    "partnerUniversityKey": "university of sheffield",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "MEC 320 Computational Fluid Dynamics"
      }
    ]
  },
  {
    "id": "9c7b76a92fedfcce",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 745",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Sheffield",
    "partnerUniversityKey": "university of sheffield",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MAT300 Tissue Engineering Approaches to Failure in Living Systems",
        "code": "MAT300",
        "title": "Tissue Engineering Approaches to Failure in Living Systems"
      }
    ]
  },
  {
    "id": "383c6c7abf47593e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 746",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Sheffield",
    "partnerUniversityKey": "university of sheffield",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MAT407: Tissue Engineering",
        "code": "MAT407:",
        "title": "Tissue Engineering"
      }
    ]
  },
  {
    "id": "62296e648642d449",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 751",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Sheffield",
    "partnerUniversityKey": "university of sheffield",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MAT300 Tissue Engineering",
        "code": "MAT300",
        "title": "Tissue Engineering"
      }
    ]
  },
  {
    "id": "293690cf1efbe99d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 747",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Sheffield",
    "partnerUniversityKey": "university of sheffield",
    "nusCourses": [
      {
        "code": "BN5201",
        "title": "Advanced Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "MAT2410 Biomaterials II",
        "code": "MAT2410",
        "title": "Biomaterials II"
      }
    ]
  },
  {
    "id": "cc065ae9df0b7c75",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 748",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Sheffield",
    "partnerUniversityKey": "university of sheffield",
    "nusCourses": [
      {
        "code": "BN5202",
        "title": "Advanced Tissue Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "MEC325 Solid Biomechanics",
        "code": "MEC325",
        "title": "Solid Biomechanics"
      }
    ]
  },
  {
    "id": "1aca1b983b9a1951",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 754",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Southern Denmark",
    "partnerUniversityKey": "university of southern denmark",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BMB515 - Biomolecular Mass Spectrometry",
        "code": "BMB515",
        "title": "Biomolecular Mass Spectrometry"
      }
    ]
  },
  {
    "id": "d4639b8c1214f347",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 761",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Stuttgart",
    "partnerUniversityKey": "university of stuttgart",
    "nusCourses": [
      {
        "code": "BN3201",
        "title": "Introduction to Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "072810008 Biomechanik",
        "code": "072810008",
        "title": "Biomechanik"
      }
    ]
  },
  {
    "id": "fbcd6b04de65b702",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 756",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Stuttgart",
    "partnerUniversityKey": "university of stuttgart",
    "nusCourses": [
      {
        "code": "BN3202",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIO100313 Advanced biomechanics",
        "code": "BIO100313",
        "title": "Advanced biomechanics"
      }
    ]
  },
  {
    "id": "e001686f2cfdbbe0",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 755",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Stuttgart",
    "partnerUniversityKey": "university of stuttgart",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "21240 Biomaterials - Biocompatible and bio-based materials",
        "code": "21240",
        "title": "Biomaterials - Biocompatible and bio-based materials"
      }
    ]
  },
  {
    "id": "f321d02b256f0d94",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 757",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Stuttgart",
    "partnerUniversityKey": "university of stuttgart",
    "nusCourses": [
      {
        "code": "BN3402",
        "title": "Bio-Analytical Methods in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Modul 21230 Bioanalytische Methoden I"
      }
    ]
  },
  {
    "id": "da78df17cf5a977d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 758",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Stuttgart",
    "partnerUniversityKey": "university of stuttgart",
    "nusCourses": [
      {
        "code": "BN3402",
        "title": "Bio-Analytical Methods in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Physical and technical methods in Biology"
      }
    ]
  },
  {
    "id": "abccacd1b402443c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 763",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Stuttgart",
    "partnerUniversityKey": "university of stuttgart",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "040100002 Technische Biologie II",
        "code": "040100002",
        "title": "Technische Biologie II"
      }
    ]
  },
  {
    "id": "c1fab7830a90c11a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 764",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Stuttgart",
    "partnerUniversityKey": "university of stuttgart",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "General Genetics and Genetic Engineering"
      }
    ]
  },
  {
    "id": "b435a64477efcb39",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 765",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Stuttgart",
    "partnerUniversityKey": "university of stuttgart",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Introduction to Systems Biology"
      }
    ]
  },
  {
    "id": "22f2fa677ad0160f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 766",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Stuttgart",
    "partnerUniversityKey": "university of stuttgart",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "07421077 Basics of Membrane Technology",
        "code": "07421077",
        "title": "Basics of Membrane Technology"
      }
    ]
  },
  {
    "id": "d56b5274c76656ff",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 759",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Stuttgart",
    "partnerUniversityKey": "university of stuttgart",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "Continuum Biomechanics"
      }
    ]
  },
  {
    "id": "81311955e142098e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 762",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Stuttgart",
    "partnerUniversityKey": "university of stuttgart",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics and Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "040100002 Technische Biologie II",
        "code": "040100002",
        "title": "Technische Biologie II"
      }
    ]
  },
  {
    "id": "9fd44f444f587dd2",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 760",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Stuttgart",
    "partnerUniversityKey": "university of stuttgart",
    "nusCourses": [
      {
        "code": "BN5201",
        "title": "Advanced Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "Modul 21240 Industrielle Nutzung nachwachsender Rohstoffe f\u00fcr Biomaterialien"
      }
    ]
  },
  {
    "id": "e50c52aa99a8daeb",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 768",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Sydney",
    "partnerUniversityKey": "university of sydney",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "ELEC 3803 Bioelectronics"
      }
    ]
  },
  {
    "id": "d344e9c03a7458ba",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 769",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Sydney",
    "partnerUniversityKey": "university of sydney",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BCHM 3082 Medical and Metabolic Biohemistry"
      }
    ]
  },
  {
    "id": "6e0ccd4b9ef79aba",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 767",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Sydney",
    "partnerUniversityKey": "university of sydney",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "MECH 4961 Biomechanics and Biomaterials"
      }
    ]
  },
  {
    "id": "cd6906fc95e69577",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 770",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Texas",
    "partnerUniversityKey": "university of texas",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "ME 354 Introduction to Biomechanical Engineering"
      }
    ]
  },
  {
    "id": "0faff104f7a929b1",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 772",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Toronto",
    "partnerUniversityKey": "university of toronto",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Tissue Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME 430 Human Whole Body Biomechanics"
      }
    ]
  },
  {
    "id": "31b9e75c65ae5ebc",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 773",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Toronto",
    "partnerUniversityKey": "university of toronto",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME445H1 Neural Bioelectricity",
        "code": "BME445H1",
        "title": "Neural Bioelectricity"
      }
    ]
  },
  {
    "id": "6eb17e01ca8a6973",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 771",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Toronto",
    "partnerUniversityKey": "university of toronto",
    "nusCourses": [
      {
        "code": "BN5205",
        "title": "COMPUTATIONAL BIOMECHANICS"
      }
    ],
    "partnerCourses": [
      {
        "display": "AER 501 Computational Structural Mechanics and Design Optimization"
      }
    ]
  },
  {
    "id": "5f0c961ee5fb8089",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 774",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Ulm",
    "partnerUniversityKey": "university of ulm",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "8822870923 - Biological Tissues",
        "code": "8822870923",
        "title": "Biological Tissues"
      }
    ]
  },
  {
    "id": "0cc38877a97c2d7a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 775",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Ulm",
    "partnerUniversityKey": "university of ulm",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "8822870924 - Classes of Biomaterials",
        "code": "8822870924",
        "title": "Classes of Biomaterials"
      }
    ]
  },
  {
    "id": "8cbbd27d2a7b0701",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 776",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Ulm",
    "partnerUniversityKey": "university of ulm",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "8822871412- Biomaterial 1",
        "code": "8822871412-",
        "title": "Biomaterial 1"
      }
    ]
  },
  {
    "id": "05f5d8f669896c36",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 777",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Ulm",
    "partnerUniversityKey": "university of ulm",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "Physic 74163 Biomaterials in Medicine"
      }
    ]
  },
  {
    "id": "1ddb229c007ada6c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 783",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Ulm",
    "partnerUniversityKey": "university of ulm",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "PHYS6437.1 Smart Materials",
        "code": "PHYS6437.1",
        "title": "Smart Materials"
      }
    ]
  },
  {
    "id": "3165944c875e266d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 784",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Ulm",
    "partnerUniversityKey": "university of ulm",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "8822870945 Cell Interaction with Biomaterials and Imaging Techniques",
        "code": "8822870945",
        "title": "Cell Interaction with Biomaterials and Imaging Techniques"
      }
    ]
  },
  {
    "id": "8a9b8e0cbf59e432",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 785",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Ulm",
    "partnerUniversityKey": "university of ulm",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "8822872898Materials Chemistry",
        "code": "8822872898Materials",
        "title": "Chemistry"
      }
    ]
  },
  {
    "id": "a42138f855bbc60a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 786",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Ulm",
    "partnerUniversityKey": "university of ulm",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MATERIAL8812874199 Smart Materials",
        "code": "MATERIAL8812874199",
        "title": "Smart Materials"
      }
    ]
  },
  {
    "id": "9eaeedb303613bdd",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 778",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Ulm",
    "partnerUniversityKey": "university of ulm",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Combination of 8822870925 - Application of Biomaterials and 8822870923 - Biological Tissues"
      }
    ]
  },
  {
    "id": "c4a2fab870b9ae14",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 787",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Ulm",
    "partnerUniversityKey": "university of ulm",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "8822873025 Advanced Biology",
        "code": "8822873025",
        "title": "Advanced Biology"
      }
    ]
  },
  {
    "id": "d0254daa24872ecb",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 779",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Ulm",
    "partnerUniversityKey": "university of ulm",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics And Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "Physics 8812871502 Biophotonics"
      }
    ]
  },
  {
    "id": "487e31df17c0d27f",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 781",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Ulm",
    "partnerUniversityKey": "university of ulm",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics and Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "PHY8812871502 Biophotonics",
        "code": "PHY8812871502",
        "title": "Biophotonics"
      }
    ]
  },
  {
    "id": "ae1e17e276d23389",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 782",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Ulm",
    "partnerUniversityKey": "university of ulm",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics and Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "PHY 5227.0"
      }
    ]
  },
  {
    "id": "f89899246efee33c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 788",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Ulm",
    "partnerUniversityKey": "university of ulm",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "MATERIAL8822874268 Biophysics of Hearing and Seeing",
        "code": "MATERIAL8822874268",
        "title": "Biophysics of Hearing and Seeing"
      }
    ]
  },
  {
    "id": "3959e0e61ac590c1",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 780",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Ulm",
    "partnerUniversityKey": "university of ulm",
    "nusCourses": [
      {
        "code": "BN5210",
        "title": "Biosensors and Biochips"
      }
    ],
    "partnerCourses": [
      {
        "display": "MATERIAL8822870903 Biosensors",
        "code": "MATERIAL8822870903",
        "title": "Biosensors"
      }
    ]
  },
  {
    "id": "72db7e74d87ced39",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 789",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN2102",
        "title": "Bioengineering Data Analysis"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOL 361 Biostatistics and Experimental Design"
      }
    ]
  },
  {
    "id": "553dfd07e2b4d6fe",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 790",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN2102",
        "title": "Bioengineering Data Analysis"
      }
    ],
    "partnerCourses": [
      {
        "display": "STAT 202 Introductory Statistics for Scientists"
      }
    ]
  },
  {
    "id": "2fc22876e9547a65",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 791",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN2401",
        "title": "Biosignals Processing"
      }
    ],
    "partnerCourses": [
      {
        "display": "SYDE 544 Biomedical measurement and signal processing"
      }
    ]
  },
  {
    "id": "0c90c6b107648985",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 792",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN2401",
        "title": "Biosignals Processing"
      }
    ],
    "partnerCourses": [
      {
        "display": "ECE207 Signals and Systems",
        "code": "ECE207",
        "title": "Signals and Systems"
      }
    ]
  },
  {
    "id": "6614ac80ee5a3c5e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 793",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN3201",
        "title": "Introduction to Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "KIN121 Biomechanics of Human Activity",
        "code": "KIN121",
        "title": "Biomechanics of Human Activity"
      }
    ]
  },
  {
    "id": "bbed6e57b2c63973",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 794",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN3202",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "KIN 221 Advanced Biomechanics of Human Movement"
      }
    ]
  },
  {
    "id": "c52e974bb8bf17bf",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 795",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN3202",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME 451 Biomechanics of Human Movement"
      }
    ]
  },
  {
    "id": "a2ff7ea78f8f55cb",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 801",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "SYDE 285 Materials Chemistry"
      }
    ]
  },
  {
    "id": "856afbf73e2b3ade",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 796",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "SYDE 544 Biomedical Measurement and Signal Processing"
      }
    ]
  },
  {
    "id": "ac54b57d83bc230d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 812",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "CHE 360 Bioprocess Engineering"
      }
    ]
  },
  {
    "id": "94a2aab3b65eb889",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 802",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "KIN415 - Clincal Neurophysiology: Fundamentals for Rehabilitation of Human Movement",
        "code": "KIN415",
        "title": "Clincal Neurophysiology: Fundamentals for Rehabilitation of Human Movement"
      }
    ]
  },
  {
    "id": "aa53f111810adbaa",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 804",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "KIN210 - Development, Aging and Health",
        "code": "KIN210",
        "title": "Development, Aging and Health"
      }
    ]
  },
  {
    "id": "2574f0728b62b8c5",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 805",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIO342 Molecular Biotechnology 1",
        "code": "BIO342",
        "title": "Molecular Biotechnology 1"
      }
    ]
  },
  {
    "id": "942d98304ed3c5c4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 807",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIO434 Human Molecular Genetics",
        "code": "BIO434",
        "title": "Human Molecular Genetics"
      }
    ]
  },
  {
    "id": "4602be856bcd8b53",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 808",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "KIN210 Advanced Bionmechanics of Human Movement",
        "code": "KIN210",
        "title": "Advanced Bionmechanics of Human Movement"
      }
    ]
  },
  {
    "id": "8cbea61c5fa7b751",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 809",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "KIN 415 Neurorehabilitation"
      }
    ]
  },
  {
    "id": "6eba1eae14a81451",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 810",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "HLTH 348 / KIN 348 Social Psychology of Health Behaviour"
      }
    ]
  },
  {
    "id": "cb02207fbb2d2297",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 811",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "NE 489 Special Topics in Nanoscale Biosystems"
      }
    ]
  },
  {
    "id": "f72ccdbc2695292c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 815",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "HLTH 210 Growth, Development and Ageing"
      }
    ]
  },
  {
    "id": "4be636ae58870fd4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 797",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "KIN221 - Advanced Biomechanics of Human Movement",
        "code": "KIN221",
        "title": "Advanced Biomechanics of Human Movement"
      }
    ]
  },
  {
    "id": "c3e06cdcf9316cd4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 798",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "KIN 420 Occupational Biomechanics"
      }
    ]
  },
  {
    "id": "aaaf6ef78a866f77",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 806",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME 384 Biomedical Transport: Biofluids and Mass transfer"
      }
    ]
  },
  {
    "id": "e92f03ff882d5b7c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 799",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN4203",
        "title": "Rehabilitation Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "CIVE460 - Orthopaedic Bioengineering",
        "code": "CIVE460",
        "title": "Orthopaedic Bioengineering"
      }
    ]
  },
  {
    "id": "78b297d22543184e",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 800",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN4301",
        "title": "Principles of Tissue Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME 489 Special Topics in Biomedical Devices"
      }
    ]
  },
  {
    "id": "63cb08b8118fd3c3",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 803",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "BIOL 376 Cellular Neurophysiology"
      }
    ]
  },
  {
    "id": "f2a1d9c4af0ea8b8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 813",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME 386 The physics of medical imaging"
      }
    ]
  },
  {
    "id": "f0d7f8e948dc2b14",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 814",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Waterloo",
    "partnerUniversityKey": "university of waterloo",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "ECE 417 Image Processing"
      }
    ]
  },
  {
    "id": "8175f11832ebb37d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 834",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Wisconsin-Madison",
    "partnerUniversityKey": "university of wisconsin madison",
    "nusCourses": [
      {
        "code": "BN3202",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME 615 Tissue Mechanics"
      }
    ]
  },
  {
    "id": "eec105e5818e05e7",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 825",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Wisconsin - Madison",
    "partnerUniversityKey": "university of wisconsin madison",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME430 \u2013 Biological Interactions with Material",
        "code": "BME430",
        "title": "\u2013 Biological Interactions with Material"
      }
    ]
  },
  {
    "id": "84e0387d38eeacf5",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 826",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Wisconsin - Madison",
    "partnerUniversityKey": "university of wisconsin madison",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME310 - Bioinstrumentation",
        "code": "BME310",
        "title": "Bioinstrumentation"
      }
    ]
  },
  {
    "id": "6c4446d77130e070",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 827",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Wisconsin - Madison",
    "partnerUniversityKey": "university of wisconsin madison",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME530 \u2013 Medical Imaging Systems",
        "code": "BME530",
        "title": "\u2013 Medical Imaging Systems"
      }
    ]
  },
  {
    "id": "017ceba1165572f3",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 830",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Wisconsin - Madison",
    "partnerUniversityKey": "university of wisconsin madison",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME320 - Introductory Transport Phenomena",
        "code": "BME320",
        "title": "Introductory Transport Phenomena"
      }
    ]
  },
  {
    "id": "f2cce762e2edab37",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 831",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Wisconsin - Madison",
    "partnerUniversityKey": "university of wisconsin madison",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME603 Topics in Bio-Medical Engineering",
        "code": "BME603",
        "title": "Topics in Bio-Medical Engineering"
      }
    ]
  },
  {
    "id": "060abf59a610ada8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 832",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Wisconsin - Madison",
    "partnerUniversityKey": "university of wisconsin madison",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME601 - Special Topics in Biomedical Engin",
        "code": "BME601",
        "title": "Special Topics in Biomedical Engin"
      }
    ]
  },
  {
    "id": "db5a61345af02cee",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 833",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Wisconsin - Madison",
    "partnerUniversityKey": "university of wisconsin madison",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME505 Biomedical Engineering Design",
        "code": "BME505",
        "title": "Biomedical Engineering Design"
      }
    ]
  },
  {
    "id": "6fa4c4502f0ed902",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 828",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Wisconsin - Madison",
    "partnerUniversityKey": "university of wisconsin madison",
    "nusCourses": [
      {
        "code": "BN5201",
        "title": "Advanced Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME430 - Biological Interactions with Materials",
        "code": "BME430",
        "title": "Biological Interactions with Materials"
      }
    ]
  },
  {
    "id": "78b598e716b3bbfd",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 829",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Wisconsin - Madison",
    "partnerUniversityKey": "university of wisconsin madison",
    "nusCourses": [
      {
        "code": "BN5202",
        "title": "Cell, Tissue and Body Mechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME315 Biomechanics/BME615 - Tissue Mechanics",
        "code": "BME315",
        "title": "Biomechanics/BME615 - Tissue Mechanics"
      }
    ]
  },
  {
    "id": "df3e60f05ac73fad",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 835",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Wisconsin-Madison",
    "partnerUniversityKey": "university of wisconsin madison",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME 530 Medical Imaging Systems"
      }
    ]
  },
  {
    "id": "f0e2c8609d91160a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 836",
    "approvalStatus": "approved",
    "partnerUniversity": "Uppsala University",
    "partnerUniversityKey": "uppsala university",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "1KB263 - Biomaterials I",
        "code": "1KB263",
        "title": "Biomaterials I"
      }
    ]
  },
  {
    "id": "491c953abc6f1dfa",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 837",
    "approvalStatus": "approved",
    "partnerUniversity": "Uppsala University",
    "partnerUniversityKey": "uppsala university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topic In Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "1KB 355 Soft Materials and Colloidal Systems"
      }
    ]
  },
  {
    "id": "0c7572ff682c3582",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 843",
    "approvalStatus": "approved",
    "partnerUniversity": "Vanderbilt University",
    "partnerUniversityKey": "vanderbilt university",
    "nusCourses": [
      {
        "code": "BN3202",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME 7413 Advanced Biomechanics"
      }
    ]
  },
  {
    "id": "2c15a4456f4dd199",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 838",
    "approvalStatus": "approved",
    "partnerUniversity": "Vanderbilt University",
    "partnerUniversityKey": "vanderbilt university",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Electronics & Sys"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME3300 Biomedical Instrumentation",
        "code": "BME3300",
        "title": "Biomedical Instrumentation"
      }
    ]
  },
  {
    "id": "e969aeef5912e21a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 845",
    "approvalStatus": "approved",
    "partnerUniversity": "Vanderbilt University",
    "partnerUniversityKey": "vanderbilt university",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "EQUILIBRIUM AND KINETIC BIOPROCESSES"
      }
    ],
    "partnerCourses": [
      {
        "display": "CHBE4500 Bioprocess Engineering",
        "code": "CHBE4500",
        "title": "Bioprocess Engineering"
      }
    ]
  },
  {
    "id": "ce76127ca98cc0ab",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 847",
    "approvalStatus": "approved",
    "partnerUniversity": "Vanderbilt University",
    "partnerUniversityKey": "vanderbilt university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME 3200 Analysis of Biomedical Data"
      }
    ]
  },
  {
    "id": "648dc1cd0269700c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 848",
    "approvalStatus": "approved",
    "partnerUniversity": "Vanderbilt University",
    "partnerUniversityKey": "vanderbilt university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME3110 Neuromuscular Mechanics and Physiology",
        "code": "BME3110",
        "title": "Neuromuscular Mechanics and Physiology"
      }
    ]
  },
  {
    "id": "44fed4ca62515608",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 849",
    "approvalStatus": "approved",
    "partnerUniversity": "Vanderbilt University",
    "partnerUniversityKey": "vanderbilt university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "CHBE3890 Biomaterials for Drug Delivery",
        "code": "CHBE3890",
        "title": "Biomaterials for Drug Delivery"
      }
    ]
  },
  {
    "id": "eec06feca8ed74f7",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 850",
    "approvalStatus": "approved",
    "partnerUniversity": "Vanderbilt University",
    "partnerUniversityKey": "vanderbilt university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME 3891-01 Low Resource Bioengineering"
      }
    ]
  },
  {
    "id": "c9a0ab1055f90d89",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 851",
    "approvalStatus": "approved",
    "partnerUniversity": "Vanderbilt University",
    "partnerUniversityKey": "vanderbilt university",
    "nusCourses": [
      {
        "code": "BN4202",
        "title": "Biofluids Dynamics"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME 3100 Systems Physiology"
      }
    ]
  },
  {
    "id": "534b5840489d9e0d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 844",
    "approvalStatus": "approved",
    "partnerUniversity": "Vanderbilt University",
    "partnerUniversityKey": "vanderbilt university",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME 7419 Engineering Models of Cellular Phenomena"
      }
    ]
  },
  {
    "id": "af365e4cb537f487",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 841",
    "approvalStatus": "approved",
    "partnerUniversity": "Vanderbilt University",
    "partnerUniversityKey": "vanderbilt university",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "BIOPHOTONICS AND BIOIMAGING"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME7120 Optical Diagnosis: Principles and Applications.",
        "code": "BME7120",
        "title": "Optical Diagnosis: Principles and Applications."
      }
    ]
  },
  {
    "id": "4cd9083871a5a317",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 842",
    "approvalStatus": "approved",
    "partnerUniversity": "Vanderbilt University",
    "partnerUniversityKey": "vanderbilt university",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "BIOPHOTONICS AND BIOIMAGING"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME3892-01 Special Topics - Optical Microscopy & Imaging",
        "code": "BME3892-01",
        "title": "Special Topics - Optical Microscopy & Imaging"
      }
    ]
  },
  {
    "id": "dfd1855504472198",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 839",
    "approvalStatus": "approved",
    "partnerUniversity": "Vanderbilt University",
    "partnerUniversityKey": "vanderbilt university",
    "nusCourses": [
      {
        "code": "BN5104",
        "title": "QUANTITATIVE PHYSIOLOGY PRINCIPLES IN BIOENGINEERING"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME 3101 Systems Physiology"
      }
    ]
  },
  {
    "id": "d26a16f71b7a57be",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 840",
    "approvalStatus": "approved",
    "partnerUniversity": "Vanderbilt University",
    "partnerUniversityKey": "vanderbilt university",
    "nusCourses": [
      {
        "code": "BN5205",
        "title": "COMPUTATIONAL BIOMECHANICS"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME4310 Modeling Living Systems for Therapeutic Bioengineering",
        "code": "BME4310",
        "title": "Modeling Living Systems for Therapeutic Bioengineering"
      }
    ]
  },
  {
    "id": "6892d6484002989b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 846",
    "approvalStatus": "approved",
    "partnerUniversity": "Vanderbilt University",
    "partnerUniversityKey": "vanderbilt university",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "MEDICAL IMAGING SYSTEMS"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME 4400 Foundation of Medical Imaging"
      }
    ]
  },
  {
    "id": "64ca0e95356f2747",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 852",
    "approvalStatus": "approved",
    "partnerUniversity": "Vanderbilt University",
    "partnerUniversityKey": "vanderbilt university",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME 4400 Foundations of Medical Imaging"
      }
    ]
  },
  {
    "id": "326d994acf3f86e6",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 853",
    "approvalStatus": "approved",
    "partnerUniversity": "Vanderbilt University",
    "partnerUniversityKey": "vanderbilt university",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "BME3809-04 Special Topics - Imaging Instrumentation",
        "code": "BME3809-04",
        "title": "Special Topics - Imaging Instrumentation"
      }
    ]
  },
  {
    "id": "dc18d294c5dbaeec",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 816",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Western Ontario",
    "partnerUniversityKey": "western university",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "CBE4421a/b Introduction to Biomaterials Engineering",
        "code": "CBE4421a/b",
        "title": "Introduction to Biomaterials Engineering"
      }
    ]
  },
  {
    "id": "5e78f25b0c4cb8f4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 817",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Western Ontario",
    "partnerUniversityKey": "western university",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "ECE3373A/B Electronic Instrumentation and Measurement",
        "code": "ECE3373A/B",
        "title": "Electronic Instrumentation and Measurement"
      }
    ]
  },
  {
    "id": "c518681221a4935c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 818",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Western Ontario",
    "partnerUniversityKey": "western university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "MedBio 3330F/G Medical Biophysics 2128A/B Fundamental Concepts of Medical Imaging"
      }
    ]
  },
  {
    "id": "0cdf112c4b051825",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 821",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Western Ontario",
    "partnerUniversityKey": "western university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Medical Biophysics 2129A/B: Research and Problem Solving Techniques in Biophysics"
      }
    ]
  },
  {
    "id": "6ef14456ae40270d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 822",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Western Ontario",
    "partnerUniversityKey": "western university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Biology 3593B - Genetic Engineering"
      }
    ]
  },
  {
    "id": "0dd7d2d3b5430d8b",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 823",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Western Ontario",
    "partnerUniversityKey": "western university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "Kinesiology 3343A/B \u2013 Biomechanical Analysis of Discrete Sport Skills"
      }
    ]
  },
  {
    "id": "ee3c8d91f42ef851",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 819",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Western Ontario",
    "partnerUniversityKey": "western university",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "4469A/B - Biomechanics of Musculoskeletal Systems",
        "code": "4469A/B",
        "title": "Biomechanics of Musculoskeletal Systems"
      }
    ]
  },
  {
    "id": "961a1c808f4fcb5a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 820",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Western Ontario",
    "partnerUniversityKey": "western university",
    "nusCourses": [
      {
        "code": "BN4203",
        "title": "Rehabilitation Engineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "REHABSCI 3360B Musculoskeletal Disorders in Rehabilitation"
      }
    ]
  },
  {
    "id": "e7526ee14578196c",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 824",
    "approvalStatus": "approved",
    "partnerUniversity": "University of Western Ontario",
    "partnerUniversityKey": "western university",
    "nusCourses": [
      {
        "code": "BN4402",
        "title": "Electrophysiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "ECE 4455A/B Engineering Analysis of Physiological Systems"
      }
    ]
  },
  {
    "id": "7b9901afa964a872",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 854",
    "approvalStatus": "approved",
    "partnerUniversity": "Yonsei University International Summer School",
    "partnerUniversityKey": "yonsei university",
    "nusCourses": [
      {
        "code": "BN2102",
        "title": "Bioengineering Data Analysis"
      }
    ],
    "partnerCourses": [
      {
        "display": "STA1001 Introduction to Statistics",
        "code": "STA1001",
        "title": "Introduction to Statistics"
      }
    ]
  },
  {
    "id": "2ffd3b4a1d9222d5",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 855",
    "approvalStatus": "approved",
    "partnerUniversity": "Yonsei University International Summer School",
    "partnerUniversityKey": "yonsei university",
    "nusCourses": [
      {
        "code": "BN2201",
        "title": "Quantitative Physiology"
      }
    ],
    "partnerCourses": [
      {
        "display": "UBC3005 Physiology",
        "code": "UBC3005",
        "title": "Physiology"
      }
    ]
  },
  {
    "id": "27ef15eeaa2a3685",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 856",
    "approvalStatus": "approved",
    "partnerUniversity": "Yonsei University International Summer School",
    "partnerUniversityKey": "yonsei university",
    "nusCourses": [
      {
        "code": "BN2301",
        "title": "Fundamental Biochemistry and Biomaterials for Bioengineers"
      }
    ],
    "partnerCourses": [
      {
        "display": "LSB3101 Biochemistry",
        "code": "LSB3101",
        "title": "Biochemistry"
      }
    ]
  },
  {
    "id": "ce73943926378233",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 859",
    "approvalStatus": "approved",
    "partnerUniversity": "York University",
    "partnerUniversityKey": "york university",
    "nusCourses": [
      {
        "code": "BN3501",
        "title": "Equilibrium and Kinetic Bioprocesses"
      }
    ],
    "partnerCourses": [
      {
        "display": "SC/CHEM 3010 3.00 Physical Chemistry"
      }
    ]
  },
  {
    "id": "091526d9e148e7a4",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 857",
    "approvalStatus": "approved",
    "partnerUniversity": "York University",
    "partnerUniversityKey": "york university",
    "nusCourses": [
      {
        "code": "BN4201",
        "title": "Musculoskeletal Biomechanics"
      }
    ],
    "partnerCourses": [
      {
        "display": "HH/KINE4475 3.00 Clinical Biomechanics",
        "code": "HH/KINE4475",
        "title": "3.00 Clinical Biomechanics"
      }
    ]
  },
  {
    "id": "0dc33f743bca921a",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 858",
    "approvalStatus": "approved",
    "partnerUniversity": "York University",
    "partnerUniversityKey": "york university",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "SC/BPHS 3090 3.00 Biophysics I"
      }
    ]
  },
  {
    "id": "d18d480edc6317e8",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 860",
    "approvalStatus": "approved",
    "partnerUniversity": "Zhejiang University",
    "partnerUniversityKey": "zhejiang university",
    "nusCourses": [
      {
        "code": "BN3301",
        "title": "Introduction to Biomaterials"
      }
    ],
    "partnerCourses": [
      {
        "display": "15192280 - Biomaterials and Tissue Engineering",
        "code": "15192280",
        "title": "Biomaterials and Tissue Engineering"
      }
    ]
  },
  {
    "id": "f9fabe46be691f04",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 861",
    "approvalStatus": "approved",
    "partnerUniversity": "Zhejiang University",
    "partnerUniversityKey": "zhejiang university",
    "nusCourses": [
      {
        "code": "BN3401",
        "title": "Biomedical Eletronics & Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "15120450 - Biomedical Sensors and Measurement",
        "code": "15120450",
        "title": "Biomedical Sensors and Measurement"
      }
    ]
  },
  {
    "id": "e51cfb744e494a52",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 863",
    "approvalStatus": "approved",
    "partnerUniversity": "Zhejiang University",
    "partnerUniversityKey": "zhejiang university",
    "nusCourses": [
      {
        "code": "BN4109",
        "title": "Special Topics in Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "15192040 - Clinical Medicine Generality",
        "code": "15192040",
        "title": "Clinical Medicine Generality"
      }
    ]
  },
  {
    "id": "5ce43395c08460ad",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 866",
    "approvalStatus": "approved",
    "partnerUniversity": "Zhejiang University",
    "partnerUniversityKey": "zhejiang university",
    "nusCourses": [
      {
        "code": "BN4403",
        "title": "Cellular Bioengineering"
      }
    ],
    "partnerCourses": [
      {
        "display": "09193320 - Cellular Engineering",
        "code": "09193320",
        "title": "Cellular Engineering"
      }
    ]
  },
  {
    "id": "7046b0cb8c38931d",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 862",
    "approvalStatus": "approved",
    "partnerUniversity": "Zhejiang University",
    "partnerUniversityKey": "zhejiang university",
    "nusCourses": [
      {
        "code": "BN4406",
        "title": "Biophotonics And Bioimaging"
      }
    ],
    "partnerCourses": [
      {
        "display": "11121410 Introduction to Advanced Photonics",
        "code": "11121410",
        "title": "Introduction to Advanced Photonics"
      }
    ]
  },
  {
    "id": "80cf8f20ac9da165",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 864",
    "approvalStatus": "approved",
    "partnerUniversity": "Zhejiang University",
    "partnerUniversityKey": "zhejiang university",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "18122280 - Medical Imaging",
        "code": "18122280",
        "title": "Medical Imaging"
      }
    ]
  },
  {
    "id": "fb13ac7a5a150563",
    "sourceId": "bie-sep-2020-02-05",
    "sourceLabel": "BIE-SEP-Reference-Mapping-5-Feb-2020- (2) (1).xls",
    "sourceDate": "2020-02-05",
    "sourceLocator": "spreadsheet row 865",
    "approvalStatus": "approved",
    "partnerUniversity": "Zhejiang University",
    "partnerUniversityKey": "zhejiang university",
    "nusCourses": [
      {
        "code": "BN5207",
        "title": "Medical Imaging Systems"
      }
    ],
    "partnerCourses": [
      {
        "display": "15120611 Advanced MRI techniques and applications",
        "code": "15120611",
        "title": "Advanced MRI techniques and applications"
      }
    ]
  }
];
