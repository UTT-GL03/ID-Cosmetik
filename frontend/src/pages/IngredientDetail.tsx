import { useParams } from 'react-router-dom'
import ImpactsIngredient from '../components/organisms/ImpactsIngredient'
import FicheTemplate from '../components/templates/FicheTemplate'
import type { Ingredient } from '../types'
import { useEffect, useState } from 'react'
import {BACKEND} from '../../../backend/utils'

function IngredientDetail() {
  const { id } = useParams()
  // undefined = en cours de chargement MAIS null = introuvable
  const [ingredient, setIngredient] = useState<Ingredient | null>()

    useEffect(() => {
    fetch(`${BACKEND}/ingredient-${id}`)
      .then(x => x.json())
      .then(data => {
        setIngredient(data.error ? null : data as Ingredient)
      })
    }, [id])

  if (ingredient === undefined) return null
  if (!ingredient) return <h2>Ingrédient introuvable</h2>
  return (
    <FicheTemplate
      titre={ingredient.nom}
      score={ingredient.score}
      complement={<ImpactsIngredient explication={ingredient.explication} impacts={ingredient.impacts} />}
    />
  )
}

export default IngredientDetail
