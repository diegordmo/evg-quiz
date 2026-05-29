import { useState, useRef, useEffect, useCallback } from "react";

// ── DATA ──────────────────────────────────────────────────────────────────────

const QUESTIONS = [
  // PADAWAN 1-10
  { text: "Quel mob Minecraft échange des objets contre des émeraudes ?", answer: ["villageois"], diff: "easy", diffLabel: "PADAWAN" },
  { text: "Dans LOL, quel objet mythique donnait un dash avant sa suppression ?", answer: ["galeforce"], diff: "easy", diffLabel: "PADAWAN" },
  { text: "Qui a fondé Tesla et SpaceX ?", answer: ["elon musk","musk"], diff: "easy", diffLabel: "PADAWAN" },
  { text: "Quelle est la console portable la plus vendue de l'histoire ?", answer: ["nintendo ds","ds","game boy"], diff: "easy", diffLabel: "PADAWAN" },
  { text: "Dans quel jeu est apparu Mario pour la première fois ?", answer: ["donkey kong"], diff: "easy", diffLabel: "PADAWAN" },
  { text: "Dans Pokémon, quel type est immunisé contre les attaques Électrik ?", answer: ["sol","type sol","ground"], diff: "easy", diffLabel: "PADAWAN" },
  { text: "Combien de touches sur un clavier QWERTZ standard ?", answer: ["105","102","104","106"], diff: "easy", diffLabel: "PADAWAN" },
  { text: "En quelle année le Brésil a remporté sa dernière Coupe du Monde ?", answer: ["2002"], diff: "easy", diffLabel: "PADAWAN" },
  { text: "Dans Wakfu, quel est le nom de la classe qui manipule le temps ?", answer: ["xélor","xelor"], diff: "easy", diffLabel: "PADAWAN" },
  { text: "Quel pays a remporté le plus de Coupes du Monde de football ?", answer: ["brésil","bresil"], diff: "easy", diffLabel: "PADAWAN" },
  // CHASSEUR 11-20
  { text: "Qui accompagne Sacha dans Pokémon la ligue Indigo ?", answer: ["pierre et ondine","ondine et pierre"], diff: "medium", diffLabel: "CHASSEUR" },
  { text: "En quelle année est sorti le premier iPhone ?", answer: ["2007"], diff: "medium", diffLabel: "CHASSEUR" },
  { text: "Quel langage de programmation a été créé par Guido van Rossum ?", answer: ["python"], diff: "medium", diffLabel: "CHASSEUR" },
  { text: "Que vaut 2 puissance 10 ?", answer: ["1024"], diff: "medium", diffLabel: "CHASSEUR" },
  { text: "Quelle commande Linux affiche le répertoire courant ?", answer: ["pwd"], diff: "medium", diffLabel: "CHASSEUR" },
  { text: "Combien de combattants dans Super Smash Bros Ultimate avec les DLC ?", answer: ["86"], diff: "medium", diffLabel: "CHASSEUR" },
  { text: "Combien de couleurs sur un Rubik's cube ?", answer: ["6"], diff: "medium", diffLabel: "CHASSEUR" },
  { text: "Dans Pokémon, quel est le légendaire sur la boîte de Pokémon Rouge ?", answer: ["dracaufeu","charizard"], diff: "medium", diffLabel: "CHASSEUR" },
  { text: "Quelle est la hauteur totale des mondes Minecraft ?", answer: ["384 blocs","384"], diff: "medium", diffLabel: "CHASSEUR" },
  { text: "En Valais, quel est le nom du vin blanc le plus connu ?", answer: ["fendant"], diff: "medium", diffLabel: "CHASSEUR" },
  // NERD 21-30
  { text: "Quelle est la première règle du Fight Club ?", answer: ["on ne parle pas du fight club","ne pas parler du fight club"], diff: "hard", diffLabel: "NERD CONFIRMÉ" },
  { text: "Quelle est la superficie de Penthalaz ?", answer: ["3.87 km2","3,87 km2","3.87","3,87"], diff: "hard", diffLabel: "NERD CONFIRMÉ" },
  { text: "Quel bloc Minecraft permettait autrefois de dupliquer des objets via des bugs ?", answer: ["piston","les pistons","pistons"], diff: "hard", diffLabel: "NERD CONFIRMÉ" },
  { text: "Qui a inventé le World Wide Web ?", answer: ["tim berners-lee","berners-lee","timothy berners-lee"], diff: "hard", diffLabel: "NERD CONFIRMÉ" },
  { text: "Quel Pokémon possède des formes basées sur les lettres de l'alphabet ?", answer: ["zarbi","unown"], diff: "hard", diffLabel: "NERD CONFIRMÉ" },
  { text: "Dans Dune, comment s'appelle la planète désertique ?", answer: ["arrakis"], diff: "hard", diffLabel: "NERD CONFIRMÉ" },
  { text: "Fréquence d'horloge du processeur Intel 4004 original ?", answer: ["740 khz","740khz","740"], diff: "hard", diffLabel: "NERD CONFIRMÉ" },
  { text: "Quel est le nom du premier jeu Pokémon sur Nintendo DS ?", answer: ["pokemon dash","pokémon dash"], diff: "hard", diffLabel: "NERD CONFIRMÉ" },
  { text: "Dans Fullmetal Alchemist, quelle est la règle fondamentale de l'alchimie ?", answer: ["l'échange équivalent","échange équivalent","equivalence"], diff: "hard", diffLabel: "NERD CONFIRMÉ" },
  { text: "Dans Attack on Titan, comment s'appelle l'équipement qui permet de voler ?", answer: ["odm","équipement odm","omni-directionnel","manœuvre tridimensionnelle"], diff: "hard", diffLabel: "NERD CONFIRMÉ" },
  // ÜBERGEEK 31-40
  { text: "Quelle est la masse atomique du plomb (Pb) en u.m.a. ?", answer: ["207","207.2","207,2"], diff: "expert", diffLabel: "ÜBERGEEK" },
  { text: "Quel théorème de Gödel stipule qu'il existe des vérités non démontrables ?", answer: ["théorème d'incomplétude","incomplétude","gödel"], diff: "expert", diffLabel: "ÜBERGEEK" },
  { text: "Longueur d'onde de la lumière verte (approximatif, en nm) ?", answer: ["550","540","530","520","560"], diff: "expert", diffLabel: "ÜBERGEEK" },
  { text: "Dans TCP/IP, quel en-tête indique le nombre de sauts restants ?", answer: ["ttl","time to live"], diff: "expert", diffLabel: "ÜBERGEEK" },
  { text: "En cryptographie RSA, que représente la lettre 'E' ?", answer: ["exposant public","public exponent","exposant"], diff: "expert", diffLabel: "ÜBERGEEK" },
  { text: "Capacité maximale théorique d'un DVD simple couche en Go ?", answer: ["4.7","4,7"], diff: "expert", diffLabel: "ÜBERGEEK" },
  { text: "Quel développeur a créé le noyau Linux en 1991 ?", answer: ["linus torvalds","torvalds"], diff: "expert", diffLabel: "ÜBERGEEK" },
  { text: "Quelle est la constante de Planck (valeur approchée en J·s) ?", answer: ["6.626e-34","6,626e-34","6.63e-34","6,63e-34"], diff: "expert", diffLabel: "ÜBERGEEK" },
  { text: "Quelle est la distance parcourue par Artemis II lors de son vol d'avril 2026 ?", answer: ["1126922","1 126 922","1'126'922","1126922 km"], diff: "expert", diffLabel: "ÜBERGEEK" },
  { text: "En parapente, que signifie SIV ?", answer: ["simulation d'incidents en vol","simulation incidents en vol"], diff: "expert", diffLabel: "ÜBERGEEK" },
];

