export interface FurnitureItem {
  id: string;
  title: string;
  titleDutch: string;
  titleFrench: string;
  description: string;
  descriptionDutch: string;
  descriptionFrench: string;
  category: string;
  googleDriveId: string;
  thumbnail?: string;
}

import { frenchDescriptions } from "./furniture-data-french";
import { frenchTitles, dutchTitles } from "./furniture-data-french-titles";

// Helper function to convert Google Drive file ID to direct image URL
export function getGoogleDriveImageUrl(fileId: string, thumbnail = false): string {
  if (thumbnail) {
    return `https://drive.google.com/thumbnail?id=${fileId}&sz=w400`;
  }
  return `https://drive.google.com/uc?export=view&id=${fileId}`;
}

// Your furniture collection - 13 exquisite pieces
export const furnitureItems: FurnitureItem[] = [
  {
    id: "1",
    title: "Louis XVI Style Marquetry Tall Case Clock",
    titleDutch: dutchTitles[0],
    titleFrench: frenchTitles[0],
    description: "A Fine 20th C. Louis XVI Style Marquetry Tall Case Clock. Crafted from rich mahogany and varied woods, featuring elaborate floral vase marquetry on the trunk and base. The hood is adorned with inset Sèvres-style porcelain plaques and gilt bronze classical urn finials. The brass dial includes a moon phase mechanism. Handmade, full wood construction.",
    descriptionDutch: "Een fraaie 20e-eeuwse staande klok in Lodewijk XVI-stijl met marqueterie. Vervaardigd uit rijk mahonie en diverse houtsoorten, met op de kast en basis ingelegd werk (marqueterie) van bloemvazen. De kap is versierd met ingelegde porseleinen plaques in Sèvres-stijl en bekroond met verguld bronzen urnen. De messing wijzerplaat is voorzien van een maanfasemechanisme. Handgemaakte, massief houten constructie.",
    descriptionFrench: frenchDescriptions[0],
    category: "Decorative Objects",
    googleDriveId: "19hJHSJQBGcL-xO-xv9jspl7eNMXh2RdH",
  },
  {
    id: "2",
    title: "Louis XVI Style Sectional Corner Library Bookcase",
    titleDutch: dutchTitles[1],
    titleFrench: frenchTitles[1],
    description: "An Expansive 20th C. Louis XVI Style Sectional Corner Library Bookcase. Impressive handmade construction utilizing mahogany and walnut veneers. It features classical urn marquetry panels on the lower doors and upper side cabinets. The unit includes glazed upper doors, open center shelving, and decorative gilt metal trim throughout.",
    descriptionDutch: "Een imposante 20e-eeuwse hoekboekenkast in Lodewijk XVI-stijl. Indrukwekkende handgemaakte constructie met mahonie- en walnootfineer. De kast is voorzien van panelen met marqueterie van klassieke urnen op de onderste deuren en de bovenste zijkasten. Het geheel bevat beglaasde bovendeuren, open schappen in het midden en decoratief verguld metalen beslag rondom.",
    descriptionFrench: frenchDescriptions[1],
    category: "Storage & Display",
    googleDriveId: "1dtj2LMcCoxrnx_cjjNqShqW18Wx5Z-x2",
  },
  {
    id: "3",
    title: "Four-Piece Silver Tea and Coffee Service",
    titleDutch: dutchTitles[2],
    titleFrench: frenchTitles[2],
    description: "A Striking 20th C. Four-Piece Silver Tea and Coffee Service. In the Neoclassical taste with Louis XVI influence. Comprising a teapot, coffee pot, covered sugar, and creamer. The set is characterized by distinctive zoomorphic spouts, hoof feet, and contrasting dark hardwood handles, all resting on a large matching handled tray.",
    descriptionDutch: "Een opvallend 20e-eeuws vierdelig zilver thee- en koffieservies. In neoklassieke smaak met Lodewijk XVI-invloeden. De set bestaat uit een theepot, koffiepot, suikerpot met deksel en een melkkan. Kenmerkend zijn de zoömorfe tuiten, hoefvormige pootjes en contrasterende hardhouten handgrepen. Het geheel rust op een groot bijpassend dienblad met handgrepen.",
    descriptionFrench: frenchDescriptions[2],
    category: "Decorative Objects",
    googleDriveId: "1Dfng7cMCw3ML98s0a86D0Qhs2jfvPzpf",
  },
  {
    id: "4",
    title: "Louis XV Style Five-Piece Bedroom Suite",
    titleDutch: dutchTitles[3],
    titleFrench: frenchTitles[3],
    description: "A Comprehensive 20th C. Louis XV Style Five-Piece Bedroom Suite. Finished in a painted cream lacquer with scrolling carved gilt floral accents. The set includes a large upholstered bed frame, a tall semainier chest, a low commode, and a pair of matching nightstands, all raised on elegant cabriole legs.",
    descriptionDutch: "Een uitgebreid 20e-eeuws vijfdelig slaapkamerameublement in Lodewijk XV-stijl. Afgewerkt in een crèmekleurige lak met sierlijke, vergulde gesneden bloemaccenten. De set omvat een groot gestoffeerd ledikant, een hoge ladekast (semainier), een lage commode en een paar bijpassende nachtkastjes, allen rustend op elegante gebogen cabriole-poten.",
    descriptionFrench: frenchDescriptions[3],
    category: "Bedroom",
    googleDriveId: "1nkac8lNa35xqVmQHMRYAk-tdXLuQXh2t",
  },
  {
    id: "5",
    title: "Louis XV Style Two-Tier Occasional Table",
    titleDutch: dutchTitles[4],
    titleFrench: frenchTitles[4],
    description: "An Elegant 20th C. Louis XV Style Two-Tier Occasional Table. Features intricate geometric parquetry inlay across the two drawers and lower shelf. The table is adorned with elaborate gilt bronze corner mounts (espagnolettes) leading into slender cabriole legs ending in sabots, surmounted by a pierced brass gallery top.",
    descriptionDutch: "Een elegante 20e-eeuwse bijzettafel met twee niveaus in Lodewijk XV-stijl. Voorzien van verfijnd geometrisch inlegwerk (parketwerk) op de twee laden en het onderste blad. De tafel is verfraaid met rijk verguld bronzen hoekbeslag (espagnolettes) die overgaan in slanke gebogen poten eindigend in sabots (bronzen voetjes), bekroond met een opengewerkte koperen galerij.",
    descriptionFrench: frenchDescriptions[4],
    category: "Accent Furniture",
    googleDriveId: "1TdTJSzHklEpnPzI--M6nC19moETIu1R1",
  },
  {
    id: "6",
    title: "Transitional Style Oval Side Table",
    titleDutch: dutchTitles[5],
    titleFrench: frenchTitles[5],
    description: "A Fine 20th C. Transitional Style (Louis XV/XVI) Oval Side Table. This oval table features patterned wood marquetry, a single frieze drawer with ornate ormolu banding, and two lower shelves. It is supported by slender, slightly curved legs ending in gilt bronze sabots, blending the curves of Louis XV with the structure of Louis XVI.",
    descriptionDutch: "Een fraaie 20e-eeuwse ovale bijzettafel in Transition-stijl (Lodewijk XV/XVI). Deze tafel heeft patronen van houtmarqueterie, een enkele lade in de fries met sierlijke ormolu banden en twee tussenbladen. Ondersteund door slanke, licht gebogen poten eindigend in verguld bronzen sabots; een stijl die de rondingen van Lodewijk XV combineert met de structuur van Lodewijk XVI.",
    descriptionFrench: frenchDescriptions[5],
    category: "Accent Furniture",
    googleDriveId: "1okNHgJ7ha-o1u26Lr4W6sQ7iKimKlaXA",
  },
  {
    id: "7",
    title: "Louis XV Style Bombe Commode",
    titleDutch: dutchTitles[6],
    titleFrench: frenchTitles[6],
    description: "A Substantial 20th C. Louis XV Style Bombe Commode. The voluptuous curved case is decorated with elaborate floral basket marquetry using varied fine woods. It is accented by large, scrolling Rococo gilt bronze pulls and corner mounts, and topped with a shaped marble slab. Handmade, fine work.",
    descriptionDutch: "Een forse 20e-eeuwse gebombeerde commode in Lodewijk XV-stijl. De voluptueus gebogen kast is versierd met uitgebreide marqueterie van bloemenmanden, uitgevoerd in diverse fijne houtsoorten. Geaccentueerd door grote, krullende Rococo verguld bronzen grepen en hoekbeslag, en afgedekt met een gevormd marmeren blad. Handgemaakt fijn werk.",
    descriptionFrench: frenchDescriptions[6],
    category: "Storage & Display",
    googleDriveId: "15C9ghpPzxDvr0sxuY-60iBBXMmU5bbrW",
  },
  {
    id: "8",
    title: "Louis XVI Style Breakfront Credenza",
    titleDutch: dutchTitles[7],
    titleFrench: frenchTitles[7],
    description: "An Opulent 20th C. Louis XVI Style Breakfront Credenza. Richly decorated with a central floral marquetry panel contrasting with side panels featuring fleur-de-lis parquetry. Further embellished with inset porcelain plaques along the frieze, heavy gilt bronze mounts and lion-paw feet, and a polished marble top.",
    descriptionDutch: "Een opulent 20e-eeuws dressoir in Lodewijk XVI-stijl. Rijkelijk versierd met een centraal marqueterie paneel met bloemmotieven, contrasterend met zijpanelen voorzien van parketwerk met fleur-de-lis motief. Verder verfraaid met ingelegde porseleinen plaques langs de fries, zwaar verguld bronzen beslag, leeuwenklauwpootjes en een gepolijst marmeren blad.",
    descriptionFrench: frenchDescriptions[7],
    category: "Storage & Display",
    googleDriveId: "1wg_rVv5_5cIkmWEju2p7aeIs8ZNVIfAo",
  },
  {
    id: "9",
    title: "Louis XVI Style Painted Five-Door Armoire",
    titleDutch: dutchTitles[8],
    titleFrench: frenchTitles[8],
    description: "An Impressive 20th C. Louis XVI Style Painted Five-Door Armoire. A massive handmade full wood wardrobe finished in a neutral cream tone. It features symmetrical, highly detailed carved neoclassical medallions with floral swags and urn motifs on each of the five panel doors.",
    descriptionDutch: "Een indrukwekkende 20e-eeuwse beschilderde vijfdeurs kast in Lodewijk XVI-stijl. Een massieve, handgemaakte houten garderobekast, afgewerkt in een neutrale crèmetint. Elke van de vijf paneeldeuren is voorzien van symmetrische, zeer gedetailleerd gesneden neoklassieke medaillons met bloemenslingers en urnmotieven.",
    descriptionFrench: frenchDescriptions[8],
    category: "Storage & Display",
    googleDriveId: "1rsC7bCUaKsrmE9DuS88liRK1czvVRn6u",
  },
  {
    id: "10",
    title: "Louis XV Style Dining Table and Chair Set",
    titleDutch: dutchTitles[9],
    titleFrench: frenchTitles[9],
    description: "A 20th C. Louis XV Style Dining Table and Chair Set. Crafted in warm walnut tones. Includes an oval extending dining table with a highly figured burl wood veneer top set upon an elaborately carved pedestal base. Accompanied by six carved cane-back chairs with upholstered seats and graceful cabriole legs.",
    descriptionDutch: "Een 20e-eeuwse eettafel met stoelen in Lodewijk XV-stijl. Uitgevoerd in warme walnoottinten. De set omvat een ovale, uitschuifbare eettafel met een blad van fraai getekend wortelnotenfineer op een rijk gesneden centrale voet. Vergezeld van zes stoelen met gesneden details, een rotan rugleuning, gestoffeerde zittingen en sierlijke gebogen poten.",
    descriptionFrench: frenchDescriptions[9],
    category: "Dining",
    googleDriveId: "1ZUr8GkHR8jVC_lr39VFut-qqvQsMWZ7v",
  },
  {
    id: "11",
    title: "Louis XVI Style Breakfront Credenza",
    titleDutch: dutchTitles[10],
    titleFrench: frenchTitles[10],
    description: "An Opulent 20th C. Louis XVI Style Breakfront Credenza. A rich breakfront side cabinet with a marble top and a frieze of inset porcelain plaques. The central door displays a marquetry floral arrangement, flanked by side panels with geometric fleur-de-lis parquetry and gilt bronze mounts.",
    descriptionDutch: "Een opulent 20e-eeuws dressoir in Lodewijk XVI-stijl. Een rijk wandmeubel met gebroken front, marmeren blad en een fries met porseleinen plaques. De centrale deur toont een ingelegd bloemstuk, geflankeerd door zijpanelen met fleur-de-lis parketwerk en verguld bronzen beslag.",
    descriptionFrench: frenchDescriptions[10],
    category: "Storage & Display",
    googleDriveId: "1EujlMKYhg4PnB-p6D1t-s6BvassLRlHM",
  },
  {
    id: "12",
    title: "Louis XVI Style Meuble d'Appui",
    titleDutch: dutchTitles[11],
    titleFrench: frenchTitles[11],
    description: "A Highly Decorative 20th C. Louis XVI Style Meuble d'Appui. Surmounted by a shaped marble top above a frieze set with Sèvres-style porcelain plaques. The facade features a large central gilt bronze medallion depicting a classical scene, flanked by dark panels with contrasting floral marquetry and elaborate figural corner mounts.",
    descriptionDutch: "Een zeer decoratief 20e-eeuws meubel (meuble d'appui) in Lodewijk XVI-stijl. Bekroond met een marmeren blad boven een fries ingelegd met porseleinen plaques in Sèvres-stijl. De voorzijde toont een groot verguld bronzen medaillon met een klassiek tafereel, geflankeerd door donkere panelen met bloemmarqueterie en figuraal hoekbeslag.",
    descriptionFrench: frenchDescriptions[11],
    category: "Storage & Display",
    googleDriveId: "1FVhS4lRmsYNjjm0HIVt8amFEDEccNRG-",
  },
  {
    id: "13",
    title: "Louis XV Style Walnut Vitrine",
    titleDutch: dutchTitles[12],
    titleFrench: frenchTitles[12],
    description: "A Fine 20th C. Louis XV Style Walnut Vitrine. This elegant display cabinet features a shaped cornice with a carved rocaille crest. The bombe-form case has curved glass sides and a central door opening to a shelved interior. The lower section includes a storage drawer adorned with floral marquetry, raised on short cabriole legs.",
    descriptionDutch: "Een fraaie 20e-eeuwse vitrinekast in Lodewijk XV-stijl. Deze elegante kast is uitgevoerd in notenhout met een gesneden rocaille-kuif. De gebombeerde kast heeft gebogen glazen zijkanten en een centrale deur. Het onderste gedeelte bevat een lade versierd met bloemmarqueterie, rustend op korte cabriole-poten.",
    descriptionFrench: frenchDescriptions[12],
    category: "Storage & Display",
    googleDriveId: "1YwIRQ9Yd6osuKbqU9suW3HhpHaTJBomy",
  },
];

// Get unique categories
export function getCategories(): string[] {
  const categories = furnitureItems.map(item => item.category);
  return Array.from(new Set(categories)).sort();
}

// Filter items by category
export function filterByCategory(category: string | null): FurnitureItem[] {
  if (!category || category === "All") {
    return furnitureItems;
  }
  return furnitureItems.filter(item => item.category === category);
}
