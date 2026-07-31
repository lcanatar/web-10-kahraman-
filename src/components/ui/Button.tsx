import { type ComponentProps } from 'react';

type Variant = 'filled' | 'outline';

type ButtonProps = { variant?: Variant } & ComponentProps<'a'>;

const VARIANT_STYLES: Record<Variant, string> = {
  filled:
    'bg-primary-blue text-white shadow-sm hover:bg-primary-blue/90 hover:shadow-lg hover:shadow-primary-blue/30',
  outline:
    'border border-primary-blue text-primary-blue hover:bg-primary-blue hover:text-white hover:shadow-md hover:shadow-primary-blue/20',
};

const BASE =
  'inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 active:duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue';

export function Button({ variant = 'filled', className = '', ...props }: ButtonProps) {
  return <a className={`${BASE} ${VARIANT_STYLES[variant]} ${className}`} {...props} />;
}