const GAGES = [
  { emoji: "🍺", label: "Cul sec !", text: "Cul sec ton verre sans t'arrêter !" },
  { emoji: "🥃", label: "Shot vodka", text: "Un shot de vodka, maintenant, devant tout le monde !" },
  { emoji: "🎤", label: "Pokémon !", text: "Chante LE PLUS FORT POSSIBLE le générique de Pokémon en public !" },
  { emoji: "🍴", label: "Surprise chef", text: "Goûte la surprise du chef… 😈 (préparée par le groupe !)" },
  { emoji: "💃", label: "Danse solo", text: "Danse solo 30 secondes, le groupe choisit la musique !" },
  { emoji: "🐔", label: "Imite poule", text: "Traverse la pièce en imitant une poule, à fond, avec les bruits !" },
  { emoji: "🍺", label: "Cul sec !", text: "Cul sec ton verre sans t'arrêter !" },
  { emoji: "🤼", label: "Bras de fer", text: "Bras de fer contre le plus costaud du groupe. Tu perds → tu bois !" },
  { emoji: "🫦", label: "Compliment", text: "Tu fais un compliment ultra sérieux à un inconnu. Pas le choix !" },
  { emoji: "🥃", label: "Shot vodka", text: "Un shot de vodka, maintenant, devant tout le monde !" },
  { emoji: "💬", label: "Accent imposé", text: "Tu parles avec l'accent que le groupe te choisit jusqu'à la prochaine question !" },
  { emoji: "🍋", label: "Citron pur", text: "Tu croques un quartier de citron sans grimacer. Tu grimaces → tu bois !" },
  { emoji: "🙌", label: "Mains dos", text: "Tu finis ton verre les mains dans le dos. Bonne chance !" },
  { emoji: "👃", label: "Fais rire", text: "Tu dois faire rire quelqu'un du groupe sans parler et sans le toucher. T'y arrives pas → tu bois !" },
];

