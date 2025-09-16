import { use } from "react"
import User from './user'
export default function Users ({feachData}) {
    const users = use(feachData)

    console.log(users)
    return(
        <div className="card">
            <h3>usre: </h3>
            {
                users.map(user => <User key={user.id} user={user}></User>)
            }
        </div>
    )
}