import { Container, Row, Col } from "react-bootstrap";

function About() {
    return (
        <section id="about" className="py-5 bg-white">
            <Container>
                <Row className="justify-content-center">
                    <Col lg={10}>
                        <h2 className="text-center mb-5 display-5 fw-bold">
                            About Me
                        </h2>
                        <div className="about-content">
                            <p className="lead">
                                As a quiet yet ambitious individual with a
                                strong drive for personal growth, I am eager to
                                expand my horizons and dive into the world of
                                technology. While my professional journey has
                                primarily revolved around nursing, my interest
                                in tech stems from a deep desire to innovate and
                                explore solutions that can positively impact
                                lives.
                            </p>
                            <p>
                                Although I lack formal experience in technology,
                                I have always been intrigued by its
                                transformative power in shaping lives and
                                industries. My passion stems from observing how
                                tech innovations have enhanced healthcare,
                                improved communication, and fostered creativity
                                in areas like fashion and real estate—fields
                                that resonate with me.
                            </p>
                            <p>
                                My ultimate vision is to integrate technology
                                with my varied passions—nursing, real estate,
                                beauty, and fashion. I aspire to develop
                                innovative tools that enhance patient care or
                                create tech solutions that make property
                                investments more accessible.
                            </p>
                            <p>
                                Caring deeply about people and relationships, I
                                excel in communication and collaboration. My
                                resilience and creativity, cultivated through
                                overcoming life's obstacles, fuel my drive to
                                adapt and innovate. I approach every opportunity
                                with curiosity and an eagerness to learn.
                            </p>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}

export default About;
