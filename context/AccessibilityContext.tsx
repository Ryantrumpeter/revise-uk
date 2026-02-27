import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  ReactNode,
} from "react";
import { useAuth } from "@/context/AuthContext";

interface AccessibilityContextValue {
  isDyslexicFont: boolean;
  setDyslexicFont: (val: boolean) => void;
  fontFamily: (weight: string) => string;
  scaledSize: (baseSize: number) => number;
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

const FONT_MAP: Record<string, string> = {
  regular: "Outfit_400Regular",
  medium: "Outfit_500Medium",
  semibold: "Outfit_600SemiBold",
  bold: "Outfit_700Bold",
  extrabold: "Outfit_800ExtraBold",
};

const DYSLEXIC_FONT_MAP: Record<string, string> = {
  regular: "OpenDyslexic-Regular",
  medium: "OpenDyslexic-Regular",
  semibold: "OpenDyslexic-Bold",
  bold: "OpenDyslexic-Bold",
  extrabold: "OpenDyslexic-Bold",
};

const SIZE_SCALE = 1.15;

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [isDyslexicFont, setDyslexicFont] = useState(false);

  useEffect(() => {
    if (user && (user as any).is_dyslexic) {
      setDyslexicFont(true);
    } else if (user && !(user as any).is_dyslexic) {
      setDyslexicFont(false);
    }
  }, [user]);

  const fontFamily = useMemo(() => {
    return (weight: string): string => {
      if (isDyslexicFont) {
        return DYSLEXIC_FONT_MAP[weight] || "OpenDyslexic-Regular";
      }
      return FONT_MAP[weight] || "Outfit_400Regular";
    };
  }, [isDyslexicFont]);

  const scaledSize = useMemo(() => {
    return (baseSize: number): number => {
      if (isDyslexicFont) {
        return Math.round(baseSize * SIZE_SCALE);
      }
      return baseSize;
    };
  }, [isDyslexicFont]);

  const value = useMemo(
    () => ({ isDyslexicFont, setDyslexicFont, fontFamily, scaledSize }),
    [isDyslexicFont, fontFamily, scaledSize]
  );

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) throw new Error("useAccessibility must be used within AccessibilityProvider");
  return ctx;
}
