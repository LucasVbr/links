import type { Component } from "svelte";
import type { SVGAttributes } from "svelte/elements";
import Github from "~icons/lucide/github";
import Linkedin from "~icons/lucide/linkedin";
import Mail from "~icons/lucide/mail";

/** Icons a link can use, bundled at build time. Add an import here to offer a new one. */
export const icons: Record<
  string,
  Component<SVGAttributes<SVGSVGElement>> | undefined
> = {
  "lucide:github": Github,
  "lucide:linkedin": Linkedin,
  "lucide:mail": Mail,
};
