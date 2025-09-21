import './Shoes.css';
export default function Shoes() {
    return (
        <main className="shoes">
            <div className="shoesContent">
                <h1>
                    YOUR FEET 
                    <br/>DESERVE 
                    <br/>THE  BEST
                </h1>
                <p>
                    Yesterday you said tomorrow.

Rewrite history. Redefine the position.
<br />

Be legendary.
<br />

Run the day. Don’t let it run you.
<br />

Just do it.
                </p>
                <div className="button">
                    <button style={{ backgroundColor: "red", color: "white" }}>Shop Now</button>

                    <button style={{ backgroundColor: "white", color: "black", outline: "none" }}> Category</button>
                </div>
                <div className="shopping">
                    <p>also available on</p>
                   
                </div>
                <div className="logos">
                     <img src = "https://static.vecteezy.com/system/resources/previews/054/650/802/non_2x/flipkart-logo-rounded-flipkart-logo-free-download-flipkart-logo-free-png.png" alt = "flipkart logo"  style={{ width: "50px", height: "auto" }}/>
                        <img src = "https://logos-world.net/wp-content/uploads/2020/04/Amazon-Emblem.jpg" alt = "amazon logo" style={{ width: "50px", height: "auto" }}/>
                    
                </div>


                    
            </div>
                <div className="Photo">
                    <img src = "https://cdna.lystit.com/photos/nike/0fb1934b/nike-Sport-RedObsidianWhite-Air-Zoom-Bb-Nxt-Basketball-Shoe-sport-Red.jpeg" alt = "shoe photo" style={{ width: "400px", height: "auto",  backgroundColor: "white" }}/>
                   
                </div>
            
        </main>
    
    );
}