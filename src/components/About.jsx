import aboutImage from "../assets/about.jpg";

function About() {
    return (
        <section id="about" className="about-section">
            <div className="about-container">
                <div className="about-image">
                    <img src={aboutImage} alt="About Bezelverse" />
                </div>
                <div className="about-content">
                    <div className="section-header left">
                        <h2>About Bezelverse</h2>
                        <p>Crafting time since 1986</p>
                    </div>
                    <p className="about-text">
                        Bezelverse was conceived out of a love for horology and dedication to
                        timeless elegance. And over the years, 
                        we have curated some of the world's most exquisite timepieces, 
                        blending traditional craftsmanship with modern innovation.
                    </p>
                    <p className="about-text">
                        Each watch in our collection has a tale, one of precision,
                        Heritage and an endless search for perfection. We believe
                        that a watch is more than an accessory, it's a companion through.
                        Life's greatest moments.
                    </p>
                    <div className="about-stats">
                        <div className="stat">
                            <span className="stat-number">38+</span>
                            <span className="stat-label">Years of Excellence</span>
                        </div>
                        <div className="stat">
                            <span className="stat-number">12k+</span>
                            <span className="stat-label">Watches Sold</span>
                        </div>
                        <div className="stat">
                            <span className="stat-number">25+</span>
                            <span className="stat-label">Luxury Brands</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;