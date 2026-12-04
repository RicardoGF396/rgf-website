import Image from "next/image";
import type { Ref } from "react";

import { Container } from "@/components/ui/container";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

import { BANNER_BOX, BANNER_SIZES, PAGE_TOP } from "../lib/layout";
import { BackMark } from "./back-link";

// The first few rems of the next project's page, at the very end of this one:
// the top of its banner, cut off by the end of the page. It makes the next
// project something that is already there, further down, rather than another
// page to load. When that project opens, its page slides in exactly over this
// and the two carry on up together (globals.css), which reads as scrolling on.
//
// So this has to match the top of project-detail.tsx: same spacing, same
// banner, same back button. It is a picture of that page, not a second copy of
// it: nothing in here is named for a view transition or can be focused.
export function NextPeek({ project, ref }: { project: Project; ref?: Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} aria-hidden="true" className={cn("h-28 overflow-hidden sm:h-36", PAGE_TOP)}>
      <Container>
        <div className={cn("overflow-hidden bg-zinc-100", BANNER_BOX)}>
          <Image
            src={project.cover.src}
            alt=""
            fill
            sizes={BANNER_SIZES}
            className="object-cover"
          />
          <BackMark className="absolute top-3 left-3 xl:hidden" />
        </div>
      </Container>
    </div>
  );
}
