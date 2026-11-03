import logo from '../../image/LOGO_1_WHITE_BG.png';

export const BrandLogo = ({ className = '', colored = false }: { className?: string; colored?: boolean }) => (
  <img src={logo} alt="Referency" width={1845} height={323} className={`${colored ? '' : 'brand-logo'} ${className}`} />
);
