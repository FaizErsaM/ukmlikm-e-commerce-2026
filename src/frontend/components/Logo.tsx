import officialLogo from '../../assets/logo_ukm.png';

export function Logo({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <img
      src={officialLogo}
      alt="Logo resmi UKM LIKM"
      className={`${className} object-contain logo-float`}
    />
  );
}

export default Logo;
