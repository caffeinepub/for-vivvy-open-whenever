import { useCallback, useEffect, useState } from "react";

type View =
  | "home"
  | "miss-me"
  | "cant-sleep"
  | "overthinking"
  | "smile"
  | "bored";

const pageContent: Record<
  Exclude<View, "home">,
  { title: string; lines: string[] }
> = {
  "miss-me": {
    title: "open when you miss me",
    lines: [
      "so\u2026 you miss me huh",
      "i'm not even gonna act surprised \ud83d\ude2d",
      "but seriously",
      "if you're here, just know",
      "somewhere else in the world",
      "i'm probably doing something normal",
      "and then randomly",
      "you cross my mind for no reason",
      "and i just sit there for a second",
      "so yeah",
      "you're not the only one",
    ],
  },
  "cant-sleep": {
    title: "open when you can't sleep",
    lines: [
      "you should be sleeping right now",
      "but since you're not",
      "hi",
      "i hope your mind slows down a little",
      "and everything feels quieter",
      "just imagine a version of us",
      "talking about nothing",
      "at some random late hour",
      "no stress, no overthinking",
      "just calm",
      "you'll be okay",
      "get some rest, yeah vivvy",
    ],
  },
  overthinking: {
    title: "open when you're overthinking",
    lines: [
      "hey",
      "whatever is in your head right now",
      "i promise it's louder in your mind",
      "than it actually is",
      "you don't have to figure everything out tonight",
      "and you definitely don't have to carry it alone",
      "you're allowed to pause",
      "you're allowed to breathe",
      "and you're still you",
      "which is already more than enough",
    ],
  },
  smile: {
    title: "open when you want to smile",
    lines: [
      "if this made you smile even a little",
      "then i'll take that as a win",
      "because honestly",
      "making you smile",
      "is starting to become one of my favourite things",
      "don't tell me if it worked though",
      "i'll just assume it did",
    ],
  },
  bored: {
    title: "open when you're bored",
    lines: [
      "so you're bored",
      "not surprised honestly \ud83d\ude2d",
      "but think about it",
      "out of everything you could be doing",
      "you ended up here",
      "which means",
      "i'm at least a little more interesting",
      "than whatever else was going on",
      "so yeah",
      "this is basically your sign",
      "to come talk to me instead",
    ],
  },
};

const homeButtons: { id: Exclude<View, "home">; label: string }[] = [
  { id: "miss-me", label: "open when you miss me" },
  { id: "cant-sleep", label: "open when you can't sleep" },
  { id: "overthinking", label: "open when you're overthinking" },
  { id: "smile", label: "open when you want to smile" },
  { id: "bored", label: "open when you're bored" },
];

function useViewTransition() {
  const [view, setView] = useState<View>("home");
  const [visible, setVisible] = useState(true);
  const [pendingView, setPendingView] = useState<View | null>(null);

  useEffect(() => {
    if (pendingView !== null) {
      const t = setTimeout(() => {
        setView(pendingView);
        setPendingView(null);
        setTimeout(() => setVisible(true), 20);
      }, 400);
      return () => clearTimeout(t);
    }
  }, [pendingView]);

  const navigateTo = useCallback((next: View) => {
    setVisible(false);
    setPendingView(next);
  }, []);

  return { view, visible, navigateTo };
}

function HomeView({ onNavigate }: { onNavigate: (view: View) => void }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
        maxWidth: "540px",
        margin: "0 auto",
        padding: "4rem 1.5rem 5rem",
        textAlign: "center",
      }}
    >
      {/* Intro text */}
      <div
        style={{
          lineHeight: 1.95,
          fontSize: "1rem",
          color: "rgba(240,240,240,0.9)",
          marginBottom: "3.5rem",
        }}
      >
        <p
          style={{
            fontSize: "1.18rem",
            marginBottom: "1.8rem",
            color: "#f0f0f0",
          }}
        >
          hey vivvy :)
        </p>
        <p style={{ marginBottom: "1.5rem" }}>
          i don't usually do stuff like this
          <br />
          but i wanted to make something you could come back to
        </p>
        <p style={{ marginBottom: "1.5rem" }}>
          especially on random days
          <br />
          or moments when i'm not there
        </p>
        <p style={{ marginBottom: "1.5rem" }}>
          there's nothing serious here
          <br />
          just\u2026 little pieces of me i guess
        </p>
        <p style={{ color: "rgba(240,240,240,0.65)" }}>
          open whatever you want, whenever you want
        </p>
      </div>

      {/* Navigation buttons */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "11px",
          width: "100%",
        }}
      >
        {homeButtons.map((btn) => (
          <button
            type="button"
            key={btn.id}
            className="vivvy-btn"
            onClick={() => onNavigate(btn.id)}
            data-ocid={`home.${btn.id}.button`}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function PageView({
  pageKey,
  onBack,
}: {
  pageKey: Exclude<View, "home">;
  onBack: () => void;
}) {
  const page = pageContent[pageKey];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
        maxWidth: "520px",
        margin: "0 auto",
        padding: "3.5rem 1.5rem 5rem",
        textAlign: "center",
      }}
    >
      {/* Page title */}
      <p
        style={{
          fontSize: "0.78rem",
          letterSpacing: "0.08em",
          textTransform: "lowercase",
          color: "rgba(255,255,255,0.3)",
          marginBottom: "3rem",
          fontStyle: "italic",
        }}
      >
        {page.title}
      </p>

      {/* Page content lines */}
      <div
        style={{
          lineHeight: 1.95,
          fontSize: "1rem",
          color: "rgba(240,240,240,0.88)",
          marginBottom: "3.5rem",
        }}
      >
        {page.lines.map((line) => (
          <p key={line} style={{ marginBottom: "0.3rem" }}>
            {line}
          </p>
        ))}
      </div>

      {/* Back button */}
      <button
        type="button"
        className="back-btn"
        onClick={onBack}
        data-ocid="page.back.button"
      >
        \u2190 back
      </button>
    </div>
  );
}

export default function App() {
  const { view, visible, navigateTo } = useViewTransition();

  return (
    <div
      style={{
        minHeight: "100dvh",
        background: "#080808",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Subtle radial vignette */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 40%, #0e0e0e 0%, #040404 100%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
        aria-hidden="true"
      />

      <main
        className={`view-container${visible ? " visible" : ""}`}
        style={{ position: "relative", zIndex: 1, width: "100%" }}
      >
        {view === "home" ? (
          <HomeView onNavigate={navigateTo} />
        ) : (
          <PageView
            pageKey={view as Exclude<View, "home">}
            onBack={() => navigateTo("home")}
          />
        )}
      </main>
    </div>
  );
}
