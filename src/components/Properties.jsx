import { useEffect, useState } from "react"
import { getProperties } from "../api/api"
import Property from "./Property"

function Properties(){

const [properties,setProperties] = useState([])
const [min,setMin] = useState("")
const [max,setMax] = useState("")

useEffect(()=>{
  getProperties().then(res => setProperties(res.data))
},[])

const filtered = properties.filter((p) => {

const price = Number(p.price)

const minPrice = min === "" ? 0 : Number(min)
const maxPrice = max === "" ? Infinity : Number(max)

return price >= minPrice && price <= maxPrice

})

return(

<div>

<h2>Liste des propriétés</h2>

<input placeholder="prix minimum" onChange={(e)=>setMin(e.target.value)}/>
<input placeholder="prix maximum" onChange={(e)=>setMax(e.target.value)}/>

<div className="row">

{filtered.map((p)=>(
<Property key={p.id} property={p}/>
))}

</div>

</div>

)

}

export default Properties