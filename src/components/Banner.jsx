import heroImage from "../assets/banner.jpg"

function Banner() {
    return (
        <div 
            id="banner"
            className="banner"
            style={{ backgroundImage: `url(${heroImage})` }}
        >
            <div className="banner-content">
                <h1>Discover Timeless Elegance</h1>
                <p>Explore our collection of luxury watches</p>
                <button className="btn"><i><b>Explore now</b></i></button>
            </div>
        </div>
    );
}

export default Banner;