// Static imports for all 55 numbered chapter JSONs under @data/
// This guarantees bundling in the client and avoids dynamic fs access
import chapter_01_TLV from '@data/chapter_01_TLV.json';
import chapter_02_אביבים from '@data/chapter_02_אביבים.json';
import chapter_03_אגמים from '@data/chapter_03_אגמים.json';
import chapter_04_אדירים from '@data/chapter_04_אדירים.json';
import chapter_05_איירפורט_סיטי from '@data/chapter_05_איירפורט_סיטי.json';
import chapter_06_אלפא from '@data/chapter_06_אלפא.json';
import chapter_07_אפק from '@data/chapter_07_אפק.json';
import chapter_08_בירת_הנגב from '@data/chapter_08_בירת_הנגב.json';
import chapter_09_בקעת_אונו_בהקמה from '@data/chapter_09_בקעת_אונו_בהקמה.json';
import chapter_10_גל_עסקים from '@data/chapter_10_גל_עסקים.json';
import chapter_11_דיימונד_ס from '@data/chapter_11_דיימונד_ס.json';
import chapter_12_הבירה from '@data/chapter_12_הבירה.json';
import chapter_13_הברון_ביזנס from '@data/chapter_13_הברון_ביזנס.json';
import chapter_14_הון_השרון from '@data/chapter_14_הון_השרון.json';
import chapter_15_הכוכבים from '@data/chapter_15_הכוכבים.json';
import chapter_16_המכבים from '@data/chapter_16_המכבים.json';
import chapter_17_הראשונים from '@data/chapter_17_הראשונים.json';
import chapter_18_הרצליה_פיתוח from '@data/chapter_18_הרצליה_פיתוח.json';
import chapter_19_השלום from '@data/chapter_19_השלום.json';
import chapter_20_השרון_הצפוני from '@data/chapter_20_השרון_הצפוני.json';
import chapter_21_זהב from '@data/chapter_21_זהב.json';
import chapter_22_טבעון from '@data/chapter_22_טבעון.json';
import chapter_23_טופ___דן from '@data/chapter_23_טופ_-_דן.json';
import chapter_24_יוניקורן from '@data/chapter_24_יוניקורן.json';
import chapter_25_יורו from '@data/chapter_25_יורו.json';
import chapter_26_ירושלים from '@data/chapter_26_ירושלים.json';
import chapter_27_כוכב_הצפון_אונליין from '@data/chapter_27_כוכב_הצפון_אונליין.json';
import chapter_28_כרמליה from '@data/chapter_28_כרמליה.json';
import chapter_29_לב_תל_אביב from '@data/chapter_29_לב_תל_אביב.json';
import chapter_30_להב from '@data/chapter_30_להב.json';
import chapter_31_מומנטום from '@data/chapter_31_מומנטום.json';
import chapter_32_מטרופולין from '@data/chapter_32_מטרופולין.json';
import chapter_33_מעוף from '@data/chapter_33_מעוף.json';
import chapter_34_מרום_חיפה from '@data/chapter_34_מרום_חיפה.json';
import chapter_35_סביון from '@data/chapter_35_סביון.json';
import chapter_36_סינרגיה__Synergy from '@data/chapter_36_סינרגיה__Synergy.json';
import chapter_37_עוצמה from '@data/chapter_37_עוצמה.json';
import chapter_38_עושים_עסקים from '@data/chapter_38_עושים_עסקים.json';
import chapter_39_עסקים_בגליל from '@data/chapter_39_עסקים_בגליל.json';
import chapter_40_עסקים_בעמק from '@data/chapter_40_עסקים_בעמק.json';
import chapter_41_עסקים_בתנופה from '@data/chapter_41_עסקים_בתנופה.json';
import chapter_42_עתידים from '@data/chapter_42_עתידים.json';
import chapter_43_פארק_המדע from '@data/chapter_43_פארק_המדע.json';
import chapter_44_פולג_עסקים from '@data/chapter_44_פולג_עסקים.json';
import chapter_45_פלטינום from '@data/chapter_45_פלטינום.json';
import chapter_46_פסגות_כרמל from '@data/chapter_46_פסגות_כרמל.json';
import chapter_47_פרימיום from '@data/chapter_47_פרימיום.json';
import chapter_48_צמרות from '@data/chapter_48_צמרות.json';
import chapter_49_צפון_עסקים from '@data/chapter_49_צפון_עסקים.json';
import chapter_50_ראש_פינה from '@data/chapter_50_ראש_פינה.json';
import chapter_51_רוטשילד_ס from '@data/chapter_51_רוטשילד_ס.json';
import chapter_52_רום_השרון from '@data/chapter_52_רום_השרון.json';
import chapter_53_רעננים_בעסקים from '@data/chapter_53_רעננים_בעסקים.json';
import chapter_54_שחקים from '@data/chapter_54_שחקים.json';
import chapter_55_תלפיות from '@data/chapter_55_תלפיות.json';

