export default function User ({user}) {
    return(
        <div className="card">
            <h4>Name: {user.name}</h4>
            <h4>Username: {user.username}</h4>
            <h4>Email: {user.email}</h4>
            <h4>Phone: {user.phone}</h4>
        </div>
    )
}