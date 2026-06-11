import React from 'react'

// Geste "balayage gauche → droite depuis le bord gauche" = retour arrière.
// Alternative tactile au bouton retour (comportement iOS natif).
//
// - On démarre le suivi seulement si le doigt part près du bord gauche
//   (évite les conflits avec les listes horizontales : stories, chips…).
// - On déclenche `onBack` si le déplacement horizontal dépasse le seuil
//   et que le mouvement reste majoritairement horizontal.
export function useSwipeBack(onBack, { edge = 32, threshold = 80 } = {}) {
  React.useEffect(() => {
    if (typeof onBack !== 'function') return

    let startX = 0
    let startY = 0
    let tracking = false

    const onStart = (e) => {
      const t = e.touches && e.touches[0]
      if (!t) return
      if (t.clientX <= edge) {
        tracking = true
        startX = t.clientX
        startY = t.clientY
      } else {
        tracking = false
      }
    }

    const onEnd = (e) => {
      if (!tracking) return
      tracking = false
      const t = e.changedTouches && e.changedTouches[0]
      if (!t) return
      const dx = t.clientX - startX
      const dy = Math.abs(t.clientY - startY)
      // Balayage vers la droite, net, et pas trop vertical
      if (dx > threshold && dy < 70) onBack()
    }

    document.addEventListener('touchstart', onStart, { passive: true })
    document.addEventListener('touchend', onEnd, { passive: true })
    return () => {
      document.removeEventListener('touchstart', onStart)
      document.removeEventListener('touchend', onEnd)
    }
  }, [onBack, edge, threshold])
}
