import agh from "./AGH-LOGO.webp";
import ahmTourism from "./AHM Tourism.webp";
import azemco from "./AZEMCO \u2013 Al Zarooni.webp";
import abuDhabiHotels from "./Abu Dhabi National Hotels.webp";
import agiomix from "./Agiomix.webp";
import alAmoudi from "./Al Amoudi Business Group.webp";
import alThakeel from "./Al Thakeel General Trading.webp";
import alayeli from "./Alayeli Real Estate LLC.webp";
import bpGamma from "./BP Gamma Medical Supplies and Equipment.webp";
import blackark from "./Blackark.webp";
import dntFoods from "./DNT Foods.webp";
import drPartners from "./DR Partners.webp";
import dermaCare from "./Derma Care International.webp";
import futureSolutions from "./FBS \u2013 Future Solutions.webp";
import giantMigration from "./Giant Migration.webp";
import gulfBeam from "./Gulf Beam Cargo.webp";
import iskander from "./Iskander Gallery.webp";
import jurisera from "./Jurisera.webp";
import kaar from "./Kaar.webp";
import kayan from "./Kayan Management Consultancy.webp";
import liftkom from "./Liftkom.webp";
import webRidge from "./Logo-WebRidge.web.webp";
import meib from "./MEIB \u2013.webp";
import medisure from "./Medisure Medical Supplies.webp";
import megaTechnology from "./Mega Technology.webp";
import nikols from "./Nikols Group.webp";
import nileSoft from "./NileSoft.webp";
import nuvola from "./Nuvola Ladies Salon.webp";
import powerAxes from "./Power Axes.webp";
import powerhouse from "./Powerhouse Real Estate.webp";
import qashio from "./Qashio.webp";
import rahal from "./Rahal Al Deyar Tourism.webp";
import rosmetic from "./Rosmetic Medical Center.webp";
import sedco from "./SEDCO Grain.webp";
import smx from "./SMX.webp";
import stada from "./STADA.webp";
import silverlake from "./Silverlake Apartments.webp";
import starbuzz from "./Starbuzz.webp";
import supremeFx from "./SupremeFX.webp";
import teLink from "./TE Link FZE.webp";
import trxAuto from "./TRX Auto Service.webp";
import timepiece from "./Timepiece 360.webp";
import trendLogistics from "./Trend Logistics.webp";
import monarch from "./[x] Monarch Beauty Salon.webp";
import arreat from "./arreat-logo-vertical.webp";
import blueTree from "./blue-tree-clinic.webp";
import contra from "./contra.web.webp";
import iTech from "./iTech Distribution.webp";
import images from "./images.webp";
import logoLight from "./logo_light.webp";
import metra from "./metra.webp";
import orion from "./orion.webp";

// Next's optimizer cannot resolve static paths with brackets or Unicode dashes.
// Serve these lossless WebPs directly using the encoded static media URL.
export function clientLogoProps(src: string | typeof agh) {
  if (typeof src !== 'string' && /[\u005B\u005D\u2013]|%5B|%E2%80%93/i.test(src.src)) {
    return { src: src.src.replaceAll('[', '%5B').replaceAll(']', '%5D'), unoptimized: true };
  }
  return { src };
}

export const newClientLogos = [
  { src: agh, alt: "AGH" },
  { src: ahmTourism, alt: "AHM Tourism" },
  { src: azemco, alt: "AZEMCO Al Zarooni" },
  { src: abuDhabiHotels, alt: "Abu Dhabi National Hotels" },
  { src: agiomix, alt: "Agiomix" },
  { src: alAmoudi, alt: "Al Amoudi Business Group" },
  { src: alThakeel, alt: "Al Thakeel General Trading" },
  { src: alayeli, alt: "Alayeli Real Estate" },
  { src: bpGamma, alt: "BP Gamma Medical Supplies and Equipment" },
  { src: blackark, alt: "Blackark" },
  { src: dntFoods, alt: "DNT Foods" },
  { src: drPartners, alt: "DR Partners" },
  { src: dermaCare, alt: "Derma Care International" },
  { src: futureSolutions, alt: "Future Solutions" },
  { src: giantMigration, alt: "Giant Migration" },
  { src: gulfBeam, alt: "Gulf Beam Cargo" },
  { src: iskander, alt: "Iskander Gallery" },
  { src: jurisera, alt: "Jurisera" },
  { src: kaar, alt: "Kaar" },
  { src: kayan, alt: "Kayan Management Consultancy" },
  { src: liftkom, alt: "Liftkom" },
  { src: webRidge, alt: "WebRidge" },
  { src: meib, alt: "MEIB" },
  { src: medisure, alt: "Medisure Medical Supplies" },
  { src: megaTechnology, alt: "Mega Technology" },
  { src: nikols, alt: "Nikols Group" },
  { src: nileSoft, alt: "NileSoft" },
  { src: nuvola, alt: "Nuvola Ladies Salon" },
  { src: powerAxes, alt: "Power Axes" },
  { src: powerhouse, alt: "Powerhouse Real Estate" },
  { src: qashio, alt: "Qashio" },
  { src: rahal, alt: "Rahal Al Deyar Tourism" },
  { src: rosmetic, alt: "Rosmetic Medical Center" },
  { src: sedco, alt: "SEDCO Grain" },
  { src: smx, alt: "SMX" },
  { src: stada, alt: "STADA" },
  { src: silverlake, alt: "Silverlake Apartments" },
  { src: starbuzz, alt: "Starbuzz" },
  { src: supremeFx, alt: "SupremeFX" },
  { src: teLink, alt: "TE Link FZE" },
  { src: trxAuto, alt: "TRX Auto Service" },
  { src: timepiece, alt: "Timepiece 360" },
  { src: trendLogistics, alt: "Trend Logistics" },
  { src: monarch, alt: "Monarch Beauty Salon" },
  { src: arreat, alt: "Arreat" },
  { src: blueTree, alt: "Blue Tree Clinic" },
  { src: contra, alt: "Contra" },
  { src: iTech, alt: "iTech Distribution" },
  { src: images, alt: "CV Auto" },
  { src: logoLight, alt: "UEB3" },
  { src: metra, alt: "Metra" },
  { src: orion, alt: "Orion" },
];