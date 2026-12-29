import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useParams, useNavigate, Link } from "react-router-dom";
import { FiFileText } from "react-icons/fi";
import StyledButton from "../components/StyledButton";

const catalogueLinks = [
  { name: "6-8GHz Digital Noise Source Product Specifications", link: "/pdfs/6-8GHz Digital Noise Source Product Specifications.pdf" },
  { name: "Coaxial Switches ST-10926", link: "/pdfs/Coaxial Switches ST-10926.pdf" },

  { name: "Low Noise AMPLIFIER Specification", link: "/pdfs/Datasheet3/Low Noise AMPLIFIER Specification.pdf" },
  { name: "SYNERGY_RF_Microwave_Components_Catalog", link: "/pdfs/Datasheet3/SYNERGY_RF_Microwave_Components_Catalog.pdf" },
  { name: "Tethered drone specification sheet", link: "/pdfs/Datasheet3/Tethered drone specification sheet.pdf" },




  { name: "SY27MAST_TRIPODS", link: "/pdfs/Datasheet3/SY27MAST_TRIPODS.pdf" },
  { name: "stock update", link: "/pdfs/Datasheet3/stock update.pdf" },
  { name: "STOCK PDF LIST", link: "/STOCK LIST PDF/STOCK (1).pdf" },
  { name: "Coaxial Switches", link: "/pdfs/Datasheet3/Coaxial Switches.pdf" },
  { name: "Drop in Isolator 22.5 ~ 23.5 GHz", link: "/pdfs/Datasheet3/Drop in Isolator 22.5 ~ 23.5 GHz.pdf" },
  { name: "ST12-C-6J (Male)", link: "/pdfs/Datasheet3/ST12-C-6J (Male).pdf" },
  { name: "ST12-C-6K (Female)", link: "/pdfs/Datasheet3/ST12-C-6K (Female).pdf" },
  { name: "SYATMW", link: "/pdfs/Datasheet3/SYATMW.pdf" },
  { name: "Coaxial Circulator 900 ~ 1650 MHz series-Datasheet", link: "/pdfs/Datasheet3/Coaxial Circulator 900 ~ 1650 MHz series-Datasheet.pdf" },
  { name: "GNSS_Antenna_Test_Report", link: "/pdfs/Datasheet3/GNSS_Antenna_Test_Report.pdf" },
  { name: "Linearly polarized horn antenna", link: "/pdfs/Datasheet3/Linearly polarized horn antenna.pdf" },
  { name: "N Female 25.4mm SQ Flange Connector For .141In Cable(D5)", link: "/pdfs/Datasheet3/N Female 25.4mm SQ Flange Connector For .141In Cable(D5).pdf" },
  { name: "Panel antenna", link: "/pdfs/Datasheet3/Panel antenna.pdf" },
  { name: "ST-1226-47 of 5OW Ku Band Block Up converters (BUCs)", link: "/pdfs/Datasheet3/ST-1226-47 of 5OW Ku Band Block Up converters (BUCs).pdf" },
  { name: "SynthUSB3", link: "/pdfs/Datasheet3/SynthUSB3.pdf" },
  { name: "Waveguide Bend. Part No ST-37-12-2426", link: "/pdfs/Datasheet3/Waveguide Bend. Part No ST-37-12-2426.pdf" },





  { name: "Digital Noise Source Product Specifications", link: "/pdfs/Datasheet3/Digital Noise Source Product Specifications.pdf" },
  { name: "EV1HMC1113LP5-Demodulator", link: "/pdfs/Datasheet3/EV1HMC1113LP5-Demodulator.pdf" },
  { name: "Omnidirectional Antenna", link: "/pdfs/Datasheet3/Omnidirectional Antenna.pdf" },
  { name: "PE20DV006-Power Divider (4 Way)", link: "/pdfs/Datasheet3/PE20DV006-Power Divider (4 Way).pdf" },
  { name: "PE2CP1155-Hybrid Couplers", link: "/pdfs/Datasheet3/PE2CP1155-Hybrid Couplers.pdf" },
  { name: "PE300-12-RF Cables (Sub 6 GHz)", link: "/pdfs/Datasheet3/PE300-12-RF Cables (Sub 6 GHz).pdf" },
  { name: "PE3C0666-12-RF Cables (mmWave) 5 Meter, male to male, Phase Stable Cable, 2.92 mm, with conduit", link: "/pdfs/Datasheet3/PE3C0666-12-RF Cables (mmWave) 5 Meter, male to male, Phase Stable Cable, 2.92 mm, with conduit.pdf" },
  { name: "PEWAN090-15SF- Horn Antenna", link: "/pdfs/Datasheet3/PEWAN090-15SF- Horn Antenna.pdf" },
  { name: "ST CABLE", link: "/pdfs/Datasheet3/ST CABLE.pdf" },
  { name: "ST-2000-6000-120_V1.0", link: "/pdfs/Datasheet3/ST-2000-6000-120_V1.0.pdf" },
  { name: "ST-2612-01206", link: "/pdfs/Datasheet3/ST-2612-01206.pdf" },
  { name: "ST-300-3000-100_V1.0", link: "/pdfs/Datasheet3/ST-300-3000-100_V1.0.pdf" },
  { name: "ST-S1805Y-1880M-N3", link: "/pdfs/Datasheet3/ST-S1805Y-1880M-N3.pdf" },
  { name: "TL-90SHAS15", link: "/pdfs/Datasheet3/TL-90SHAS15.pdf" },
  { name: "Waveguide Flexible & Twistable", link: "/pdfs/Datasheet3/Waveguide Flexible & Twistable.pdf" },

  { name: "3Way, 4Way Power Splitter 617-4200MHz", link: "/pdfs/Component/3Way, 4Way Power Splitter 617-4200MHz.pdf" },
  { name: "Directional Couplers 600-4200MHz", link: "/pdfs/Component/Directional Couplers 600-4200MHz.pdf" },
  { name: "Directional Couplers 600-4200MHz-II", link: "/pdfs/Component/Directional Couplers 600-4200MHz-II.pdf" },
  { name: "Hybrid Combiner 698-3800MHz", link: "/pdfs/Component/Hybrid Combiner 698-3800MHz.pdf" },
  { name: "Power Splitter 617-4200MHz", link: "/pdfs/Component/Power Splitter 617-4200MHz.pdf" },

  { name: "300W ST-BUC", link: "/pdfs/Datasheet2/300W ST-BUC.pdf" },
  { name: "Broadband High Power Amplifier Module (SSPA)", link: "/pdfs/Datasheet2/Broadband High Power Amplifier Module (SSPA).pdf" },
  { name: "Coaxial Circulator 2.0 ~ 6.0GHz", link: "/pdfs/Datasheet2/Coaxial Circulator 2.0 ~ 6.0GHz.pdf" },
  { name: "ENGINEERING SPECIFICATION - 2", link: "/pdfs/Datasheet2/ENGINEERING SPECIFICATION - 2.pdf" },
  { name: "ENGINEERING SPECIFICATION - 3", link: "/pdfs/Datasheet2/ENGINEERING SPECIFICATION - 3.pdf" },
  { name: "ENGINEERING SPECIFICATION-1", link: "/pdfs/Datasheet2/ENGINEERING SPECIFICATION-1.pdf" },
  { name: "Flexible Seamless Waveguide", link: "/pdfs/Datasheet2/Flexible Seamless Waveguide.pdf" },
  { name: "Foldable HF Manpack Whip Ant-ULBH-034A", link: "/pdfs/Datasheet2/Foldable HF Manpack Whip Ant-ULBH-034A.pdf" },
  { name: "MIX-0222-03_EN", link: "/pdfs/Datasheet2/MIX-0222-03_EN.pdf" },
  { name: "PATCH Antenna List", link: "/pdfs/Datasheet2/PATCH Antenna List.pdf" },
  { name: "Portable Emergency Light with AC Genset", link: "/pdfs/Datasheet2/Portable Emergency Light with AC Genset.pdf" },
  { name: "ST Series – ST250W BUC", link: "/pdfs/Datasheet2/ST Series – ST250W BUC.pdf" },
  { name: "ST- ANTENNA", link: "/pdfs/Datasheet2/ST- ANTENNA.pdf" },
  { name: "ST-4T-3338R", link: "/pdfs/Datasheet2/ST-4T-3338R.pdf" },
  { name: "ST-C2000SY6000M-S", link: "/pdfs/Datasheet2/ST-C2000SY6000M-S.pdf" },
  { name: "ST-C30SY200M-S", link: "/pdfs/Datasheet2/ST-C30SY200M-S.pdf" },
  { name: "ST32-WFB Seamless Waveguide", link: "/pdfs/Datasheet2/ST32-WFB Seamless Waveguide.pdf" },
  { name: "SYNERGY TELECOM PVT LTD Antenna_typeA-Specification", link: "/pdfs/Datasheet2/SYNERGY TELECOM PVT LTD Antenna_typeA-Specification.pdf" },
  { name: "WFB32-ST-Seamless Waveguide", link: "/pdfs/Datasheet2/WFB32-ST-Seamless Waveguide.pdf" },

  { name: "Waveguide E-bend ST-159WEB80PPA", link: "/pdfs/Datasheet2/Waveguide E-bend ST-159WEB80PPA.pdf" },




  { name: "20-500MHz Simulation direction diagram", link: "/pdfs/Component/data 1/20-500MHz Simulation direction diagram.pdf" },
  { name: "2000M-8000MHz Biconical Antenna", link: "/pdfs/Component/data 1/2000M-8000MHz Biconical Antenna.pdf" },
  { name: "30MHz-3000MH Diconical Antenna", link: "/pdfs/Component/data 1/30MHz-3000MH Diconical Antenna.pdf" },
  { name: "Antenna technical parameter-7530-6000MHz", link: "/pdfs/Component/data 1/Antenna technical parameter-7530-6000MHz.pdf" },
  { name: "Antenna technical parameter-antenna 1350-9500MHz", link: "/pdfs/Component/data 1/Antenna technical parameter-antenna 1350-9500MHz.pdf" },
  { name: "BROAD BAND HORN ANTENNA", link: "/pdfs/Component/data 1/BROAD BAND HORN ANTENNA.pdf" },
  { name: "clamp for 1-14 radiating cable", link: "/pdfs/Component/data 1/clamp for 1-14 radiating cable.pdf" },
  { name: "Folded dipole", link: "/pdfs/Component/data 1/Folded dipole.pdf" },
  { name: "GAIN HORN ANTENNA", link: "/pdfs/Component/data 1/GAIN HORN ANTENNA.pdf" },
  { name: "GPS&BD Active Antenna", link: "/pdfs/Component/data 1/GPS&BD Active Antenna.pdf" },
  { name: "HIGH EFFICIENCY 5KW FM", link: "/pdfs/Component/data 1/HIGH EFFICIENCY 5KW FM.pdf" },
  { name: "ST-2. 1000W", link: "/pdfs/Component/data 1/ST-2. 1000W.pdf" },
  { name: "ST-518D-5000W Digital TV Transmitter", link: "/pdfs/Component/data 1/ST-518D-5000W Digital TV Transmitter.pdf" },
  { name: "ST-618F-5000W FM Transmitter(19inch)", link: "/pdfs/Component/data 1/ST-618F-5000W FM Transmitter(19inch).pdf" },
  { name: "ST-A5 Airborne Low-Altitude Surveillance", link: "/pdfs/Component/data 1/ST-A5 Airborne Low-Altitude Surveillance.pdf" },
  { name: "ST5-S Variable Attenuator", link: "/pdfs/Component/data 1/ST5-S Variable Attenuator.pdf" },
  { name: "SY-2310-5000W FM Transmitter", link: "/pdfs/Component/data 1/SY-2310-5000W FM Transmitter.pdf" },
  { name: "Technical proposal of Pneumatic Telescopic Mast CM.5811.H_4AGT - with tripod  - Synergy Telecom India", link: "/pdfs/Component/data 1/Technical proposal of Pneumatic Telescopic Mast CM.5811.H_4AGT - with tripod  - Synergy Telecom India.pdf" },
  { name: "test report", link: "/pdfs/Component/data 1/test report.pdf" },
  { name: "Waveguide Termination ST", link: "/pdfs/Component/data 1/Waveguide Termination ST.pdf" },




  { name: "12dBi_698-2700MHz X pol 12dB6i 5 °Directional Outdoor Antenna", link: "/pdfs/antennas/12dBi_698-2700MHz X pol 12dB6i 5 °Directional Outdoor Antenna.pdf" },
  { name: "4.3-10 connectors_22mm_Torque_Wrench", link: "/pdfs/antennas/4.3-10 connectors_22mm_Torque_Wrench.pdf" },
  { name: "4dBi_380-3800MHz dual port MI MO Indoor Omni Antenna", link: "/pdfs/antennas/4dBi_380-3800MHz dual port MI MO Indoor Omni Antenna.pdf" },
  { name: "4dBi_698-3800MHz Omni Indoor Ceiling Antenna", link: "/pdfs/antennas/4dBi_698-3800MHz Omni Indoor Ceiling Antenna.pdf" },
  { name: "4dBi_698-4000MHz Ultra thin Sli m Omni Antenna", link: "/pdfs/antennas/4dBi_698-4000MHz Ultra thin Sli m Omni Antenna.pdf" },
  { name: "5dBi 698-3800MHz Outdoor Omni Antenna", link: "/pdfs/antennas/5dBi 698-3800MHz Outdoor Omni Antenna.pdf" },
  { name: "5dBi_380-2700MHz Omni Indoor Ceiling Antenna", link: "/pdfs/antennas/5dBi_380-2700MHz Omni Indoor Ceiling Antenna.pdf" },
  { name: "5dBi_380-3800MHz Omni Indoor Ceiling Antenna", link: "/pdfs/antennas/5dBi_380-3800MHz Omni Indoor Ceiling Antenna.pdf" },
  { name: "5dBi_4_Ports_Omni_Ceiling_Antenna_698_3800MHz", link: "/pdfs/antennas/5dBi_4_Ports_Omni_Ceiling_Antenna_698_3800MHz.pdf" },
  { name: "5dBi_698-2700MHz Omni Indoor Ceiling Antenna", link: "/pdfs/antennas/5dBi_698-2700MHz Omni Indoor Ceiling Antenna.pdf" },
  { name: "698-2700MHz X pol 13.5-15 dBi 20°Directional Antenna", link: "/pdfs/antennas/698-2700MHz X pol 13.5-15 dBi 20°Directional Antenna.pdf" },
  { name: "6dBi_2400-2500_5150-5850MHz Four portsWiFiomni Antenna", link: "/pdfs/antennas/6dBi_2400-2500_5150-5850MHz Four portsWiFiomni Antenna.pdf" },
  { name: "8dBi_380-2700MHz DirectionalWallMount Antenna", link: "/pdfs/antennas/8dBi_380-2700MHz DirectionalWallMount Antenna.pdf" },
  { name: "8dBi_380-3800MHz DirectionalWallMount Antenna", link: "/pdfs/antennas/8dBi_380-3800MHz DirectionalWallMount Antenna.pdf" },
  { name: "8dBi_698-2700MHz Directional IndoorWallMount Antenna", link: "/pdfs/antennas/8dBi_698-2700MHz Directional IndoorWallMount Antenna.pdf" },
  { name: "8dBi_698-2700MHz X pol 8dBi65 °Directional Outdoor Antenna", link: "/pdfs/antennas/8dBi_698-2700MHz X pol 8dBi65 °Directional Outdoor Antenna.pdf" },
  { name: "8dBi_698-3800MHz Directional IndoorWallMount Antenna", link: "/pdfs/antennas/8dBi_698-3800MHz Directional IndoorWallMount Antenna.pdf" },
  { name: "9dBi_698-2700MHz Log Periodic Antenna", link: "/pdfs/antennas/9dBi_698-2700MHz Log Periodic Antenna.pdf" },
  { name: "U_Clamp_for_Omni_Antenna", link: "/pdfs/antennas/U_Clamp_for_Omni_Antenna.pdf" },


  { name: "Dual-polarized horn antenna-2-4GHz", link: "/pdfs/Dual-polarized horn antenna-2-4GHz.pdf" },
  { name: "N(M)–N(F) DC-11G18G ADAPTER", link: "/pdfs/N(M)–N(F) DC-11G18G ADAPTER.pdf" },
  { name: "SMA(M) –SMA(F) DC-1118GHz ADAPTERS", link: "/pdfs/SMA(M) –SMA(F) DC-1118GHz ADAPTERS.pdf" },
  { name: "ST-SY-26L cable", link: "/pdfs/ST-SY-26L cable.pdf" },
  { name: "50 W CW Broadband Power Amplifier Module", link: "/pdfs/50 W CW Broadband Power Amplifier Module.pdf" },
  { name: "50W_PA_2.4GHz-5GHz_Specification", link: "/pdfs/50W_PA_2.4GHz-5GHz_Specification.pdf" },
  { name: "50W_PA_5GHz-8GHz_Specification", link: "/pdfs/50W_PA_5GHz-8GHz_Specification.pdf" },
  { name: "Antenna Product Microwave Antenna Specifications", link: "/pdfs/Antenna Product Microwave Antenna Specifications.pdf" },
  { name: "Coaxial Mechanical Switch DC-18GHz", link: "/pdfs/Coaxial Mechanical Switch DC-18GHz.pdf" },
  { name: "SMA-SMP-ST", link: "/pdfs/SMA-SMP-ST.pdf" },
  { name: "ST-MIMO6", link: "/pdfs/ST-MIMO6.pdf" },
  { name: "ST1000-60-6-B-N(F,F)", link: "/pdfs/ST1000-60-6-B-N(F,F).pdf" },

  { name: "100W, 28V, 4400-5000MHz GaN RF Power Amplifier Demo", link: "/pdfs/Datasheet1/100W, 28V, 4400-5000MHz GaN RF Power Amplifier Demo.pdf" },
  { name: "12X-RJ45-2000mm(M12 X编码 8P 公 转 RJ45_2M)", link: "/pdfs/Datasheet1/12X-RJ45-2000mm(M12 X编码 8P 公 转 RJ45_2M).pdf" },
  { name: "5W, 28V, 30-3500MHz GaN RF Transistor", link: "/pdfs/Datasheet1/5W, 28V, 30-3500MHz GaN RF Transistor.pdf" },
  { name: "Broadwall Directional Coupler 2", link: "/pdfs/Datasheet1/Broadwall Directional Coupler 2.PDF" },
  { name: "Broadwall Directional Coupler", link: "/pdfs/Datasheet1/Broadwall Directional Coupler.PDF" },
  { name: "LAAD for HFCL", link: "/pdfs/Datasheet1/LAAD for HFCL.pdf" },
  { name: "SMP-ST", link: "/pdfs/Datasheet1/SMP-ST.pdf" },
  { name: "ST Technologies_Antenna", link: "/pdfs/Datasheet1/ST Technologies_Antenna.pdf" },
  { name: "ST-0740-100W-INf-S-130", link: "/pdfs/Datasheet1/ST-0740-100W-INf-S-130.pdf" },
  { name: "ST-0740-100W-ONf-S-150", link: "/pdfs/Datasheet1/ST-0740-100W-ONf-S-150.pdf" },
  { name: "ST-0740-IN2-R-150", link: "/pdfs/Datasheet1/ST-0740-IN2-R-150.pdf" },
  { name: "ST-0740-ON3-R-150", link: "/pdfs/Datasheet1/ST-0740-ON3-R-150.pdf" },
  { name: "ST-0740-ON4-R-150", link: "/pdfs/Datasheet1/ST-0740-ON4-R-150.pdf" },
  { name: "ST-1009 Datasheet V1.0", link: "/pdfs/Datasheet1/ST-1009 Datasheet V1.0.pdf" },
  { name: "ST-100W-ONf-S-150", link: "/pdfs/Datasheet1/ST-100W-ONf-S-150.pdf" },
  { name: "ST-1015 Demo Test Report", link: "/pdfs/Datasheet1/ST-1015 Demo Test Report.pdf" },
  { name: "ST-1020 Demo Test Report", link: "/pdfs/Datasheet1/ST-1020 Demo Test Report.pdf" },
  { name: "ST-1021 Demo Test Report", link: "/pdfs/Datasheet1/ST-1021 Demo Test Report.pdf" },
  { name: "ST-1056 Demo Test Report", link: "/pdfs/Datasheet1/ST-1056 Demo Test Report.pdf" },
  { name: "ST-1057 Demo Test Report", link: "/pdfs/Datasheet1/ST-1057 Demo Test Report.pdf" },
  { name: "ST-1058 Demo Test Report", link: "/pdfs/Datasheet1/ST-1058 Demo Test Report.pdf" },
  { name: "ST-1085 Datasheet V1.2", link: "/pdfs/Datasheet1/ST-1085 Datasheet V1.2.pdf" },
  { name: "ST-1091 Datasheet V1.0", link: "/pdfs/Datasheet1/ST-1091 Datasheet V1.0.pdf" },
  { name: "ST-110-10-18G-ST-11-1-18G Type N Manual Attenuators", link: "/pdfs/Datasheet1/ST-110-10-18G-ST-11-1-18G Type N Manual Attenuators.pdf" },
  { name: "ST-1201 Demo Test Report", link: "/pdfs/Datasheet1/ST-1201 Demo Test Report.pdf" },
  { name: "ST-1526 Datasheet V1.0", link: "/pdfs/Datasheet1/ST-1526 Datasheet V1.0.pdf" },
  { name: "ST-2x1-0740-200W-ON-130", link: "/pdfs/Datasheet1/ST-2x1-0740-200W-ON-130.pdf" },
  { name: "ST-2x2-0740-IN-150", link: "/pdfs/Datasheet1/ST-2x2-0740-IN-150.pdf" },
  { name: "ST-4x4-0740-ON-150", link: "/pdfs/Datasheet1/ST-4x4-0740-ON-150.pdf" },
  { name: "ST-80PSA0NR", link: "/pdfs/Datasheet1/ST-80PSA0NR.PDF" },
  { name: "ST-DC-0740-INX", link: "/pdfs/Datasheet1/ST-DC-0740-INX.pdf" },
  { name: "ST-DRHA5ST2", link: "/pdfs/Datasheet1/ST-DRHA5ST2.pdf" },
  { name: "ST-G10U_UHF MOBILE BASE STATION", link: "/pdfs/Datasheet1/ST-G10U_UHF MOBILE BASE STATION.pdf" },
  { name: "ST-G3U_UHF ANALOG HANDHELD", link: "/pdfs/Datasheet1/ST-G3U_UHF ANALOG HANDHELD.pdf" },
  { name: "ST-G5U_UHF ANALOG HANDHELD", link: "/pdfs/Datasheet1/ST-G5U_UHF ANALOG HANDHELD.pdf" },
  { name: "ST-RJ45-2000mm", link: "/pdfs/Datasheet1/ST-RJ45-2000mm.pdf" },
  { name: "ST-SY-1.25G-20AD", link: "/pdfs/Datasheet1/ST-SY-1.25G-20AD.pdf" },
  { name: "ST520PSASR", link: "/pdfs/Datasheet1/ST520PSASR.PDF" },
  { name: "Standard Gain Horn Antenna ST159HA20+N", link: "/pdfs/Datasheet1/Standard Gain Horn Antenna ST159HA20+N.pdf" },
  { name: "Standard Gain Horn Antenna ST187HA5", link: "/pdfs/Datasheet1/Standard Gain Horn Antenna ST187HA5.pdf" },
  { name: "Standard Gain Horn Antenna ST340HA", link: "/pdfs/Datasheet1/Standard Gain Horn Antenna ST340HA.pdf" },
  { name: "STDRHA5SM", link: "/pdfs/Datasheet1/STDRHA5SM.PDF" },
  { name: "STSY-1.25G-20D", link: "/pdfs/Datasheet1/STSY-1.25G-20D.pdf" },
  { name: "SY-VHF_50WN", link: "/pdfs/Datasheet1/SY-VHF_50WN.pdf" },
  { name: "TBD-SFP+-ZR-49^TBD-SFP+-ZR-55", link: "/pdfs/Datasheet1/TBD-SFP+-ZR-49^TBD-SFP+-ZR-55.pdf" },
  { name: "TOP-BIDI-SFP+-ER-33", link: "/pdfs/Datasheet1/TOP-BIDI-SFP+-ER-33.pdf" },
  { name: "TOP-BIDI-SFP+-LH-27", link: "/pdfs/Datasheet1/TOP-BIDI-SFP+-LH-27.pdf" },
  { name: "TOP-QSFP+-40G-ER4 40km", link: "/pdfs/Datasheet1/TOP-QSFP+-40G-ER4 40km.pdf" },
  { name: "TSFP+-10G-LR", link: "/pdfs/Datasheet1/TSFP+-10G-LR.pdf" },
  { name: "WAVE GUIDE", link: "/pdfs/Datasheet1/WAVE GUIDE.pdf" },
  { name: "Waveguide E-Bend- ST-10082026SY", link: "/pdfs/Datasheet1/Waveguide E-Bend- ST-10082026SY.PDF" },
  { name: "Waveguide Twist -ST-261008SY", link: "/pdfs/Datasheet1/Waveguide Twist -ST-261008SY.PDF" },




  { name: "12-18GHz Digital Noise Source Product Specifications", link: "/pdfs/12-18GHz Digital Noise Source Product Specifications.pdf" },
  { name: "10–13 GHz Digital Noise Source Product Specifications", link: "/pdfs/10–13 GHz Digital Noise Source Product Specifications.pdf" },
  { name: "BROADBAND LOW NOISE AMPLIFIER SPECIFICATION", link: "/pdfs/BROADBAND LOW NOISE AMPLIFIER SPECIFICATION.pdf" },
  { name: "BROADBAND LOW NOISE AMPLIFIER", link: "/pdfs/BROADBAND LOW NOISE AMPLIFIER.pdf" },
  { name: "Digital Noise Source Product Specifications", link: "/pdfs/Digital Noise Source Product Specifications.pdf" },
  { name: "End-Launch Waveguide to Coaxial Adapter-ST-07269SY", link: "/pdfs/End-Launch Waveguide to Coaxial Adapter-ST-07269SY.pdf" },
  { name: "End-launch Waveguide to Coaxial Adapter-ST-092607SY", link: "/pdfs/End-launch Waveguide to Coaxial Adapter-ST-092607SY.pdf" },
  { name: "Low Noise Amplifier", link: "/pdfs/Low Noise Amplifier.pdf" },
  { name: "SMA-SMP", link: "/pdfs/SMA-SMP.pdf" },
  { name: "SMP-ST", link: "/pdfs/SMP-ST.pdf" },
  { name: "Specification for 6-12GHz Broadband High Power Amplifier", link: "/pdfs/Specification for 6-12GHz Broadband High Power Amplifier.pdf" },
  { name: "ST PRODUCTS", link: "/pdfs/ST PRODUCTS.pdf" },
  { name: "ST-200-1800-100_V1.0", link: "/pdfs/ST-200-1800-100_V1.0.pdf" },
  { name: "ST-300-3000-100_V1.0", link: "/pdfs/ST-300-3000-100_V1.0.pdf" },
  { name: "ST-900 Radio Modem Data Sheet", link: "/pdfs/ST-900 Radio Modem Data Sheet.pdf" },
  { name: "ST-1000-6000-50_V1.0", link: "/pdfs/ST-1000-6000-50_V1.0.pdf" },
  { name: "ST-2000-6000-120_V1.0", link: "/pdfs/ST-2000-6000-120_V1.0.pdf" },
  { name: "ST-6000-18000-100_V1.0 Data sheet", link: "/pdfs/ST-6000-18000-100_V1.0 Data sheet.pdf" },
  { name: "Waveguide High Power Fixed Attenuator ST-26789SY", link: "/pdfs/Waveguide High Power Fixed Attenuator ST-26789SY.pdf" },
  { name: "Waveguide High Power Fixed Attenuator ST-072725SY", link: "/pdfs/Waveguide High Power Fixed Attenuator ST-072725SY.pdf" },


  { name: "50W UHF 8 cavity duplexer N female", link: "/pdfs/50W UHF 8 cavity duplexer N female.pdf" },
  { name: "BROAD BAND POWER AMPLIFIER", link: "/pdfs/BROAD BAND POWER AMPLIFIER.pdf" },
  { name: "Double-Ridged Horn Antenna ST-08180DRHA10Ng", link: "/pdfs/Double-Ridged Horn Antenna ST-08180DRHA10N.pdf" },
  { name: "Double-Ridged Horn Antenna ST-10180DRHA10NK", link: "/pdfs/Double-Ridged Horn Antenna ST-10180DRHA10NK.pdf" },
  { name: "Double-Ridged Horn Antenna ST-10180DRHA10SK", link: "/pdfs/Double-Ridged Horn Antenna ST-10180DRHA10SK.pdf" },
  { name: "Double-Ridged Horn Antenna ST-40400DRHA15KZJ", link: "/pdfs/Double-Ridged Horn Antenna ST-40400DRHA15KZJ.pdf" },
  { name: "Double-Ridged Horn Antenna ST-180400DRHA16K", link: "/pdfs/Double-Ridged Horn Antenna ST-180400DRHA16K.pdf" },
  { name: "Low Loss Phase Stable Cable", link: "/pdfs/Low Loss Phase Stable Cable.pdf" },
  { name: "SMA-BMA-1", link: "/pdfs/SMA-BMA-1.pdf" },
  { name: "ST-Series Semi-Flexible Cable", link: "/pdfs/ST-Series Semi-Flexible Cable.pdf" },
  { name: "Ultra Low Loss Phase Stable Cable", link: "/pdfs/Ultra Low Loss Phase Stable Cable.pdf" },





  { name: "Coaxial fixed attenuator ST1000-60", link: "/pdfs/Coaxial fixed attenuator ST1000-60.pdf" },
  { name: "16-1 ST-BT-X-N Bias Tee", link: "/pdfs/16-1 ST-BT-X-N Bias Tee.pdf" },
  { name: "CALIBRATION KIT-OPENS Model ST-3.5-18 50Ω", link: "/pdfs/CALIBRATION KIT-OPENS Model ST-3.5-18 50Ω.pdf" },
  { name: "CALIBRATION KIT-SHORTS Model ST-3.5-18", link: "/pdfs/CALIBRATION KIT-SHORTS Model ST-3.5-18.pdf" },
  { name: "Coaxial fixed attenuator ST1000-60", link: "/pdfs/Coaxial fixed attenuator ST1000-60.pdf" },
  { name: "COAXIAL FIXED ATTENUATORS Model 2.92ST1-40-KFKS", link: "/pdfs/COAXIAL FIXED ATTENUATORS Model 2.92ST1-40-KFKS.pdf" },
  { name: "COAXIAL FIXED ATTENUATORS Model 2.92ST1-40", link: "/pdfs/COAXIAL FIXED ATTENUATORS Model 2.92ST1-40.pdf" },
  { name: "COAXIAL FIXED ATTENUATORS Model 2.92ST2-26.5", link: "/pdfs/COAXIAL FIXED ATTENUATORS Model 2.92ST2-26.5.pdf" },
  { name: "COAXIAL FIXED ATTENUATORS Model 2.92ST2-40", link: "/pdfs/COAXIAL FIXED ATTENUATORS Model 2.92ST2-40.pdf" },
  { name: "COAXIAL FIXED ATTENUATORS Model 2.92ST5-26.5", link: "/pdfs/COAXIAL FIXED ATTENUATORS Model 2.92ST5-26.5.pdf" },
  { name: "COAXIAL FIXED ATTENUATORS Model 2.92ST5", link: "/pdfs/COAXIAL FIXED ATTENUATORS Model 2.92ST5.pdf" },
  { name: "COAXIAL FIXED ATTENUATORS Model 2.92ST100-26.5", link: "/pdfs/COAXIAL FIXED ATTENUATORS Model 2.92ST100-26.5.pdf" },
  { name: "COAXIAL FIXED ATTENUATORS-Model2.92ST10", link: "/pdfs/COAXIAL FIXED ATTENUATORS-Model2.92ST10.pdf" },
  { name: "SMA-SMP-ST-F3", link: "/pdfs/SMA-SMP-ST-F3.pdf" },
  { name: "SMP-ST-6.45-1", link: "/pdfs/SMP-ST-6.45-1.pdf" },
  { name: "SMP-ST-HD03G", link: "/pdfs/SMP-ST-HD03G.pdf" },
  { name: "ST-8770S40", link: "/pdfs/ST-8770S40.pdf" },
  { name: "ST-85052D26.5", link: "/pdfs/ST-85052D26.5.pdf" },
  { name: "ST-85054D18", link: "/pdfs/ST-85054D18.pdf" },
  { name: "ST-PD6^18-8S   Power Divider_en", link: "/pdfs/ST-PD6^18-8S   Power Divider_en.pdf" },
  { name: "ST801--6080 Coaxial Switches", link: "/pdfs/ST801--6080 Coaxial Switches.pdf" },
  { name: "ST801-Coaxial Switches", link: "/pdfs/ST801-Coaxial Switches.pdf" },
  { name: "ST801-Coaxial Switches", link: "/pdfs/ST801-Coaxial Switches.pdf" },
  { name: "ST10000-B Oil-cooled Attenuator", link: "/pdfs/ST10000-B Oil-cooled Attenuator.pdf" },
  { name: "STANDARD TERMINATION-Model-ST-3.5-26.5", link: "/pdfs/STANDARD TERMINATION-Model-ST-3.5-26.5.pdf" },
  { name: "Waveguide Pressure Inlet -ST-120MFC-SY-1", link: "/pdfs/Waveguide Pressure Inlet -ST-120MFC-SY-1.pdf" },
  { name: "Waveguide Pressure Inlet ST-70CQBD-ST", link: "/pdfs/Waveguide Pressure Inlet ST-70CQBD-ST.pdf" },
  { name: "Waveguide Pressure Inlet ST-120CQBD-SY", link: "/pdfs/Waveguide Pressure Inlet ST-120CQBD-SY.pdf" },
  { name: "Waveguide Pressure Window ST-40MFC-SY-1", link: "/pdfs/Waveguide Pressure Window ST-40MFC-SY-1.pdf" },
  { name: "Waveguide Pressure- ST-70MFC-SY-1", link: "/pdfs/Waveguide Pressure- ST-70MFC-SY-1.pdf" },
  { name: "2C_X_16sqmm_XCMK_Screened_Cable", link: "/pdfs/2C_X_16sqmm_XCMK_Screened_Cable.pdf" },
  { name: "2C_X_25sqmm_XCMK_Screened_Cable", link: "/pdfs/2C_X_25sqmm_XCMK_Screened_Cable.pdf" },
  { name: "ST-0460-SMA3", link: "/pdfs/ST-0460-SMA3.pdf" },
  { name: "ST-0460-SMA4", link: "/pdfs/ST-0460-SMA4.pdf" },
  { name: "16sqmm_ST_Screened_Cable", link: "/pdfs/16sqmm_ST_Screened_Cable.pdf" },
  { name: "25sqmm_ST_Screened_Cable", link: "/pdfs/25sqmm_ST_Screened_Cable.pdf" },
  { name: "ST-6GHz High Power", link: "/pdfs/ST-6GHz High Power.pdf" },
  { name: "ST-8000-12000-100", link: "/pdfs/ST-8000-12000-100.pdf" },
  { name: "ST-N-6GHz High Power-6GHz High Power", link: "/pdfs/ST-N-6GHz High Power-6GHz High Power.pdf" },
  { name: "Waveguide to Coaxial Adapter-ST0008326", link: "/pdfs/Waveguide to Coaxial Adapter-ST0008326.pdf" },
  { name: "Waveguide to Coaxial Adapter-ST00260308", link: "/pdfs/Waveguide to Coaxial Adapter-ST00260308.pdf" },
  { name: "Wideband EMC Benchtop Power Amplifier 0.6GHz-6GHz", link: "/pdfs/Wideband EMC Benchtop Power Amplifier 0.6GHz-6GHz.pdf" },
  { name: "BNC Female Bulkhead Crimp Connector For RG179 Cable(D)", link: "/pdfs/BNC Female Bulkhead Crimp Connector For RG179 Cable(D).pdf" },
  { name: "BNC Male Crimp Connector For RG179 Cable-1", link: "/pdfs/BNC Male Crimp Connector For RG179 Cable-1.pdf" },
  { name: "BNC Male Crimp Connector For RG179 Cable", link: "/pdfs/BNC Male Crimp Connector For RG179 Cable.pdf" },
  { name: "Handheld device", link: "/pdfs/Handheld device.pdf" },
  { name: "Metal Chain Cap For BNC Female Connector", link: "/pdfs/Metal Chain Cap For BNC Female Connector.pdf" },
  { name: "ST-5D2V data sheet", link: "/pdfs/ST-5D2V data sheet.pdf" },
  { name: "ST-Horn Antenna ST-100SY20SAZJ", link: "/pdfs/ST-Horn Antenna ST-100SY20SAZJ.pdf" },
  { name: "ST-Horn_Antenna-ST-100SY20SAZJ", link: "/pdfs/ST-Horn_Antenna-ST-100SY20SAZJ.pdf" },
  { name: "ST-TESTING", link: "/pdfs/ST-TESTING.pdf" },










  { name: "ST-Technology  product catalog6.9", link: "/pdfs/ST-Technology  product catalog6.9.pdf" },
  { name: "LOGIC ANALAYZER", link: "/pdfs/LOGIC ANALAYZER.pdf" },
  { name: "NETWORK ANALYZER", link: "/pdfs/NETWORK ANALYZER.pdf" },
  { name: "OSCILLOSCOPE", link: "/pdfs/OSCILLOSCOPE.pdf" },
  { name: "SIGNAL GENERATOR", link: "/pdfs/SIGNAL GENERATOR.pdf" },
  { name: "SPECTRUM ANALAYZER", link: "/pdfs/SPECTRUM ANALAYZER.pdf" },
  { name: "1-3.5mm Lifting lighting lamp", link: "/pdfs/1-3.5mm Lifting lighting lamp.pdf" },
  { name: "HIGH PERFORMANCE DISH ANTENNA", link: "/pdfs/HIGH PERFORMANCE DISH ANTENNA.pdf" },
  { name: "LONG ELEMENT CLOSED", link: "/pdfs/LONG ELEMENT CLOSED.pdf" },
  { name: "LONG ELEMENT OPEN", link: "/pdfs/LONG ELEMENT OPEN.pdf" },
  { name: "RF COAXIAL", link: "/pdfs/RF COAXIAL.pdf" },
  { name: "29 DBI (5.8 GHZ)- WGMSD WITH CLOSEUP", link: "/pdfs/29 DBI (5.8 GHZ)- WGMSD WITH CLOSEUP.pdf" },
  { name: "Fully Anechoic chamber", link: "/pdfs/Fully Anechoic chamber.pdf" },
  { name: "SMA-4.3-10-KJ(ST3.640.334)", link: "/pdfs/SMA-4.3-10-KJ(ST3.640.334).pdf" },
  { name: "ST-K-ZLB780G", link: "/pdfs/ST-K-ZLB780G.pdf" },
  { name: "ST120 WEL1000PMC", link: "/pdfs/ST120 WEL1000PMC.pdf" },
  { name: "ST120WEL1000PPC", link: "/pdfs/ST120WEL1000PPC.pdf" },
  { name: "5G INDOOR DIRECTIONAL PANEL ANTENNA", link: "/pdfs/5G INDOOR DIRECTIONAL PANEL ANTENNA.pdf" },
  { name: "Wideband Dual-ridged Horn Antenna", link: "/pdfs/Wideband Dual-ridged Horn Antenna.pdf" },
  { name: "2W Dummy Load  Termination Load", link: "/pdfs/2W Dummy Load  Termination Load.pdf" },
  { name: "SMA-18-2WG-1", link: "/pdfs/SMA-18-2WG-1.pdf" },
  { name: "ST-10-6G-SMAF", link: "/pdfs/ST-10-6G-SMAF.pdf" },
  { name: "TNC-18-2WG-1", link: "/pdfs/TNC-18-2WG-1.pdf" },
  { name: "18~26.5GHz, 5W, Solid State Power Amplifier", link: "/pdfs/18~26.5GHz, 5W, Solid State Power Amplifier.pdf" },
  { name: "18~26.5GHz, 10W, Solid State Power Amplifier.pdf", link: "/pdfs/18~26.5GHz, 10W, Solid State Power Amplifier.pdf" },
  { name: "25~32GHz, 8W, Solid State Power Amplifier", link: "/pdfs/25~32GHz, 8W, Solid State Power Amplifier.pdf" },
  { name: "26.5~40GHz, 5W, Solid State Power Amplifier", link: "/pdfs/26.5~40GHz, 5W, Solid State Power Amplifier.pdf" },
  { name: "26.5~40GHz, 10W, Solid State Power Amplifier", link: "/pdfs/26.5~40GHz, 10W, Solid State Power Amplifier.pdf" },
  { name: "26.5~40GHz, 20W, Solid State Power Amplifier", link: "/pdfs/26.5~40GHz, 20W, Solid State Power Amplifier.pdf" },
  { name: "29~31GHz, 20W, Solid State Power Amplifier", link: "/pdfs/29~31GHz, 20W, Solid State Power Amplifier.pdf" },
  { name: "40~43GHz, 10W, Solid State Power Amplifier", link: "/pdfs/40~43GHz, 10W, Solid State Power Amplifier.pdf" },
  { name: "47~52GHz, 10W, Solid State Power Amplifier", link: "/pdfs/47~52GHz, 10W, Solid State Power Amplifier.pdf" },
  { name: "0.5~2.7GHz, 50W, Solid State Power Amplifier", link: "/pdfs/0.5~2.7GHz, 50W, Solid State Power Amplifier.pdf" },
  { name: "0.5~6GHz, 20W, Solid State Power Amplifier", link: "/pdfs/0.5~6GHz, 20W, Solid State Power Amplifier.pdf" },
  { name: "0.5~6GHz, 40W, Solid State Power Amplifier", link: "/pdfs/0.5~6GHz, 40W, Solid State Power Amplifier.pdf" },
  { name: "0.6~2GHz, 20W, Solid State Power Amplifier", link: "/pdfs/0.6~2GHz, 20W, Solid State Power Amplifier.pdf" },
  { name: "0.7~2.5GHz, 50W, Solid State Power Amplifier", link: "/pdfs/0.7~2.5GHz, 50W, Solid State Power Amplifier.pdf" },
  { name: "0.8~3.0GHz, 10W, Solid State Power Amplifier", link: "/pdfs/0.8~3.0GHz, 10W, Solid State Power Amplifier.pdf" },
  { name: "0.8~3.0GHz, 50W, Solid State Power Amplifier", link: "/pdfs/0.8~3.0GHz, 50W, Solid State Power Amplifier.pdf" },
  { name: "2.5~6GHz, 100W, Solid State Power Amplifier", link: "/pdfs/2.5~6GHz, 100W, Solid State Power Amplifier.pdf" },
  { name: "2~6GHz, 30W, Solid State Power Amplifier", link: "/pdfs/2~6GHz, 30W, Solid State Power Amplifier.pdf" },
  { name: "2~6GHz, 50W, Solid State Power Amplifier", link: "/pdfs/2~6GHz, 50W, Solid State Power Amplifier.pdf" },
  { name: "2~6GHz, 100W, Solid State Power Amplifier", link: "/pdfs/2~6GHz, 100W, Solid State Power Amplifier.pdf" },
  { name: "10~1000MHz, 50W, Solid State Power Amplifier", link: "/pdfs/10~1000MHz, 50W, Solid State Power Amplifier.pdf" },
  { name: "20~1000MHz, 80W, Solid State Power Amplifier", link: "/pdfs/20~1000MHz, 80W, Solid State Power Amplifier.pdf" },
  { name: "20~1000MHz, 100W, Solid State Power Amplifier", link: "/pdfs/20~1000MHz, 100W, Solid State Power Amplifier.pdf" },
  { name: "ST-Flat Antenna Vertical Polarization 425～430MHz", link: "/pdfs/ST-Flat Antenna Vertical Polarization 425～430MHz.pdf" },
  { name: "ST-Indoor Omni Antenna Vertical Polarization 425～430MHz", link: "/pdfs/ST-Indoor Omni Antenna Vertical Polarization 425～430MHz.pdf" },
  { name: "ST-Vehicle Antenna Vertical Polarization 425～430MHz", link: "/pdfs/ST-Vehicle Antenna Vertical Polarization 425～430MHz.pdf" },
  { name: "UHF RFID  5400", link: "/pdfs/UHF RFID  5400.pdf" },
  { name: "UHF RFID 904", link: "/pdfs/UHF RFID 904.pdf" },
  { name: "UHF RFID 915", link: "/pdfs/UHF RFID 915.pdf" },
  { name: "STK PDF", link: "/pdfs/STK PDF.pdf" },
  { name: "SDR PRICE LIST PDF", link: "/pdfs/SDR PRICE LIST PDF.pdf" },
  { name: "50W Module", link: "/pdfs/50W Module.pdf" },
  { name: "AMP1006000-100W-28V-FUNC", link: "/pdfs/AMP1006000-100W-28V-FUNC.pdf" },
  { name: "COAXIAL FIXED TERMINATION-TF5000", link: "/pdfs/COAXIAL FIXED TERMINATION-TF5000.pdf" },
  { name: "Right-Hand Circularly Polarized Antenna, 17.7-21.2 GHz", link: "/pdfs/Right-Hand Circularly Polarized Antenna, 17.7-21.2 GHz.pdf" },
  { name: "ST-1006000-30W-28V", link: "/pdfs/ST-1006000-30W-28V.pdf" },
  { name: "SY1L5-ST-3P", link: "/pdfs/SY1L5-ST-3P.pdf" },
  { name: "Solar Catalogue", link: "/pdfs/Solar Catalogue.pdf" },
  { name: "STPL Horn Antennas", link: "/pdfs/STPL_Horn_Antennas.pdf" },
  { name: "STPL IBS DAS Products Catalouge1", link: "/pdfs/STPL_IBS_DAS_Products_Catalouge1.pdf" },
  { name: "STPL RF Components Catalouge", link: "/pdfs/STPL_RF_Components_Catalouge.pdf" },
  { name: "Module Data Sheet-30W-28V", link: "/pdfs/Module Data Sheet-30W-28V.pdf" },
  { name: "Module Data Sheet-50W Module", link: "/pdfs/Module Data Sheet-50W Module.pdf" },
  { name: "Module Data Sheet-100W-28V-FUNC", link: "/pdfs/Module Data Sheet-100W-28V-FUNC.pdf" },
  { name: "ST-Ultra Wide Band Low Noise Amplifier", link: "/pdfs/ST-Ultra Wide Band Low Noise Amplifier.pdf" },
  { name: "SY-10W Wideband Power Amplifier", link: "/pdfs/SY-10W Wideband Power Amplifier.pdf" },
  { name: "SY-Ultra Wide Band Low Noise Amplifier", link: "/pdfs/SY-Ultra Wide Band Low Noise Amplifier.pdf" },
  { name: "GTF3000 Coaxial Fixed", link: "/pdfs/GTF3000 Coaxial Fixed.pdf" },
  { name: "SHX Quotation", link: "/pdfs/SHX Quotation.pdf" },
  { name: "TF3000 Coaxial Fixed", link: "/pdfs/TF3000 Coaxial Fixed.pdf" },
  { name: "2400_2500M_150W_Jammer", link: "/pdfs/2400_2500M_150W_Jammer.pdf" },
  { name: "5725_5850M_150W_Jammer", link: "/pdfs/5725_5850M_150W_Jammer.pdf" },
  { name: "AMP1006000-100W-28V", link: "/pdfs/AMP1006000-100W-28V.pdf" },
  { name: "TRIAX RG-58A-U 50Ω", link: "/pdfs/TRIAX RG-58A-U 50Ω.pdf" },
  { name: "Automotive_Cable_COMBIND", link: "/pdfs/Automotive_Cable_COMBIND.pdf" },
  { name: "Hard Rolling Bow Case and Rifle case", link: "/pdfs/Hard Rolling Bow Case and Rifle case.pdf" },
  { name: "HARDSHELL MEDIUM DUTY CARRYING CASE", link: "/pdfs/HARDSHELL MEDIUM DUTY CARRYING CASE.pdf" },
  { name: "HARDSHELL PLASTIC CARRY CASE WITH HANDLE", link: "/pdfs/HARDSHELL PLASTIC CARRY CASE WITH HANDLE.pdf" },
  { name: "RIFLE CASE WITHOUT WHEELS", link: "/pdfs/RIFLE CASE WITHOUT WHEELS.pdf" },
  { name: "ROLLING CASE FOR RIFLES", link: "/pdfs/ROLLING CASE FOR RIFLES.pdf" },
  { name: "ALL BANNER COM", link: "/pdfs/ALL_BANNER_COM.pdf" },
  { name: "RF Accessories Carry Case Box", link: "/pdfs/RF_Accessories_Carry_Case_Box.pdf" },
  { name: "Dual Polarization Horn Antenna 1-18 to 18-40 Ghz", link: "/pdfs/Dual Polarization Horn Antenna 1-18 to 18-40 Ghz.pdf" },
  { name: "SYNERGY PRODUCT LINK", link: "/pdfs/SYNERGY PRODUCT LINK.pdf" },
  { name: "SURECOM product quotation", link: "/pdfs/SURECOM_product_quotation.pdf" },
  { name: "SY TNMS LATEST", link: "/pdfs/SY TNMS LATEST.pdf" },
  { name: "COMBIND PRODUCT", link: "/pdfs/COMBIND PRODUCT.pdf" },
  { name: "SY PRODUCT LIST 25", link: "/pdfs/SY_PRODUCT_LIST_25.pdf" },
  { name: "SY PRODUCT NEW LINK", link: "/pdfs/SY_PRODUCT_NEW_LINK.pdf" },
  { name: "SYNERGY PRODUCT LATEST 2025", link: "/pdfs/SYNERGY_PRODUCT_LATEST_2025.pdf" },
  { name: "DISCONE ANTENNA", link: "/pdfs/DISCONE_ANTENNA.pdf" },
  { name: "Standard Gain Horn Antenna", link: "/pdfs/Standard Gain Horn Antenna.pdf" },
  { name: "Trihedral Corner Reflector Antenna", link: "/pdfs/Trihedral Corner Reflector Antenna.pdf" },
  { name: "HF ANTENNA SWITCH-401", link: "/pdfs/HF_ANTENNA_SWITCH-401.pdf" },
  { name: "THROUGH-LINE POWER METER & VSWR-150W", link: "/pdfs/THROUGH-LINE_POWER_METER_&_VSWR-150W.pdf" },
  { name: "THROUGH-LINE POWER METER SWR-150W", link: "/pdfs/THROUGH-LINE_POWER_METER_SWR-150W.pdf" },
  { name: "Monopol-Antenne", link: "/pdfs/Monopol-Antenne.pdf" },
  { name: "Omni Antenna 2400~2500MHz  5150~5850MHz", link: "/pdfs/Omni Antenna 2400~2500MHz  5150~5850MHz.pdf" },
  { name: "Specs 2W 8G Attenuator", link: "/pdfs/specs 2w 8G attenuator.pdf" },
  { name: "Specs 25W 8G Attenuator", link: "/pdfs/specs 25w 8G attenuator.pdf" },
  { name: "SST-AT-6G-100W-NF-NM", link: "/pdfs/ST-AT-6G-100W-NF-NM.pdf" },
  { name: "0.5-30GHz Broadband Horn Antenna", link: "/pdfs/0.5-30GHz Broadband Horn Antenna.pdf" },
  { name: "Corrugated", link: "/pdfs/Corrugated.pdf" },
  { name: "Ammunition Antenna", link: "/pdfs/Ammunition_Antenna.pdf" },
  { name: "Antennas_Navigator.", link: "/pdfs/Antennas_Navigator.pdf" },
  { name: "ST60_Antennas", link: "/pdfs/ST60_Antennas.pdf" },
  { name: "Co15CAN_Kit", link: "/pdfs/Co15CAN_Kit.pdf" },
  { name: "2.4G&5.8G Dual Band Antenna", link: "/pdfs/Datasheet/2.4G&5.8G Dual Band Antenna.pdf" },
  { name: "100-1000M100W Module- Specification", link: "/pdfs/Datasheet/100-1000M100W Module- Specification.pdf" },
  { name: "100W 1000-1300M Module- Specification ", link: "/pdfs/Datasheet/100W 1000-1300M Module- Specification .pdf" },
  { name: "100W 100-200M Module- Specification ", link: "/pdfs/Datasheet/100W 100-200M Module- Specification .pdf" },
  { name: "100W 1300-1500M Module- Specification ", link: "/pdfs/Datasheet/100W 1300-1500M Module- Specification .pdf" },
  { name: "100W 1500-1700M Module- Specification ", link: "/pdfs/Datasheet/100W 1500-1700M Module- Specification .pdf" },
  { name: "100W 1700-1900M Module- Specification ", link: "/pdfs/Datasheet/100W 1700-1900M Module- Specification .pdf" },
  { name: "100W 1900-2100M Module- Specification ", link: "/pdfs/Datasheet/100W 1900-2100M Module- Specification .pdf" },
  { name: "100W 200-300M Module- Specification ", link: "/pdfs/Datasheet/100W 200-300M Module- Specification .pdf" },
  { name: "100W 2100-2400M Module- Specification ", link: "/pdfs/Datasheet/100W 2100-2400M Module- Specification .pdf" },
  { name: "100W 2400-2500M Module- Specification ", link: "/pdfs/Datasheet/100W 2400-2500M Module- Specification .pdf" },
  { name: "100W 2500-2700M Module- Specification ", link: "/pdfs/Datasheet/100W 2500-2700M Module- Specification .pdf" },
  { name: "100W 2700-2900M Module- Specification", link: "/pdfs/Datasheet/100W 2700-2900M Module- Specification.pdf" },
  { name: "100W 2900-3100M Module- Specification", link: "/pdfs/Datasheet/100W 2900-3100M Module- Specification.pdf" },
  { name: "100W 300-400M Module- Specification ", link: "/pdfs/Datasheet/100W 300-400M Module- Specification .pdf" },
  { name: "100W 3100-3300M Module- Specification", link: "/pdfs/Datasheet/100W 3100-3300M Module- Specification.pdf" },
  { name: "100W 3300-3600M Module- Specification", link: "/pdfs/Datasheet/100W 3300-3600M Module- Specification.pdf" },
  { name: "100W 3600-3800M Module- Specification", link: "/pdfs/Datasheet/100W 3600-3800M Module- Specification.pdf" },
  { name: "100W 3800-4000M Module- Specification", link: "/pdfs/Datasheet/100W 3800-4000M Module- Specification.pdf" },
  { name: "100W 4000-4200M Module- Specification ", link: "/pdfs/Datasheet/100W 4000-4200M Module- Specification .pdf" },
  { name: "100W 400-500M Module- Specification ", link: "/pdfs/Datasheet/100W 400-500M Module- Specification .pdf" },
  { name: "100W 4200-4400M Module- Specification", link: "/pdfs/Datasheet/100W 4200-4400M Module- Specification.pdf" },
  { name: "100W 4400-4600M Module- Specification", link: "/pdfs/Datasheet/100W 4400-4600M Module- Specification.pdf" },
  { name: "100W 4600-4800M Module- Specification", link: "/pdfs/Datasheet/100W 4600-4800M Module- Specification.pdf" },
  { name: "100W 4800-5100M Module- Specification", link: "/pdfs/Datasheet/100W 4800-5100M Module- Specification.pdf" },
  { name: "100W 500-600M Module- Specification ", link: "/pdfs/Datasheet/100W 500-600M Module- Specification .pdf" },
  { name: "100W 5100-5300M Module- Specification", link: "/pdfs/Datasheet/100W 5100-5300M Module- Specification.pdf" },
  { name: "100W 5300-5500M Module- Specification", link: "/pdfs/Datasheet/100W 5300-5500M Module- Specification.pdf" },
  { name: "100W 5500-5700M Module- Specification", link: "/pdfs/Datasheet/100W 5500-5700M Module- Specification.pdf" },
  { name: "100W 5700-5900M Module- Specification", link: "/pdfs/Datasheet/100W 5700-5900M Module- Specification.pdf" },
  { name: "100W 5900-6100M Module- Specification", link: "/pdfs/Datasheet/100W 5900-6100M Module- Specification.pdf" },
  { name: "100W 600-700M Module- Specification ", link: "/pdfs/Datasheet/100W 600-700M Module- Specification .pdf" },
  { name: "100W 6100-6300M Module- Specification", link: "/pdfs/Datasheet/100W 6100-6300M Module- Specification.pdf" },
  { name: "100W 6300-6500M Module- Specification", link: "/pdfs/Datasheet/100W 6300-6500M Module- Specification.pdf" },
  { name: "100W 6500-6700M Module- Specification", link: "/pdfs/Datasheet/100W 6500-6700M Module- Specification.pdf" },
  { name: "100W 6700-6900M Module- Specification", link: "/pdfs/Datasheet/100W 6700-6900M Module- Specification.pdf" },
  { name: "100W 6900-7100M Module- Specification", link: "/pdfs/Datasheet/100W 6900-7100M Module- Specification.pdf" },
  { name: "100W 700-840M Module- Specification ", link: "/pdfs/Datasheet/100W 700-840M Module- Specification .pdf" },
  { name: "100W 7100-7300M Module- Specification", link: "/pdfs/Datasheet/100W 7100-7300M Module- Specification.pdf" },
  { name: "100W 7300-7500M Module- Specification", link: "/pdfs/Datasheet/100W 7300-7500M Module- Specification.pdf" },
  { name: "100W 840-1020M Module- Specification ", link: "/pdfs/Datasheet/100W 840-1020M Module- Specification .pdf" },
  { name: "2.4G&5.8G Dual Band Antenna", link: "/pdfs/Datasheet/2.4G&5.8G Dual Band Antenna.pdf" },
  { name: "300-2400M100W Module- Specification", link: "/pdfs/Datasheet/300-2400M100W Module- Specification.pdf" },
  { name: "32V 2000-6000M 100W PA", link: "/pdfs/Datasheet/32V 2000-6000M 100W PA.pdf" },
  { name: "698-4000 ceiling antenna", link: "/pdfs/Datasheet/698-4000 ceiling antenna.pdf" },
  { name: "Bandpass-Filter_Specifications_Preliminary", link: "/pdfs/Datasheet/Bandpass-Filter_Specifications_Preliminary.pdf" },
  { name: "Connector(nickel) datasheet -female", link: "/pdfs/Datasheet/Connector(nickel) datasheet -female.pdf" },
  { name: "Connector(nickel) datesheet - male", link: "/pdfs/Datasheet/Connector(nickel) datesheet - male.pdf" },
  { name: "DDS_TO_RF_6G_Board_Specification_V01_EN", link: "/pdfs/Datasheet/DDS_TO_RF_6G_Board_Specification_V01_EN.pdf" },
  { name: "Handheld UAV Detection and Positioning Device", link: "/pdfs/Datasheet/Handheld UAV Detection and Positioning Device.pdf" },
  { name: "High Performance Dish Antenna", link: "/pdfs/Datasheet/High Performance Dish Antenna.pdf" },
  { name: "MSG9K20G-25V1.1", link: "/pdfs/Datasheet/MSG9K20G-25V1.1.pdf" },
  { name: "Panel Antenna 698-4000V08i75B-NF", link: "/pdfs/Datasheet/Panel Antenna 698-4000V08i75B-NF.pdf" },
  { name: "Portable suitcase Drone Detector2025", link: "/pdfs/Datasheet/Portable suitcase Drone Detector2025.pdf" },
  { name: "RP-SMAFemale to MHF4 1.13Cable SPEC", link: "/pdfs/Datasheet/RP-SMAFemale to MHF4 1.13Cable SPEC.pdf" },
  { name: "SDR_DDS_Solution_Design", link: "/pdfs/Datasheet/SDR_DDS_Solution_Design.pdf" },
  { name: "ST-FLT_Datasheet", link: "/pdfs/Datasheet/ST-FLT_Datasheet.pdf" },
  { name: "sy25 HF Conn cat", link: "/pdfs/Datasheet/sy25 HF Conn cat.pdf" },
  { name: "ULTRA WIDEBAND SIGNAL SOURCE MODULE", link: "/pdfs/Datasheet/ULTRA WIDEBAND SIGNAL SOURCE MODULE.pdf" },

























  { name: "Patch Panel Antenna", link: "https://www.rfconnector.in/Product/Patch_Panel_Antenna.pdf" },
  { name: "Omni Antenna", link: "https://www.rfconnector.in/Product/Omni_Antenna.pdf" },
  { name: "LPDA Antenna", link: "https://www.rfconnector.in/Product/LPDA_Antenna.pdf" },
  { name: "GSM Whip & Magnetic Base Antenna", link: "https://www.rfconnector.in/Product/GSM_Whip_Magnetic_Base_Antenna.pdf" },
  { name: "GPS Indoor & Outdoor Antenna", link: "https://www.rfconnector.in/Product/GPS_Indoor_Outdoor_Antenna.pdf" },
  { name: "Yagi Antenna", link: "https://www.rfconnector.in/Product/Yagi_Antenna.pdf" },
  { name: "HF VHF UHF Defence Required Antenna", link: "https://www.rfconnector.in/Product/HF_VHF_UHF_Defence_Required_Antenna.pdf" },
  { name: "Microwave Horn Antenna", link: "https://www.rfconnector.in/Product/Microwave_Horn_Antenna.pdf" },
  { name: "RG Cable", link: "https://www.rfconnector.in/Product/RG_Cable.pdf" },
  { name: "Feeder And Leaky Cable", link: "https://www.rfconnector.in/Product/Feeder_And_Leaky_Cable.pdf" },
  { name: "HLF & LMR Series Cable", link: "https://www.rfconnector.in/Product/HLF_LMR_Series_Cable.pdf" },
  { name: "High Frequency Test Cable Assembly", link: "https://www.rfconnector.in/Product/High_Frequency_Test_Cable_Assembly.pdf" },
  { name: "Jumper Cable", link: "https://www.rfconnector.in/Product/Jumper_Cable.pdf" },
  { name: "SMA Connector", link: "https://www.rfconnector.in/Product/SMA_Connector.pdf" },
  { name: "N Connector", link: "https://www.rfconnector.in/Product/N_Connector.pdf" },
  { name: "DIN Connector", link: "https://www.rfconnector.in/Product/DIN_Connector.pdf" },
  { name: "TNC Connector", link: "https://www.rfconnector.in/Product/TNC_Connector.pdf" },
  { name: "BNC Connector", link: "https://www.rfconnector.in/Product/BNC%20_Connector.pdf" },
  { name: "UHF Connector", link: "https://www.rfconnector.in/Product/UHF_Connector.pdf" },
  { name: "High Frequency Connector", link: "https://www.rfconnector.in/Product/High_Frequency_Connector.pdf" },
  { name: "Other Connector", link: "https://www.rfconnector.in/Product/Other_Connector.pdf" },
  { name: "Fixed Attenuator & Variable Attenuator", link: "https://www.rfconnector.in/Product/Fixed_Attenuator_Variable_Attenuator.pdf" },
  { name: "Dummy Load & Termination", link: "https://www.rfconnector.in/Product/Dummy_Load_Termination.pdf" },
  { name: "Power Splitter Cavity and Microstrip", link: "https://www.rfconnector.in/Product/Power_Splitter_Cavity_Microstrip.pdf" },
  { name: "Coupler & Combiners", link: "https://www.rfconnector.in/Product/Coupler_Combiners.pdf" },
  { name: "Duplexer_Triplexer_Quadplexer", link: "https://www.rfconnector.in/Product/Duplexer_Triplexer_Quadplexer.pdf" },
  { name: "RF Coaxial Adaptor", link: "https://www.rfconnector.in/Product/RF_Coaxial_Adaptor.pdf" },
  { name: "Rigid & Flexible Waveguide", link: "https://www.rfconnector.in/Product/Rigid_Flexible_Waveguide.pdf" },
  { name: "RF Shield Box/Shield Room", link: "https://www.rfconnector.in/Product/RF_Shield_Box1.pdf" },
  { name: "Test & Measurement Equipment", link: "https://www.rfconnector.in/Product/Test_&_Measurment_Euipment.pdf" },
  { name: "Tools", link: "https://www.rfconnector.in/Product/Tools.pdf" },
  { name: "Solar Products", link: "https://www.rfconnector.in/Product/Solar_Products.pdf" },
  { name: "Surge Arrestor", link: "https://www.rfconnector.in/Product/Surge_Arrestor.pdf" },
  { name: "Weather Proofing Kits", link: "https://www.rfconnector.in/Product/Weather_Proofing_Kits.pdf" },
  { name: "Feeder Clamp", link: "https://www.rfconnector.in/Product/Feeder_Clamp.pdf" },
  { name: "Earthing Kit", link: "https://www.rfconnector.in/Product/Earthing_Kit.pdf" },
  { name: "Telecom Antenna Mast", link: "https://www.rfconnector.in/Product/Telecom_Antenna_Mast.pdf" },
  { name: "Cirlculator & Isolator", link: "https://www.rfconnector.in/Product/Cirlculator_&_Isolator.pdf" },
  { name: "SFP Stock List 1", link: "https://www.rfconnector.in/Product/SFP_Stock_List_1.pdf" },
  { name: "SFP Stock List 2", link: "https://www.rfconnector.in/Product/SFP_Stock_List_2.pdf" },
  { name: "RF Filter", link: "https://www.rfconnector.in/Product/Cables/RF_Filter.pdf" },
  { name: "RF Balun", link: "https://www.rfconnector.in/Product/RF_Balun.pdf" },
  { name: "Jammer Modular", link: "https://www.rfconnector.in/Product/JAMMER_MODULAR.pdf" },
  { name: "ST-C2400M2483.5M-N", link: "https://www.rfconnector.in/Product/ST-C2400M2483.5M-N.pdf" },
  { name: "ST-C5150M5850M-N", link: "https://www.rfconnector.in/Product/ST-C5150M5850M-N.pdf" },
  { name: "SY QUASTAR SDRRF", link: "https://www.rfconnector.in/Product/SY_QUASTAR_SDRRF.pdf" },
  { name: "Waveguide Components", link: "https://www.rfconnector.in/Product/Waveguide_Components.pdf" },
  { name: "Waveguide Components WR137", link: "https://www.rfconnector.in/Product/Waveguide_Components_WR137.pdf" },
  { name: "SY25 OMNI ANTENNA", link: "https://www.rfconnector.in/Product/SY25_OMNI_ANTENNA.pdf" },
  { name: "tnms new", link: "https://www.rfconnector.in/Product/tnms new.pdf" },
  { name: "Antenna New Ver2022", link: "https://www.rfconnector.in/Product/Antenna_Catalouge_Ver2022.pdf" },
  { name: "5G Horn Antennas", link: "https://www.rfconnector.in/Product/Dual Rigid Horn Antenna 18~40Ghz.pdf" },
  { name: "All Types Of RF Antenna", link: "https://www.rfconnector.in/Product/All_Types_Of_Antennas.pdf" },
  { name: "High Frequency Product Catalogue", link: "https://www.rfconnector.in/Product/High_Frequency_Product_Catalouge.pdf" },
  { name: "High Frequency Product Catalogue 2nd", link: "https://www.rfconnector.in/Product/High_Frequency_Product_Catalouge_2nd.pdf" },
  { name: "High Frequency Test Cable Assemblies", link: "https://www.rfconnector.in/Product/High_Frequency_Test_Cable_Assemblies.pdf" },
  { name: "MM Wave & Microwave Components", link: "https://www.rfconnector.in/Product/MM_Wave_&_Microwave_Components.pdf" },
  { name: "MM Wave & Microwave Components 2nd", link: "https://www.rfconnector.in/Product/MM_Wave_&_Microwave_Components_2nd.pdf" },
  { name: "RF Products Broucher", link: "https://www.rfconnector.in/Product/RF_Products_Broucher.pdf" },
  { name: "RF Products Catalouge", link: "https://www.rfconnector.in/Product/RF_Products_Catalouge.pdf" },
  { name: "RF Products Catalouge 2nd", link: "https://www.rfconnector.in/Product/RF_Products_Catalouge_2nd.pdf" },
  { name: "RF Products Catalouge 2021", link: "https://www.rfconnector.in/Product/RF_Products_Catalouge_2021.pdf" },
  { name: "RF Products Catalouge 2021 2nd", link: "https://www.rfconnector.in/Product/RF_Products_Catalouge_2021_2nd.pdf" },
  { name: "SFP Stock List 2022", link: "https://www.rfconnector.in/catalog/Optical_Test_Equipment/SFP_Stock_List.pdf" },
  { name: "Electronic Electrical Instruments Connectors", link: "https://www.rfconnector.in/Product/ELECTRONIC_ELECTRICAL_INSTRUMENTS_CONNECTORS.pdf" },
  { name: "Cable Terminal Brass Lugs Brass Sheet Terminal Jumper Cables Catalogue", link: "https://www.rfconnector.in/Product/Cable_Termincal_Brass_Lugs_Brass_Sheet_Terminal_Jumper_Cables_Catalogue.pdf" },
  { name: "Anti Drone Devices Antenna, Case Box, Drone Jammer", link: "https://www.rfconnector.in/Product/Product_Cataloge/Anti_Drone_Devices.pdf" },
  { name: "High Frequency Test Cables", link: "https://www.rfconnector.in/Product/Product_Cataloge/High_Frequency_Cables_DC_110Ghz.pdf" },
  { name: "Jammer Antenna Catalogue 2024", link: "https://www.rfconnector.in/Product/Product_Cataloge/Jammer_Antenna_Catalogue_2024.pdf" },
  { name: "RF Components Catalogue 2024", link: "https://www.rfconnector.in/Product/Product_Cataloge/RF_Components_Catalogue_2024.pdf" },
  { name: "Waveguide Catalogue 2024", link: "https://www.rfconnector.in/Product/Product_Cataloge/Waveguide_Catalogue_2024.pdf" },
  { name: "Electronic Switches Connector", link: "https://www.rfconnector.in/Product/Product_Cataloge/Electronic_Switches_Connector_2024.pdf" },
  { name: "Auto Electrical Connector", link: "https://www.rfconnector.in/Product/Product_Cataloge/Auto_Electrical_Connector_2024.pdf" },
  { name: "RF Test Measurement Equipment Stock", link: "https://www.rfconnector.in/Product/Product_Cataloge/RF_Test_Measurement_Equipment_Stock.pdf" },
  { name: "Equipment Photo And Price", link: "https://rfconnector.in/Product/EQUIPMENT%20PHOTO%20AND%20PRICE.pdf" },
  { name: "ST High Frequency Antenna", link: "https://rfconnector.in/Product/ST_HIGH%20_FREQUENCY_ANTENNA.pdf" },
  { name: "MAIN PRODUCT LINK", link: "https://rfconnector.in/Product/MAIN_PRODUCT_LINK/" },
  { name: "CUSTOMER LIST OF GOVT FOR SYNERGY", link: "https://rfconnector.in/Contact/CUSTOMER_LIST_OF_GOVT_of_SYNERGY_TELECOM_PVT_LTD.pdf" },












  { name: "ST 140W_MODULE-SPECIFICATION", link: "/pdfs/ST 140W_MODULE-SPECIFICATION.pdf" },
  { name: "WAVEGUIDEtoCOAXIALADAPTER", link: "/pdfs/WAVEGUIDE to COAXIAL ADAPTER.pdf" },
  { name: "OLYMPUSSZSTV", link: "/pdfs/OLYMPUS SZ-STV.pdf" },
  { name: "EMCSOLUTIONSPRODUCTIONS", link: "/pdfs/EMC solutions products.pdf" },
  { name: "Power supply", link: "/pdfs/Power supply.pdf" },
  { name: "4dbi_Omni_Celling_Antenna_698_4000Mhz", link: "/pdfs/4dbi_Omni_Celling_Antenna_698_4000Mhz.pdf" },
  { name: "2T2R Panel Antenna 698-3800MHz", link: "/pdfs/2T2R Panel Antenna 698-3800MHz.pdf" },
  { name: "2G-3G-4G WIDEBAND PCB FLEXIBLE ANTENNA", link: "/pdfs/2G-3G-4G WIDEBAND PCB FLEXIBLE ANTENNA.pdf" },
  { name: "17dbi High frequency antenna", link: "/pdfs/17dbi High frequency antenna.pdf" },
  { name: "12_dBi_LPDA_Antenna", link: "/pdfs/12_dBi_LPDA_Antenna.pdf" },
  { name: "5G Parabolic Grid Antenna", link: "/pdfs/5G Parabolic Grid Antenna.pdf" },
  { name: "5DBI OMNI ANTENNA 690-6000MHz", link: "/pdfs/5DBI OMNI ANTENNA 690-6000MHz.pdf" },
  { name: "4dbi_Omni_Celling_Antenna_698_4000Mhz", link: "/pdfs/4dbi_Omni_Celling_Antenna_698_4000Mhz.pdf" },
  { name: "3dbi Screw Mount Antenna", link: "/pdfs/3dbi Screw Mount Antenna.pdf" },
  { name: "117.9-137 two daipole ant STACKED FOLDED DIPOLE OMNI DIRECTIONAL ANTENNA", link: "/pdfs/117.9-137 two daipole ant STACKED FOLDED DIPOLE OMNI DIRECTIONAL ANTENNA....pdf" },
  { name: "12_dBi_LPDA_Antenna", link: "/pdfs/12_dBi_LPDA_Antenna.pdf" },
  { name: "ad-18-d-3512rev-aang", link: "/pdfs/ad-18-d-3512rev-aang.pdf" },
  { name: "Double_rigid_horn_antenna_0.8-18GHz", link: "/pdfs/Double_rigid_horn_antenna_0.8-18GHz.pdf" },
  { name: "Double_rigid_horn_antenna_4-40GHz", link: "/pdfs/Double_rigid_horn_antenna_4-40GHz.pdf" },
  { name: "Double_rigid_horn_antenna_18-40GHz", link: "/pdfs/Double_rigid_horn_antenna_18-40GHz.pdf" },
  { name: "LORA 3DBI PCB ANTENNA", link: "/pdfs/LORA 3DBI PCB ANTENNA.pdf" },
  { name: "LPDA_ANTENNA_Bi_Directional_6DBI_700_3500Mhz_NF", link: "/pdfs/LPDA_ANTENNA_Bi_Directional_6DBI_700_3500Mhz_NF.pdf" },
  { name: "MAGNETIC ANTENNA MCX_M", link: "/pdfs/MAGNETIC_ANTENNA_MCX_M.pdf" },
  { name: "OMNI ANTENNA 798-2500", link: "/pdfs/OMNI ANTENNA 798-2500.pdf" },
  { name: "PARABOLIC ANTENNA 600-6000MHz.pdf", link: "/pdfs/PARABOLIC ANTENNA 600-6000MHz.pdf" },
  { name: "RFID ANTENNAS DATA", link: "/pdfs/RFID ANTENNAS DATA.pdf" },
  { name: "RUBBER DUCK ANTENNA", link: "/pdfs/RUBBER DUCK ANTENNA.pdf" },
  { name: "ST 866-925MHz 12dbi RFID Patch Panel Antenna", link: "/pdfs/ST 866-925MHz 12dbi RFID Patch Panel Antenna.pdf" },
  { name: "ST 868MHz PCB", link: "/pdfs/ST 868MHz PCB.pdf" },
  { name: "BNC F 4HOLE CLAMP LMR200", link: "/pdfs/BNC_F_4HOLE_CLAMP_LMR200.pdf" },
  { name: "BNC F 4HOLE CRIMP LMR200", link: "/pdfs/BNC_F_4HOLE_CRIMP_LMR200.pdf" },
  { name: "BNC F BH BT 3002 CPS", link: "/pdfs/BNC_F_BH_BT_3002_CPS.pdf" },
  { name: "BNC F BH BT 3002 CRIMP", link: "/pdfs/BNC_F_BH_BT_3002_CRIMP.pdf" },
  { name: "BNC F BH SOLDER", link: "/pdfs/BNC_F_BH_SOLDER.pdf" },
  { name: "BNC F LMR 100 CRIMP", link: "/pdfs/BNC_F_LMR_100_CRIMP.pdf" },
  { name: "BNC F LMR 200 CRIMP", link: "/pdfs/BNC_F_LMR_200_CRIMP.pdf" },
  { name: "BNC F LMR 240 CLAMP", link: "/pdfs/BNC_F_LMR_240_CLAMP.pdf" },
  { name: "BNC F LMR 240 CRIMP", link: "/pdfs/BNC_F_LMR_240_CRIMP.pdf" },
  { name: "BNC F RA PCB MOUNT", link: "/pdfs/BNC_F_RA_PCB_MOUNT.pdf" },
  { name: "BNC F RP LMR 100 CRIMP", link: "/pdfs/BNC_F_RP_LMR_100_CRIMP.pdf" },
  { name: "BNC M 4HOLE SOLDER 17.5MM", link: "/pdfs/BNC_M_4HOLE_SOLDER_17.5MM.pdf" },
  { name: "BNC M BH SOLDER", link: "/pdfs/BNC_M_BH_SOLDER.pdf" },
  { name: "BNC M BT3002 CPS", link: "/pdfs/BNC_M_BT3002_CPS.pdf" },
  { name: "BNC M BT3002 CRIMP", link: "/pdfs/BNC_M_BT3002_CRIMP.pdf" },
  { name: "BNC M LMR 100 CRIMP", link: "/pdfs/BNC_M_LMR_100_CRIMP.pdf" },
  { name: "BNC M LMR 200 CLAMP", link: "/pdfs/BNC_M_LMR_200_CLAMP.pdf" },
  { name: "BNC M LMR 200 CRIMP", link: "/pdfs/BNC_M_LMR_200_CRIMP.pdf" },
  { name: "BNC M LMR 400 CLAMP", link: "/pdfs/BNC_M_LMR_400_CLAMP.pdf" },
  { name: "BNC M LMR 400 CRIMP", link: "/pdfs/BNC_M_LMR_400_CRIMP.pdf" },
  { name: "BNC M PLASTIC HOOD", link: "/pdfs/BNC_M_PLASTIC_HOOD.pdf" },
  { name: "BNC M RA LMR 200 CRIMP", link: "/pdfs/BNC_M_RA_LMR_200_CRIMP.pdf" },
  { name: "BNC M RA LMR400 CRIMP", link: "/pdfs/BNC_M_RA_LMR400_CRIMP..pdf" },
  { name: "BNC M RG 6 CRIMP", link: "/pdfs/BNC_M_RG_6_CRIMP.pdf" },
  { name: "BNC M RG 11 CRIMP", link: "/pdfs/BNC_M_RG_11_CRIMP.pdf" },
  { name: "BNC M RG 59 COMPRESSION", link: "/pdfs/BNC_M_RG_59_COMPRESSION.pdf" },
  { name: "BNC M RG 59 CPS", link: "/pdfs/BNC_M_RG_59_CPS.pdf" },
  { name: "BNC M RG 59 CRIMP", link: "/pdfs/BNC_M_RG_59_CRIMP.pdf" },
  { name: "ST 7 16F 12 YG23 00", link: "/pdfs/ST-7-16F-12-YG23-00.pdf" },
  { name: "ST 7 16F 22 YF23 00", link: "/pdfs/ST-7-16F-22-YF23-00.pdf" },
  { name: "ST-7-16M-12 YI24 00", link: "/pdfs/ST-7-16M-12-YI24-00.pdf" },
  { name: "ST-7-16M-22-YF23-00", link: "/pdfs/ST-7-16M-22-YF23-00.pdf" },
  { name: "ST-7-16MA-12-YJ23-00", link: "/pdfs/ST-7-16MA-12-YJ23-00.pdf" },
  { name: "ST-4310F-12-YC23-YP", link: "/pdfs/ST-4310F-12-YC23-YP.pdf" },
  { name: "ST-4310F-22-HW-YP", link: "/pdfs/ST-4310F-22-HW-YP.pdf" },
  { name: "ST-4310M-12-YH23-YP", link: "/pdfs/ST-4310M-12-YH23-YP.pdf" },
  { name: "pdfs/ST-4310M-22-YG23", link: "/pdfs/ST-4310M-22-YG23.pdf" },
  { name: "ST-NF-12-YD23-00", link: "/pdfs/ST-NF-12-YD23-00.pdf" },
  { name: "ST-NF-22-YG23-00", link: "/pdfs/ST-NF-22-YG23-00.pdf" },
  { name: "ST-NM-12-YH23-00", link: "/pdfs/ST-NM-12-YH23-00.pdf" },
  { name: "ST-NM-22-YM23-00", link: "/pdfs/ST-NM-22-YM23-00.pdf" },
  { name: "9dBi Collinear Omni Directional Antenna", link: "/pdfs/9dBi_Collinear_Omni_Directional_Antenna.pdf" },
  { name: "9dbi Magnetic Base Antenna with 3Mtr 698 2700Mhz", link: "/pdfs/9dbi_Magnetic_Base_Antenna_with_3Mtr_698_2700Mhz.pdf" },
  { name: "antenna catalogue", link: "/pdfs/antenna catalogue.pdf" },
  { name: "BNC Connector", link: "/pdfs/BNC _Connector.pdf" },
  { name: "Coupler Combiners", link: "/pdfs/Coupler_Combiners.pdf" },
  { name: "DIN Connector", link: "/pdfs/DIN_Connector.pdf" },
  { name: "Dummy Load & Termination", link: "/pdfs/Dummy_Load_Termination.pdf" },
  { name: "Feeder And Leaky Cable", link: "/pdfs/Feeder_And_Leaky_Cable.pdf" },
  { name: "Feeder Clamp", link: "/pdfs/Feeder_Clamp.pdf" },
  { name: "Fixed Attenuator & Variable Attenuator", link: "/pdfs/Fixed_Attenuator_Variable_Attenuator.pdf" },
  { name: "GPS INDOOR ANTENNA 28DBI 3MTR RG174 SMAM1", link: "/pdfs/GPS_INDOOR_ANTENNA_28DBI_3MTR_RG174_SMAM1.pdf" },
  { name: "GPS Indoor Outdoor Antenna", link: "/pdfs/GPS_Indoor_Outdoor_Antenna.pdf" },
  { name: "HLF & LMR Series Cable", link: "/pdfs/HLF_LMR_Series_Cable.pdf" },
  { name: "High Frequency Connector", link: "/pdfs/High_Frequency_Connector.pdf" },
  { name: "High Frequency Test Cable Assembly", link: "/pdfs/High_Frequency_Test_Cable_Assembly.pdf" },
  { name: "HLF LMR Series Cable", link: "/pdfs/HLF_LMR_Series_Cable.pdf" },
  { name: "Jumper Cable", link: "/pdfs/Jumper_Cable.pdf" },
  { name: "LPDA ANTENNA 14DBI 698 2700Mhz 1FEET RG58 NF", link: "/pdfs/LPDA_ANTENNA_14DBI_698_2700Mhz_1FEET_RG58_NF.pdf" },
  { name: "LPDA Antenna", link: "/pdfs/LPDA_Antenna.pdf" },
  { name: "N Connector", link: "/pdfs/N_Connector.pdf" },
  { name: "N Male for 1 1 4 Feeder Cable", link: "/pdfs/N_Male_for_1_1_4_Feeder_Cable.pdf" },
  { name: "Omni Antenna", link: "/pdfs/Omni_Antenna.pdf" },
  { name: "Other Connector", link: "/pdfs/Other_Connector.pdf" },
  { name: "Patch Panel Antenna", link: "/pdfs/Patch_Panel_Antenna.pdf" },
  { name: "Power Splitter Cavity and Microstrip", link: "/pdfs/Power_Splitter_Cavity_Microstrip.pdf" },
  { name: "RF Coaxial Adaptor", link: "/pdfs/RF_Coaxial_Adaptor.pdf" },
  { name: "Rigid Flexible Waveguide", link: "/pdfs/Rigid_Flexible_Waveguide.pdf" },
  { name: "SMA Connector", link: "/pdfs/SMA_Connector.pdf" },
  { name: "SMA Female BH Rightangle PCB Mount", link: "/pdfs/SMA_Female_BH_Rightangle_PCB_Mount_.pdf" },
  { name: "TNC Connector", link: "/pdfs/TNC_Connector.pdf" },
  { name: "8-BAND ATENNA PATCH-PANEL", link: "/pdfs/8-BAND_ATENNA_PATCH-PANEL..pdf" },
  { name: "TELESCOPIC MAST", link: "/pdfs/TELESCOPIC MAST.pdf" },
  { name: "L1 l2 L5 AMPLIFIER", link: "/pdfs/L1 l2 L5 AMPLIFIER.pdf" },
  { name: "100W POWER MODULE 400-6000MHZ", link: "/pdfs/100W_POWER_MODULE_400-6000MHZ backup.pdf" },
  { name: "ST-DISCONE ANTENNA Data Sheet 30-150mhz", link: "/pdfs/ST-DISCONE ANTENNA Data Sheet 30-150mhz.pdf" },
  { name: "RG 217 Co-Axial Cable", link: "/pdfs/RG_217 co-axial cable.pdf" },
  { name: "ST-Medical wires 5c-46awg", link: "/pdfs/ST- Medical wires 5c-46awg.pdf" },
  { name: "ST-Medical wires 7c-44awg", link: "/pdfs/ST- Medical wires 7c-44awg.pdf" },
  { name: "ST-AWG46 50ω data sheet", link: "/pdfs/ST-AWG46 50ω data sheet.pdf" },
  { name: "Sy25 Hf conn", link: "/pdfs/Sy25 Hf conn..pdf" },
  { name: "10 MTR ELECTRIC MAST", link: "/pdfs/10-MTR-ELECTRIC-MAST.pdf" },
  { name: "EQUIPMENT list", link: "/pdfs/EQUIPMENT PHOTO AND PRICE.pdf" },
  { name: "LOGIC ANALAYZER", link: "/pdfs/LOGIC ANALAYZER.pdf" },
  { name: "600-4200MHz 4.3-10 Female Directional Coupler", link: "/pdfs/600-4200MHz 4.3-10 Female Directional Coupler.pdf" },
  { name: "600-4200MHz DIN Female Directional Coupler", link: "/pdfs/600-4200MHz DIN Female Directional Coupler.pdf" },
  { name: "600-4200MHz N Female Directional Coupler", link: "/pdfs/600-4200MHz N Female Directional Coupler.pdf" },
  { name: "600-4200MHz 2in 2out 4.3-10F Hybrid Coupler", link: "/pdfs/600-4200MHz 2in 2out 4.3-10F Hybrid Coupler.pdf" },
  { name: "600-4200MHz 2in 2out DIN Female Hybrid Coupler", link: "/pdfs/600-4200MHz 2in 2out DIN Female Hybrid Coupler.pdf" },
  { name: "600-4200MHz 2in 2out N Female Hybrid Coupler", link: "/pdfs/600-4200MHz 2in 2out N Female Hybrid Coupler.pdf" },
  { name: "600-4200MHz 2Way 4.3-10 Female Power Splitter", link: "/pdfs/600-4200MHz 2Way 4.3-10 Female Power Splitter.pdf" },
  { name: "600-4200MHz 2Way DIN Female Power Splitter", link: "/pdfs/600-4200MHz 2Way DIN Female Power Splitter.pdf" },
  { name: "600-4200MHz 2Way N Female Power Splitter", link: "/pdfs/600-4200MHz 2Way N Female Power Splitter.pdf" },
  { name: "600-4200MHz 3Way DIN Female Power Splitter", link: "/pdfs/600-4200MHz 3Way DIN Female Power Splitter.pdf" },
  { name: "600-4200MHz 4Way 4.3-10 Female Power Splitter", link: "/pdfs/600-4200MHz 4Way 4.3-10 Female Power Splitter.pdf" },
  { name: "600-4200MHz 4Way DIN Female Power Splitter", link: "/pdfs/600-4200MHz 4Way DIN Female Power Splitter.pdf" },
  { name: "600-4200MHz 4Way N Female Power Splitter", link: "/pdfs/600-4200MHz 4Way N Female Power Splitter.pdf" },
  { name: "UHF ANTENNA", link: "/pdfs/UHF ANTENNA.pdf" },
  { name: "5  G INDOOR DIRECTIONAL PANEL ANTENNA", link: "/pdfs/5  G INDOOR DIRECTIONAL PANEL ANTENNA.pdf" },
  { name: "ANT and GNSS combined antenna", link: "/pdfs/ANT and GNSS combined antenna.pdf" },
  { name: "Horn Antenna-0.6-1GHz", link: "/pdfs/Horn Antenna-0.6-1GHz.pdf" },
  { name: "SMA-4.3-10-KJ(ST3.640.334)", link: "/pdfs/SMA-4.3-10-KJ(ST3.640.334).pdf" },
  { name: "ST-AT-18G-2W-NMF", link: "/pdfs/ST-AT-18G-2W-NMF.pdf" },
  { name: "Waveguide WR90-100-200-300mm", link: "/pdfs/Waveguide WR90-100-200-300mm.pdf" },
  { name: "UHF RFID  5400", link: "/pdfs/UHF RFID  5400.pdf" },
  { name: "UHF RFID 904", link: "/pdfs/UHF RFID 904.pdf" },
  { name: "UHF RFID 915", link: "/pdfs/UHF RFID 915.pdf" },
  { name: "6-8GHz 200W SSPA Specifications 0918", link: "/pdfs/6-8GHz 200W SSPA Specifications 0918.pdf" },
  { name: "6-18GHz 200W SSPA Specifications 0918", link: "/pdfs/6-18GHz 200W SSPA Specifications 0918.pdf" },
  { name: "Broadband High Power Amplifier Module (SSPA)", link: "/pdfs/Broadband High Power Amplifier Module (SSPA).pdf" },
  { name: "RF_Amplifier_KB60180M40", link: "/pdfs/RF_Amplifier_KB60180M40.pdf" },
  { name: "RF_Amplifier_KB60180M43C", link: "/pdfs/RF_Amplifier_KB60180M43C.pdf" },
  { name: "RF_Amplifier_KB60180M51A", link: "/pdfs/RF_Amplifier_KB60180M51A.pdf" },
  { name: "RF_Amplifier_Module_KB60", link: "/pdfs/RF_Amplifier_Module_KB60.pdf" },
  { name: "ST FILTER", link: "/pdfs/ST FILTER.pdf" },
  { name: "SMA-N-KKSY", link: "/pdfs/SMA-N-KKSY.pdf" },
  { name: "TEST AND MEASUREMENT EQUIPMENT", link: "/pdfs/TEST AND MEASUREMENT EQUIPMENT.pdf" },
  { name: "EQUIPMENT", link: "/pdfs/EQUIPMENT.pdf" },
  { name: "MAST PRICE LIST 2025 NEW", link: "/pdfs/MAST PRICE LIST 2025 NEW.pdf" },
  { name: "TEST & MEASUREMENT EQUIPMENT 2025", link: "/pdfs/TEST & MEASUREMENT EQUIPMENT 2025.pdf" },
  { name: "DR100-A13", link: "/pdfs/DR100-A13.pdf" },
  { name: "Panel antenna 136MHz-174 MHz", link: "/pdfs/Panel antenna 136MHz-174 MHz.pdf" },
  { name: "ST Coaxial Cable stripping machine 6806", link: "/pdfs/ST Coaxial Cable stripping machine 6806.pdf" },
  { name: "ST RG-6 Coaxial cable Cu finished", link: "/pdfs/ST RG-6 Coaxial cable Cu finished.pdf" },
  { name: "WR137 Waveguide Flexible 1000mm and 2000mm", link: "/pdfs/WR137 Waveguide Flexible 1000mm and 2000mm.pdf" },
  { name: "STK REPORT", link: "/pdfs/STK_REPORT.pdf" },
  { name: "Solar Catalogue", link: "/pdfs/Solar Catalogue.pdf" },
  { name: "STPL_Horn_Antennas", link: "/pdfs/STPL_Horn_Antennas.pdf" },
  { name: "STPL_IBS_DAS_Products_Catalouge1", link: "/pdfs/STPL_IBS_DAS_Products_Catalouge1.pdf" },
  { name: "STPL_RF_Components_Catalouge", link: "/pdfs/STPL_RF_Components_Catalouge.pdf" },
  { name: "Module Data Sheet-30W-28V", link: "/pdfs/Module Data Sheet-30W-28V.pdf" },
  { name: "Module Data Sheet-50W Module", link: "/pdfs/Module Data Sheet-50W Module.pdf" },
  { name: "Module Data Sheet-100W-28V-FUNC", link: "/pdfs/Module Data Sheet-100W-28V-FUNC.pdf" },
  { name: "ST-Ultra Wide Band Low Noise Amplifier", link: "/pdfs/ST-Ultra Wide Band Low Noise Amplifier.pdf" },
  { name: "SY-10W Wideband Power Amplifier", link: "/pdfs/SY-10W Wideband Power Amplifier.pdf" },
  { name: "SY-Ultra Wide Band Low Noise Amplifier", link: "/pdfs/SY-Ultra Wide Band Low Noise Amplifier.pdf" },
  { name: "GTF3000 Coaxial Fixed", link: "/pdfs/GTF3000 Coaxial Fixed.pdf" },
  { name: "SHX Quotation", link: "/pdfs/SHX Quotation.pdf" },
  { name: "TF3000 Coaxial Fixed", link: "/pdfs/TF3000 Coaxial Fixed.pdf" },
  { name: "1C X 1.5 Sqmm", link: "/pdfs/1C X 1.5 Sqmm.pdf" },
  { name: "1C X 2.0 Sqmm", link: "/pdfs/1C X 2.0 Sqmm.pdf" },
  { name: "1C X0.35 Sqmm", link: "/pdfs/1C X0.35 Sqmm.pdf" },
  { name: "1C X10 Sqmm", link: "/pdfs/1C X10 Sqmm.pdf" },
  { name: "RG58 AWG22 Solid copper", link: "/pdfs/RG58 AWG22 Solid copper.pdf" },
  { name: "TF5000 Coaxial Fixed Termination", link: "/pdfs/TF5000 Coaxial Fixed Termination.pdf" },
  { name: "WA770 RF Cable", link: "/pdfs/WA770 RF Cable.pdf" },
  { name: "DDS_TO_RF_6G_Board_Specification_V01_EN", link: "/pdfs/DDS_TO_RF_6G_Board_Specification_V01_EN.pdf" },
  { name: "SDR_DDS_Solution_Design", link: "/pdfs/SDR_DDS_Solution_Design.pdf" },



















];

