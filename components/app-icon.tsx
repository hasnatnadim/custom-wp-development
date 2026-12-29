import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {
  faArrowRight,faArrowUpRightFromSquare,faBars,faBuilding,faBuildingColumns,faMagnifyingGlassChart,
  faChartLine,faCheck,faChevronDown,faCircleCheck,faClipboardCheck,faCode,
  faCreditCard,faFileLines,faGlobe,faHandshake,faHeadset,faHouse,faLaptop,
  faListCheck,faLock,faMagnifyingGlass,faMobileScreenButton,faNetworkWired,
  faPlug,faScaleBalanced,faServer,faShieldHalved,faSitemap,faUsers,faWallet,
  faXmark
} from "@fortawesome/free-solid-svg-icons";
import type {IconDefinition} from "@fortawesome/fontawesome-svg-core";

export const appIcons={
  arrowRight:faArrowRight,
  external:faArrowUpRightFromSquare,
  menu:faBars,
  close:faXmark,
  chevronDown:faChevronDown,
  home:faHouse,
  about:faBuilding,
  services:faChartLine,
  solutions:faSitemap,
  formation:faScaleBalanced,
  insights:faMagnifyingGlass,
  magnifyingGlass:faMagnifyingGlassChart,
  faq:faCircleCheck,
  contact:faHeadset,
  platform:faChartLine,
  whiteLabel:faHandshake,
  crm:faUsers,
  liquidity:faNetworkWired,
  website:faLaptop,
  turnkey:faSitemap,
  operations:faClipboardCheck,
  payments:faCreditCard,
  risk:faShieldHalved,
  partners:faUsers,
  jurisdiction:faGlobe,
  incorporation:faBuilding,
  licensing:faFileLines,
  banking:faBuildingColumns,
  compliance:faScaleBalanced,
  server:faServer,
  mobile:faMobileScreenButton,
  lock:faLock,
  connection:faPlug,
  code:faCode,
  wallet:faWallet,
  check:faCheck,
  checklist:faListCheck
} satisfies Record<string,IconDefinition>;

export type AppIconName=keyof typeof appIcons;

export function AppIcon({name,className=""}:{name:AppIconName;className?:string}){
  return <FontAwesomeIcon icon={appIcons[name]} className={className} aria-hidden="true" focusable="false"/>;
}

const offeringIcons:Record<string,AppIconName>={
  "trading-platform-setup":"platform",
  "white-label-grey-label":"whiteLabel",
  "forex-crm-client-portal":"crm",
  "liquidity-bridge-integration":"liquidity",
  "broker-websites-mobile-apps":"website",
  "turnkey-brokerage-launch":"turnkey",
  "brokerage-back-office":"operations",
  "payments-kyc-onboarding":"payments",
  "risk-dealing-technology":"risk",
  "ib-affiliate-copy-trading":"partners",
  "jurisdiction-structure-planning":"jurisdiction",
  "company-incorporation":"incorporation",
  "licensing-regulatory-support":"licensing",
  "banking-psp-readiness":"banking",
  "corporate-compliance-documents":"compliance"
};

export function getOfferingIcon(slug:string):AppIconName{
  return offeringIcons[slug]??"services";
}
