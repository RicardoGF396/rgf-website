import { DitheredLandscape } from "@/components/dithered-landscape/dithered-landscape";
import { siteConfig } from "@/config/site";

function Footer() {
  return (
    <footer className="relative isolate mt-24 w-full overflow-hidden">
      <DitheredLandscape dissolveTop className="block h-52 w-full sm:h-64" />

      {/* Credit sits over the dark base of the mountains. */}
      <div className="absolute inset-x-0 bottom-0 flex justify-center p-6">
        <p className="text-xs font-medium tracking-wide text-white/80">© {siteConfig.name}</p>
      </div>
    </footer>
  );
}

export default Footer;
