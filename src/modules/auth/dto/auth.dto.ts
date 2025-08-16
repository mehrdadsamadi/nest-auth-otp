import { IsMobilePhone, IsString, Length } from 'class-validator';

export class SendOtpDto {
  @IsMobilePhone('fa-IR', {}, { message: 'شماره موبایل معتبر نمیباشد' })
  mobile: string;
}

export class CheckOtpDto {
  @IsMobilePhone('fa-IR', {}, { message: 'شماره موبایل معتبر نمیباشد' })
  mobile: string;

  @IsString()
  @Length(5, 5, { message: 'کد وارد شده باید ۵ عدد باشد' })
  code: string;
}