const SEG_COLORS = ["#ff2d55","#ff9f0a","#ffd60a","#00e676","#00e5ff","#bf5af2","#ff6b9d","#40c4ff","#ff6b35","#32d74b","#64d2ff","#ff375f","#c84b31","#e8a020"];

// ── NORMALIZE ─────────────────────────────────────────────────────────────────
function norm(s) {
  return s.toLowerCase().trim()
    .normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .replace(/[^a-z0-9\s.]/g,"").replace(/\s+/g," ");
}

// ── WHEEL COMPONENT ───────────────────────────────────────────────────────────
function SpinWheel({ onResult }) {
  const canvasRef = useRef(null);
  const angleRef = useRef(-Math.PI / 2);
  const spinningRef = useRef(false); // true = roue en rotation libre
  const stoppingRef = useRef(false); // true = phase de ralentissement
  const rafRef = useRef(null);
  const autoStopRef = useRef(null);
  const winnerIdxRef = useRef(null);
  const speedRef = useRef(0);
  const [phase, setPhase] = useState("idle"); // idle | spinning | stopping
  const N = GAGES.length;
  const ARC = (2 * Math.PI) / N;

  const draw = useCallback((angle) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const cx = W / 2, cy = W / 2, R = cx - 8;

    ctx.clearRect(0, 0, W, W);

    // Shadow glow
    ctx.save();
    ctx.shadowColor = "rgba(255,214,10,0.4)";
    ctx.shadowBlur = 20;
    ctx.beginPath();
    ctx.arc(cx, cy, R + 2, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255,214,10,0.3)";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.restore();

    for (let i = 0; i < N; i++) {
      const start = angle + i * ARC;
      const end = start + ARC;
      const mid = start + ARC / 2;

      // Segment fill
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, R, start, end);
      ctx.closePath();
      ctx.fillStyle = SEG_COLORS[i];
      ctx.fill();
      ctx.strokeStyle = "#0a0a0f";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Emoji
      ctx.save();
      ctx.translate(cx + Math.cos(mid) * R * 0.68, cy + Math.sin(mid) * R * 0.68);
      ctx.font = "20px serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(GAGES[i].emoji, 0, 0);
      ctx.restore();

      // Label text
      ctx.save();
      ctx.translate(cx + Math.cos(mid) * R * 0.38, cy + Math.sin(mid) * R * 0.38);
      ctx.rotate(mid + Math.PI / 2);
      ctx.font = "bold 9px 'Rajdhani', sans-serif";
      ctx.fillStyle = "rgba(0,0,0,0.85)";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const words = GAGES[i].label.split(" ");
      words.forEach((w, wi) => ctx.fillText(w, 0, (wi - (words.length - 1) / 2) * 11));
      ctx.restore();
    }

    // Center cap
    ctx.beginPath();
    ctx.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx.fillStyle = "#0a0a0f";
    ctx.fill();
    ctx.strokeStyle = "#ffd60a";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.font = "16px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("🎡", cx, cy + 1);
  }, [N, ARC]);

  useEffect(() => {
    draw(angleRef.current);
  }, [draw]);

  function getSegmentAtPointer(angle) {
    const pointerAngle = 3 * Math.PI / 2;
    const relative = ((pointerAngle - angle) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
    return Math.floor(relative / ARC) % N;
  }

  function snapToSegmentCenter(idx) {
    // Compute angle so segment idx is exactly at pointer (top)
    const pointerAngle = 3 * Math.PI / 2;
    return pointerAngle - (idx * ARC + ARC / 2);
  }

  function handleSpin() {
    if (stoppingRef.current) return;

    if (!spinningRef.current) {
      // ── PHASE 1 : lancer la roue en rotation libre ──
      spinningRef.current = true;
      stoppingRef.current = false;
      speedRef.current = 0.28 + Math.random() * 0.06; // vitesse initiale rapide
      setPhase("spinning");

      // Accélération progressive sur ~1s puis vitesse constante
      const accelStart = performance.now();
      const accelDuration = 800;
      const topSpeed = speedRef.current;

      function freeFrame(now) {
        if (!spinningRef.current) return;
        const t = Math.min((now - accelStart) / accelDuration, 1);
        const currentSpeed = topSpeed * (0.4 + 0.6 * t); // démarre à 40% de la vitesse max
        angleRef.current += currentSpeed;
        draw(angleRef.current);
        rafRef.current = requestAnimationFrame(freeFrame);
      }
      rafRef.current = requestAnimationFrame(freeFrame);

      // Sécurité : arrêt automatique après 10 secondes
      autoStopRef.current = setTimeout(() => {
        if (spinningRef.current && !stoppingRef.current) {
          triggerStop();
        }
      }, 10000);

    } else {
      // ── PHASE 2 : l'utilisateur appuie → on ralentit et on snap ──
      triggerStop();
    }
  }

  function triggerStop() {
    if (stoppingRef.current) return;
    stoppingRef.current = true;
    spinningRef.current = false;
    if (autoStopRef.current) clearTimeout(autoStopRef.current);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setPhase("stopping");

    // Tirage du gagnant au moment du stop
    const winnerIdx = getSegmentAtPointer(angleRef.current);
    winnerIdxRef.current = winnerIdx;
    const targetAngle = snapToSegmentCenter(winnerIdx);

    // Normalise pour aller dans la bonne direction (toujours en avant)
    let delta = targetAngle - (angleRef.current % (2 * Math.PI));
    if (delta < 0) delta += 2 * Math.PI;
    if (delta > Math.PI) delta -= 2 * Math.PI; // chemin le plus court
    const finalAngle = angleRef.current + delta + 2 * Math.PI; // 1 tour de ralentissement
    const startAngle = angleRef.current;
    const totalDelta = finalAngle - startAngle;
    const duration = 1800 + Math.random() * 400;
    const startTime = performance.now();

    function easeOut(t) { return 1 - Math.pow(1 - t, 4); }

    function stopFrame(now) {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      angleRef.current = startAngle + totalDelta * easeOut(t);
      draw(angleRef.current);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(stopFrame);
      } else {
        stoppingRef.current = false;
        setPhase("idle");
        setTimeout(() => onResult(winnerIdxRef.current), 400);
      }
    }
    rafRef.current = requestAnimationFrame(stopFrame);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      {/* Pointer */}
      <div style={{ position: "relative", width: 300, height: 300 }}>
        {/* Triangle pointer at top */}
        <div style={{
          position: "absolute", top: -6, left: "50%", transform: "translateX(-50%)",
          width: 0, height: 0,
          borderLeft: "13px solid transparent",
          borderRight: "13px solid transparent",
          borderTop: "26px solid #ff2d55",
          filter: "drop-shadow(0 0 8px #ff2d55)",
          zIndex: 10,
        }} />
        <canvas ref={canvasRef} width={300} height={300} style={{ borderRadius: "50%", display: "block" }} />
      </div>
      <button
        onClick={handleSpin}
        disabled={phase === "stopping"}
        style={{
          background: phase === "idle" ? "#ffd60a" : phase === "spinning" ? "#ff2d55" : "#333350",
          color: "#0a0a0f",
          border: "none",
          borderRadius: 3,
          padding: "14px 36px",
          fontFamily: "'Press Start 2P', monospace",
          fontSize: 11,
          cursor: phase === "stopping" ? "not-allowed" : "pointer",
          boxShadow: phase === "spinning" ? "0 0 28px #ff2d55" : phase === "idle" ? "0 0 24px #ffd60a" : "none",
          transition: "all 0.15s",
          letterSpacing: 1,
          opacity: phase === "stopping" ? 0.5 : 1,
        }}
      >
        {phase === "idle" ? "▶ LANCER !" : phase === "spinning" ? "⏹ STOP !" : "⏳ RALENTIT…"}
      </button>
    </div>
  );
}

