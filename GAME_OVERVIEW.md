# 🎮 SPACE DODGE - Game Overview

## 📺 Cum Arată Jocul

```
┌─────────────────────────────────────────────────────┐
│           🚀 SPACE DODGE 🚀                         │
│  ⬆ Folosește SĂGEȚILE sau MOUSE pentru a naviga! ⬇ │
│   Evitează obstacolele roșii și colectează stelule  │
└─────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────┐
│ SCOR: [123]          [▶ Start Joc]        Level: 12 │
│                                                       │
│ ⭐ ⭐ ⭐ ⭐ ⭐ ⭐ ⭐ ⭐  (Stele de fundal)           │
│                                                       │
│      🟦 (Player)      🔴 (Obstacle)   ⭐ (PowerUp)  │
│                     🔴                               │
│                          🔴                          │
│                                🔴                    │
│                                                       │
│      💡 Obține 5 puncte bonus pentru fiecare stea!  │
└──────────────────────────────────────────────────────┘
```

---

## 🎨 Culori & Design

```
Background:      Gradient #0b0e14 → #1a1f2e
Player:          Cyan (drawImage player.jfif)
Obstacles:       Red Gradient (#ff4d4d → #cc0000)
PowerUps:        Gold Stars (#FFD700)
UI:              Cyan text (#00d4ff)
Accent:          Magenta (#ff0080) per GLITCH effect
Text Shadow:     Neon cyan + magenta
```

---

## ⚙️ Gameplay Mechanics

### Controale
```
Tastatură:
  ⬆ ArrowUp    → Se mișcă în sus
  ⬇ ArrowDown  → Se mișcă în jos

Mouse:
  🖱 Mișcă mouse pe canvas → Player urmărește Y
```

### Scor & Nivel
```
+1 punct  = Evita un obstacol (trece în stânga)
+5 puncte = Colectează o stea aurie (PowerUp)

Level UP = la fiecare 10 puncte
→ Viteza obstacole crește
→ Spawn mai frecvent
→ Dificultate progresivă
```

### Game Over
```
Lovești obstacol → GAME OVER
Se afișează:
- Final Score
- Current Level
- Best Score (salvat local)
- Buton pentru replay
```

---

## 🎬 Animații Implementate

### CSS Animations
```
1. Glitch Effect (Titlu)     - Text shadow duplicate
2. Slide Down Header         - Header enters from top
3. Fade In Up (Subtitlu)     - Fade in upward
4. Game Container Pulse      - Glow pulsing
5. Score Box Bounce          - Scale animation
6. Score Flash               - Number feedback
7. Tip Pulse                 - Instrucțiuni blink
8. Slide Up Footer           - Footer appears
9. Button Hover Effects      - Scale + filter
10. Keyframe transitions     - Smooth animations
```

### Canvas Animations
```
1. Player Rotation           - Rotates when moving
2. Obstacle Rotation         - Spin continuously
3. PowerUp Pulse             - Scale in/out
4. Star Twinkling            - Opacity variation
5. Particle Motion            - Gravity simulation
6. Gradient Backgrounds      - Dynamic colors
7. Shadow Effects            - Glow render
```

---

## 🔥 Efecte Vizuale Speciale

### CSS Filters Active
```
Canvas:
  • contrast(1.15) - Contrast aumentat
  • brightness(1.1) - Iluminare
  • saturate(1.2) - Culori mai vii

Button Hover:
  • hue-rotate(20deg) - Schimbare culoare
  • saturate(1.3) - Saturație

Backdrop:
  • blur(10px) - Efect blur pe UI
```

### Efecte Canvas 2D
```
• Gradients (linear + radial)
• Shadows & Blur
• Transformări (translate, rotate, scale)
• Canvas context save/restore
• Composite operations
```

---

## 🧠 Logică OOP

### Clase & Responsabilități

```
┌─────────────────────────────────────────┐
│             Game Objects                │
├─────────────────────────────────────────┤
│ Player: Controllable character          │
│ Obstacle: Enemy to avoid                │
│ PowerUp: Bonus to collect               │
│ Star: Background decoration             │
│ Particle: Visual effects                │
└─────────────────────────────────────────┘

Each class has:
  → constructor()  : Inițializare
  → draw()        : Render pe canvas
  → update()      : Logică per frame
```

---

## ⏱️ Timing Sistem

