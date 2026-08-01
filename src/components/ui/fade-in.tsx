import { createContext, useContext, useEffect, useState } from "react";
import { motion } from "framer-motion";

const StaggerContext = createContext(false);

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  xOffset?: number;
  viewPortMargin?: string;
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 1024px)");
    setIsMobile(mql.matches);
    const onChange = () => setIsMobile(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return isMobile;
}

export function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.6,
  yOffset = 30,
  xOffset = 0,
  viewPortMargin = "-80px"
}: FadeInProps) {
  const isStaggered = useContext(StaggerContext);
  const isMobile = useIsMobile();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 50);
    return () => clearTimeout(timer);
  }, []);

  // On mobile/tablet, do not stagger; trigger elements individually when they enter the viewport
  if (isStaggered && !isMobile) {
    return (
      <motion.div
        variants={{
          hidden: { opacity: 0, y: yOffset, x: xOffset },
          show: { opacity: 1, y: 0, x: 0, transition: { duration, ease: [0.21, 0.47, 0.32, 0.98] } }
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, x: xOffset }}
      whileInView={ready ? { opacity: 1, y: 0, x: 0 } : undefined}
      viewport={{ once: false, margin: viewPortMargin }}
      transition={{ duration, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FadeInStagger({
  children,
  className,
  speed = 0.08,
  viewPortMargin = "-80px"
}: {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  viewPortMargin?: string;
}) {
  const isMobile = useIsMobile();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <StaggerContext.Provider value={true}>
      <motion.div
        initial="hidden"
        whileInView={ready ? "show" : undefined}
        viewport={{ once: false, margin: viewPortMargin }}
        variants={{
          hidden: {},
          show: {
            transition: {
              staggerChildren: isMobile ? 0 : speed
            }
          }
        }}
        className={className}
      >
        {children}
      </motion.div>
    </StaggerContext.Provider>
  );
}
