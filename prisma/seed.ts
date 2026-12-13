import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DIRECT_URL!,
});

const prisma = new PrismaClient({
  adapter,
});

const BUILDINGS = [
  {
    "code": "GU",
    "name": "Gedung Utama",
    "description": "Lokasi induk Gedung Utama untuk CMMS Engineering."
  },
  {
    "code": "G",
    "name": "Gedung G",
    "description": "Lokasi induk Gedung G untuk CMMS Engineering."
  },
  {
    "code": "GSG",
    "name": "Gedung Serba Guna",
    "description": "Lokasi induk Gedung Serba Guna untuk CMMS Engineering."
  },
  {
    "code": "SDA",
    "name": "Gedung SDA",
    "description": "Lokasi induk Gedung SDA untuk CMMS Engineering."
  },
  {
    "code": "GPM",
    "name": "Gedung Parkir Mobil",
    "description": "Lokasi induk Gedung Parkir Mobil untuk CMMS Engineering."
  },
  {
    "code": "GPR",
    "name": "Gedung Parkir Motor",
    "description": "Lokasi induk Gedung Parkir Motor untuk CMMS Engineering."
  },
  {
    "code": "KL",
    "name": "Kantin Layang",
    "description": "Lokasi induk Kantin Layang untuk CMMS Engineering."
  },
  {
    "code": "KAW",
    "name": "Kawasan",
    "description": "Lokasi induk Kawasan untuk CMMS Engineering."
  }
] as const;
const CATEGORIES = [
  {
    "code": "ELEKTRIKAL",
    "name": "Elektrikal"
  },
  {
    "code": "IT",
    "name": "IT"
  },
  {
    "code": "MEKANIKAL",
    "name": "Mekanikal"
  },
  {
    "code": "PLUMBING",
    "name": "Plumbing"
  },
  {
    "code": "SIPIL",
    "name": "Sipil"
  },
  {
    "code": "TATA_UDARA",
    "name": "TATA UDARA"
  }
] as const;
const DIVISIONS = [
  {
    "code": "DIV_ENGINEERING",
    "name": "Engineering"
  }
] as const;
const EQUIPMENT_TYPES = [
  {
    "code": "ET_BUILDING_COMPONENT_BUILDING_COMPONENT",
    "name": "Building Component",
    "family": "Building Component",
    "classificationStatus": "REVIEW"
  },
  {
    "code": "ET_BUILDING_COMPONENT_CEILING",
    "name": "Ceiling",
    "family": "Building Component",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_BUILDING_COMPONENT_DOOR",
    "name": "Door",
    "family": "Building Component",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_BUILDING_COMPONENT_FLOOR",
    "name": "Floor",
    "family": "Building Component",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_BUILDING_COMPONENT_JANITOR_FACILITY",
    "name": "Janitor Facility",
    "family": "Building Component",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_BUILDING_COMPONENT_LANDSCAPE_GARDEN",
    "name": "Landscape / Garden",
    "family": "Building Component",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_BUILDING_COMPONENT_RAILING",
    "name": "Railing",
    "family": "Building Component",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_BUILDING_COMPONENT_TILE_CERAMIC",
    "name": "Tile / Ceramic",
    "family": "Building Component",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_BUILDING_COMPONENT_TOILET_SANITARY_FACILITY",
    "name": "Toilet / Sanitary Facility",
    "family": "Building Component",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_BUILDING_COMPONENT_WALL",
    "name": "Wall",
    "family": "Building Component",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_ELECTRICAL_ELECTRICAL_CONTROL_PANEL",
    "name": "Electrical / Control Panel",
    "family": "Electrical",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_ELECTRICAL_ELECTRICAL_EQUIPMENT",
    "name": "Electrical Equipment",
    "family": "Electrical",
    "classificationStatus": "REVIEW"
  },
  {
    "code": "ET_ELECTRICAL_ELECTRICAL_PANEL",
    "name": "Electrical Panel",
    "family": "Electrical",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_ELECTRICAL_GENERATOR_SET",
    "name": "Generator Set",
    "family": "Electrical",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_ELECTRICAL_TRANSFORMER",
    "name": "Transformer",
    "family": "Electrical",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_ELECTRICAL_UPS",
    "name": "UPS",
    "family": "Electrical",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_FIRE_SAFETY_APAR",
    "name": "APAR",
    "family": "Fire & Safety",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_FIRE_SAFETY_FIRE_ALARM_SYSTEM",
    "name": "Fire Alarm System",
    "family": "Fire & Safety",
    "classificationStatus": "REVIEW"
  },
  {
    "code": "ET_FIRE_SAFETY_FIRE_ALARM_SYSTEM_PANEL",
    "name": "Fire Alarm System / Panel",
    "family": "Fire & Safety",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_FIRE_SAFETY_HEAT_DETECTOR",
    "name": "Heat Detector",
    "family": "Fire & Safety",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_FIRE_SAFETY_HYDRANT_BOX",
    "name": "Hydrant Box",
    "family": "Fire & Safety",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_FIRE_SAFETY_HYDRANT_BOX_HYDRANT_PILLAR",
    "name": "Hydrant Box + Hydrant Pillar",
    "family": "Fire & Safety",
    "classificationStatus": "REVIEW"
  },
  {
    "code": "ET_FIRE_SAFETY_HYDRANT_PILLAR",
    "name": "Hydrant Pillar",
    "family": "Fire & Safety",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_FIRE_SAFETY_SIAMESE_CONNECTION",
    "name": "Siamese Connection",
    "family": "Fire & Safety",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_FIRE_SAFETY_SMOKE_DETECTOR",
    "name": "Smoke Detector",
    "family": "Fire & Safety",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_FIRE_FIGHTING_FIRE_PUMP",
    "name": "Fire Pump",
    "family": "Fire Fighting",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_FIRE_FIGHTING_JOCKEY_PUMP",
    "name": "Jockey Pump",
    "family": "Fire Fighting",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_HVAC_AHU",
    "name": "AHU",
    "family": "HVAC",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_HVAC_AIR_CONDITIONER",
    "name": "Air Conditioner",
    "family": "HVAC",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_HVAC_CHILLED_WATER_PUMP",
    "name": "Chilled Water Pump",
    "family": "HVAC",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_HVAC_CHILLER",
    "name": "Chiller",
    "family": "HVAC",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_HVAC_COOLING_TOWER",
    "name": "Cooling Tower",
    "family": "HVAC",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_HVAC_EXHAUST_FAN",
    "name": "Exhaust Fan",
    "family": "HVAC",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_HVAC_FCU",
    "name": "FCU",
    "family": "HVAC",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_HVAC_HVAC_EQUIPMENT",
    "name": "HVAC Equipment",
    "family": "HVAC",
    "classificationStatus": "REVIEW"
  },
  {
    "code": "ET_HVAC_PRESSURIZATION_FAN",
    "name": "Pressurization Fan",
    "family": "HVAC",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_HVAC_VRF_INDOOR_UNIT",
    "name": "VRF Indoor Unit",
    "family": "HVAC",
    "classificationStatus": "REVIEW"
  },
  {
    "code": "ET_HVAC_VRF_SYSTEM",
    "name": "VRF System",
    "family": "HVAC",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_IT_ELV_CENTRAL_SOUND_SYSTEM",
    "name": "Central Sound System",
    "family": "IT/ELV",
    "classificationStatus": "REVIEW"
  },
  {
    "code": "ET_IT_ELV_IT_ELV_EQUIPMENT",
    "name": "IT / ELV Equipment",
    "family": "IT/ELV",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_LOCATION_MACHINE_ROOM_LOCATION",
    "name": "Machine Room / Location",
    "family": "Location",
    "classificationStatus": "REVIEW"
  },
  {
    "code": "ET_MECHANICAL_MECHANICAL_EQUIPMENT",
    "name": "Mechanical Equipment",
    "family": "Mechanical",
    "classificationStatus": "REVIEW"
  },
  {
    "code": "ET_PLUMBING_DOSING_PUMP",
    "name": "Dosing Pump",
    "family": "Plumbing",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_PLUMBING_DRAINAGE_DEWATERING_PUMP",
    "name": "Drainage / Dewatering Pump",
    "family": "Plumbing",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_PLUMBING_MIXER_PUMP",
    "name": "Mixer Pump",
    "family": "Plumbing",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_PLUMBING_PLUMBING_EQUIPMENT",
    "name": "Plumbing Equipment",
    "family": "Plumbing",
    "classificationStatus": "REVIEW"
  },
  {
    "code": "ET_PLUMBING_PUMP",
    "name": "Pump",
    "family": "Plumbing",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_PLUMBING_SUMP_PIT",
    "name": "Sump Pit",
    "family": "Plumbing",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_PLUMBING_TRANSFER_PUMP",
    "name": "Transfer Pump",
    "family": "Plumbing",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_PLUMBING_WASTEWATER_TREATMENT",
    "name": "Wastewater Treatment",
    "family": "Plumbing",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_PLUMBING_WATER_TANK",
    "name": "Water Tank",
    "family": "Plumbing",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_VERTICAL_TRANSPORTATION_GONDOLA",
    "name": "Gondola",
    "family": "Vertical Transportation",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_VERTICAL_TRANSPORTATION_LIFT",
    "name": "Lift",
    "family": "Vertical Transportation",
    "classificationStatus": "CONFIDENT"
  },
  {
    "code": "ET_WATER_TREATMENT_FILTRATION_SYSTEM",
    "name": "Filtration System",
    "family": "Water Treatment",
    "classificationStatus": "CONFIDENT"
  }
] as const;
const FLOORS = [
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "floorName": "Basement",
    "legacyFloorId": null,
    "floorOrder": -100
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "floorName": "Dasar",
    "legacyFloorId": null,
    "floorOrder": 0
  },
  {
    "buildingCode": "GU",
    "floorCode": "L01",
    "floorName": "1",
    "legacyFloorId": null,
    "floorOrder": 1
  },
  {
    "buildingCode": "GU",
    "floorCode": "L02",
    "floorName": "2",
    "legacyFloorId": null,
    "floorOrder": 2
  },
  {
    "buildingCode": "GU",
    "floorCode": "L03",
    "floorName": "3",
    "legacyFloorId": null,
    "floorOrder": 3
  },
  {
    "buildingCode": "GU",
    "floorCode": "L04",
    "floorName": "4",
    "legacyFloorId": null,
    "floorOrder": 4
  },
  {
    "buildingCode": "GU",
    "floorCode": "L05",
    "floorName": "5",
    "legacyFloorId": null,
    "floorOrder": 5
  },
  {
    "buildingCode": "GU",
    "floorCode": "L06",
    "floorName": "6",
    "legacyFloorId": null,
    "floorOrder": 6
  },
  {
    "buildingCode": "GU",
    "floorCode": "L07",
    "floorName": "7",
    "legacyFloorId": null,
    "floorOrder": 7
  },
  {
    "buildingCode": "GU",
    "floorCode": "L08",
    "floorName": "8",
    "legacyFloorId": null,
    "floorOrder": 8
  },
  {
    "buildingCode": "GU",
    "floorCode": "L09",
    "floorName": "9",
    "legacyFloorId": null,
    "floorOrder": 9
  },
  {
    "buildingCode": "GU",
    "floorCode": "L10",
    "floorName": "10",
    "legacyFloorId": null,
    "floorOrder": 10
  },
  {
    "buildingCode": "GU",
    "floorCode": "L11",
    "floorName": "11",
    "legacyFloorId": null,
    "floorOrder": 11
  },
  {
    "buildingCode": "GU",
    "floorCode": "L12",
    "floorName": "12",
    "legacyFloorId": null,
    "floorOrder": 12
  },
  {
    "buildingCode": "GU",
    "floorCode": "L13",
    "floorName": "13",
    "legacyFloorId": null,
    "floorOrder": 13
  },
  {
    "buildingCode": "GU",
    "floorCode": "L14",
    "floorName": "14",
    "legacyFloorId": null,
    "floorOrder": 14
  },
  {
    "buildingCode": "GU",
    "floorCode": "L15",
    "floorName": "15",
    "legacyFloorId": null,
    "floorOrder": 15
  },
  {
    "buildingCode": "GU",
    "floorCode": "L16",
    "floorName": "16",
    "legacyFloorId": null,
    "floorOrder": 16
  },
  {
    "buildingCode": "GU",
    "floorCode": "L17",
    "floorName": "17",
    "legacyFloorId": null,
    "floorOrder": 17
  },
  {
    "buildingCode": "GU",
    "floorCode": "ROOF",
    "floorName": "Roof",
    "legacyFloorId": null,
    "floorOrder": 901
  },
  {
    "buildingCode": "GU",
    "floorCode": "ALL",
    "floorName": "All Area",
    "legacyFloorId": null,
    "floorOrder": 950
  },
  {
    "buildingCode": "G",
    "floorCode": "BAS",
    "floorName": "Basement",
    "legacyFloorId": null,
    "floorOrder": -100
  },
  {
    "buildingCode": "G",
    "floorCode": "L01",
    "floorName": "1",
    "legacyFloorId": "711.0",
    "floorOrder": 1
  },
  {
    "buildingCode": "G",
    "floorCode": "L02",
    "floorName": "2",
    "legacyFloorId": null,
    "floorOrder": 2
  },
  {
    "buildingCode": "G",
    "floorCode": "L03",
    "floorName": "3",
    "legacyFloorId": "713.0",
    "floorOrder": 3
  },
  {
    "buildingCode": "G",
    "floorCode": "L04",
    "floorName": "4",
    "legacyFloorId": "714.0",
    "floorOrder": 4
  },
  {
    "buildingCode": "G",
    "floorCode": "L05",
    "floorName": "5",
    "legacyFloorId": "715.0",
    "floorOrder": 5
  },
  {
    "buildingCode": "G",
    "floorCode": "L06",
    "floorName": "6",
    "legacyFloorId": "716.0",
    "floorOrder": 6
  },
  {
    "buildingCode": "G",
    "floorCode": "L07",
    "floorName": "7",
    "legacyFloorId": "717.0",
    "floorOrder": 7
  },
  {
    "buildingCode": "G",
    "floorCode": "L08",
    "floorName": "8",
    "legacyFloorId": "718.0",
    "floorOrder": 8
  },
  {
    "buildingCode": "G",
    "floorCode": "RT",
    "floorName": "Rooftop",
    "legacyFloorId": "719.0",
    "floorOrder": 900
  },
  {
    "buildingCode": "G",
    "floorCode": "ALL",
    "floorName": "All Area",
    "legacyFloorId": "1502.0",
    "floorOrder": 950
  },
  {
    "buildingCode": "GSG",
    "floorCode": "BAS",
    "floorName": "Basement",
    "legacyFloorId": "730.0",
    "floorOrder": -100
  },
  {
    "buildingCode": "GSG",
    "floorCode": "L01",
    "floorName": "1",
    "legacyFloorId": null,
    "floorOrder": 1
  },
  {
    "buildingCode": "GSG",
    "floorCode": "L02",
    "floorName": "2",
    "legacyFloorId": null,
    "floorOrder": 2
  },
  {
    "buildingCode": "GSG",
    "floorCode": "RT",
    "floorName": "Rooftop",
    "legacyFloorId": "733.0",
    "floorOrder": 900
  },
  {
    "buildingCode": "SDA",
    "floorCode": "BAS",
    "floorName": "Basement",
    "legacyFloorId": "720.0",
    "floorOrder": -100
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L01",
    "floorName": "1",
    "legacyFloorId": null,
    "floorOrder": 1
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L02",
    "floorName": "2",
    "legacyFloorId": "722.0",
    "floorOrder": 2
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L03",
    "floorName": "3",
    "legacyFloorId": "723.0",
    "floorOrder": 3
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L04",
    "floorName": "4",
    "legacyFloorId": "724.0",
    "floorOrder": 4
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L05",
    "floorName": "5",
    "legacyFloorId": "725.0",
    "floorOrder": 5
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L06",
    "floorName": "6",
    "legacyFloorId": "726.0",
    "floorOrder": 6
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L07",
    "floorName": "7",
    "legacyFloorId": "727.0",
    "floorOrder": 7
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L08",
    "floorName": "8",
    "legacyFloorId": "728.0",
    "floorOrder": 8
  },
  {
    "buildingCode": "SDA",
    "floorCode": "RT",
    "floorName": "Rooftop",
    "legacyFloorId": "729.0",
    "floorOrder": 900
  },
  {
    "buildingCode": "SDA",
    "floorCode": "ALL",
    "floorName": "All Area",
    "legacyFloorId": "1281.0",
    "floorOrder": 950
  },
  {
    "buildingCode": "GPM",
    "floorCode": "BAS",
    "floorName": "Basement",
    "legacyFloorId": null,
    "floorOrder": -100
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L01",
    "floorName": "1",
    "legacyFloorId": null,
    "floorOrder": 1
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L02",
    "floorName": "2",
    "legacyFloorId": null,
    "floorOrder": 2
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L03",
    "floorName": "3",
    "legacyFloorId": null,
    "floorOrder": 3
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L04",
    "floorName": "4",
    "legacyFloorId": null,
    "floorOrder": 4
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L05",
    "floorName": "5",
    "legacyFloorId": null,
    "floorOrder": 5
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L06",
    "floorName": "6",
    "legacyFloorId": null,
    "floorOrder": 6
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L07",
    "floorName": "7",
    "legacyFloorId": null,
    "floorOrder": 7
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L08",
    "floorName": "8",
    "legacyFloorId": null,
    "floorOrder": 8
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L09",
    "floorName": "9",
    "legacyFloorId": null,
    "floorOrder": 9
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L10",
    "floorName": "10",
    "legacyFloorId": null,
    "floorOrder": 10
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L11",
    "floorName": "11",
    "legacyFloorId": null,
    "floorOrder": 11
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L12",
    "floorName": "12",
    "legacyFloorId": null,
    "floorOrder": 12
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P1",
    "floorName": "P1",
    "legacyFloorId": null,
    "floorOrder": 101
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P2",
    "floorName": "P2",
    "legacyFloorId": null,
    "floorOrder": 102
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P3",
    "floorName": "P3",
    "legacyFloorId": null,
    "floorOrder": 103
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P4",
    "floorName": "P4",
    "legacyFloorId": null,
    "floorOrder": 104
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P5",
    "floorName": "P5",
    "legacyFloorId": null,
    "floorOrder": 105
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P6",
    "floorName": "P6",
    "legacyFloorId": null,
    "floorOrder": 106
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P7",
    "floorName": "P7",
    "legacyFloorId": null,
    "floorOrder": 107
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P8",
    "floorName": "P8",
    "legacyFloorId": null,
    "floorOrder": 108
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P9",
    "floorName": "P9",
    "legacyFloorId": null,
    "floorOrder": 109
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P10",
    "floorName": "P10",
    "legacyFloorId": null,
    "floorOrder": 110
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P11",
    "floorName": "P11",
    "legacyFloorId": null,
    "floorOrder": 111
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P12",
    "floorName": "P12",
    "legacyFloorId": null,
    "floorOrder": 112
  },
  {
    "buildingCode": "GPM",
    "floorCode": "ROOF",
    "floorName": "Roof",
    "legacyFloorId": null,
    "floorOrder": 901
  },
  {
    "buildingCode": "GPR",
    "floorCode": "L01",
    "floorName": "1",
    "legacyFloorId": null,
    "floorOrder": 1
  },
  {
    "buildingCode": "GPR",
    "floorCode": "L02",
    "floorName": "2",
    "legacyFloorId": null,
    "floorOrder": 2
  },
  {
    "buildingCode": "GPR",
    "floorCode": "L03",
    "floorName": "3",
    "legacyFloorId": null,
    "floorOrder": 3
  },
  {
    "buildingCode": "GPR",
    "floorCode": "L04",
    "floorName": "4",
    "legacyFloorId": null,
    "floorOrder": 4
  },
  {
    "buildingCode": "GPR",
    "floorCode": "L05",
    "floorName": "5",
    "legacyFloorId": null,
    "floorOrder": 5
  },
  {
    "buildingCode": "GPR",
    "floorCode": "ALL",
    "floorName": "All Area",
    "legacyFloorId": null,
    "floorOrder": 950
  },
  {
    "buildingCode": "KL",
    "floorCode": "ALL",
    "floorName": "All Area",
    "legacyFloorId": null,
    "floorOrder": 950
  },
  {
    "buildingCode": "KL",
    "floorCode": "SELATAN",
    "floorName": "Sisi Selatan",
    "legacyFloorId": null,
    "floorOrder": 970
  },
  {
    "buildingCode": "KL",
    "floorCode": "UTARA",
    "floorName": "Sisi Utara",
    "legacyFloorId": null,
    "floorOrder": 971
  },
  {
    "buildingCode": "KAW",
    "floorCode": "EXT",
    "floorName": "External",
    "legacyFloorId": "1606.0",
    "floorOrder": 960
  }
] as const;
const ROOMS = [
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Lobby Menteri",
    "roomCode": "RM_LOBBY_MENTERI",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Koridor Lift Publik",
    "roomCode": "RM_KORIDOR_LIFT_PUBLIK",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Koridor Lift Service",
    "roomCode": "RM_KORIDOR_LIFT_SERVICE",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "ROOF",
    "roomName": "Roof Office",
    "roomCode": "RM_ROOF_OFFICE",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L14",
    "roomName": "Ruang Gondola 14",
    "roomCode": "RM_RUANG_GONDOLA_14",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "ROOF",
    "roomName": "Ruang Mesin Lift Office",
    "roomCode": "RM_RUANG_MESIN_LIFT_OFFICE",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Ruang Chiller",
    "roomCode": "RM_RUANG_CHILLER",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Ruang Genset",
    "roomCode": "RM_RUANG_GENSET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Luar Gedung",
    "roomCode": "RM_LUAR_GEDUNG",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Koridor Publik Utara",
    "roomCode": "RM_KORIDOR_PUBLIK_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Koridor Publik Selatan",
    "roomCode": "RM_KORIDOR_PUBLIK_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Koridor Musholla",
    "roomCode": "RM_KORIDOR_MUSHOLLA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Koridor Toilet",
    "roomCode": "RM_KORIDOR_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Koridor Publik Utara",
    "roomCode": "RM_KORIDOR_PUBLIK_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Koridor Publik Selatan",
    "roomCode": "RM_KORIDOR_PUBLIK_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L02",
    "roomName": "Koridor Publik Utara",
    "roomCode": "RM_KORIDOR_PUBLIK_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L02",
    "roomName": "Koridor Publik Selatan",
    "roomCode": "RM_KORIDOR_PUBLIK_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L02",
    "roomName": "Koridor Musholla",
    "roomCode": "RM_KORIDOR_MUSHOLLA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L02",
    "roomName": "Koridor Toilet",
    "roomCode": "RM_KORIDOR_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L03",
    "roomName": "Koridor Publik Utara",
    "roomCode": "RM_KORIDOR_PUBLIK_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L03",
    "roomName": "Koridor Publik Selatan",
    "roomCode": "RM_KORIDOR_PUBLIK_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L03",
    "roomName": "Koridor Musholla",
    "roomCode": "RM_KORIDOR_MUSHOLLA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L03",
    "roomName": "Koridor Toilet",
    "roomCode": "RM_KORIDOR_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L04",
    "roomName": "Koridor Publik Utara",
    "roomCode": "RM_KORIDOR_PUBLIK_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L04",
    "roomName": "Koridor Publik Selatan",
    "roomCode": "RM_KORIDOR_PUBLIK_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L04",
    "roomName": "Koridor Musholla",
    "roomCode": "RM_KORIDOR_MUSHOLLA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L04",
    "roomName": "Koridor Toilet",
    "roomCode": "RM_KORIDOR_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L05",
    "roomName": "Koridor Publik Utara",
    "roomCode": "RM_KORIDOR_PUBLIK_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L05",
    "roomName": "Koridor Publik Selatan",
    "roomCode": "RM_KORIDOR_PUBLIK_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L05",
    "roomName": "Koridor Musholla",
    "roomCode": "RM_KORIDOR_MUSHOLLA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L05",
    "roomName": "Koridor Toilet",
    "roomCode": "RM_KORIDOR_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L06",
    "roomName": "Koridor Publik Utara",
    "roomCode": "RM_KORIDOR_PUBLIK_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L06",
    "roomName": "Koridor Publik Selatan",
    "roomCode": "RM_KORIDOR_PUBLIK_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L06",
    "roomName": "Koridor Musholla",
    "roomCode": "RM_KORIDOR_MUSHOLLA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L06",
    "roomName": "Koridor Toilet",
    "roomCode": "RM_KORIDOR_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L07",
    "roomName": "Koridor Publik Utara",
    "roomCode": "RM_KORIDOR_PUBLIK_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L07",
    "roomName": "Koridor Publik Selatan",
    "roomCode": "RM_KORIDOR_PUBLIK_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L07",
    "roomName": "Koridor Musholla",
    "roomCode": "RM_KORIDOR_MUSHOLLA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L07",
    "roomName": "Koridor Toilet",
    "roomCode": "RM_KORIDOR_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L08",
    "roomName": "Koridor Publik Utara",
    "roomCode": "RM_KORIDOR_PUBLIK_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L08",
    "roomName": "Koridor Publik Selatan",
    "roomCode": "RM_KORIDOR_PUBLIK_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L08",
    "roomName": "Koridor Musholla",
    "roomCode": "RM_KORIDOR_MUSHOLLA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L08",
    "roomName": "Koridor Toilet",
    "roomCode": "RM_KORIDOR_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L09",
    "roomName": "Koridor Publik Utara",
    "roomCode": "RM_KORIDOR_PUBLIK_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L09",
    "roomName": "Koridor Publik Selatan",
    "roomCode": "RM_KORIDOR_PUBLIK_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L09",
    "roomName": "Koridor Musholla",
    "roomCode": "RM_KORIDOR_MUSHOLLA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L09",
    "roomName": "Koridor Toilet",
    "roomCode": "RM_KORIDOR_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L10",
    "roomName": "Koridor Publik Utara",
    "roomCode": "RM_KORIDOR_PUBLIK_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L10",
    "roomName": "Koridor Publik Selatan",
    "roomCode": "RM_KORIDOR_PUBLIK_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L10",
    "roomName": "Koridor Musholla",
    "roomCode": "RM_KORIDOR_MUSHOLLA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L10",
    "roomName": "Koridor Toilet",
    "roomCode": "RM_KORIDOR_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L11",
    "roomName": "Koridor Publik Utara",
    "roomCode": "RM_KORIDOR_PUBLIK_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L11",
    "roomName": "Koridor Publik Selatan",
    "roomCode": "RM_KORIDOR_PUBLIK_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L11",
    "roomName": "Koridor Musholla",
    "roomCode": "RM_KORIDOR_MUSHOLLA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L11",
    "roomName": "Koridor Toilet",
    "roomCode": "RM_KORIDOR_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L12",
    "roomName": "Koridor Publik Utara",
    "roomCode": "RM_KORIDOR_PUBLIK_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L12",
    "roomName": "Koridor Publik Selatan",
    "roomCode": "RM_KORIDOR_PUBLIK_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L12",
    "roomName": "Koridor Musholla",
    "roomCode": "RM_KORIDOR_MUSHOLLA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L12",
    "roomName": "Koridor Toilet",
    "roomCode": "RM_KORIDOR_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L13",
    "roomName": "Koridor Publik Utara",
    "roomCode": "RM_KORIDOR_PUBLIK_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L13",
    "roomName": "Koridor Publik Selatan",
    "roomCode": "RM_KORIDOR_PUBLIK_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L13",
    "roomName": "Koridor Musholla",
    "roomCode": "RM_KORIDOR_MUSHOLLA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L13",
    "roomName": "Koridor Toilet",
    "roomCode": "RM_KORIDOR_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L14",
    "roomName": "Koridor Publik Utara",
    "roomCode": "RM_KORIDOR_PUBLIK_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L14",
    "roomName": "Koridor Publik Selatan",
    "roomCode": "RM_KORIDOR_PUBLIK_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L14",
    "roomName": "Koridor Musholla",
    "roomCode": "RM_KORIDOR_MUSHOLLA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L14",
    "roomName": "Koridor Toilet",
    "roomCode": "RM_KORIDOR_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L15",
    "roomName": "Koridor Publik Utara",
    "roomCode": "RM_KORIDOR_PUBLIK_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L15",
    "roomName": "Koridor Publik Selatan",
    "roomCode": "RM_KORIDOR_PUBLIK_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L15",
    "roomName": "Koridor Musholla",
    "roomCode": "RM_KORIDOR_MUSHOLLA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L15",
    "roomName": "Koridor Toilet",
    "roomCode": "RM_KORIDOR_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L16",
    "roomName": "Koridor Publik Utara",
    "roomCode": "RM_KORIDOR_PUBLIK_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L16",
    "roomName": "Koridor Publik Selatan",
    "roomCode": "RM_KORIDOR_PUBLIK_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L16",
    "roomName": "Koridor Musholla",
    "roomCode": "RM_KORIDOR_MUSHOLLA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L16",
    "roomName": "Koridor Toilet",
    "roomCode": "RM_KORIDOR_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L17",
    "roomName": "Koridor Publik Utara",
    "roomCode": "RM_KORIDOR_PUBLIK_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L17",
    "roomName": "Koridor Publik Selatan",
    "roomCode": "RM_KORIDOR_PUBLIK_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L17",
    "roomName": "Koridor Musholla",
    "roomCode": "RM_KORIDOR_MUSHOLLA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L17",
    "roomName": "Koridor Toilet",
    "roomCode": "RM_KORIDOR_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "ROOF",
    "roomName": "Koridor Roof Office",
    "roomCode": "RM_KORIDOR_ROOF_OFFICE",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L01",
    "roomName": "Luar Gedung",
    "roomCode": "RM_LUAR_GEDUNG",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Area Parkir Motor",
    "roomCode": "RM_AREA_PARKIR_MOTOR",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "ALL",
    "roomName": "Area Parkir Motor",
    "roomCode": "RM_AREA_PARKIR_MOTOR",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Area Panel Fan SB",
    "roomCode": "RM_AREA_PANEL_FAN_SB",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Ruang Pompa",
    "roomCode": "RM_RUANG_POMPA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Ruang Kolintang",
    "roomCode": "RM_RUANG_KOLINTANG",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Ruang Arsip",
    "roomCode": "RM_RUANG_ARSIP",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Luar Gedung",
    "roomCode": "RM_LUAR_GEDUNG",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Ruang STP",
    "roomCode": "RM_RUANG_STP",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Pria",
    "roomCode": "RM_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Wanita",
    "roomCode": "RM_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Pria",
    "roomCode": "RM_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Wanita",
    "roomCode": "RM_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L02",
    "roomName": "Pria",
    "roomCode": "RM_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L02",
    "roomName": "Wanita",
    "roomCode": "RM_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L03",
    "roomName": "Pria",
    "roomCode": "RM_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L03",
    "roomName": "Wanita",
    "roomCode": "RM_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L04",
    "roomName": "Pria",
    "roomCode": "RM_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L04",
    "roomName": "Wanita",
    "roomCode": "RM_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L05",
    "roomName": "Pria",
    "roomCode": "RM_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L05",
    "roomName": "Wanita",
    "roomCode": "RM_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L06",
    "roomName": "Pria",
    "roomCode": "RM_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L06",
    "roomName": "Wanita",
    "roomCode": "RM_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L07",
    "roomName": "Pria",
    "roomCode": "RM_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L07",
    "roomName": "Wanita",
    "roomCode": "RM_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L08",
    "roomName": "Pria",
    "roomCode": "RM_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L08",
    "roomName": "Wanita",
    "roomCode": "RM_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L09",
    "roomName": "Pria",
    "roomCode": "RM_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L09",
    "roomName": "Wanita",
    "roomCode": "RM_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L10",
    "roomName": "Pria",
    "roomCode": "RM_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L10",
    "roomName": "Wanita",
    "roomCode": "RM_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L11",
    "roomName": "Pria",
    "roomCode": "RM_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L11",
    "roomName": "Wanita",
    "roomCode": "RM_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L12",
    "roomName": "Pria",
    "roomCode": "RM_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L12",
    "roomName": "Wanita",
    "roomCode": "RM_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L13",
    "roomName": "Pria",
    "roomCode": "RM_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L13",
    "roomName": "Wanita",
    "roomCode": "RM_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L14",
    "roomName": "Pria",
    "roomCode": "RM_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L14",
    "roomName": "Wanita",
    "roomCode": "RM_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L15",
    "roomName": "Pria",
    "roomCode": "RM_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L15",
    "roomName": "Wanita",
    "roomCode": "RM_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L16",
    "roomName": "Pria",
    "roomCode": "RM_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L16",
    "roomName": "Wanita",
    "roomCode": "RM_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L17",
    "roomName": "Pria",
    "roomCode": "RM_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L17",
    "roomName": "Wanita",
    "roomCode": "RM_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Ruang Kubikal",
    "roomCode": "RM_RUANG_KUBIKAL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Ruang LVMDP",
    "roomCode": "RM_RUANG_LVMDP",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Ruang UPS",
    "roomCode": "RM_RUANG_UPS",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Area Basement",
    "roomCode": "RM_AREA_BASEMENT",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L02",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L03",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L04",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L05",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L06",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L07",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L08",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L09",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L10",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L11",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L12",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L13",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L14",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L15",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L16",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L17",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "ROOF",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "ROOF",
    "roomName": "Ruang PDA",
    "roomCode": "RM_RUANG_PDA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "ROOF",
    "roomName": "Ruang Mesin Lift Parkir",
    "roomCode": "RM_RUANG_MESIN_LIFT_PARKIR",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "ROOF",
    "roomName": "Roof Parkir",
    "roomCode": "RM_ROOF_PARKIR",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L05",
    "roomName": "Taman",
    "roomCode": "RM_TAMAN",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Area Kerja",
    "roomCode": "RM_AREA_KERJA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L01",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L05",
    "roomName": "Luar Gedung",
    "roomCode": "RM_LUAR_GEDUNG",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "ROOF",
    "roomName": "Luar Gedung",
    "roomCode": "RM_LUAR_GEDUNG",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L02",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L03",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L04",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L05",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L06",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L07",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L08",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L09",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L10",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L11",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L12",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L13",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L14",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L15",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L16",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L17",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "ROOF",
    "roomName": "Taman",
    "roomCode": "RM_TAMAN",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L17",
    "roomName": "Taman",
    "roomCode": "RM_TAMAN",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L01",
    "roomName": "Utara",
    "roomCode": "RM_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L01",
    "roomName": "Selatan",
    "roomCode": "RM_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Ruang TPS",
    "roomCode": "RM_RUANG_TPS",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Ruang Pompa",
    "roomCode": "RM_RUANG_POMPA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Ruang Panel PABX",
    "roomCode": "RM_RUANG_PANEL_PABX",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Ruang HUB",
    "roomCode": "RM_RUANG_HUB",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L02",
    "roomName": "Ruang HUB",
    "roomCode": "RM_RUANG_HUB",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L03",
    "roomName": "Ruang HUB",
    "roomCode": "RM_RUANG_HUB",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L04",
    "roomName": "Ruang HUB",
    "roomCode": "RM_RUANG_HUB",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L05",
    "roomName": "Ruang HUB",
    "roomCode": "RM_RUANG_HUB",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L06",
    "roomName": "Ruang HUB",
    "roomCode": "RM_RUANG_HUB",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L07",
    "roomName": "Ruang HUB",
    "roomCode": "RM_RUANG_HUB",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L08",
    "roomName": "Ruang HUB",
    "roomCode": "RM_RUANG_HUB",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L09",
    "roomName": "Ruang HUB",
    "roomCode": "RM_RUANG_HUB",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L10",
    "roomName": "Ruang HUB",
    "roomCode": "RM_RUANG_HUB",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L11",
    "roomName": "Ruang HUB",
    "roomCode": "RM_RUANG_HUB",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L12",
    "roomName": "Ruang HUB",
    "roomCode": "RM_RUANG_HUB",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L13",
    "roomName": "Ruang HUB",
    "roomCode": "RM_RUANG_HUB",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L14",
    "roomName": "Ruang HUB",
    "roomCode": "RM_RUANG_HUB",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L15",
    "roomName": "Ruang HUB",
    "roomCode": "RM_RUANG_HUB",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L16",
    "roomName": "Ruang HUB",
    "roomCode": "RM_RUANG_HUB",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L17",
    "roomName": "Ruang HUB",
    "roomCode": "RM_RUANG_HUB",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Ruang Kontrol",
    "roomCode": "RM_RUANG_KONTROL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Workshop",
    "roomCode": "RM_WORKSHOP",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L01",
    "roomName": "Ruang Control",
    "roomCode": "RM_RUANG_CONTROL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Lobby",
    "roomCode": "RM_LOBBY",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L08",
    "roomName": "Skybridge",
    "roomCode": "RM_SKYBRIDGE",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Lift 1",
    "roomCode": "RM_LIFT_1",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Lift 2",
    "roomCode": "RM_LIFT_2",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Lift 3",
    "roomCode": "RM_LIFT_3",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Lift 4",
    "roomCode": "RM_LIFT_4",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Lift 5",
    "roomCode": "RM_LIFT_5",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Lift 6",
    "roomCode": "RM_LIFT_6",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L02",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L03",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L04",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L05",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L06",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L07",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L08",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L09",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L10",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L11",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L12",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L13",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L14",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L15",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L16",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L17",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Area Kerja",
    "roomCode": "RM_AREA_KERJA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L02",
    "roomName": "Area Kerja",
    "roomCode": "RM_AREA_KERJA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L03",
    "roomName": "Area Kerja",
    "roomCode": "RM_AREA_KERJA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L04",
    "roomName": "Area Kerja",
    "roomCode": "RM_AREA_KERJA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L05",
    "roomName": "Area Kerja",
    "roomCode": "RM_AREA_KERJA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L06",
    "roomName": "Area Kerja",
    "roomCode": "RM_AREA_KERJA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L07",
    "roomName": "Area Kerja",
    "roomCode": "RM_AREA_KERJA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L08",
    "roomName": "Area Kerja",
    "roomCode": "RM_AREA_KERJA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L09",
    "roomName": "Area Kerja",
    "roomCode": "RM_AREA_KERJA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L10",
    "roomName": "Area Kerja",
    "roomCode": "RM_AREA_KERJA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L11",
    "roomName": "Area Kerja",
    "roomCode": "RM_AREA_KERJA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L12",
    "roomName": "Area Kerja",
    "roomCode": "RM_AREA_KERJA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L13",
    "roomName": "Area Kerja",
    "roomCode": "RM_AREA_KERJA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L14",
    "roomName": "Area Kerja",
    "roomCode": "RM_AREA_KERJA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L15",
    "roomName": "Area Kerja",
    "roomCode": "RM_AREA_KERJA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L16",
    "roomName": "Area Kerja",
    "roomCode": "RM_AREA_KERJA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L17",
    "roomName": "Area Kerja",
    "roomCode": "RM_AREA_KERJA",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Kantin DWP",
    "roomCode": "RM_KANTIN_DWP",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L17",
    "roomName": "Koridor",
    "roomCode": "RM_KORIDOR",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "L17",
    "roomName": "Ruang Sound System Auditorium",
    "roomCode": "RM_RUANG_SOUND_SYSTEM_AUDITORIUM",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Ruang Control",
    "roomCode": "RM_RUANG_CONTROL",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Ruang Office HK",
    "roomCode": "RM_RUANG_OFFICE_HK",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Gudang",
    "roomCode": "RM_GUDANG",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "DAS",
    "roomName": "Ruang Security",
    "roomCode": "RM_RUANG_SECURITY",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Ruang Trafo",
    "roomCode": "RM_RUANG_TRAFO",
    "roomType": null
  },
  {
    "buildingCode": "GU",
    "floorCode": "BAS",
    "roomName": "Ruang RAM",
    "roomCode": "RM_RUANG_RAM",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "RT",
    "roomName": "Outdoor Roof Top",
    "roomCode": "RM_OUTDOOR_ROOF_TOP",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "RT",
    "roomName": "Ruang Lift",
    "roomCode": "RM_RUANG_LIFT",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "BAS",
    "roomName": "Ruang Pompa",
    "roomCode": "RM_RUANG_POMPA",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "BAS",
    "roomName": "Ruang Genset",
    "roomCode": "RM_RUANG_GENSET",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "BAS",
    "roomName": "Ruang Chiller",
    "roomCode": "RM_RUANG_CHILLER",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "BAS",
    "roomName": "Samping Ruang STP",
    "roomCode": "RM_SAMPING_RUANG_STP",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "BAS",
    "roomName": "Parkiran Motor",
    "roomCode": "RM_PARKIRAN_MOTOR",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "BAS",
    "roomName": "Corridor ke arah Parkiran",
    "roomCode": "RM_CORRIDOR_KE_ARAH_PARKIRAN",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "BAS",
    "roomName": "Toilet Basement",
    "roomCode": "RM_TOILET_BASEMENT",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "BAS",
    "roomName": "Ruang STP",
    "roomCode": "RM_RUANG_STP",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L01",
    "roomName": "Toilet Dasar",
    "roomCode": "RM_TOILET_DASAR",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L02",
    "roomName": "Toilet 2",
    "roomCode": "RM_TOILET_2",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L03",
    "roomName": "Toilet 3",
    "roomCode": "RM_TOILET_3",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L04",
    "roomName": "Toilet 4",
    "roomCode": "RM_TOILET_4",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L05",
    "roomName": "Toilet 5",
    "roomCode": "RM_TOILET_5",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L06",
    "roomName": "Toilet 6",
    "roomCode": "RM_TOILET_6",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L07",
    "roomName": "Toilet 7",
    "roomCode": "RM_TOILET_7",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L08",
    "roomName": "Toilet 8",
    "roomCode": "RM_TOILET_8",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "BAS",
    "roomName": "Area Control Room",
    "roomCode": "RM_AREA_CONTROL_ROOM",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "BAS",
    "roomName": "Area Parkiran Motor",
    "roomCode": "RM_AREA_PARKIRAN_MOTOR",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L01",
    "roomName": "Corridor Security",
    "roomCode": "RM_CORRIDOR_SECURITY",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L01",
    "roomName": "Samping Tangga Exit Timur",
    "roomCode": "RM_SAMPING_TANGGA_EXIT_TIMUR",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L02",
    "roomName": "Corridor Security",
    "roomCode": "RM_CORRIDOR_SECURITY",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L02",
    "roomName": "Samping Tangga Exit Timur",
    "roomCode": "RM_SAMPING_TANGGA_EXIT_TIMUR",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L03",
    "roomName": "Corridor Security",
    "roomCode": "RM_CORRIDOR_SECURITY",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L03",
    "roomName": "Samping Tangga Exit Timur",
    "roomCode": "RM_SAMPING_TANGGA_EXIT_TIMUR",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L04",
    "roomName": "Corridor Security",
    "roomCode": "RM_CORRIDOR_SECURITY",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L04",
    "roomName": "Samping Tangga Exit Timur",
    "roomCode": "RM_SAMPING_TANGGA_EXIT_TIMUR",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L05",
    "roomName": "Corridor Security",
    "roomCode": "RM_CORRIDOR_SECURITY",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L05",
    "roomName": "Samping Tangga Exit Timur",
    "roomCode": "RM_SAMPING_TANGGA_EXIT_TIMUR",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L06",
    "roomName": "Corridor Security",
    "roomCode": "RM_CORRIDOR_SECURITY",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L06",
    "roomName": "Samping Tangga Exit Timur",
    "roomCode": "RM_SAMPING_TANGGA_EXIT_TIMUR",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L07",
    "roomName": "Corridor Security",
    "roomCode": "RM_CORRIDOR_SECURITY",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L07",
    "roomName": "Samping Tangga Exit Timur",
    "roomCode": "RM_SAMPING_TANGGA_EXIT_TIMUR",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L08",
    "roomName": "Corridor Security",
    "roomCode": "RM_CORRIDOR_SECURITY",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L08",
    "roomName": "Samping Tangga Exit Timur",
    "roomCode": "RM_SAMPING_TANGGA_EXIT_TIMUR",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "RT",
    "roomName": "Corridor Dalam Roof",
    "roomCode": "RM_CORRIDOR_DALAM_ROOF",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "BAS",
    "roomName": "Control Room",
    "roomCode": "RM_CONTROL_ROOM",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L01",
    "roomName": "Corridor Lift Service",
    "roomCode": "RM_CORRIDOR_LIFT_SERVICE",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L02",
    "roomName": "Corridor Lift Service",
    "roomCode": "RM_CORRIDOR_LIFT_SERVICE",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L03",
    "roomName": "Corridor Lift Service",
    "roomCode": "RM_CORRIDOR_LIFT_SERVICE",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L04",
    "roomName": "Corridor Lift Service",
    "roomCode": "RM_CORRIDOR_LIFT_SERVICE",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L05",
    "roomName": "Corridor Lift Service",
    "roomCode": "RM_CORRIDOR_LIFT_SERVICE",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L06",
    "roomName": "Corridor Lift Service",
    "roomCode": "RM_CORRIDOR_LIFT_SERVICE",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L07",
    "roomName": "Corridor Lift Service",
    "roomCode": "RM_CORRIDOR_LIFT_SERVICE",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L08",
    "roomName": "Corridor Lift Service",
    "roomCode": "RM_CORRIDOR_LIFT_SERVICE",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "ALL",
    "roomName": "Dekat Smart Parking no.14",
    "roomCode": "RM_DEKAT_SMART_PARKING_NO_14",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "ALL",
    "roomName": "Dekat Smart Parking no.1",
    "roomCode": "RM_DEKAT_SMART_PARKING_NO_1",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "ALL",
    "roomName": "Dekat Smart Parking no.7",
    "roomCode": "RM_DEKAT_SMART_PARKING_NO_7",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "ALL",
    "roomName": "Samping Taman GSG",
    "roomCode": "RM_SAMPING_TAMAN_GSG",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "ALL",
    "roomName": "Dekat Rumah Papua",
    "roomCode": "RM_DEKAT_RUMAH_PAPUA",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "BAS",
    "roomName": "Ruang Trafo",
    "roomCode": "RM_RUANG_TRAFO",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "BAS",
    "roomName": "Ruang LVMDP",
    "roomCode": "RM_RUANG_LVMDP",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "RT",
    "roomName": "Ruang Pompa",
    "roomCode": "RM_RUANG_POMPA",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "BAS",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L01",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L02",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L03",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L04",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L05",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L06",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L07",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L08",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L01",
    "roomName": "Panel di Toilet Pria",
    "roomCode": "RM_PANEL_DI_TOILET_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "BAS",
    "roomName": "di Dekat Musholla",
    "roomCode": "RM_DI_DEKAT_MUSHOLLA",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L02",
    "roomName": "di Dekat Musholla",
    "roomCode": "RM_DI_DEKAT_MUSHOLLA",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L01",
    "roomName": "Panel di Toilet Wanita",
    "roomCode": "RM_PANEL_DI_TOILET_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "BAS",
    "roomName": "Gudang Creative Room DJIP",
    "roomCode": "RM_GUDANG_CREATIVE_ROOM_DJIP",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L01",
    "roomName": "Outdoor GSG",
    "roomCode": "RM_OUTDOOR_GSG",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L01",
    "roomName": "Outdoor Smart Parking",
    "roomCode": "RM_OUTDOOR_SMART_PARKING",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L01",
    "roomName": "Samping Tugu RIK",
    "roomCode": "RM_SAMPING_TUGU_RIK",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L01",
    "roomName": "Area Luar Gedung",
    "roomCode": "RM_AREA_LUAR_GEDUNG",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "BAS",
    "roomName": "Ruang HK",
    "roomCode": "RM_RUANG_HK",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "BAS",
    "roomName": "Corridor Lift Service",
    "roomCode": "RM_CORRIDOR_LIFT_SERVICE",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L01",
    "roomName": "Corridor Lift Passenger",
    "roomCode": "RM_CORRIDOR_LIFT_PASSENGER",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "RT",
    "roomName": "Exit Barat Roof",
    "roomCode": "RM_EXIT_BARAT_ROOF",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L01",
    "roomName": "Ruang AHU",
    "roomCode": "RM_RUANG_AHU",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L02",
    "roomName": "Ruang AHU",
    "roomCode": "RM_RUANG_AHU",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L03",
    "roomName": "Ruang AHU",
    "roomCode": "RM_RUANG_AHU",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L04",
    "roomName": "Ruang AHU",
    "roomCode": "RM_RUANG_AHU",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L05",
    "roomName": "Ruang AHU",
    "roomCode": "RM_RUANG_AHU",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L06",
    "roomName": "Ruang AHU",
    "roomCode": "RM_RUANG_AHU",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L07",
    "roomName": "Ruang AHU",
    "roomCode": "RM_RUANG_AHU",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L08",
    "roomName": "Ruang AHU",
    "roomCode": "RM_RUANG_AHU",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "RT",
    "roomName": "Outdoor Roof top",
    "roomCode": "RM_OUTDOOR_ROOF_TOP",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L08",
    "roomName": "Ruang Server",
    "roomCode": "RM_RUANG_SERVER",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L07",
    "roomName": "Ruang Server",
    "roomCode": "RM_RUANG_SERVER",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L06",
    "roomName": "Ruang Server",
    "roomCode": "RM_RUANG_SERVER",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L05",
    "roomName": "Ruang Server",
    "roomCode": "RM_RUANG_SERVER",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L04",
    "roomName": "Ruang Server",
    "roomCode": "RM_RUANG_SERVER",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "RT",
    "roomName": "Corridor Kiri Roof",
    "roomCode": "RM_CORRIDOR_KIRI_ROOF",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "RT",
    "roomName": "Corridor Kanan Roof",
    "roomCode": "RM_CORRIDOR_KANAN_ROOF",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L08",
    "roomName": "Toilet Pria",
    "roomCode": "RM_TOILET_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L08",
    "roomName": "Toilet Wanita",
    "roomCode": "RM_TOILET_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L07",
    "roomName": "Toilet Pria",
    "roomCode": "RM_TOILET_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L07",
    "roomName": "Toilet Wanita",
    "roomCode": "RM_TOILET_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L06",
    "roomName": "Toilet Pria",
    "roomCode": "RM_TOILET_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L06",
    "roomName": "Toilet Wanita",
    "roomCode": "RM_TOILET_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L05",
    "roomName": "Toilet Pria",
    "roomCode": "RM_TOILET_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L05",
    "roomName": "Toilet Wanita",
    "roomCode": "RM_TOILET_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L04",
    "roomName": "Toilet Pria",
    "roomCode": "RM_TOILET_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L04",
    "roomName": "Toilet Wanita",
    "roomCode": "RM_TOILET_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L03",
    "roomName": "Toilet Pria",
    "roomCode": "RM_TOILET_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L03",
    "roomName": "Toilet Wanita",
    "roomCode": "RM_TOILET_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L02",
    "roomName": "Toilet Pria",
    "roomCode": "RM_TOILET_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L02",
    "roomName": "Toilet Wanita",
    "roomCode": "RM_TOILET_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L01",
    "roomName": "Toilet Pria",
    "roomCode": "RM_TOILET_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "G",
    "floorCode": "L01",
    "roomName": "Toilet Wanita",
    "roomCode": "RM_TOILET_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "GSG",
    "floorCode": "RT",
    "roomName": "Outdoor Roof Top",
    "roomCode": "RM_OUTDOOR_ROOF_TOP",
    "roomType": null
  },
  {
    "buildingCode": "GSG",
    "floorCode": "L01",
    "roomName": "Toilet Dasar",
    "roomCode": "RM_TOILET_DASAR",
    "roomType": null
  },
  {
    "buildingCode": "GSG",
    "floorCode": "L02",
    "roomName": "Toilet 2",
    "roomCode": "RM_TOILET_2",
    "roomType": null
  },
  {
    "buildingCode": "GSG",
    "floorCode": "L01",
    "roomName": "Corridor Dalam Kiri",
    "roomCode": "RM_CORRIDOR_DALAM_KIRI",
    "roomType": null
  },
  {
    "buildingCode": "GSG",
    "floorCode": "L01",
    "roomName": "Corridor Dalam Kanan",
    "roomCode": "RM_CORRIDOR_DALAM_KANAN",
    "roomType": null
  },
  {
    "buildingCode": "GSG",
    "floorCode": "L01",
    "roomName": "Dalam GSG",
    "roomCode": "RM_DALAM_GSG",
    "roomType": null
  },
  {
    "buildingCode": "GSG",
    "floorCode": "L02",
    "roomName": "Samping Musholla",
    "roomCode": "RM_SAMPING_MUSHOLLA",
    "roomType": null
  },
  {
    "buildingCode": "GSG",
    "floorCode": "L02",
    "roomName": "Samping Ruang MO",
    "roomCode": "RM_SAMPING_RUANG_MO",
    "roomType": null
  },
  {
    "buildingCode": "GSG",
    "floorCode": "L02",
    "roomName": "Ruang MO",
    "roomCode": "RM_RUANG_MO",
    "roomType": null
  },
  {
    "buildingCode": "GSG",
    "floorCode": "BAS",
    "roomName": "Control Room",
    "roomCode": "RM_CONTROL_ROOM",
    "roomType": null
  },
  {
    "buildingCode": "GSG",
    "floorCode": "L01",
    "roomName": "Area Gedung Serba Guna",
    "roomCode": "RM_AREA_GEDUNG_SERBA_GUNA",
    "roomType": null
  },
  {
    "buildingCode": "GSG",
    "floorCode": "L01",
    "roomName": "Depan Lobby Kiri",
    "roomCode": "RM_DEPAN_LOBBY_KIRI",
    "roomType": null
  },
  {
    "buildingCode": "GSG",
    "floorCode": "L01",
    "roomName": "Depan Lobby Kanan",
    "roomCode": "RM_DEPAN_LOBBY_KANAN",
    "roomType": null
  },
  {
    "buildingCode": "GSG",
    "floorCode": "L01",
    "roomName": "Corridor Sebelah Kiri",
    "roomCode": "RM_CORRIDOR_SEBELAH_KIRI",
    "roomType": null
  },
  {
    "buildingCode": "GSG",
    "floorCode": "L01",
    "roomName": "Corridor Sebelah Kanan",
    "roomCode": "RM_CORRIDOR_SEBELAH_KANAN",
    "roomType": null
  },
  {
    "buildingCode": "GSG",
    "floorCode": "L02",
    "roomName": "Ruang Musholla",
    "roomCode": "RM_RUANG_MUSHOLLA",
    "roomType": null
  },
  {
    "buildingCode": "GSG",
    "floorCode": "L02",
    "roomName": "Ruang Gudang Kiri",
    "roomCode": "RM_RUANG_GUDANG_KIRI",
    "roomType": null
  },
  {
    "buildingCode": "GSG",
    "floorCode": "L02",
    "roomName": "Ruang Gudang Kanan",
    "roomCode": "RM_RUANG_GUDANG_KANAN",
    "roomType": null
  },
  {
    "buildingCode": "GSG",
    "floorCode": "L02",
    "roomName": "Control Room Tribun",
    "roomCode": "RM_CONTROL_ROOM_TRIBUN",
    "roomType": null
  },
  {
    "buildingCode": "GSG",
    "floorCode": "L02",
    "roomName": "Ruang AHU",
    "roomCode": "RM_RUANG_AHU",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L01",
    "roomName": "Ruang Lift",
    "roomCode": "RM_RUANG_LIFT",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "RT",
    "roomName": "Area Rooftop",
    "roomCode": "RM_AREA_ROOFTOP",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "RT",
    "roomName": "Ruang Mesin Lift",
    "roomCode": "RM_RUANG_MESIN_LIFT",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "RT",
    "roomName": "Area Pompa",
    "roomCode": "RM_AREA_POMPA",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "RT",
    "roomName": "Area Chiller",
    "roomCode": "RM_AREA_CHILLER",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "BAS",
    "roomName": "Ruang Genset",
    "roomCode": "RM_RUANG_GENSET",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "BAS",
    "roomName": "Koridor",
    "roomCode": "RM_KORIDOR",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L01",
    "roomName": "Koridor",
    "roomCode": "RM_KORIDOR",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L02",
    "roomName": "Koridor",
    "roomCode": "RM_KORIDOR",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L03",
    "roomName": "Koridor",
    "roomCode": "RM_KORIDOR",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L04",
    "roomName": "Koridor",
    "roomCode": "RM_KORIDOR",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L05",
    "roomName": "Koridor",
    "roomCode": "RM_KORIDOR",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L06",
    "roomName": "Koridor",
    "roomCode": "RM_KORIDOR",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L07",
    "roomName": "Koridor",
    "roomCode": "RM_KORIDOR",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L08",
    "roomName": "Koridor",
    "roomCode": "RM_KORIDOR",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "RT",
    "roomName": "Rooftop Gedung",
    "roomCode": "RM_ROOFTOP_GEDUNG",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L01",
    "roomName": "Luar Gedung",
    "roomCode": "RM_LUAR_GEDUNG",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "BAS",
    "roomName": "Koridor Utility",
    "roomCode": "RM_KORIDOR_UTILITY",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "BAS",
    "roomName": "Ruang Pompa",
    "roomCode": "RM_RUANG_POMPA",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "BAS",
    "roomName": "Kantin",
    "roomCode": "RM_KANTIN",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L01",
    "roomName": "STP",
    "roomCode": "RM_STP",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L01",
    "roomName": "Ruang Pompa",
    "roomCode": "RM_RUANG_POMPA",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "BAS",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "ALL",
    "roomName": "Luar Gedung",
    "roomCode": "RM_LUAR_GEDUNG",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "RT",
    "roomName": "Area Roofank",
    "roomCode": "RM_AREA_ROOFANK",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L01",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L02",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L03",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L04",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L05",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L06",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L07",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L08",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "BAS",
    "roomName": "Ruang LVMDP",
    "roomCode": "RM_RUANG_LVMDP",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "RT",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L01",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L02",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L03",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L04",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L05",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L06",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L07",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L08",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "RT",
    "roomName": "Area Rooftank",
    "roomCode": "RM_AREA_ROOFTANK",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "RT",
    "roomName": "Luar Gedung",
    "roomCode": "RM_LUAR_GEDUNG",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L01",
    "roomName": "Ruang Kontrol",
    "roomCode": "RM_RUANG_KONTROL",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "BAS",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "BAS",
    "roomName": "Ruang Trafo",
    "roomCode": "RM_RUANG_TRAFO",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "BAS",
    "roomName": "Ruang Fitness",
    "roomCode": "RM_RUANG_FITNESS",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "BAS",
    "roomName": "Luar Gedung",
    "roomCode": "RM_LUAR_GEDUNG",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L01",
    "roomName": "Ruang AHU",
    "roomCode": "RM_RUANG_AHU",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L02",
    "roomName": "Ruang AHU",
    "roomCode": "RM_RUANG_AHU",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L03",
    "roomName": "Ruang AHU",
    "roomCode": "RM_RUANG_AHU",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L04",
    "roomName": "Ruang AHU",
    "roomCode": "RM_RUANG_AHU",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L05",
    "roomName": "Ruang AHU",
    "roomCode": "RM_RUANG_AHU",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L06",
    "roomName": "Ruang AHU",
    "roomCode": "RM_RUANG_AHU",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L07",
    "roomName": "Ruang AHU",
    "roomCode": "RM_RUANG_AHU",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "L08",
    "roomName": "Ruang AHU",
    "roomCode": "RM_RUANG_AHU",
    "roomType": null
  },
  {
    "buildingCode": "SDA",
    "floorCode": "RT",
    "roomName": "Ruang AHU",
    "roomCode": "RM_RUANG_AHU",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P1",
    "roomName": "Koridor Lift Publik",
    "roomCode": "RM_KORIDOR_LIFT_PUBLIK",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "ROOF",
    "roomName": "Ruang Mesin Lift Parkir",
    "roomCode": "RM_RUANG_MESIN_LIFT_PARKIR",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "ROOF",
    "roomName": "Roof Parkir",
    "roomCode": "RM_ROOF_PARKIR",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P1",
    "roomName": "Luar Gedung",
    "roomCode": "RM_LUAR_GEDUNG",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "BAS",
    "roomName": "Ruang Chiller",
    "roomCode": "RM_RUANG_CHILLER",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "BAS",
    "roomName": "Ruang Pompa",
    "roomCode": "RM_RUANG_POMPA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "BAS",
    "roomName": "Ruang UPS",
    "roomCode": "RM_RUANG_UPS",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "BAS",
    "roomName": "Ruang Kubikal",
    "roomCode": "RM_RUANG_KUBIKAL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "BAS",
    "roomName": "Ruang LVMDP",
    "roomCode": "RM_RUANG_LVMDP",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "BAS",
    "roomName": "Zona Utara",
    "roomCode": "RM_ZONA_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "BAS",
    "roomName": "Zona Selatan",
    "roomCode": "RM_ZONA_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P1",
    "roomName": "Zona Utara",
    "roomCode": "RM_ZONA_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P1",
    "roomName": "Zona Selatan",
    "roomCode": "RM_ZONA_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P2",
    "roomName": "Zona Utara",
    "roomCode": "RM_ZONA_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P2",
    "roomName": "Zona Selatan",
    "roomCode": "RM_ZONA_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P3",
    "roomName": "Zona Utara",
    "roomCode": "RM_ZONA_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P3",
    "roomName": "Zona Selatan",
    "roomCode": "RM_ZONA_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P3",
    "roomName": "Zone Selatan",
    "roomCode": "RM_ZONE_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P4",
    "roomName": "Zona Utara",
    "roomCode": "RM_ZONA_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P4",
    "roomName": "Zona Selatan",
    "roomCode": "RM_ZONA_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P5",
    "roomName": "Zona Utara",
    "roomCode": "RM_ZONA_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P5",
    "roomName": "Zona Selatan",
    "roomCode": "RM_ZONA_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P6",
    "roomName": "Zona Utara",
    "roomCode": "RM_ZONA_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P6",
    "roomName": "Zona Selatan",
    "roomCode": "RM_ZONA_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P7",
    "roomName": "Zona Utara",
    "roomCode": "RM_ZONA_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P7",
    "roomName": "Zona Selatan",
    "roomCode": "RM_ZONA_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P8",
    "roomName": "Zona Utara",
    "roomCode": "RM_ZONA_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P8",
    "roomName": "Zona Selatan",
    "roomCode": "RM_ZONA_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P9",
    "roomName": "Zona Utara",
    "roomCode": "RM_ZONA_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P9",
    "roomName": "Zona Selatan",
    "roomCode": "RM_ZONA_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P10",
    "roomName": "Zona Utara",
    "roomCode": "RM_ZONA_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P10",
    "roomName": "Zona Selatan",
    "roomCode": "RM_ZONA_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P11",
    "roomName": "Zona Utara",
    "roomCode": "RM_ZONA_UTARA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P11",
    "roomName": "Zona Selatan",
    "roomCode": "RM_ZONA_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P12",
    "roomName": "Zona Selatan",
    "roomCode": "RM_ZONA_SELATAN",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "ROOF",
    "roomName": "Toilet Pria",
    "roomCode": "RM_TOILET_PRIA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "ROOF",
    "roomName": "Toilet Wanita",
    "roomCode": "RM_TOILET_WANITA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P1",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P2",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P3",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P4",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P5",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P6",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P7",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P8",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P9",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P10",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P11",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P12",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P1",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P2",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P3",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P4",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P5",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P6",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P7",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P8",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P9",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P10",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P11",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "P12",
    "roomName": "All Area",
    "roomCode": "RM_ALL_AREA",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "BAS",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L01",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L02",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L03",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L04",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L05",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L06",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L07",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L08",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L09",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L10",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L11",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "L12",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "BAS",
    "roomName": "Workshop",
    "roomCode": "RM_WORKSHOP",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "BAS",
    "roomName": "Ruang Security",
    "roomCode": "RM_RUANG_SECURITY",
    "roomType": null
  },
  {
    "buildingCode": "GPM",
    "floorCode": "BAS",
    "roomName": "Luar Gedung",
    "roomCode": "RM_LUAR_GEDUNG",
    "roomType": null
  },
  {
    "buildingCode": "GPR",
    "floorCode": "L01",
    "roomName": "Koridor Lift Publik",
    "roomCode": "RM_KORIDOR_LIFT_PUBLIK",
    "roomType": null
  },
  {
    "buildingCode": "GPR",
    "floorCode": "L01",
    "roomName": "Area Parkir Motor",
    "roomCode": "RM_AREA_PARKIR_MOTOR",
    "roomType": null
  },
  {
    "buildingCode": "GPR",
    "floorCode": "L02",
    "roomName": "Area Parkir Motor",
    "roomCode": "RM_AREA_PARKIR_MOTOR",
    "roomType": null
  },
  {
    "buildingCode": "GPR",
    "floorCode": "L03",
    "roomName": "Area Parkir Motor",
    "roomCode": "RM_AREA_PARKIR_MOTOR",
    "roomType": null
  },
  {
    "buildingCode": "GPR",
    "floorCode": "L04",
    "roomName": "Area Parkir Motor",
    "roomCode": "RM_AREA_PARKIR_MOTOR",
    "roomType": null
  },
  {
    "buildingCode": "GPR",
    "floorCode": "L05",
    "roomName": "Area Parkir Motor",
    "roomCode": "RM_AREA_PARKIR_MOTOR",
    "roomType": null
  },
  {
    "buildingCode": "GPR",
    "floorCode": "ALL",
    "roomName": "Area Parkir Motor",
    "roomCode": "RM_AREA_PARKIR_MOTOR",
    "roomType": null
  },
  {
    "buildingCode": "GPR",
    "floorCode": "ALL",
    "roomName": "Ruang Pompa",
    "roomCode": "RM_RUANG_POMPA",
    "roomType": null
  },
  {
    "buildingCode": "GPR",
    "floorCode": "ALL",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "GPR",
    "floorCode": "L01",
    "roomName": "Ruang Security",
    "roomCode": "RM_RUANG_SECURITY",
    "roomType": null
  },
  {
    "buildingCode": "GPR",
    "floorCode": "L01",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "KL",
    "floorCode": "ALL",
    "roomName": "Area Parkir Motor",
    "roomCode": "RM_AREA_PARKIR_MOTOR",
    "roomType": null
  },
  {
    "buildingCode": "KL",
    "floorCode": "ALL",
    "roomName": "Toilet",
    "roomCode": "RM_TOILET",
    "roomType": null
  },
  {
    "buildingCode": "KL",
    "floorCode": "ALL",
    "roomName": "Ruang Pompa",
    "roomCode": "RM_RUANG_POMPA",
    "roomType": null
  },
  {
    "buildingCode": "KL",
    "floorCode": "ALL",
    "roomName": "Ruang STP",
    "roomCode": "RM_RUANG_STP",
    "roomType": null
  },
  {
    "buildingCode": "KL",
    "floorCode": "UTARA",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "KL",
    "floorCode": "SELATAN",
    "roomName": "Ruang Panel",
    "roomCode": "RM_RUANG_PANEL",
    "roomType": null
  },
  {
    "buildingCode": "KL",
    "floorCode": "UTARA",
    "roomName": "Tenant Area",
    "roomCode": "RM_TENANT_AREA",
    "roomType": null
  },
  {
    "buildingCode": "KL",
    "floorCode": "SELATAN",
    "roomName": "Tenant Area",
    "roomCode": "RM_TENANT_AREA",
    "roomType": null
  },
  {
    "buildingCode": "KAW",
    "floorCode": "EXT",
    "roomName": "Luar Gedung",
    "roomCode": "RM_LUAR_GEDUNG",
    "roomType": null
  }
] as const;

