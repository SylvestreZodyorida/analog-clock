# 🕐 Horloge Analogique

Horloge analogique moderne avec affichage numérique et mode sombre.

## ✨ Fonctionnalités

- ⏰ Horloge analogique avec aiguilles animées
- 🔢 Affichage numérique en temps réel
- 📅 Date complète en français
- 🌙 Mode sombre/clair
- 🎨 Design élégant et minimaliste

## 🚀 Utilisation

1. L'horloge s'affiche automatiquement au chargement
2. L'aiguille des secondes se déplace en temps réel
3. L'aiguille des minutes se déplace chaque minute
4. L'aiguille des heures se déplace chaque heure
5. Cliquez sur "Mode Sombre" pour changer de thème

## 🎨 Design

- Cercle élégant avec bordure épaisse
- Marqueurs aux positions 12, 3, 6, 9
- Aiguilles de différentes tailles et couleurs
- Point central décoratif
- Affichage numérique en dessous

## 🛠️ Technologies

- HTML5
- CSS3 (Transform, Animations)
- JavaScript (Timer, Date API)
- Font Awesome

## ⏱️ Précision

- Mise à jour toutes les secondes
- Calcul précis des angles
- Rotation fluide des aiguilles

## 🌙 Thème Sombre

- Fond sombre dégradé
- Cadran de l'horloge sombre
- Texte blanc
- Aiguilles claires

## 📱 Responsive

- Taille adaptative pour mobile
- Affichage optimisé selon l'écran
- Maintenance des proportions

## 💡 Détails Techniques

### Calcul des Angles
```javascript
const secondAngle = (seconds / 60) * 360;
const minuteAngle = ((minutes + seconds / 60) / 60) * 360;
const hourAngle = ((hours + minutes / 60 + seconds / 3600) / 12) * 360;
```

### Rotation des Aiguilles
Les aiguilles sont rotées avec `transform: rotate()` en CSS.

## 🌐 Déploiement

- Netlify
- Vercel
- GitHub Pages
- Tout hébergeur statique

## 📄 Licence

MIT License