// ── SCREENS ───────────────────────────────────────────────────────────────────

function StartScreen({ onStart }) {
  return (
    <div style={{ textAlign: "center", padding: "30px 10px" }}>
      <div style={{ fontFamily: "'Press Start 2P'", fontSize: "clamp(13px,3vw,20px)", color: "#00ff88",
        textShadow: "0 0 20px #00ff88, 0 0 40px #00ff88", lineHeight: 1.8, marginBottom: 8 }}>
        ⚡ EVG GEEK QUIZ ⚡
      </div>
      <div style={{ color: "#00e5ff", letterSpacing: 4, fontSize: 15, fontWeight: 700,
        textTransform: "uppercase", marginBottom: 28 }}>40 Questions · Edition Spéciale</div>
      <div style={{ fontSize: 52, marginBottom: 16 }}>🕹️</div>
      <div style={{ fontFamily: "'Press Start 2P'", fontSize: "clamp(9px,2vw,13px)", color: "#00e5ff",
        lineHeight: 2.2, marginBottom: 28 }}>Sauras-tu résister<br/>aux gages ?</div>
      <div style={{ textAlign: "left", background: "#12121a", border: "1px solid #1e1e2e",
        borderRadius: 6, padding: 20, marginBottom: 28 }}>
        {[
          ["📈","40 questions de plus en plus difficiles"],
          ["🟢","Niveau 1–10 : Padawan geek"],
          ["🟡","Niveau 11–20 : Chasseur de bugs"],
          ["🔴","Niveau 21–30 : Nerd confirmé"],
          ["💜","Niveau 31–40 : Übergeek absolu"],
          ["🎡","Mauvaise réponse → la Roue des Gages !"],
          ["❌","Défi foiré → la roue retourne !"],
        ].map(([icon, txt], i) => (
          <div key={i} style={{ display: "flex", gap: 12, padding: "8px 0",
            borderBottom: i < 6 ? "1px solid #1e1e2e" : "none", fontSize: 16, alignItems: "center" }}>
            <span style={{ fontSize: 20 }}>{icon}</span>{txt}
          </div>
        ))}
      </div>
      <Btn color="#00ff88" onClick={onStart} style={{ padding: "16px 40px", fontSize: 12 }}>
        LANCER LE JEU
      </Btn>
    </div>
  );
}