const slugify = (text) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");

// Main Component
const ProductCatalogue = ({
  pageTitle = "Product Catalogue",
  pageDescription = "Browse our comprehensive collection of product catalogues.",
  metaTitle = "Product Catalogue | Synergy Telecom",
  routeBase = "/product-catalogue",
  links = catalogueLinks,
  backLabel = "Back to All Products",
  diagramImages = [],
  diagramTitle = "Diagram Images",
  diagramDescription = "Browse approved diagram images for BEL documents.",
}) => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [diagramPage, setDiagramPage] = useState(1);
  const [diagramView, setDiagramView] = useState("grid");
  const [diagramSearch, setDiagramSearch] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);

  // This filter is for the main catalogue view
  const filteredLinks = links.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  // Reset to first page when search or page-size changes
  useEffect(() => {
    setCurrentPage(1);
  }, [search, itemsPerPage]);

  useEffect(() => {
    setDiagramPage(1);
  }, [diagramImages, diagramView, diagramSearch]);

  const totalPages = Math.max(1, Math.ceil(filteredLinks.length / itemsPerPage));
  const diagramItemsPerPage = diagramView === "list" ? 6 : 9;
  const filteredDiagramImages = diagramImages.filter((image) =>
    image.title.toLowerCase().includes(diagramSearch.toLowerCase())
  );
  const diagramTotalPages = Math.max(1, Math.ceil(filteredDiagramImages.length / diagramItemsPerPage));
  const diagramStartIndex = (diagramPage - 1) * diagramItemsPerPage;
  const currentDiagramImages = filteredDiagramImages.slice(diagramStartIndex, diagramStartIndex + diagramItemsPerPage);

  // Helper to create page list with ellipses
  const getPageButtons = (totalPages, currentPage) => {
    const delta = 2; // pages to show around current
    const range = [];
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= currentPage - delta && i <= currentPage + delta)) {
        range.push(i);
      }
    }

    const rangeWithDots = [];
    let prev;
    for (const i of range) {
      if (prev) {
        if (i - prev === 2) {
          rangeWithDots.push(prev + 1);
        } else if (i - prev > 2) {
          rangeWithDots.push("...");
        }
      }
      rangeWithDots.push(i);
      prev = i;
    }

    return rangeWithDots;
  };

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredLinks.slice(startIndex, startIndex + itemsPerPage);

  // Ensure current page stays within bounds when results change
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  // If a slug exists, we are on a single product's page.
  if (slug) {
    const product = links.find((item) => slugify(item.name) === slug);

    // If the product is not found, display a not-found message.
    if (!product) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-50">
          <Helmet>
            <title>Product Not Found | Synergy Telecom</title>
          </Helmet>
          <h1 className="text-2xl font-bold text-gray-800">❌ Product Not Found</h1>
          <p className="mt-2 text-gray-500">The catalogue you requested does not exist.</p>
          <button
            className="mt-6 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg shadow-md hover:bg-blue-700 transition"
            onClick={() => navigate(routeBase)}
          >
            Back to Catalogue
          </button>
        </div>
      );
    }

    // Display the specific product's details in a centered and fuller layout.
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-6">
        <Helmet>
          <title>{product.name} | Synergy Telecom</title>
        </Helmet>
        <div className="w-full max-w-2xl bg-white border border-gray-200 rounded-lg shadow-xl p-8 text-center">
          <div className="mb-6 p-4 bg-blue-100 rounded-full text-blue-700 mx-auto w-20 h-20 flex items-center justify-center">
            <FiFileText size={48} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
          <p className="text-lg text-gray-600 mb-8">
            Click the button below to view and download the product catalogue in PDF format.
          </p>
          <a
            href={product.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-md shadow-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition"
          >
            <FiFileText className="mr-3 h-6 w-6" />
            View PDF
          </a>
          <div className="mt-6">
            <button
              className="text-blue-600 hover:text-blue-800 hover:underline transition"
              onClick={() => navigate(routeBase)}
            >
              ← {backLabel}
            </button>
          </div>
        </div>
      </div>

    );
  }

  // If no slug is present, render the full catalogue with search functionality.
  return (
    <div className="container mx-auto p-6">
      <Helmet>
        <title>{metaTitle}</title>
      </Helmet>
      {/* Search Bar and Header */}
      <div className="max-w-xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{pageTitle}</h1>
        <p className="text-lg text-gray-600">
          {pageDescription}
        </p>
        <div className="mt-8">
          <input
            type="text"
            placeholder="Search for a product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {routeBase === "/bel-approved-products" && (
            <div className="mt-4">
              <a
                href="https://www.google.com/search?q=site:panaceaticsynergy.com+BEL+Approved+Products"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Search BEL Approved Products on Google
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredLinks.length > 0 ? (
          currentItems.map((item, index) => (
            <Link
              key={startIndex + index}
              to={`${routeBase}/${slugify(item.name)}`}
              className="group bg-white border border-gray-200 hover:border-blue-500 rounded-lg shadow-md hover:shadow-xl p-6 flex flex-col justify-between text-center transition-transform transform hover:-translate-y-1"
            >
              {/* Icon */}
              <div className="mb-4 p-4 bg-blue-100 rounded-full text-blue-700 group-hover:bg-blue-200 mx-auto">
                <FiFileText size={32} />
              </div>

              {/* Name */}
              <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-700 leading-snug">
                {item.name}
              </h3>

              {/* Optional short description */}
              {item.description && (
                <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                  {item.description}
                </p>
              )}

              {/* File info */}
              <div className="mt-4 text-xs text-gray-400">
                📄 PDF — {item.size || "View & Download"}
              </div>
            </Link>
          ))
        ) : (
          <div className="sm:col-span-2 md:col-span-3 xl:col-span-4 text-center">
            <img
              src="/images/empty-search.svg"
              alt="No results"
              className="mx-auto w-40 mb-6 opacity-80"
            />
            <p className="text-gray-500 text-base mb-2">
              🚫 No matching catalogue found.
            </p>
            <p className="text-gray-400 text-sm">
              Try different keywords or browse all categories.
            </p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {filteredLinks.length > itemsPerPage && (
        <div className="mt-6 flex flex-col items-center space-y-3 w-full">
          <div className="w-full max-w-3xl flex items-center justify-between px-2">
            <div className="text-sm text-gray-600">
              Showing {startIndex + 1} - {Math.min(filteredLinks.length, startIndex + currentItems.length)} of {filteredLinks.length}
            </div>
            <div className="flex items-center space-x-2">
              <label className="text-sm text-gray-600">Show</label>
              <select
                value={itemsPerPage}
                onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }}
                className="px-2 py-1 border rounded-md bg-white"
                aria-label="Items per page"
              >
                <option value={8}>8</option>
                <option value={12}>12</option>
                <option value={24}>24</option>
                <option value={48}>48</option>
              </select>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className={`px-3 py-1 rounded-md border ${currentPage === 1 ? "text-gray-400 border-gray-200 bg-gray-100" : "bg-white hover:bg-gray-50"}`}
              aria-label="First page"
            >
              First
            </button>

            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className={`px-3 py-1 rounded-md border ${currentPage === 1 ? "text-gray-400 border-gray-200 bg-gray-100" : "bg-white hover:bg-gray-50"}`}
              aria-label="Previous page"
            >
              Prev
            </button>

            <div className="hidden sm:flex items-center rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
              Page {currentPage} of {totalPages}
            </div>

            <div className="flex items-center space-x-1">
              {getPageButtons(totalPages, currentPage).map((p, idx) =>
                p === "..." ? (
                  <span key={`dots-${idx}`} className="px-3 py-1 text-gray-500">…</span>
                ) : (
                  <button
                    key={p}
                    onClick={() => setCurrentPage(p)}
                    className={`px-3 py-1 rounded-md border ${currentPage === p ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-700"}`}
                    aria-current={currentPage === p ? "page" : undefined}
                  >
                    {p}
                  </button>
                )
              )}
            </div>

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className={`px-3 py-1 rounded-md border ${currentPage === totalPages ? "text-gray-400 border-gray-200 bg-gray-100" : "bg-white hover:bg-gray-50"}`}
              aria-label="Next page"
            >
              Next
            </button>

            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              className={`px-3 py-1 rounded-md border ${currentPage === totalPages ? "text-gray-400 border-gray-200 bg-gray-100" : "bg-white hover:bg-gray-50"}`}
              aria-label="Last page"
            >
              Last
            </button>
          </div>
        </div>
      )}

      {/* Diagram Image Section */}
      {routeBase === "/bel-approved-products" && (
        <div className="mt-16 max-w-6xl mx-auto">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">{diagramTitle}</h2>
            <p className="mt-2 text-gray-600">{diagramDescription}</p>
          </div>

          {diagramImages.length > 0 ? (
            <>
              <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <input
                  type="text"
                  value={diagramSearch}
                  onChange={(e) => setDiagramSearch(e.target.value)}
                  placeholder="Search image name..."
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 sm:max-w-md"
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => setDiagramView("grid")}
                    className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${diagramView === "grid" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
                  >
                    Grid
                  </button>
                  <button
                    onClick={() => setDiagramView("list")}
                    className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${diagramView === "list" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
                  >
                    List
                  </button>
                </div>
              </div>

              {filteredDiagramImages.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-sm text-gray-600">
                  No images found for that name.
                </div>
              ) : diagramView === "grid" ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {currentDiagramImages.map((image, index) => (
                    <div
                      key={index}
                      onClick={() => setSelectedImage(image.src)}
                      className="cursor-pointer group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div className="relative h-36 overflow-hidden p-2">
                        <img
                          src={image.src}
                          alt={image.title}
                          className="object-cover w-full h-full rounded-xl border border-gray-100 transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center text-white text-xs font-semibold">
                          View
                        </div>
                      </div>
                      <div className="px-3 pb-3 text-center">
                        <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">{image.title}</h3>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {currentDiagramImages.map((image, index) => (
                    <div
                      key={index}
                      onClick={() => setSelectedImage(image.src)}
                      className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm transition hover:border-blue-500 hover:shadow-md"
                    >
                      <img
                        src={image.src}
                        alt={image.title}
                        className="h-14 w-14 flex-shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-semibold text-gray-800">{image.title}</h3>
                        <p className="text-xs text-gray-500">Tap to view full image</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {diagramTotalPages > 1 && (
                <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
                  <div className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700">
                    Page {diagramPage} of {diagramTotalPages}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setDiagramPage((page) => Math.max(1, page - 1))}
                      disabled={diagramPage === 1}
                      className={`px-4 py-2 rounded-md border ${diagramPage === 1 ? "text-gray-400 border-gray-200 bg-gray-100" : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"}`}
                    >
                      Prev
                    </button>
                    <button
                      onClick={() => setDiagramPage((page) => Math.min(diagramTotalPages, page + 1))}
                      disabled={diagramPage === diagramTotalPages}
                      className={`px-4 py-2 rounded-md border ${diagramPage === diagramTotalPages ? "text-gray-400 border-gray-200 bg-gray-100" : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"}`}
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-10 text-center shadow-sm">
              <p className="text-lg font-semibold text-gray-900">No BEL diagram images available yet.</p>
              <p className="mt-3 text-gray-600">
                Add image files under <code className="rounded bg-gray-100 px-1 py-0.5">public/BEL Approved Products/DIAGRAM IMAGE</code> and refresh the page.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Modal View for Zoom */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Zoomed Diagram"
            className="max-h-[90vh] max-w-[90vw] rounded-2xl shadow-2xl"
          />
        </div>
      )}

      {/* Support Section */}
      <div className="mt-20 bg-white border border-gray-200 rounded-lg shadow-lg p-8 text-center max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-blue-900 mb-3">
          Still can’t find what you’re looking for?
        </h2>
        <p className="text-gray-600 mb-6 max-w-xl mx-auto">
          Our product experts are here to help you select the right solution for your
          needs. Get in touch and we’ll send you the exact specifications you require.
        </p>
        <div className="flex justify-center"> {/* Add this div */}
          <StyledButton
            label="Contact Support"
            icon={true}
            className=""
            onClick={() => (window.location.href = "mailto:info@synergytpl.com")}
          />
        </div> {/* Close this div */}
      </div>
    </div>
  );
};

export default ProductCatalogue;
