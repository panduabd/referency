import { Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import whiteLogo from '../../image/LOGO_3_FULL_WHITE.png';

interface DiscoverFooterProps {
  onBrowse?: (sort: 'popular' | 'latest') => void;
}

export const DiscoverFooter = ({ onBrowse }: DiscoverFooterProps) => {
  const navigate = useNavigate();
  const addToast = useAppStore((state) => state.addToast);
  const linkClass = 'rounded-[8px] px-2 py-1.5 text-left text-xs text-white/90 transition-colors duration-200 hover:bg-white/[0.02] sm:text-sm';

  const handleBrowse = (sort: 'popular' | 'latest') => {
    if (onBrowse) {
      onBrowse(sort);
    } else {
      navigate(`/?sort=${sort}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer aria-label="Referency footer" className="discover-footer text-white">
      <div className="site-container pb-9 pt-48 sm:pb-12 sm:pt-56">
        <div className="flex flex-col justify-between gap-12 md:flex-row md:gap-20">
          <Link to="/" aria-label="Referency home" className="mt-1 w-fit shrink-0 rounded-[8px]">
            <img src={whiteLogo} alt="Referency" width={1845} height={323} className="h-auto w-40 sm:w-48" />
          </Link>
          <nav aria-label="Footer navigation" className="grid w-full grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 sm:gap-x-8 md:max-w-[660px] lg:gap-x-12">
            <div className="flex flex-col items-start gap-1">
              <h2 className="mb-3 px-2 text-sm">Explore</h2>
              <button onClick={() => handleBrowse('popular')} className={linkClass}>For You</button>
              <button onClick={() => handleBrowse('popular')} className={linkClass}>Popular</button>
              <button onClick={() => handleBrowse('latest')} className={linkClass}>Latest</button>
              <Link to="/tools" className={linkClass}>Tools</Link>
            </div>
            {[
              { title: 'Legal', items: ['Terms & Services', 'Privacy Policy', 'Cookie Policy'] },
              { title: 'Help', items: ['Contact Us', 'Collaboration', 'Business Request'] },
            ].map(({ title, items }) => (
              <div key={title} className="flex flex-col items-start gap-1">
                <h2 className="mb-3 px-2 text-sm">{title}</h2>
                {items.map((item) => (
                  <button key={item} type="button" onClick={() => addToast({
                    title: item,
                    description: 'This page is coming soon.',
                    type: 'info',
                  })} className={linkClass}>{item}</button>
                ))}
              </div>
            ))}
          </nav>
        </div>
        <p className="mt-20 text-[11px] leading-6 text-white/75 sm:mt-24 sm:text-xs">
          Copyright © {new Date().getFullYear()} Referency.<br />All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export const Footer = DiscoverFooter;
