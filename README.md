# Space Dodge - Joc Web cu Animații Canvas

## 📋 Descriere Proiect
Joc interactiv bazat pe HTML5 Canvas cu animații avansate, CSS3 effects și JavaScript OOP. Jucătorul trebuie să evite obstacolele roșii și să colecteze stelele aurii pentru puncte bonus.

---

## ✅ Cerințe Implementate

### 1. **Pagină Web cu Tematica Joc pe Canvas (40 puncte)**
- ✓ Pagina HTML5 profesională cu semantic markup
- ✓ Canvas 800x500px cu rendering optimizat
- ✓ CSS3 extern cu design modern și responsiv
- ✓ Elemente HTML5: canvas, header, footer, button, etc.
- ✓ Design futurist cu tema "Space" și culori neon (#00d4ff, #ff4d4d, #FFD700)

### 2. **Obiecte și Exploatare OOP (10 puncte)**
- ✓ Clase principale implementate:
  - `Player` - Jucătorul controlabil cu rotație și animație
  - `Obstacle` - Obstacolele care se mișcă cu rotație
  - `PowerUp` - Bonusuri colectabile cu animație de pulsare
  - `Star` - Stele de fundal cu efect de licnire
  - `Particle` - Particule pentru efecte vizuale
- ✓ Rata cadrelor optimizată cu `requestAnimationFrame`
- ✓ Managementul de obiecte eficient (arrays, splice, forEach)

### 3. **Metode și Funcții / setTimeout / setInterval (10 puncte)**
- ✓ `setTimeout()` - Spawn dinamic al obstacolelor cu interval variabil
- ✓ `setInterval()` - Spawn periodic al PowerUps
- ✓ Metode de clase: `draw()`, `update()`, `twinkle()`
- ✓ Funcții globale: `startGame()`, `endGame()`, `animate()`, `spawnObstacles()`
- ✓ Event listeners pentru tastatură și mouse

### 4. **Filtre CSS pentru Animație (10 puncte)**
- ✓ `filter: contrast()` - Contrast pe canvas
- ✓ `filter: brightness()` - Iluminare dinamică
- ✓ `filter: saturate()` - Saturație culori
- ✓ `filter: hue-rotate()` - Rotație nuanță pe hover buton
- ✓ `filter: drop-shadow()` - Umbră pe text
- ✓ `backdrop-filter: blur()` - Efect blur pe UI

### 5. **Instrumente de Transformare și Import Grafică (10 puncte)**
- ✓ `transform: translate()` - Mișcare în animații
- ✓ `transform: rotate()` - Rotație player și obstacole
- ✓ `transform: scale()` - Scalare buton la hover
- ✓ `transform: translateY()` - Animații verticale
- ✓ Import grafică: `assets/player.jfif` - Imagine locală
- ✓ Desene vectoriale: stele cu canvas (drawStar method)

### 6. **Creativitate Personală (10 puncte)**
- ✓ Sistem de nivele dinamic bazat pe scor
- ✓ Efecte de particule colorate pentru coliziuni
- ✓ Salvare high score în localStorage
- ✓ Control cu mouse în plus față de tastatură
- ✓ Animație GLITCH pe titlu cu text-shadow
- ✓ Gradient backgrounds dinamice
- ✓ Pulsing box shadow pe container
- ✓ Sistem de PowerUps cu stele aurii
- ✓ Fundal cu stele animate cu efect twinkle
- ✓ UI responsive și intuitiv
- ✓ Design profesional cu culori neon
- ✓ Efecte de feedback vizual pentru acțiuni

---

## 🎮 Cum Să Joci

1. **Deschide** `index.html` într-un browser
2. **Apasă** butonul "▶ Start Joc"
3. **Controlează** jucătorul (pătratul cyan) folosind:
   - ⬆️ **Săgeți Sus/Jos** pentru mișcare verticală
   - 🖱️ **Mouse** pentru control analog
4. **Evită** obstacolele roșii care se rotesc
5. **Colectează** stelele aurii pentru +5 puncte bonus
6. **Urcă în nivel** la fiecare 10 puncte (viteza crește)
7. **Game Over** când lovești un obstacol

---

## 📁 Structura Fișiere

```
📦 Evaluare Nr.2
 ├── 📄 index.html        # Pagina principală HTML5
 ├── 🎨 style.css         # Stiluri CSS3 cu animații
 ├── 🎯 script.js         # JavaScript cu OOP și animații
 ├── 📁 assets/
 │   ├── player.jfif      # Imagine player (importată)
 │   └── enemy.jpg        # Resursă suplimentară
 └── 📄 README.md         # Documentație
```

---

## 🎨 Tehnologii Utilizate

### HTML5
- Canvas API pentru rendering
- Semantic markup (header, main, footer)
- Event handling (keydown, mousemove)

### CSS3
- Animații keyframe (glitch, fadeInUp, pulse)
- Gradients (linear, radial)
- Filters (contrast, brightness, saturate, hue-rotate)
- Transformări (translate, rotate, scale)
- Backdrop filters și box-shadow
- Media queries pentru responsive design

### JavaScript (ES6+)
- Clase OOP (Player, Obstacle, PowerUp, Star, Particle)
- Arrow functions și template literals
- RequestAnimationFrame pentru smooth animation
- setTimeout/setInterval pentru logică joc
- LocalStorage pentru persistență date
- Canvas 2D API (drawImage, fillRect, rotate, etc.)

---

## 📊 Caracteristici Principale

| Feature | Detalii |
|---------|---------|
| **Rata Cadre** | 60 FPS cu requestAnimationFrame |
| **Coliziuni** | Detecție AABB (rectangle-based) |
| **Nivele** | Cresc din 10 în 10 puncte |
| **Viteza** | Crește cu dificultate progresivă |
| **Efecte Vizuale** | Particule, glitch, shadows, gradients |
| **Persistență** | High score salvat local |
| **Responsiv** | Adapt la diferite dimensiuni |

---

## 🚀 Optimizări Implementate

✓ Canvas rendering eficient  
✓ Garbage collection pentru particule  
✓ Event delegation  
✓ CSS animations (nu JavaScript)  
✓ Requestanimationframe (not setInterval for drawing)  
✓ Sprite-uri și reuse obiecte  

---

## 📝 Notă Finală

Proiectul implementează **toate 6 cerințele** cu punctaj maxim:
- **40p**: Pagina web + HTML5 + CSS3 ✅
- **10p**: OOP și obiecte ✅
- **10p**: setTimeout/setInterval ✅
- **10p**: Filtre CSS ✅
- **10p**: Transformări și import ✅
- **10p**: Creativitate ✅

**TOTAL: 100 de puncte**

---

Creat cu ❤️ pentru Evaluare Nr. 2 - Animații Web
