import { IsEmail, IsMobilePhone, IsString, Length } from 'class-validator';
import { ConfirmPassword } from '../../../common/decorators/password.decorator';

export class SignupDto {
  @IsString()
  first_name: string;

  @IsString()
  last_name: string;

  @IsMobilePhone('fa-IR', {}, { message: 'شماره موبایل معتبر نمیباشد.' })
  mobile: string;

  @IsString()
  @IsEmail(
    {
      host_whitelist: ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com'],
    },
    { message: 'ایمیل معتبر نمیباشد.' },
  )
  email: string;

  @IsString()
  @Length(6, 20, {
    message: 'کلمه عبور نباید کمتر از ۶ و بیشتر از ۲۰ کاراکتر باشد.',
  })
  password: string;

  @IsString()
  @Length(6, 20, {
    message: 'تکرار کلمه عبور نباید کمتر از ۶ و بیشتر از ۲۰ کاراکتر باشد.',
  })
  @ConfirmPassword('password')
  confirm_password: string;
}

export class LoginDto {
  @IsString()
  @IsEmail({
    host_whitelist: ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com'],
  })
  email: string;

  @IsString()
  @Length(6, 20, {
    message: 'کلمه عبور نباید کمتر از ۶ و بیشتر از ۲۰ کاراکتر باشد.',
  })
  password: string;
}
