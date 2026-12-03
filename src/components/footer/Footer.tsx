import { DitheredLandscape } from "@/components/dithered-landscape/dithered-landscape";
import { siteConfig } from "@/config/site";

// Dissolve the top of the scene into the page background, so the landscape
// reads as part of the content above it (works on any theme background).
const TOP_FADE = "linear-gradient(to bottom, transparent, #000 18%)";

function Footer() {
  return (
    <footer className="relative isolate mt-24 w-full overflow-hidden">
      <div aria-hidden="true" style={{ maskImage: TOP_FADE, WebkitMaskImage: TOP_FADE }}>
        <DitheredLandscape className="block h-52 w-full sm:h-64" />
      </div>

      {/* Credit sits over the dark base of the mountains. */}
      <div className="absolute inset-x-0 bottom-0 flex justify-center p-6">
        <p className="text-xs font-medium tracking-wide text-white/80">© {siteConfig.name}</p>
      </div>
    </footer>
  );
}

export default Footer;
