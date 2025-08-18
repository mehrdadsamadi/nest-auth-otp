import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

export function ConfirmPassword(
  property: string,
  validationOption?: ValidationOptions,
) {
  return (object: any, propertyName: string) => {
    registerDecorator({
      target: object.constructor,
      propertyName,
      options: validationOption,
      constraints: [property],
      validator: ConfirmPasswordConstraint,
    });
  };
}

@ValidatorConstraint({ name: 'ConfirmPassword', async: false })
export class ConfirmPasswordConstraint implements ValidatorConstraintInterface {
  validate(value: any, args: ValidationArguments) {
    const { object, constraints } = args;

    const [property] = constraints;

    const relatedValue = object[property];

    return value === relatedValue;
  }
  defaultMessage() {
    return 'کلمه عبور و تکرار آن باهم مطابقت ندارد.';
  }
}
