"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { PROJECTS } from "@/data/projects";
import { AnimationProvider } from "@/animations/AnimationProvider";
import { registerDoomsdayGsap } from "@/animations/animation.config";
import { createLayeredPinning } from "@/animations/layered-pinning";
import { useAnimation } from "@/hooks/use-animation";
import { usePageTransition } from "@/hooks/use-page-transition";
import { TopNavigation, NAV_ITEMS } from "@/components/navigation/TopNavigation";
import { MobileDrawer } from "@/components/navigation/MobileDrawer";
import { Preloader } from "@/components/sections/Preloader";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Arsenal } from "@/components/sections/Arsenal";
import { ProjectsSlider } from "@/components/sections/ProjectsSlider";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { Activities } from "@/components/sections/Activities";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";
import type { NavSectionId } from "@/types/portfolio";

registerDoomsdayGsap();

function DoomsdayShellContent() {
  const {
    reducedMotion,
    preloaderComplete,
    activeSection,
    registerPanels,
    setScrollLock,
    scrollToSection,
    scheduleRefresh,
  } = useAnimation();

  const {
    registerHeroVideo,
    unlockHeroAudioOnEnter,
    markExperienceReady,
  } = usePageTransition();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [modalProjectId, setModalProjectId] = useState<string | null>(null);
  const [activeCertId, setActiveCertId] = useState<string | null>(null);

  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    registerDoomsdayGsap();
    registerPanels(panelRefs.current);

    const panels = panelRefs.current.filter(
      (el): el is HTMLDivElement => el !== null,
    );
    const pinCtx = createLayeredPinning(panels, reducedMotion);
    scheduleRefresh();

    return () => {
      pinCtx.revert();
    };
  }, [reducedMotion, registerPanels, scheduleRefresh]);

  useEffect(() => {
    setScrollLock("drawer", mobileMenuOpen);
  }, [mobileMenuOpen, setScrollLock]);

  useEffect(() => {
    setScrollLock("modal", Boolean(modalProjectId || activeCertId));
  }, [activeCertId, modalProjectId, setScrollLock]);

  const handleNavigate = useCallback(
    (id: NavSectionId) => {
      setMobileMenuOpen(false);
      scrollToSection(id);
    },
    [scrollToSection],
  );

  const handleSelectProjectById = useCallback((projectId: string) => {
    const idx = PROJECTS.findIndex((p) => p.id === projectId);
    if (idx >= 0) {
      setActiveProjectIndex(idx);
    }
    setModalProjectId(projectId);
  }, []);

  const headerInert = Boolean(modalProjectId || activeCertId);
  const mainInert =
    !preloaderComplete ||
    mobileMenuOpen ||
    Boolean(modalProjectId) ||
    Boolean(activeCertId);

  const panels: ReadonlyArray<{ id: NavSectionId; content: React.ReactNode }> = [
    {
      id: "home",
      content: (
        <Hero
          onVideoElement={registerHeroVideo}
          preloaderComplete={preloaderComplete}
          isActive={activeSection === "home"}
          onEnterExperience={() => handleNavigate("about")}
        />
      ),
    },
    {
      id: "about",
      content: <About onSelectProjectById={handleSelectProjectById} />,
    },
    {
      id: "arsenal",
      content: <Arsenal />,
    },
    {
      id: "projects",
      content: (
        <ProjectsSlider
          activeIndex={activeProjectIndex}
          onActiveIndexChange={setActiveProjectIndex}
          modalProjectId={modalProjectId}
          onModalProjectChange={setModalProjectId}
        />
      ),
    },
    {
      id: "experience",
      content: (
        <ExperienceTimeline
          activeCertId={activeCertId}
          onCertChange={setActiveCertId}
        />
      ),
    },
    {
      id: "activities",
      content: <Activities />,
    },
    {
      id: "contact",
      content: (
        <>
          <Contact />
          <Footer onNavigateSection={handleNavigate} />
        </>
      ),
    },
  ];

  return (
    <div className="relative min-h-screen bg-void text-ink">
      <a href="#main-content" className="skip-link">
        Skip to Main Content
      </a>

      <Preloader
        onUserEnter={unlockHeroAudioOnEnter}
        onReady={markExperienceReady}
      />

      <div inert={headerInert}>
        <TopNavigation
          activeSection={activeSection}
          mobileOpen={mobileMenuOpen}
          onToggleMobile={() => setMobileMenuOpen((v) => !v)}
          onNavigate={handleNavigate}
          toggleButtonRef={toggleButtonRef}
        />
      </div>

      <MobileDrawer
        open={mobileMenuOpen}
        activeSection={activeSection}
        onClose={() => setMobileMenuOpen(false)}
        onSelectSection={handleNavigate}
        returnFocusRef={toggleButtonRef}
      />

      {/* Right-Edge Tactical Layered Panel Rail (GPU-composited indicator) */}
      {preloaderComplete && (
        <nav
          aria-label="Section layer navigation"
          inert={headerInert || mobileMenuOpen}
          className="fixed top-1/2 right-3.5 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`Scroll to ${item.code} ${item.label}`}
                aria-current={isActive ? "step" : undefined}
                onClick={() => handleNavigate(item.id)}
                className="group flex items-center gap-2 py-0.5 cursor-pointer"
              >
                <span
                  className={`font-mono text-[9px] uppercase tracking-[0.2em] transition-opacity duration-200 ${
                    isActive
                      ? "text-gold opacity-100"
                      : "text-muted opacity-0 group-hover:opacity-100"
                  }`}
                >
                  {item.code}
                </span>
                <span
                  className={`block h-[2px] w-6 origin-right transition-[transform,background-color] duration-300 ${
                    isActive
                      ? "scale-x-100 bg-glow"
                      : "scale-x-[0.42] bg-bronze/70 group-hover:scale-x-[0.7] group-hover:bg-gold"
                  }`}
                />
              </button>
            );
          })}
        </nav>
      )}

      <main id="main-content" inert={mainInert} className="relative bg-void">
        {panels.map((panel, idx) => {
          const isProjects = panel.id === "projects";
          const isContact = panel.id === "contact";
          const layerShadow =
            idx > 0
              ? "border-t border-bronze/40 shadow-[0_-10px_24px_rgba(0,0,0,0.72)]"
              : "";

          if (isProjects && !reducedMotion) {
            return (
              <div
                key={panel.id}
                ref={(el) => {
                  panelRefs.current[idx] = el;
                }}
                data-layered-panel={panel.id}
                data-projects-runway
                className="relative min-h-dvh bg-void"
                style={{ zIndex: idx + 1 }}
              >
                <div
                  data-layered-pin-target
                  className={`relative h-dvh w-full overflow-hidden bg-void ${layerShadow}`}
                >
                  <div
                    data-layered-stage
                    className="relative h-full w-full"
                  >
                    {panel.content}
                  </div>
                </div>
              </div>
            );
          }

          return (
            <div
              key={panel.id}
              ref={(el) => {
                panelRefs.current[idx] = el;
              }}
              data-layered-panel={panel.id}
              className={`relative min-h-dvh bg-void ${
                isContact ? "flex flex-col" : ""
              } ${layerShadow}`}
              style={{ zIndex: idx + 1 }}
            >
              <div
                data-layered-stage
                className={`relative w-full ${
                  isContact ? "flex flex-1 flex-col" : ""
                }`}
              >
                {panel.content}
              </div>
            </div>
          );
        })}
      </main>
    </div>
  );
}

export function DoomsdayShell() {
  return (
    <AnimationProvider>
      <DoomsdayShellContent />
    </AnimationProvider>
  );
}
