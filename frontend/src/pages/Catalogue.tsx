import { useEffect, useState } from 'react'
import SearchBar from '../components/molecules/SearchBar'
import CatalogueGrid from '../components/organisms/CatalogueGrid'
import type { Ingredient, Produit } from '../types'
import BACKEND from '../assets/backend'


function Catalogue() {
    const [produits, setProduits] = useState<Produit[]>([]);
    const [ingredients, setIngredients] = useState<Ingredient[]>([]);
    const [search, setSearch] = useState<string>('');
    const [type, setType] = useState<'Produit' | 'Ingrédient'>('Produit');
    const [produitsFiltres, setProduitsFiltres] = useState<Produit[]>([]);
    const [ingredientsFiltres, setIngredientsFiltres] = useState<Ingredient[]>([]);

    useEffect(() => {
      fetch(`${BACKEND}/_find`, {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          selector: { "_id": { "$gt": null } ,
          type: {"$in": ["produit","ingredient"]}},
          fields: ["_id","type", "nom","score","marque", "id" ],
          sort : [{"_id": "desc"}],
          limit: 24
        })
    })
   
      .then(x => x.json())
      .then(data => {
        // Les identifiants CouchDB sont triés comme des chaînes : on retrie par numéro.
        const docs = (data.docs as ( Produit | Ingredient)[])
          .sort((a, b) => a.id - b.id)
        const tousProduits = docs.filter((doc): doc is Produit => doc.type === 'produit')
        setProduits(tousProduits)
        setIngredients(docs.filter((doc): doc is Ingredient => doc.type === 'ingredient'))
        setProduitsFiltres(tousProduits)
        setType('Produit')
        setSearch('')
      })
    }, [])

    const handleSearchSubmit = () => {
      const key = search.toLowerCase()
      setProduitsFiltres(type === 'Produit' ? produits.filter(produit => produit.nom.toLowerCase().includes(key)) : [])
      setIngredientsFiltres(type === 'Ingrédient' ? ingredients.filter(ingredient => ingredient.nom.toLowerCase().includes(key)) : [])
    }

  return (
    <>
      <SearchBar type={type} search={search} onSubmit={handleSearchSubmit} setType={setType} setSearch={setSearch} />
      <CatalogueGrid
        produits={produitsFiltres}
        ingredients={ingredientsFiltres}
      />
    </>
  )
}

export default Catalogue