export const RAW_CHAPTERS = [
  chapter_01_TLV,
  chapter_02_אביבים,
  chapter_03_אגמים,
  chapter_04_אדירים,
  chapter_05_איירפורט_סיטי,
  chapter_06_אלפא,
  chapter_07_אפק,
  chapter_08_בירת_הנגב,
  chapter_09_בקעת_אונו_בהקמה,
  chapter_10_גל_עסקים,
  chapter_11_דיימונד_ס,
  chapter_12_הבירה,
  chapter_13_הברון_ביזנס,
  chapter_14_הון_השרון,
  chapter_15_הכוכבים,
  chapter_16_המכבים,
  chapter_17_הראשונים,
  chapter_18_הרצליה_פיתוח,
  chapter_19_השלום,
  chapter_20_השרון_הצפוני,
  chapter_21_זהב,
  chapter_22_טבעון,
  chapter_23_טופ___דן,
  chapter_24_יוניקורן,
  chapter_25_יורו,
  chapter_26_ירושלים,
  chapter_27_כוכב_הצפון_אונליין,
  chapter_28_כרמליה,
  chapter_29_לב_תל_אביב,
  chapter_30_להב,
  chapter_31_מומנטום,
  chapter_32_מטרופולין,
  chapter_33_מעוף,
  chapter_34_מרום_חיפה,
  chapter_35_סביון,
  chapter_36_סינרגיה__Synergy,
  chapter_37_עוצמה,
  chapter_38_עושים_עסקים,
  chapter_39_עסקים_בגליל,
  chapter_40_עסקים_בעמק,
  chapter_41_עסקים_בתנופה,
  chapter_42_עתידים,
  chapter_43_פארק_המדע,
  chapter_44_פולג_עסקים,
  chapter_45_פלטינום,
  chapter_46_פסגות_כרמל,
  chapter_47_פרימיום,
  chapter_48_צמרות,
  chapter_49_צפון_עסקים,
  chapter_50_ראש_פינה,
  chapter_51_רוטשילד_ס,
  chapter_52_רום_השרון,
  chapter_53_רעננים_בעסקים,
  chapter_54_שחקים,
  chapter_55_תלפיות
];

export const DATA_JSON_FILES = [
  "chapter_01_TLV.json",
  "chapter_02_אביבים.json",
  "chapter_03_אגמים.json",
  "chapter_04_אדירים.json",
  "chapter_05_איירפורט_סיטי.json",
  "chapter_06_אלפא.json",
  "chapter_07_אפק.json",
  "chapter_08_בירת_הנגב.json",
  "chapter_09_בקעת_אונו_בהקמה.json",
  "chapter_10_גל_עסקים.json",
  "chapter_11_דיימונד_ס.json",
  "chapter_12_הבירה.json",
  "chapter_13_הברון_ביזנס.json",
  "chapter_14_הון_השרון.json",
  "chapter_15_הכוכבים.json",
  "chapter_16_המכבים.json",
  "chapter_17_הראשונים.json",
  "chapter_18_הרצליה_פיתוח.json",
  "chapter_19_השלום.json",
  "chapter_20_השרון_הצפוני.json",
  "chapter_21_זהב.json",
  "chapter_22_טבעון.json",
  "chapter_23_טופ_-_דן.json",
  "chapter_24_יוניקורן.json",
  "chapter_25_יורו.json",
  "chapter_26_ירושלים.json",
  "chapter_27_כוכב_הצפון_אונליין.json",
  "chapter_28_כרמליה.json",
  "chapter_29_לב_תל_אביב.json",
  "chapter_30_להב.json",
  "chapter_31_מומנטום.json",
  "chapter_32_מטרופולין.json",
  "chapter_33_מעוף.json",
  "chapter_34_מרום_חיפה.json",
  "chapter_35_סביון.json",
  "chapter_36_סינרגיה__Synergy.json",
  "chapter_37_עוצמה.json",
  "chapter_38_עושים_עסקים.json",
  "chapter_39_עסקים_בגליל.json",
  "chapter_40_עסקים_בעמק.json",
  "chapter_41_עסקים_בתנופה.json",
  "chapter_42_עתידים.json",
  "chapter_43_פארק_המדע.json",
  "chapter_44_פולג_עסקים.json",
  "chapter_45_פלטינום.json",
  "chapter_46_פסגות_כרמל.json",
  "chapter_47_פרימיום.json",
  "chapter_48_צמרות.json",
  "chapter_49_צפון_עסקים.json",
  "chapter_50_ראש_פינה.json",
  "chapter_51_רוטשילד_ס.json",
  "chapter_52_רום_השרון.json",
  "chapter_53_רעננים_בעסקים.json",
  "chapter_54_שחקים.json",
  "chapter_55_תלפיות.json"
];

export default DATA_JSON_FILES;


