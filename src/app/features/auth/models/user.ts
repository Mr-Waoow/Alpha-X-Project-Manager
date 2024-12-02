import { PersonalInformation } from "./personal-information";

export class User extends PersonalInformation {
  public showPassword: boolean = false;
  public isPasswordMatch: boolean = true;
  private _password: string = '';
  set password(value: string) {
    this._password = value;
  }
  get password(): string {
    return this._password;
  }
  private _confirmPassword: string = '';
  set confirmPassword(value: string) {
    this._confirmPassword = value;
  }
  get confirmPassword(): string {
    return this._confirmPassword;
  }
}
