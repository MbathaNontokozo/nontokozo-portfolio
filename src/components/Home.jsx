import { Container, Row, Col, Button } from "react-bootstrap";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Home() {
    return (
        <section
            id="home"
            className="min-vh-100 d-flex align-items-center bg-light"
        >
            <Container>
                <Row className="justify-content-center text-center">
                    <Col lg={8}>
                        <h1 className="display-3 fw-bold mb-3">
                            Hello, I'm Nontokozo Mbatha
                        </h1>
                        <h2 className="text-muted mb-4">
                            Aspiring Tech Professional | Nursing Background
                        </h2>
                        <p className="lead mb-4">
                            Transforming curiosity into skills, and passion into
                            innovation.
                        </p>
                        <div className="d-flex gap-3 justify-content-center">
                            <Button href="#contact" variant="primary" size="lg">
                                Get In Touch
                            </Button>
                            <Button
                                href="#projects"
                                variant="outline-primary"
                                size="lg"
                            >
                                View My Work
                            </Button>
                        </div>
                        <div className="mt-4">
                            <a
                                href="https://github.com/MbathaNontokozo"
                                className="text-dark me-3 fs-3"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FaGithub />
                            </a>
                            <a
                                href="https://www.linkedin.com/in/nontokozo-mbathaa"
                                className="text-dark fs-3"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FaLinkedin />
                            </a>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}

export default Home;
