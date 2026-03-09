import { useParams, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import axios from "axios"

function ReservationForm(){

const { id } = useParams()
const navigate = useNavigate()

const [property,setProperty] = useState(null)

const [name,setName] = useState("")
const [phone,setPhone] = useState("")
const [start,setStart] = useState("")
const [end,setEnd] = useState("")

const [message,setMessage] = useState("")

useEffect(()=>{

axios.get(`http://localhost:3000/properties/${id}`)
.then(res=>setProperty(res.data))

},[id])


const handleSubmit = async (e) => {

e.preventDefault()

const jours = Math.ceil(
(new Date(end) - new Date(start)) / (1000*60*60*24)
)


const prixTotal = jours * property.price


await axios.patch(`http://localhost:3000/properties/${id}`,{
available:false
})


setMessage(
`Mr/Mme ${name} votre réservation pour la propriété ${property.name} est confirmée pour un prix de ${prixTotal} DT`
)


setName("")
setPhone("")
setStart("")
setEnd("")


setTimeout(()=>{

navigate("/")

},5000)

}


if(!property) return <p>Chargement...</p>


return(

<div className="container mt-4">

<h3>Réserver la propriété avec ID : {property.id}</h3>

<form onSubmit={handleSubmit}>

<div className="mb-2">

<label>Nom du locataire :</label>

<input
className="form-control"
value={name}
onChange={(e)=>setName(e.target.value)}
required
/>

</div>


<div className="mb-2">

<label>Numéro de téléphone :</label>

<input
className="form-control"
value={phone}
onChange={(e)=>setPhone(e.target.value)}
required
/>

</div>


<div className="mb-2">

<label>Date de début de la location :</label>

<input
type="date"
className="form-control"
value={start}
onChange={(e)=>setStart(e.target.value)}
required
/>

</div>


<div className="mb-2">

<label>Date de fin de la location :</label>

<input
type="date"
className="form-control"
value={end}
onChange={(e)=>setEnd(e.target.value)}
required
/>

</div>


<button className="btn btn-primary mt-2">
Valider
</button>

</form>


{message && (

<div className="alert alert-success mt-3">

<h5>Récapitulatif du prix total :</h5>

<p>{message}</p>

</div>

)}

</div>

)

}

export default ReservationForm