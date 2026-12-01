import { useMemo } from "react";
import { motion } from "motion/react";
import { getServices } from "@data/dataLoader";
import { staggerContainer } from "@utils/animations";
import { MAX_WIDTH } from "@/constants/theme";
import useBreakpoint from "@hooks/useBreakpoint";
import PageSection from "@components/layout/PageSection";
import ServiceCard from "./ServiceCard";

const Services = () => {
   const services = useMemo(() => getServices(), []);
   const { isMobile } = useBreakpoint();

   return (
      <PageSection id="services" title="Services" subtitle="What I offer">
         <motion.div
            style={{
               maxWidth: MAX_WIDTH,
               margin: "0 auto",
               display: "grid",
               gap: 20,
               gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
            }}
            variants={staggerContainer}
         >
            {services.map((service, i) => {
               const isCenteredLast =
                  !isMobile &&
                  services.length % 2 === 1 &&
                  i === services.length - 1;
               return (
                  <ServiceCard
                     key={service.id}
                     service={service}
                     index={i}
                     style={
                        isCenteredLast
                           ? {
                                gridColumn: "1 / -1",
                                maxWidth: 566,
                                width: "100%",
                                justifySelf: "center",
                             }
                           : undefined
                     }
                  />
               );
            })}
         </motion.div>
      </PageSection>
   );
};

export default Services;
