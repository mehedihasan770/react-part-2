import { use } from "react"
import Plant from "./plant"

const Plants = ({feachData}) => {
    const plantss = use(feachData)
    const plantData = plantss.plants;
    return(
        <div>
           {
             plantData.map(plant => <Plant key={plant.id} plant={plant}></Plant>)
           } 
        </div>
    )
}
export default Plants