import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useLocation } from "react-router-dom";
import { findActiveModule } from "@/lib/navigation";

const STORAGE_KEY = "librolane-sidebar-collapsed";

type SidebarContextValue = {
  isMobile: boolean;
  isDrawerOpen: boolean;
  isMainCollapsed: boolean;
  isMainShrunk: boolean;
  isSubSidebarOpen: boolean;
  expandedModuleLabel: string | null;
  mobileShowSub: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleMainCollapsed: () => void;
  openModuleSub: (moduleLabel: string) => void;
  closeSubSidebar: () => void;
  setMobileShowSub: (show: boolean) => void;
  sidebarWidth: number;
};

const SidebarContext = createContext<SidebarContextValue | null>(null);

const MAIN_WIDTH = 240;
const MAIN_COLLAPSED_WIDTH = 64;
const SUB_WIDTH = 200;
/** Gap (12px) + toggle width (28px) outside the main sidebar edge */
const TOGGLE_FLOAT_OFFSET = 40;

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    setMatches(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [query]);

  return matches;
}

export function SidebarProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const isMobile = !useMediaQuery("(min-width: 1024px)");

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isMainCollapsed, setIsMainCollapsed] = useState(false);
  const [isSubSidebarOpen, setIsSubSidebarOpen] = useState(false);
  const [expandedModuleLabel, setExpandedModuleLabel] = useState<string | null>(
    null,
  );
  const [mobileShowSub, setMobileShowSub] = useState(false);
  const prevPathnameRef = useRef<string | null>(null);

  // Sync module label on route change; only auto-open sub when navigating to a new path
  useEffect(() => {
    const pathChanged = prevPathnameRef.current !== location.pathname;
    prevPathnameRef.current = location.pathname;

    const module = findActiveModule(location.pathname);
    if (module) {
      setExpandedModuleLabel(module.label);
      if (!isMobile && pathChanged) {
        setIsSubSidebarOpen(true);
      }
    } else if (location.pathname === "/") {
      setExpandedModuleLabel(null);
      setIsSubSidebarOpen(false);
    }
  }, [location.pathname, isMobile]);

  useEffect(() => {
    if (isMobile) {
      setIsDrawerOpen(false);
      setMobileShowSub(false);
    }
  }, [location.pathname, isMobile]);

  useEffect(() => {
    if (!isMobile) {
      setIsMainCollapsed(false);
    }
  }, [isMobile]);

  useEffect(() => {
    if (isMobile && isDrawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobile, isDrawerOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobile && isDrawerOpen) {
        setIsDrawerOpen(false);
        setMobileShowSub(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobile, isDrawerOpen]);

  const openDrawer = useCallback(() => {
    setIsDrawerOpen(true);
    const module = findActiveModule(location.pathname);
    if (module) {
      setExpandedModuleLabel(module.label);
      setMobileShowSub(true);
    } else {
      setMobileShowSub(false);
    }
  }, [location.pathname]);

  const closeDrawer = useCallback(() => {
    setIsDrawerOpen(false);
    setMobileShowSub(false);
  }, []);

  const toggleMainCollapsed = useCallback(() => {
    if (isSubSidebarOpen) {
      setIsSubSidebarOpen(false);
      return;
    }
    setIsMainCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        /* ignore */
      }
      return next;
    });
    setIsSubSidebarOpen(false);
  }, [isSubSidebarOpen]);

  const openModuleSub = useCallback((moduleLabel: string) => {
    setExpandedModuleLabel(moduleLabel);
    setIsSubSidebarOpen(true);
  }, []);

  const closeSubSidebar = useCallback(() => {
    setIsSubSidebarOpen(false);
  }, []);

  const isMainShrunk = useMemo(
    () =>
      !isMobile &&
      (isMainCollapsed ||
        (isSubSidebarOpen && expandedModuleLabel !== null)),
    [isMobile, isMainCollapsed, isSubSidebarOpen, expandedModuleLabel],
  );

  const sidebarWidth = useMemo(() => {
    if (isMobile) return 0;
    const mainW = isMainShrunk
      ? MAIN_COLLAPSED_WIDTH + TOGGLE_FLOAT_OFFSET
      : MAIN_WIDTH + TOGGLE_FLOAT_OFFSET;
    const subW = isSubSidebarOpen && expandedModuleLabel ? SUB_WIDTH : 0;
    return mainW + subW;
  }, [
    isMobile,
    isMainShrunk,
    isSubSidebarOpen,
    expandedModuleLabel,
  ]);

  const value = useMemo<SidebarContextValue>(
    () => ({
      isMobile,
      isDrawerOpen,
      isMainCollapsed,
      isMainShrunk,
      isSubSidebarOpen,
      expandedModuleLabel,
      mobileShowSub,
      openDrawer,
      closeDrawer,
      toggleMainCollapsed,
      openModuleSub,
      closeSubSidebar,
      setMobileShowSub,
      sidebarWidth,
    }),
    [
      isMobile,
      isDrawerOpen,
      isMainCollapsed,
      isMainShrunk,
      isSubSidebarOpen,
      expandedModuleLabel,
      mobileShowSub,
      openDrawer,
      closeDrawer,
      toggleMainCollapsed,
      openModuleSub,
      closeSubSidebar,
      sidebarWidth,
    ],
  );

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  );
}

export function useSidebar() {
  const ctx = useContext(SidebarContext);
  if (!ctx) throw new Error("useSidebar must be used within SidebarProvider");
  return ctx;
}

export const SIDEBAR_DIMENSIONS = {
  MAIN_WIDTH,
  MAIN_COLLAPSED_WIDTH,
  TOGGLE_FLOAT_OFFSET,
  SUB_WIDTH,
} as const;
