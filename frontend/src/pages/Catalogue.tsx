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
    const [dernierePage, setDernierePage] = useState(false);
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
        setIngredientsFiltres([])
        setType('Produit')
        setSearch('')
        setNextBookmark(data.bookmark)
        setDernierePage(data.docs.length < LIMIT)
      })
    }

    useEffect(() => {
      fetchElements(produits)
    }, [requestedBookmark])

    useEffect(() => {
      fetchElements([])
    }, [section])

    const handleSearchSubmit = () => {
      const key = search.trim()

      // Recherche vide : on réaffiche la page courante du catalogue
      if (key === '') {
        setProduitsFiltres(type === 'Produit' ? produits : [])
        setIngredientsFiltres(type === 'Ingrédient' ? ingredients : [])
        return
      }

      const docType = type === 'Produit' ? 'produit' : 'ingredient'
      fetch(`${BACKEND}/_find`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          selector: { type: docType, nom: { $gte: key, $lt: key + '\ufff0' } },
          fields: ['id', 'nom', 'score', 'marque'],
          sort: [{ type: 'asc' }, { nom: 'asc' }],
          limit: LIMIT
        })
      })
        .then(x => x.json())
        .then(data => {
          const docs = data.docs ?? []
          setProduitsFiltres(docType === 'produit' ? docs as Produit[] : [])
          setIngredientsFiltres(docType === 'ingredient' ? docs as Ingredient[] : [])
        })
    }

  return (
    <>
      <SearchBar type={type} search={search} onSubmit={handleSearchSubmit} setType={setType} setSearch={setSearch} />
      <span className="tag"> {section} </span>
      {!dernierePage && <button type="button" onClick={ () => setRequestedBookmark(nextBookmark) }>SUIVANT</button>}
      <CatalogueGrid
        produits={produitsFiltres}
        ingredients={ingredientsFiltres}
      />
    </>
  )
}

export default Catalogue
