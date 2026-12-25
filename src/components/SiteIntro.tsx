import AnimatedLogo from "./AnimatedLogo";

/**
 * Intro shown when someone opens the site: the logo and the slogan on the orange gradient,
 * then the screen fades away. It is pure CSS, so the page is never stuck behind it. The small
 * script below skips it on other pages (people arriving at a tip came to read) and for the rest of the visit.
 */
export default function SiteIntro({ slogan }: { slogan: string }) {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html:
            "try{var home=/^\\/(ar|en)?\\/?$/.test(location.pathname);if(!home||sessionStorage.getItem('intro-seen'))document.documentElement.classList.add('intro-seen');sessionStorage.setItem('intro-seen','1')}catch(e){}",
        }}
      />
      <div aria-hidden="true" className="site-intro nav-gradient">
        <AnimatedLogo className="site-intro-logo" />
        <p className="site-intro-slogan font-script" dir="ltr">
          {slogan}
        </p>
      </div>
    </>
  );
}
