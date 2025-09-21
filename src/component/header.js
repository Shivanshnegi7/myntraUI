
function Header(props){
    return(
        <>
        <div className="head">
            
                <img className="image" src="https://images.indianexpress.com/2021/01/myntra.png" height="50px" width="70px"/>
            
            <div className="option">
                <button className="btn">Men</button>
                <button className="btn">Women</button>
                <button className="btn">Kids</button>
                <button className="btn">Home and Living</button>
                <button className="btn">Beauty</button>
                <button className="btn" onClick={props.onsort}>Sort by price</button>
            </div>
            <input id="searchbar" placeholder="Search here"></input>
            <div className="cart">
                <button className="btn">Profile</button>
                <button className="btn">Wishlist</button>
                <button className="btn">Bag</button>
            </div>
        </div>
        </>
    )
}

export default Header;