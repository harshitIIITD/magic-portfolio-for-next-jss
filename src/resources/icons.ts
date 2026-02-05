import { IconType } from "react-icons";

import {
  HiArrowUpRight,
  HiOutlineLink,
  HiArrowTopRightOnSquare,
  HiEnvelope,
  HiCalendarDays,
  HiArrowRight,
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiOutlineDocument,
  HiOutlineGlobeAsiaAustralia,
  HiOutlineRocketLaunch,
  HiOutlineMapPin,
  HiOutlineMap,
} from "react-icons/hi2";

import {
  PiHouseDuotone,
  PiUserCircleDuotone,
  PiGridFourDuotone,
  PiBookBookmarkDuotone,
  PiImageDuotone,
  PiCompassDuotone,
  PiMapPinDuotone,
  PiIdentificationCardDuotone,
  PiBookOpenDuotone,
  PiCameraDuotone,
  PiAirplaneTiltDuotone,
  PiBackpackDuotone,
  PiMountainsDuotone,
  PiSuitcaseRollingDuotone,
  PiGlobeHemisphereWestDuotone,
  PiMapTrifoldDuotone,
  PiStampDuotone,
  PiSignpostDuotone,
  PiPathDuotone,
} from "react-icons/pi";

import {
  SiJavascript,
  SiNextdotjs,
  SiFigma,
  SiSupabase,
} from "react-icons/si";

import { FaDiscord, FaGithub, FaLinkedin, FaX, FaThreads, FaInstagram, FaXTwitter, FaFacebook, FaPinterest, FaWhatsapp, FaReddit, FaTelegram, } from "react-icons/fa6";

import {
  GiIndianPalace,
  GiLotusFlower,
  GiTemple,
  GiElephant,
  GiSpiceJar,
  GiAsianLantern,
} from "react-icons/gi";

import {
  MdOutlineTempleHindu,
  MdFestival,
  MdRiceBowl,
} from "react-icons/md";

import { TbYoga, TbOm } from "react-icons/tb";

export const iconLibrary: Record<string, IconType> = {
  arrowUpRight: HiArrowUpRight,
  arrowRight: HiArrowRight,
  email: HiEnvelope,
  globe: HiOutlineGlobeAsiaAustralia,
  person: PiUserCircleDuotone,
  grid: PiGridFourDuotone,
  book: PiBookBookmarkDuotone,
  openLink: HiOutlineLink,
  calendar: HiCalendarDays,
  home: PiHouseDuotone,
  gallery: PiImageDuotone,
  discord: FaDiscord,
  eye: HiOutlineEye,
  eyeOff: HiOutlineEyeSlash,
  github: FaGithub,
  linkedin: FaLinkedin,
  x: FaX,
  twitter: FaXTwitter,
  threads: FaThreads,
  arrowUpRightFromSquare: HiArrowTopRightOnSquare,
  document: HiOutlineDocument,
  rocket: HiOutlineRocketLaunch,
  javascript: SiJavascript,
  nextjs: SiNextdotjs,
  supabase: SiSupabase,
  figma: SiFigma,
  facebook: FaFacebook,
  pinterest: FaPinterest,
  whatsapp: FaWhatsapp,
  reddit: FaReddit,
  telegram: FaTelegram,
  instagram: FaInstagram,
  // Travel-themed icons
  compass: PiCompassDuotone,
  mapPin: PiMapPinDuotone,
  map: HiOutlineMap,
  mapFold: PiMapTrifoldDuotone,
  passport: PiIdentificationCardDuotone,
  journal: PiBookOpenDuotone,
  camera: PiCameraDuotone,
  airplane: PiAirplaneTiltDuotone,
  backpack: PiBackpackDuotone,
  mountains: PiMountainsDuotone,
  suitcase: PiSuitcaseRollingDuotone,
  globeWest: PiGlobeHemisphereWestDuotone,
  stamp: PiStampDuotone,
  signpost: PiSignpostDuotone,
  path: PiPathDuotone,
  location: HiOutlineMapPin,
  // India-specific icons
  palace: GiIndianPalace,
  lotus: GiLotusFlower,
  temple: GiTemple,
  hinduTemple: MdOutlineTempleHindu,
  elephant: GiElephant,
  spices: GiSpiceJar,
  yoga: TbYoga,
  om: TbOm,
  festival: MdFestival,
  diya: GiAsianLantern,
  indianFood: MdRiceBowl,
};

export type IconLibrary = typeof iconLibrary;
export type IconName = keyof IconLibrary;
