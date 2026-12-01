import { motion } from "motion/react";
import { MONO_FONT, AMBER, PURPLE, GREEN } from "@/constants/theme";

interface SupportAnimProps {
   color: string;
}

const LOOP = 5;

const CHECKS = [
   { text: "  OS: OK", delay: 0.4, color: GREEN },
   { text: "  LAN/VPN: UP", delay: 1.4, color: PURPLE },
   { text: "  RCA: FIXED", delay: 2.4, color: AMBER },
];

const SupportAnim = ({ color }: SupportAnimProps) => (
   <div
      style={{
         width: 80,
         height: 80,
         borderRadius: 6,
         border: `1px solid ${color}25`,
         background: `${color}06`,
         overflow: "hidden",
         display: "flex",
         flexDirection: "column",
      }}
   >
      {/* Diagnostic header */}
      <div
         style={{
            height: 12,
            background: `${color}10`,
            borderBottom: `1px solid ${color}18`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 5px",
         }}
      >
         <span
            style={{
               fontSize: 5,
               fontFamily: MONO_FONT,
               fontWeight: 700,
               color,
            }}
         >
            sys-diag
         </span>
         <motion.span
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{
               width: 4,
               height: 4,
               borderRadius: "50%",
               background: GREEN,
            }}
         />
      </div>

      {/* Diagnostic checks */}
      <div
         style={{
            flex: 1,
            padding: "5px 5px",
            display: "flex",
            flexDirection: "column",
            gap: 5,
            justifyContent: "center",
         }}
      >
         {CHECKS.map((item) => (
            <motion.div
               key={item.text}
               animate={{ opacity: [0.25, 1, 1, 0.25] }}
               transition={{
                  duration: LOOP,
                  repeat: Infinity,
                  times: [0, item.delay / LOOP, 0.85, 1],
               }}
               style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 3,
                  whiteSpace: "nowrap",
               }}
            >
               <span style={{ fontSize: 7, color: GREEN }}>&#x2713;</span>
               <span
                  style={{
                     fontSize: 7,
                     fontFamily: MONO_FONT,
                     fontWeight: 600,
                     color: item.color,
                  }}
               >
                  {item.text.trim()}
               </span>
            </motion.div>
         ))}
      </div>
   </div>
);

export default SupportAnim;

