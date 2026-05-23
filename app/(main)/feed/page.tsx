"use client";

import { useMemo } from "react";
import { usePathr } from "@/lib/store";
import { getMatchedCareers } from "@/lib/matching";
import { SwipeableStack } from "@/components/feed/SwipeableStack";
import { PageTransition } from "@/components/shared/PageTransition";
import type { Career, SwipeAction } from "@/lib/types";

export default function FeedPage() {
  const { state, dispatch } = usePathr();

  const careers = useMemo(
    () => getMatchedCareers(state.answers),
    [state.answers],
  );

  function handleSwipe(career: Career, action: SwipeAction) {
    if (action === "save") {
      dispatch({ type: "SAVE_CAREER", career });
    } else if (action === "pass") {
      dispatch({ type: "PASS_CAREER", id: career.id });
    }
  }

  return (
    <PageTransition>
      <div className="flex min-h-dvh flex-col pb-20">
        <div className="px-6 pt-6 pb-2">
          <h1 className="text-2xl font-bold">Your Paths</h1>
          <p className="text-sm text-muted-foreground">Swipe to discover careers matched to you</p>
        </div>
        <SwipeableStack careers={careers} onSwipe={handleSwipe} />
      </div>
    </PageTransition>
  );
}
