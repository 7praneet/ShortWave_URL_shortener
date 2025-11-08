import { useEffect, useRef, useState } from "react";
import anime from "animejs/lib/anime.es.js";
import "./css/style.css";

export default function Home() {
  const [longUrl, setLongUrl] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  const shellRef = useRef(null);
  const panelRef = useRef(null);
  const formRef = useRef(null);
  const resultRef = useRef(null);
  const bgRef = useRef(null);

  // subtle decorative bubbles
  useEffect(() => {
    const makeBubble = (i) => {
      const b = document.createElement("div");
      b.className = "orb";
      b.style.left = `${Math.random() * 100}%`;
      b.style.width = b.style.height = `${14 + Math.random() * 22}px`;
      bgRef.current.appendChild(b);
      anime({
        targets: b,
        translateY: [
          { value: -30 - Math.random() * 40, duration: 1800 + Math.random() * 900 },
          { value: 0, duration: 1800 + Math.random() * 900 },
        ],
        opacity: [{ value: 0.75, duration: 400 }, { value: 0.35, duration: 1600 }],
        easing: "easeInOutSine",
        loop: true,
        delay: i * 80,
        direction: "alternate",
      });
    };
    for (let i = 0; i < 14; i++) makeBubble(i);
  }, []);

  // entrance animation
  useEffect(() => {
    anime.set([shellRef.current, panelRef.current, formRef.current], { opacity: 0, translateY: 10 });
    anime
      .timeline({ easing: "easeOutQuad" })
      .add({ targets: shellRef.current, opacity: 1, translateY: 0, duration: 300 })
      .add({ targets: panelRef.current, opacity: 1, translateY: 0, duration: 360 }, "-=160")
      .add({ targets: formRef.current, opacity: 1, translateY: 0, duration: 320 }, "-=220");
  }, []);

  const fireConfetti = () => {
    // minimal confetti lines (performance-friendly)
    const container = document.createElement("div");
    container.className = "confetti";
    document.body.appendChild(container);

    const pieces = Array.from({ length: 26 }).map(() => {
      const el = document.createElement("span");
      el.className = "confetti-piece";
      el.style.left = `${Math.random() * 100}%`;
      el.style.background = `hsl(${Math.floor(Math.random() * 40) + 210}deg, 75%, 65%)`;
      container.appendChild(el);
      return el;
    });

    anime({
      targets: pieces,
      translateY: () => -window.innerHeight * (0.6 + Math.random() * 0.25),
      translateX: () => (Math.random() - 0.5) * 180,
      rotate: () => (Math.random() - 0.5) * 240,
      opacity: [{ value: 1, duration: 50 }, { value: 0, duration: 600, delay: 300 }],
      easing: "easeOutCubic",
      duration: 900,
      delay: anime.stagger(18),
      complete: () => container.remove(),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setShortUrl("");
    setMessage("");
    setMessageType("");

    if (!longUrl.trim()) {
      setMessage("Please enter a valid URL.");
      setMessageType("error");
      anime({ targets: ".field-long", translateX: [{ value: -4 }, { value: 4 }, { value: 0 }], duration: 240, easing: "easeOutQuad" });
      return;
    }

    setLoading(true);
    anime({ targets: ".btn-primary", scale: [{ value: 0.985, duration: 110 }, { value: 1, duration: 110 }], easing: "easeOutQuad" });

    try {
      // keep your backend contract as-is
      const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5050";
      const res = await fetch(`${API_BASE}/shorten`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ longUrl, customCode }),
      });
      const data = await res.json();

      if (!res.ok) {
        setMessage(data.error || "Server error");
        setMessageType("error");
      } else {
        setMessage(data.message ? data.message : "Short URL created");
        setMessageType(data.message ? "warning" : "success");
        setShortUrl(data.shortUrl);

        // reveal + confetti
        if (resultRef.current) {
          anime.set(resultRef.current, { opacity: 0, translateY: 6, filter: "blur(2px)" });
          anime({
            targets: resultRef.current,
            opacity: 1,
            translateY: 0,
            filter: "blur(0px)",
            duration: 360,
            easing: "easeOutQuad",
          });
        }
        fireConfetti();
      }
    } catch (err) {
      setMessage("Network error — couldn't reach server");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!shortUrl) return;
    try {
      await navigator.clipboard.writeText(shortUrl);
      setMessage("Copied to clipboard");
      setMessageType("success");
      anime({
        targets: ".result-card",
        boxShadow: [
          { value: "0 0 0 rgba(0,0,0,0)", duration: 0 },
          { value: "0 12px 36px rgba(120,140,255,0.25)", duration: 220 },
          { value: "0 6px 22px rgba(0,0,0,0.35)", duration: 300 },
        ],
        easing: "easeOutQuad",
      });
    } catch {
      setMessage("Copy failed, please copy manually.");
      setMessageType("error");
    }
  };

  const handleReset = () => {
    setLongUrl("");
    setCustomCode("");
    setShortUrl("");
    setMessage("");
    setMessageType("");
    anime({ targets: [".field-long", ".field-code"], opacity: [{ value: 0.8, duration: 70 }, { value: 1, duration: 120 }], easing: "easeOutQuad" });
  };

  return (
    <div ref={shellRef} className="shell">
      <header className="topbar">
        <div className="brand">
          <div className="dot">SW</div>
          <div className="titles">
            <span className="title-strong">Shortwave</span>
            <span className="title-sub">Minimal URL shortener</span>
          </div>
        </div>
      </header>

      <div ref={bgRef} className="bg-orbs" aria-hidden="true" />

      <main className="stage">
        <section ref={panelRef} className="panel">
          <div className="panel-head">
            <h1>Shorten a URL</h1>
            <p>Paste a long link, get a clean short one instantly.</p>
          </div>

          <form ref={formRef} className="form-grid" onSubmit={handleSubmit}>
            <input
              className="input field-long"
              type="text"
              placeholder="https://example.com/very/long/url"
              value={longUrl}
              onChange={(e) => setLongUrl(e.target.value)}
              onFocus={() =>
                anime({ targets: ".field-long", boxShadow: [{ value: "0 0 0 0 rgba(0,0,0,0)", duration: 0 }, { value: "0 0 0 6px rgba(111,141,255,.12)", duration: 200 }], easing: "easeOutQuad" })
              }
            />
            <div className="row-compact">
              <input
                className="input field-code"
                type="text"
                placeholder="Custom alias (optional)"
                value={customCode}
                onChange={(e) => setCustomCode(e.target.value)}
              />
              <button className="btn btn-ghost" type="button" onClick={handleReset}>
                Reset
              </button>
              <button className="btn btn-primary" type="submit" disabled={loading}>
                {loading ? "Shortening…" : "Shorten URL"}
              </button>
            </div>
          </form>

          {message && <div className={`notice ${messageType}`}>{message}</div>}

          {shortUrl && (
            <div ref={resultRef} className="result-card">
              <a className="result-link" href={shortUrl} target="_blank" rel="noopener noreferrer">
                {shortUrl}
              </a>
              <button className="btn btn-ghost" onClick={handleCopy}>Copy</button>
            </div>
          )}

          <div className="hint">
            Aliases allow letters, numbers, <code>-</code> and <code>_</code>.
          </div>
        </section>
      </main>
    </div>
  );
}
