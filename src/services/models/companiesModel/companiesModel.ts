export type BusinessItem = {
  id: string;
  businessName: string;
  creationTime: string; // or Date if you convert it
  landingPage: string;
  launchPage: string;
  isonboardingcomplete: boolean;
};

export type CompaniesModel = {
  count: number;
  list: BusinessItem[];
};
