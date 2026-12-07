import { useEffect, useState } from 'react'
import SearchBar from '../components/molecules/SearchBar'
import CatalogueGrid from '../components/organisms/CatalogueGrid'
import type { Ingredient, Produit } from '../types'
import {BACKEND, LIMIT} from '../../../backend/utils'
import { useParams } from 'react-router-dom'


function Catalogue() {
    const [produits, setProduits] = useState<Produit[]>([]);
    const [ingredients, setIngredients] = useState<Ingredient[]>([]);
    const [search, setSearch] = useState<string>('');
    const [type, setType] = useState<'Produit' | 'Ingrédient'>('Produit');
    const [produitsFiltres, setProduitsFiltres] = useState<Produit[]>([]);
    const [ingredientsFiltres, setIngredientsFiltres] = useState<Ingredient[]>([]);
    const [nextBookmark, setNextBookmark] = useState();
    const [requestedBookmark, setRequestedBookmark] = useState();
    const { section } = useParams();

    const fetchElements = (previousElements: string | any[]) => {
      const resetBookmark = previousElements.length === 0;
      fetch(`${BACKEND}/_find`, {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          selector: { 
            ...(section && {section}), "_id": { "$gt": null } ,
          type: {"$in": ["produit","ingredient"]}},
          fields: ["_id","type", "nom","score","marque", "id" ],
          sort : [{"_id": "desc"}],
          bookmark: resetBookmark ? null : requestedBookmark,
          limit: LIMIT
        })
      })
      .then(x => x.json())
      .then(data => {
        const docs = (data.docs as ( Produit | Ingredient)[])
          .sort((a, b) => a.id - b.id)
        const tousProduits = docs.filter((doc): doc is Produit => doc.type === 'produit')
        setProduits(tousProduits)
        setIngredients(docs.filter((doc): doc is Ingredient => doc.type === 'ingredient'))
        setProduitsFiltres(tousProduits)
        setType('Produit')
        setSearch('')
        setNextBookmark(data.bookmark)
      })
      
    }

    useEffect(() => {
      fetchElements(produits)
    }, [requestedBookmark])

    useEffect(() => {
      fetchElements([])
    }, [section])

    const handleSearchSubmit = () => {
      const key = search.toLowerCase()
      setProduitsFiltres(type === 'Produit' ? produits.filter(produit => produit.nom.toLowerCase().includes(key)) : [])
      setIngredientsFiltres(type === 'Ingrédient' ? ingredients.filter(ingredient => ingredient.nom.toLowerCase().includes(key)) : [])
    }

  return (
    <>
      <SearchBar type={type} search={search} onSubmit={handleSearchSubmit} setType={setType} setSearch={setSearch} />
      <span className="tag"> {section} </span>
      <button type="submit" onClick={ () => setRequestedBookmark(nextBookmark) }>SUIVANT</button>
      <CatalogueGrid
        produits={produitsFiltres}
        ingredients={ingredientsFiltres}
      />
    </>
  )
}

export default Catalogue