async function main() {
  console.log("=== CMMS MASTER DATA SEED ===");

  // 1. Buildings
  for (const item of BUILDINGS) {
    await prisma.building.upsert({
      where: { buildingCode: item.code },
      update: {
        buildingName: item.name,
        description: item.description,
        status: true,
      },
      create: {
        buildingCode: item.code,
        buildingName: item.name,
        description: item.description,
        status: true,
      },
    });
  }
  console.log(`Buildings: ${BUILDINGS.length}`);

  // 2. Asset Categories
  for (const item of CATEGORIES) {
    await prisma.assetCategory.upsert({
      where: { categoryCode: item.code },
      update: {
        categoryName: item.name,
        isActive: true,
      },
      create: {
        categoryCode: item.code,
        categoryName: item.name,
        isActive: true,
      },
    });
  }
  console.log(`Asset Categories: ${CATEGORIES.length}`);

  // 3. Divisions
  for (const item of DIVISIONS) {
    await prisma.division.upsert({
      where: { divisionCode: item.code },
      update: {
        divisionName: item.name,
        isActive: true,
      },
      create: {
        divisionCode: item.code,
        divisionName: item.name,
        isActive: true,
      },
    });
  }
  console.log(`Divisions: ${DIVISIONS.length}`);

  // 4. Equipment Types
  // Duplicate (Family + Type) records from the source workbook have already
  // been consolidated. When the source contained CONFIDENT and REVIEW for
  // the same pair, CONFIDENT is retained as the master classification.
  for (const item of EQUIPMENT_TYPES) {
    await prisma.equipmentType.upsert({
      where: { equipmentTypeCode: item.code },
      update: {
        equipmentTypeName: item.name,
        equipmentFamily: item.family,
        isActive: true,
      },
      create: {
        equipmentTypeCode: item.code,
        equipmentTypeName: item.name,
        equipmentFamily: item.family,
        isActive: true,
      },
    });
  }
  console.log(`Equipment Types: ${EQUIPMENT_TYPES.length}`);

  // 5. Floors
  for (const item of FLOORS) {
    const building = await prisma.building.findUniqueOrThrow({
      where: { buildingCode: item.buildingCode },
      select: { id: true },
    });

    await prisma.floor.upsert({
      where: {
        buildingId_floorCode: {
          buildingId: building.id,
          floorCode: item.floorCode,
        },
      },
      update: {
        floorName: item.floorName,
        legacyFloorId: item.legacyFloorId,
        floorOrder: item.floorOrder,
      },
      create: {
        buildingId: building.id,
        floorCode: item.floorCode,
        floorName: item.floorName,
        legacyFloorId: item.legacyFloorId,
        floorOrder: item.floorOrder,
      },
    });
  }
  console.log(`Floors: ${FLOORS.length}`);

  // 6. Rooms
  for (const item of ROOMS) {
    const building = await prisma.building.findUniqueOrThrow({
      where: { buildingCode: item.buildingCode },
      select: { id: true },
    });

    const floor = await prisma.floor.findUniqueOrThrow({
      where: {
        buildingId_floorCode: {
          buildingId: building.id,
          floorCode: item.floorCode,
        },
      },
      select: { id: true },
    });

    await prisma.room.upsert({
      where: {
        floorId_roomName: {
          floorId: floor.id,
          roomName: item.roomName,
        },
      },
      update: {
        roomCode: item.roomCode,
        roomType: item.roomType,
        status: true,
      },
      create: {
        floorId: floor.id,
        roomCode: item.roomCode,
        roomName: item.roomName,
        roomType: item.roomType,
        status: true,
      },
    });
  }
  console.log(`Rooms: ${ROOMS.length}`);

  console.log("");
  console.log("=== SEED SELESAI ===");
  console.log("Assets belum di-import pada tahap ini.");
}

main()
  .catch((error) => {
    console.error("Seed gagal:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
