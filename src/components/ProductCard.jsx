import "./ProductCard.css"

function ProductCard(props){

    return(

        <div className="card">

            <img src={props.image} alt={props.name} />

            <h2>{props.name}</h2>

            <p className="category">{props.category}</p>

            <h3 className="price">{props.price}</h3>

            <button>Add To Cart</button>

        </div>

    )

}

export default ProductCard