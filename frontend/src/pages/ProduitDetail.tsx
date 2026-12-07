import { useParams } from 'react-router-dom'
import CompositionList from '../components/organisms/CompositionList'
import FicheTemplate from '../components/templates/FicheTemplate'
import type { Ingredient, Produit } from '../types'
import { useEffect, useState } from 'react'
import {BACKEND} from '../../../backend/utils'

function ProduitDetail() {
  const { id } = useParams()

    const [produit, setProduit] = useState<Produit | null>(null)
    const [linkedIngredients, setLinkedIngredients] = useState<Ingredient[]>([])

      useEffect(() => {
      // Un seul document pour le produit...
      fetch(`${BACKEND}/produit-${id}`)
        .then(x => x.json())
        .then(data => {
          if (data.error) {
            setProduit(null)
            setLinkedIngredients([])
            return
          }
          const foundProduit = data as Produit
          setProduit(foundProduit)
          // ... puis uniquement les ingrédients qui le composent.
          return fetch(`${BACKEND}/_all_docs?include_docs=true`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ keys: foundProduit.ingredients.map(i => `ingredient-${i}`) }),
          })
            .then(x => x.json())
            .then(data => {
              setLinkedIngredients(
                (data.rows as { doc?: Ingredient }[])
                  .map(row => row.doc)
                  .filter((doc): doc is Ingredient => !!doc)
              )
            })
        })
      }, [id])

  if (!produit) return <h2>Produit introuvable</h2>
  return (
    <FicheTemplate titre={produit.nom} score={produit.score} marque={produit.marque} description={produit.description}>
      <CompositionList ingredients={linkedIngredients} />
    </FicheTemplate>
  )
}

export default ProduitDetail
