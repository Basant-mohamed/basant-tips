import AnimatedLogo from "./AnimatedLogo";

/**
 * Intro shown when someone opens the site: the logo and the slogan on the orange gradient,
 * then the screen fades away. It is pure CSS, so the page is never stuck behind it, and the
 * small script below skips it for the rest of the visit once it has played.
 */
export default function SiteIntro({ slogan }: { slogan: string }) {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html:
            "try{if(sessionStorage.getItem('intro-seen'))document.documentElement.classList.add('intro-seen');else sessionStorage.setItem('intro-seen','1')}catch(e){}",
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