function QuizScreen({ q, idx, correct, wrong, gages, onCorrect, onWrong, onSkip }) {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null); // null | "correct" | "wrong"
  const inputRef = useRef(null);

  useEffect(() => {
    setInput(""); setResult(null);
    setTimeout(() => inputRef.current?.focus(), 80);
  }, [idx]);

  function submit() {
    if (result) return;
    if (!input.trim()) return;
    const userNorm = norm(input);
    const ok = q.answer.some(a => norm(a) === userNorm || userNorm.includes(norm(a)));
    setResult(ok ? "correct" : "wrong");
    if (ok) onCorrect();
  }

  function skip() {
    if (result) return;
    setResult("wrong");
    onSkip();
  }

  const diffColors = { easy:"#00ff88", medium:"#ffd60a", hard:"#ff2d55", expert:"#bf5af2" };
  const pct = Math.max(2, (idx / QUESTIONS.length) * 100);

  return (
    <div>
      {/* Score bar */}
      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
        {[["✓ Correct", correct, "#00ff88"], ["✗ Raté", wrong, "#ff2d55"], ["🎡 Gages", gages, "#ffd60a"]].map(([lbl, val, col]) => (
          <div key={lbl} style={{ flex: 1, minWidth: 100, background: "#12121a", border: "1px solid #1e1e2e",
            borderRadius: 3, padding: "10px 14px", textAlign: "center" }}>
            <div style={{ fontFamily: "'Press Start 2P'", fontSize: 16, color: col,
              textShadow: `0 0 10px ${col}`, marginBottom: 4 }}>{val}</div>
            <div style={{ fontSize: 12, color: "#666680", letterSpacing: 2 }}>{lbl}</div>
          </div>
        ))}
      </div>
      {/* Progress */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
        <span style={{ fontFamily: "'Press Start 2P'", fontSize: 9, color: "#666680", whiteSpace: "nowrap" }}>
          {idx + 1}/40
        </span>
        <div style={{ flex: 1, height: 5, background: "#1e1e2e", borderRadius: 3, overflow: "hidden" }}>
          <div style={{ height: "100%", width: pct + "%", background: "linear-gradient(90deg,#00ff88,#00e5ff)",
            borderRadius: 3, transition: "width .5s", boxShadow: "0 0 8px #00ff88" }} />
        </div>
      </div>
      {/* Card */}
      <div style={{ background: "#12121a", border: "1px solid #1e1e2e", borderRadius: 6,
        padding: 26, position: "relative", animation: "cardIn .3s ease" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2,
          background: "linear-gradient(90deg,#00ff88,#00e5ff,#bf5af2)", borderRadius: "6px 6px 0 0" }} />
        <div style={{ display: "inline-block", padding: "3px 12px", borderRadius: 2, marginBottom: 12,
          fontFamily: "'Press Start 2P'", fontSize: 8,
          background: `${diffColors[q.diff]}22`, border: `1px solid ${diffColors[q.diff]}`,
          color: diffColors[q.diff] }}>
          {q.diffLabel}
        </div>
        <div style={{ fontFamily: "'Press Start 2P'", fontSize: 9, color: "#666680", marginBottom: 12 }}>
          QUESTION {String(idx + 1).padStart(2, "0")}
        </div>
        <div style={{ fontSize: 21, fontWeight: 700, lineHeight: 1.4, marginBottom: 22 }}>{q.text}</div>

        {!result && (
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && submit()}
              placeholder="Ta réponse…"
              style={{ flex: 1, minWidth: 180, background: "#0a0a0f", border: "1px solid #1e1e2e",
                borderRadius: 2, padding: "12px 16px", color: "#e8e8f0", fontSize: 17,
                fontFamily: "Rajdhani, sans-serif", fontWeight: 600, outline: "none" }}
            />
            <Btn color="#00ff88" onClick={submit}>OK</Btn>
            <Btn color="#ff2d55" outline onClick={skip}>💀 PASSE</Btn>
          </div>
        )}

        {result === "correct" && (
          <div style={{ background: "rgba(0,255,136,.1)", border: "1px solid #00ff88",
            borderRadius: 3, padding: "16px 20px", color: "#00ff88", fontSize: 18, fontWeight: 700 }}>
            ✓ Correct ! Bien joué ! 🎉
            <div style={{ marginTop: 14 }}>
              <Btn color="#00e5ff" onClick={onCorrect}>SUIVANT →</Btn>
            </div>
          </div>
        )}

        {result === "wrong" && (
          <div style={{ background: "rgba(255,45,85,.1)", border: "1px solid #ff2d55",
            borderRadius: 3, padding: "16px 20px", color: "#ff2d55", fontSize: 18, fontWeight: 700 }}>
            ✗ Raté ! Bonne réponse : <span style={{ color: "#ffd60a" }}>{q.answer[0]}</span>
            <div style={{ marginTop: 14 }}>
              <Btn color="#ff2d55" onClick={onWrong}>🎡 VOIR LA ROUE</Btn>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function WheelScreen({ correctAnswer, onResult }) {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 500, display: "flex",
      alignItems: "center", justifyContent: "center",
      background: "rgba(0,0,0,.9)", backdropFilter: "blur(8px)" }}>
      <div style={{ background: "#12121a", border: "2px solid #ffd60a", borderRadius: 8,
        padding: "30px 24px 36px", maxWidth: 420, width: "95%", textAlign: "center",
        boxShadow: "0 0 60px rgba(255,214,10,.3)", animation: "popIn .4s cubic-bezier(.34,1.56,.64,1)" }}>
        <div style={{ fontFamily: "'Press Start 2P'", fontSize: "clamp(9px,2vw,12px)",
          color: "#ffd60a", textShadow: "0 0 20px #ffd60a", lineHeight: 1.9, marginBottom: 6 }}>
          💀 RATÉ !<br/>LA ROUE DES GAGES !
        </div>
        <div style={{ fontSize: 14, color: "#666680", marginBottom: 20 }}>
          Bonne réponse : <span style={{ color: "#ffd60a", fontWeight: 700 }}>{correctAnswer}</span>
        </div>
        <SpinWheel onResult={onResult} />
      </div>
    </div>
  );
}

