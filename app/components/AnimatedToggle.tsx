"use client";

import { useEffect, useState, type JSX } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "portfolio-animations-paused";

const AnimationToggle = (): JSX.Element => {
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const savedPreference = localStorage.getItem(STORAGE_KEY) === "true";

    setIsPaused(savedPreference);

    document.documentElement.dataset.animationsPaused = String(savedPreference);
  }, []);

  const handleToggle = (): void => {
    const nextValue = !isPaused;

    setIsPaused(nextValue);

    document.documentElement.dataset.animationsPaused = String(nextValue);

    localStorage.setItem(STORAGE_KEY, String(nextValue));
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={handleToggle}
      aria-label="Pause background animations"
      aria-pressed={isPaused}
      title={
        isPaused
          ? "Resume background animations"
          : "Pause background animations"
      }
      className="motion-preference-toggle"
    >
      {isPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
    </Button>
  );
};

export default AnimationToggle;
