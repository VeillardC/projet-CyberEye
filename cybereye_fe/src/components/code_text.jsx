//rend les segments entre backticks cliquable et encadrés
//quand l'utilisateur clique sur un segment, le texte est copié dans le presse-papiers


export default function CodeText({ text }) {
  // si aucun texte ou aucun backtick, affiche le texte brut
  if (!text) return <>{text}</>

  // vérifie si le texte contient des backticks
  if (!text.includes('`')) return <>{text}</>

  // copie le texte dans le presse-papiers au clic
  const handleCopy = (e, content) => {
    e.stopPropagation()
    navigator.clipboard.writeText(content).then(() => {
      // feedback visuel temporaire sur le bouton cliqué
      const btn = e.currentTarget
      btn.style.background = 'var(--accent)'
      btn.style.color = '#fff'
      setTimeout(() => {
        btn.style.background = ''
        btn.style.color = ''
      }, 300)
    }).catch(() => {
      // fallback si clipboard API non disponible
      const textarea = document.createElement('textarea')
      textarea.value = content
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    })
  }

  // découpe le texte aux backticks et rend chaque segment
  const parts = text.split(/`([^`]+)`/g)

  return (
    <>
      {parts.map((part, i) => {
        // les segments avec backticks (impairs) sont du code cliquable
        if (i % 2 === 1) {
          // la regex capture déjà le contenu sans les backticks
          const content = part
          return (
            <span
              key={i}
              className="code-inline"
              onClick={(e) => handleCopy(e, content)}
              title="Cliquer pour copier"
            >
              {content}
            </span>
          )
        }
        // segments normaux (pairs) affichés tels quels
        return <span key={i}>{part}</span>
      })}
    </>
  )
}