function GageScreen({ gage, onSuccess, onFail }) {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 600, display: "flex",
      alignItems: "center", justifyContent: "center",
      background: "rgba(0,0,0,.92)", backdropFilter: "blur(8px)" }}>
      <div style={{ background: "#12121a", border: "2px solid #ff2d55", borderRadius: 8,
        padding: "32px 26px 36px", maxWidth: 460, width: "95%", textAlign: "center",
        boxShadow: "0 0 60px rgba(255,45,85,.35)", animation: "popIn .35s cubic-bezier(.34,1.56,.64,1)" }}>
        <div style={{ fontFamily: "'Press Start 2P'", fontSize: "clamp(9px,2vw,12px)",
          color: "#ff2d55", textShadow: "0 0 20px #ff2d55", lineHeight: 1.9, marginBottom: 20 }}>
          🎯 TON GAGE !
        </div>
        <div style={{ background: "rgba(255,45,85,.07)", border: "1px solid rgba(255,45,85,.25)",
          borderRadius: 6, padding: "22px 18px", marginBottom: 28 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>{gage.emoji}</div>
          <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.4, color: "#e8e8f0" }}>{gage.text}</div>
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Btn color="#00ff88" onClick={onSuccess} style={{ padding: "14px 28px", fontSize: 10 }}>
            ✅ DÉFI RÉUSSI !
          </Btn>
          <Btn color="#ff2d55" onClick={onFail} style={{ padding: "14px 28px", fontSize: 10 }}>
            ❌ IL A FOIRÉ !
          </Btn>
        </div>
      </div>
    </div>
  );
}

