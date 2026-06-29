import servicesBg from "../assets/services.jpg";

function Services() {
    const services = [
        {
            id: 1,
            title: "Watch Repair",
            description:
                "Precision repair services for mechanical, automatic, and quartz movements by certified horologists.",
        },
        {
            id: 2,
            title: "Restoration",
            description:
                "Expert restoration of vintage timepieces, bringing classic watches back to their former glory.",
        },
        {
            id: 3,
            title: "Customization",
            description:
                "Bespoke customization including strap selection, dial finishes, and personal engravings.",
        },
        {
            id: 4,
            title: "Appraisal",
            description:
                "Professional appraisal and authentication services with detailed valuation reports.",
        },
    ];

    return (
        <section
            id="services"
            className="services-section"
            style={{ backgroundImage: `url(${servicesBg})` }}
        >
            <div className="services-overlay">
                <div className="services-container">
                    <div className="section-header">
                        <h2>Our Services</h2>
                        <p>Exceptional care for exceptional timepieces</p>
                    </div>

                    <div className="services-grid">
                        {services.map((service) => (
                            <div key={service.id} className="service-card">
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Services;