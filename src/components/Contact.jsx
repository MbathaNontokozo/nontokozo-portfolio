  import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Thank you for your message!We will get back to ypu as soon as possible");
    };

    return (
        <section id="contact" className="py-5 bg-light">
            <Container>
                <h2 className="text-center mb-5 display-5 fw-bold">
                    Get In Touch
                </h2>
                <Row className="justify-content-center">
                    <Col lg={8}>
                        <Form onSubmit={handleSubmit}>
                            <Row>
                                <Col md={6} className="mb-3">
                                    <Form.Group>
                                        <Form.Label>Name</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="Your Name"
                                            required
                                        />
                                    </Form.Group>
                                </Col>
                                <Col md={6} className="mb-3">
                                    <Form.Group>
                                        <Form.Label>Email</Form.Label>
                                        <Form.Control
                                            type="email"
                                            placeholder="your.email@example.com"
                                            required
                                        />
                                    </Form.Group>
                                </Col>
                            </Row>
                            <Form.Group className="mb-3">
                                <Form.Label>Message</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    rows={5}
                                    placeholder="Your message here..."
                                    required
                                />
                            </Form.Group>
                            <Button
                                variant="primary"
                                type="submit"
                                size="lg"
                                className="w-100"
                            >
                                Send Message
                            </Button>
                        </Form>

                        <div className="mt-5 text-center">
                            <h5 className="mb-3">Connect With Me</h5>
                            <div className="d-flex gap-4 justify-content-center">
                                <a
                                    href="mailto:mbathanontokozo11@gmail.com"
                                    className="text-dark"
                                >
                                    <FaEnvelope size={30} />
                                </a>
                                <a href="0785107615" className="text-dark">
                                    <FaPhone size={30} />
                                </a>
                                <a
                                    href="https://github.com/MbathaNontokozo"
                                    className="text-dark"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <FaGithub size={30} />
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/nontokozo-mbathaa"
                                    className="text-dark"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <FaLinkedin size={30} />
                                </a>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}

export default Contact;
