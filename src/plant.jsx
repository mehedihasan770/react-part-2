const Plant = ({plant}) => {
    return(
        <div className="styless">
            <div className="imgheight">
                <img src={plant.image} alt="" width="500px" style={{borderRadius:'20px'}}/>
            </div>
            <div>
                <p>Category: {plant.category}</p>
                <h2>Name: {plant.name}</h2>
                <p>Description: {plant.description}</p>
            </div>
        </div>
    )
}
export default Plant;