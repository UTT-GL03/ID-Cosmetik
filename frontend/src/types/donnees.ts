// Champs communs à tous les documents stockés dans CouchDB
type Document = {
  _id: string
  _rev: string
}

export type Produit = Document & {
  type: 'produit'
  id: number
  nom: string
  marque: string
  score: number
  description: string
  ingredients: number[]
}

export type Ingredient = Document & {
  type: 'ingredient'
  id: number
  nom: string
  score: number
  explication: string
  impacts: {
    sante: string
    environnement: string
  }
}

export type Utilisateur = {
  connecte: boolean
}
