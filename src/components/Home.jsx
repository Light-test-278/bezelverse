import watch1 from "../assets/watch1.jpg";
import watch2 from "../assets/watch2.jpg";
import watch3 from "../assets/watch3.jpg";
import watch4 from "../assets/watch4.jpg";

function Home() {
    const collections = [
        { id: 1, name: "Celestial Chronograph", price: "$12,450", image: watch1 },
        { id: 2, name: "Heritage Automatic", price: "$8,750", image: watch2 },
        { id: 3, name: "Aviator GMT", price: "$15,200", image: watch3 },
        { id: 4, name: "Diver's Pro", price: "$9,900", image: watch4 },
    ];

    return (
        <section id="home" className="home-section">
            <div className="home-container">
                <div className="section-header">
                    <h2>Our Collections</h2>
                    <p>Curated timepieces for the discerning collector</p>
                </div>

                <div className="collection-grid">
                    {collections.map((item) => (
                        <div key={item.id} className="collection-card">
                            <div className="card-image">
                                <img src={item.image} alt={item.name} />
                            </div>
                            <div className="card-content">
                                <h3>{item.name}</h3>
                                <span className="price">{item.price}</span>
                                <button className="card-btn">View Details</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Home;