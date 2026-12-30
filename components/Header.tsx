import Link from 'next/link';
export default function Header() {
  return <header className="site-header"><Link className="brand" href="/" aria-label="Tagoum Aviation home"><span className="brand-mark">T</span><span>TAGOUM<span className="gold"> AVIATION</span><small>SOUTH AFRICA · AIRCRAFT PARTNERS</small></span></Link><nav><Link href="/aircraft">Aircraft</Link><a href="/#about">About</a><a href="/#services">Services</a><a href="/#contact">Contact</a></nav><Link className="header-cta" href="/#contact">MAKE AN ENQUIRY <span>↗</span></Link></header>;
}