### RequestAnimationFrame (60 FPS)
```
animate() loop:
  1. Clear canvas
  2. Draw background
  3. Update & draw stars
  4. Update & draw player
  5. Update & draw obstacles
  6. Collision detection
  7. Update & draw PowerUps
  8. Update & draw particles
  9. Request next frame
```

### setTimeout (Obstacle Spawn)
```
Initial: 2000ms
Every obstacle: -10ms (decreases)
Every level: -100ms (decreases faster)

Result: Faster difficulty = More obstacles
```

### setInterval (PowerUp Spawn)
```
Interval: 3000ms (3 seconds)
Chance: 30% per interval
Result: Random PowerUps appear
```

---

## 💾 State Management

### Game Variables
```javascript
score       - Punctaje jucător
level       - Nivelul curent
gameRunning - Bool: game in progress?
highScore   - Salvat în localStorage
player      - Instance Player
obstacles[] - Array Obstacle instances
powerUps[]  - Array PowerUp instances
particles[] - Array Particle instances
```

### Frame Data
```javascript
per frame:
  • Player position & angle
  • Obstacle position & rotation
  • Collision checks
  • Particle physics
  • Level calculations
```

---

## 🎁 Feature List

### Bază Joc
- ✅ Player controllabil
- ✅ Obstacole random
- ✅ Detecție coliziuni
- ✅ Scor & Level

### Bază Grafica
- ✅ Canvas rendering
- ✅ Gradient backgrounds
- ✅ Shadow effects
- ✅ Star field

### Avansate
- ✅ PowerUp system
- ✅ Particle effects
- ✅ Dynamic difficulty
- ✅ High score save
- ✅ Mouse control
- ✅ CSS animations
- ✅ Responsive UI

---

## 📊 Performanță

### Optimizări
```
RAF Loop:        60 FPS smooth
Canvas Clearing: Per frame
Object Pooling:  Particles recycled
Collision:       O(n) AABB check
Memory:          ~5-10MB typical
```

### Compatible
```
✅ Chrome        (Latest)
✅ Firefox       (Latest)
✅ Safari        (Latest)
✅ Edge          (Latest)
✅ Mobile        (Touch support)
```

---

## 📱 Responsive Breakpoints

```
Desktop (900px+):     Full size
Tablet (600-900px):   Adjusted font
Mobile (<600px):      Stacked layout
```

---

## 🏆 Gameplay Loop

```
START JOCUL
    ↓
PLAYER CONTROLEAZA PLAYER
    ↓
OBSTACOLE SE SPAWN
    ↓
POWERUPS SPAWN OCAZIONAL
    ↓
EVITA OBSTACOLE
    ↓
COLECTEAZĂ STELE (bonus)
    ↓
SCORUL CREȘTE
    ↓
FIECARE 10 PUNCTE = LEVEL UP
    ↓
ATINGI OBSTACOL?
    → DA: GAME OVER → SHOW SCORE
    → NU: CONTINUE JOC
```

---

## 🎨 Visual Hierarchy

```
1. Titlu (Cel mai mare - GLITCH effect)
2. Canvas (Focal point - Game action)
3. Score (Top-left - Current status)
4. Button (Clear action call)
5. Instructions (Subtle - Guidance)
6. Footer (Less important - Credits)
```

---

## 🔊 User Feedback

```
Action              Feedback
─────────────────────────────────
Evita obstacol      Score +1 (flash)
Colectează stea     Score +5 (glow)
Level Up            Particles explosion
Game Over           Screen overlay + text
Button Hover        Scale + hue-rotate
Mouse Move          Player follows
Key Press           Player rotates
```

---

## 💡 Design Patterns

### Utilizate:
- **Class Pattern** - OOP design
- **Observer Pattern** - Event listeners
- **Singleton** - Single canvas context
- **Factory** - Obstacle creation
- **State Pattern** - gameRunning variable

---

## 🌟 Special Effects Showcase

```
GLITCH EFFECT        GRADIENT FILL       SHADOW GLOW
────────────         ─────────────       ───────────
Text shadow          Obstacole           Buton hover
Duplicate layers     Player             Canvas edge
Cyan + Magenta       PowerUp shadows    Pulsing box
Animated            Smooth blend        Dynamic range
```

---

**Creat cu ❤️ - Evaluare Nr. 2 - Animații Web**
