import { useMemo } from "react";
import { motion } from "motion/react";
import { getAbout } from "@data/dataLoader";
import { staggerContainer, fadeInLeft, fadeInRight } from "@utils/animations";
import { GREEN, MONO_FONT, TEXT_PRIMARY, MAX_WIDTH } from "@/constants/theme";
import OrbitingCirclesGlobe from "@components/ui/orbiting-circles-02";
import useBreakpoint from "@hooks/useBreakpoint";
import PageSection from "@components/layout/PageSection";
import CharacterReveal from "@components/ui/CharacterReveal";
import HighlightCard from "./HighlightCard";
import QuickFacts from "./QuickFacts";

const About = () => {
   const aboutInfo = getAbout();
   const { isMobile } = useBreakpoint();

   const highlights = useMemo(
      () =>
         [
            aboutInfo.intro,
            aboutInfo.support_role,
            aboutInfo.development_focus,
         ].filter(Boolean),
      [aboutInfo],
   );

   const mindsetHighlights = useMemo(
      () =>
         [
            aboutInfo.mindset_practical,
            aboutInfo.mindset_workflow,
            aboutInfo.mindset_quality,
         ].filter(Boolean),
      [aboutInfo],
   );

   return (
      <PageSection id="about" title="About Me" subtitle="Get to know me">
         <div style={{ maxWidth: MAX_WIDTH, margin: "0 auto" }}>
            <motion.div
               style={{
                  display: "grid",
                  gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
                  gap: isMobile ? 32 : 56,
                  alignItems: "center",
               }}
               variants={staggerContainer}
            >
               {/* Left - Avatar */}
               <motion.div
                  variants={fadeInLeft}
                  style={{ display: "flex", justifyContent: "center" }}
               >
                  <div
                     style={isMobile ? { transform: "scale(0.8)" } : undefined}
                  >
                     <OrbitingCirclesGlobe />
                  </div>
               </motion.div>

               {/* Right - Bio */}
               <motion.div variants={fadeInRight}>
                  {/* Status pill */}
                  <div
                     style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "4px 12px",
                        borderRadius: 16,
                        background: `${GREEN}08`,
                        border: `1px solid ${GREEN}20`,
                        marginBottom: 20,
                     }}
                  >
                     <span
                        className="animate-glow-pulse"
                        style={{
                           width: 7,
                           height: 7,
                           borderRadius: "50%",
                           backgroundColor: GREEN,
                           flexShrink: 0,
                        }}
                     />
                     <span
                        style={{
                           fontFamily: MONO_FONT,
                           color: GREEN,
                           fontSize: isMobile ? 11 : 12,
                           fontWeight: 500,
                        }}
                     >
                        software development &amp; IT support
                     </span>
                  </div>

                  {/* Greeting */}
                  <CharacterReveal
                     text={aboutInfo.greeting}
                     as="h3"
                     style={{
                        fontSize: isMobile ? 22 : 28,
                        fontWeight: 700,
                        color: TEXT_PRIMARY,
                        marginBottom: 16,
                        lineHeight: 1.2,
                     }}
                  />

                  {/* Highlights */}
                  <div
                     style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 12,
                     }}
                  >
                     {highlights.map((text, i) => (
                        <HighlightCard
                           key={text}
                           text={text}
                           index={i}
                           isMobile={isMobile}
                        />
                     ))}
                  </div>
               </motion.div>
            </motion.div>

            {/* How IT Support Makes Me a Better Developer */}
            {mindsetHighlights.length > 0 && (
               <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "0px 0px -80px 0px" }}
                  style={{ marginTop: isMobile ? 40 : 56 }}
               >
                  <h3 className="dashed-rule" style={{ marginBottom: 24 }}>
                     {aboutInfo.mindset_title ||
                        "How IT Support Makes Me a Better Developer"}
                  </h3>
                  <div
                     style={{
                        display: "grid",
                        gridTemplateColumns: isMobile
                           ? "1fr"
                           : "repeat(3, minmax(0, 1fr))",
                        gap: 16,
                     }}
                  >
                     {mindsetHighlights.map((text, i) => (
                        <HighlightCard
                           key={text}
                           text={text}
                           index={i + 3}
                           isMobile={isMobile}
                        />
                     ))}
                  </div>
               </motion.div>
            )}

            {/* Quick facts band (hero already shows the numeric stats) */}
            <QuickFacts isMobile={isMobile} />
         </div>
      </PageSection>
   );
};

export default About;
