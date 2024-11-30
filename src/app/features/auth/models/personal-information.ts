export class PersonalInformation {
  public firstName: string = '';
  public lastName: string = '';
  public email: string = '';
  public sendCatalog: boolean = false;
  public phone: string = '';
  public addressType: string = 'home';
  public streetAddress?: string;
  public streetAddressLine2?: string;
  public country: string = '';
  public city?: string;
  public state?: string;
  public postalCode?: string;
}