function EndScreen({ correct, wrong, gages, onRestart }) {
  const pct = Math.round((correct / QUESTIONS.length) * 100);
  const msg = pct >= 80 ? "🏆 ÜBERGEEK TOTAL ! Chapeau bas."
    : pct >= 60 ? "🎮 Sérieux niveau geek, bien joué !"
    : pct >= 40 ? "🤓 Faut encore bosser, mais y'a du potentiel."
    : "💀 La roue a bien tourné ce soir… 😂";
  return (
    <div style={{ textAlign: "center", padding: "30px 0" }}>
      <div style={{ fontFamily: "'Press Start 2P'", fontSize: "clamp(12px,3vw,20px)",
        color: "#00ff88", textShadow: "0 0 30px #00ff88", lineHeight: 1.8, marginBottom: 20 }}>
        🏆 GAME OVER 🏆
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 24 }}>
        {[["Correctes", correct, "#00ff88"], ["Ratées", wrong, "#ff2d55"], ["Gages", gages, "#ffd60a"]].map(([lbl, v, c]) => (
          <div key={lbl} style={{ background: "#12121a", border: "1px solid #1e1e2e",
            borderRadius: 4, padding: "18px 8px" }}>
            <div style={{ fontFamily: "'Press Start 2P'", fontSize: "clamp(14px,3vw,26px)",
              color: c, textShadow: `0 0 10px ${c}`, marginBottom: 6 }}>{v}</div>
            <div style={{ fontSize: 12, color: "#666680", textTransform: "uppercase", letterSpacing: 2 }}>{lbl}</div>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 28 }}>{msg}</div>
      <Btn color="#00ff88" onClick={onRestart} style={{ padding: "14px 36px", fontSize: 11 }}>
        🔄 REJOUER
      </Btn>
    </div>
  );
}

// ── BUTTON HELPER ─────────────────────────────────────────────────────────────
function Btn({ color = "#00ff88", outline = false, onClick, children, style = {} }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: "12px 22px",
        fontFamily: "'Press Start 2P', monospace",
        fontSize: 10,
        border: outline ? `1px solid ${color}` : "none",
        borderRadius: 2,
        cursor: "pointer",
        background: outline ? (hov ? `${color}22` : "transparent") : color,
        color: outline ? color : "#0a0a0f",
        boxShadow: hov ? `0 0 18px ${color}` : "none",
        transition: "all .15s",
        letterSpacing: 1,
        textTransform: "uppercase",
        ...style,
      }}
    >{children}</button>
  );
}

// ── APP ───────────────────────────────────────────────────────────────────────

