import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, ScrambleTextPlugin)

export const MOTION_ALLOWED_QUERY = "(prefers-reduced-motion: no-preference)"

export const DESKTOP_MOTION_QUERY = `${MOTION_ALLOWED_QUERY} and (min-width: 64rem)`

export const SCRAMBLE_CHARSET = "01<>/\\|[]{}#$%&*+=-_ABCDEFGHJKLMNPQRSTUVWXYZ"

export { gsap, ScrollTrigger, SplitText, useGSAP }
