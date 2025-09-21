function Card(props){
return(
    <div style={{borderRadius:"5px", padding:"5px",margin:"10px", boxShadow:"5px 5px 10px black"}}>
        <img src={props.img} height="200px" width="200px" style={{borderRadius:"5px"}}/>
        <div style={{textAlign:"center", borderRadius:"3px"}}>
            <h2>{props.cloth}</h2>
            <h1>{props.offer}</h1>
            <h3>Price: {props.price}</h3>
            <h2 id="hover" style={{cursor:"pointer"}}>Shop Now</h2>
        </div>
    </div>
)
}

export default Card;