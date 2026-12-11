"use client";

import { ArrowUp } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function BackToTop() {
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <TooltipProvider delay={150}>
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              variant="darkGhost"
              size="iconPill"
              aria-label="Back to top"
              onClick={() =>
                document.querySelector("#top")?.scrollIntoView({
                  behavior: shouldReduceMotion ? "auto" : "smooth",
                  block: "start",
                })
              }
            />
          }
        >
          <ArrowUp aria-hidden="true" />
        </TooltipTrigger>
        <TooltipContent side="top">Back to top</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