// Screens: start | quiz | wheel | gage | end
export default function App() {
  const [screen, setScreen] = useState("start");
  const [qIdx, setQIdx] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [gagesCount, setGagesCount] = useState(0);
  const [pendingGageIdx, setPendingGageIdx] = useState(null);

  function handleCorrect() {
    if (screen === "quiz") {
      // already counted in QuizScreen callback, just advance
      advance();
    }
  }

  function handleWrong() {
    setScreen("wheel");
  }

  function handleSkip() {
    // wrong already triggered via onSkip → same as wrong
    setScreen("wheel");
  }

  function handleWheelResult(idx) {
    setPendingGageIdx(idx);
    setScreen("gage");
  }

  function handleGageSuccess() {
    setGagesCount(g => g + 1);
    setPendingGageIdx(null);
    advance();
  }

  function handleGageFail() {
    // Spin again — go back to wheel
    setScreen("wheel");
  }

  function advance() {
    const next = qIdx + 1;
    if (next >= QUESTIONS.length) setScreen("end");
    else { setQIdx(next); setScreen("quiz"); }
  }

  function restart() {
    setQIdx(0); setCorrect(0); setWrong(0); setGagesCount(0);
    setPendingGageIdx(null); setScreen("quiz");
  }

  const [showReset, setShowReset] = useState(false);
  const [resetCode, setResetCode] = useState("");
  const [resetError, setResetError] = useState(false);

  function handleResetSubmit() {
    if (resetCode === "Pomidor24") {
      setResetCode(""); setResetError(false); setShowReset(false);
      setQIdx(0); setCorrect(0); setWrong(0); setGagesCount(0);
      setPendingGageIdx(null); setScreen("start");
    } else {
      setResetError(true);
      setTimeout(() => setResetError(false), 1500);
    }
  }

  const q = QUESTIONS[qIdx];

  return (
    <div style={{
      background: "#0a0a0f", minHeight: "100vh", color: "#e8e8f0",
      fontFamily: "'Rajdhani', sans-serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Rajdhani:wght@400;600;700&display=swap');
        @keyframes cardIn { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        @keyframes popIn { from { transform:scale(.7); opacity:0; } to { transform:scale(1); opacity:1; } }
        * { box-sizing: border-box; margin:0; padding:0; }
        body { background: #0a0a0f; }
        input::placeholder { color: #444460; }
      `}</style>

      {/* Scanlines */}
      <div style={{ position:"fixed", inset:0, zIndex:999, pointerEvents:"none",
        background:"repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,255,136,.012) 2px,rgba(0,255,136,.012) 4px)" }} />
      {/* Grid */}
      <div style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none",
        backgroundImage:"linear-gradient(rgba(0,229,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,229,255,.04) 1px,transparent 1px)",
        backgroundSize:"40px 40px" }} />

      <div style={{ position:"relative", zIndex:1, maxWidth:780, margin:"0 auto", padding:"16px 16px 40px" }}>

        {screen === "start" && <StartScreen onStart={() => setScreen("quiz")} />}

        {(screen === "quiz" || screen === "wheel" || screen === "gage") && q && (
          <QuizScreen
            q={q}
            idx={qIdx}
            correct={correct}
            wrong={wrong}
            gages={gagesCount}
            onCorrect={() => { setCorrect(c => c + 1); advance(); }}
            onWrong={() => { setWrong(w => w + 1); setScreen("wheel"); }}
            onSkip={() => { setWrong(w => w + 1); setScreen("wheel"); }}
          />
        )}

        {screen === "wheel" && (
          <WheelScreen
            correctAnswer={q?.answer[0]}
            onResult={handleWheelResult}
          />
        )}

        {screen === "gage" && pendingGageIdx !== null && (
          <GageScreen
            gage={GAGES[pendingGageIdx]}
            onSuccess={handleGageSuccess}
            onFail={handleGageFail}
          />
        )}

        {screen === "end" && (
          <EndScreen correct={correct} wrong={wrong} gages={gagesCount} onRestart={restart} />
        )}

        {/* RESET — fixed bottom-right, always on top */}
        <div style={{
          position: "fixed", bottom: 16, right: 16, zIndex: 1100,
          display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8,
        }}>
          {showReset && (
            <div style={{
              background: "#12121a", border: "1px solid #ff2d55", borderRadius: 6,
              padding: "14px 16px", display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-end",
              boxShadow: "0 0 30px rgba(255,45,85,.3)",
            }}>
              <div style={{ fontFamily:"'Press Start 2P'", fontSize:9, color:"#ff2d55" }}>CODE ADMIN</div>
              <div style={{ display:"flex", gap:8 }}>
                <input
                  autoFocus
                  type="password"
                  value={resetCode}
                  onChange={e => setResetCode(e.target.value)}
                  onKeyDown={e => { if(e.key==="Enter") handleResetSubmit(); if(e.key==="Escape"){ setShowReset(false); setResetCode(""); setResetError(false); } }}
                  placeholder="••••••••"
                  style={{
                    background:"#0a0a0f",
                    border:`1px solid ${resetError ? "#ff2d55" : "#444460"}`,
                    borderRadius:2, padding:"9px 12px",
                    color: resetError ? "#ff2d55" : "#e8e8f0",
                    fontFamily:"Rajdhani,sans-serif", fontSize:16, fontWeight:600,
                    outline:"none", width:140,
                    boxShadow: resetError ? "0 0 10px rgba(255,45,85,.5)" : "none",
                    transition: "all .2s",
                  }}
                />
                <Btn color="#ff2d55" onClick={handleResetSubmit} style={{ padding:"9px 14px", fontSize:9 }}>OK</Btn>
              </div>
              {resetError && (
                <div style={{ fontFamily:"'Press Start 2P'", fontSize:7, color:"#ff2d55" }}>
                  ✗ CODE INCORRECT
                </div>
              )}
            </div>
          )}
          <button
            onClick={() => { setShowReset(s => !s); setResetCode(""); setResetError(false); }}
            style={{
              background: showReset ? "#ff2d55" : "#12121a",
              border: `1px solid ${showReset ? "#ff2d55" : "#333350"}`,
              borderRadius: 4, color: showReset ? "#0a0a0f" : "#555570",
              fontFamily: "'Press Start 2P'", fontSize: 8,
              padding: "9px 14px", cursor: "pointer", letterSpacing: 1,
              boxShadow: showReset ? "0 0 16px rgba(255,45,85,.5)" : "none",
              transition: "all .2s",
            }}
          >{showReset ? "✕ ANNULER" : "🔒 RESET"}</button>
        </div>

      </div>
    </div>
  );
}
