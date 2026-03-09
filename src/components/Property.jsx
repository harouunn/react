import { useNavigate } from "react-router-dom"
import { useState } from "react"
import { useStore } from "../store/useStore"

function Property({property}){

const navigate = useNavigate()

const {addRating,ratings}=useStore()

const [note,setNote]=useState(1)

const list = ratings[property.id] || []

const average =
list.length>0 ?
(list.reduce((a,b)=>a+b,0)/list.length).toFixed(1)
:0

const handleRating=()=>{

addRating(property.id,Number(note))

console.log("Rating :",note)

if(average > 4.5){

alert("Propriété excellente !")

}

}

return(

<div className="card p-3 mb-3">

<h5>{property.name}</h5>

<p>Adresse : {property.address}</p>

<p>Prix : {property.price} DT</p>

<p>Nombre de vue : {property.views}</p>

<p>Moyenne des notes : {average}</p>

{property.available && (

<button
className="btn btn-primary mb-2"
onClick={()=>navigate(`/reserve/${property.id}`)}
>

Réserver la propriété

</button>

)}

<div>

<select
onChange={(e)=>setNote(e.target.value)}
>

<option value="1">1</option>
<option value="2">2</option>
<option value="3">3</option>
<option value="4">4</option>
<option value="5">5</option>

</select>

<button
className="btn btn-success ms-2"
onClick={handleRating}
>

Ajouter

</button>

</div>

</div>

)

}

export default Property