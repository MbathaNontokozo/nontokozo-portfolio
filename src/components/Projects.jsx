import { Container, Row, Col, Card, Button } from "react-bootstrap";

function Projects() {
    const projects = [
        {
            title: "Revamp-Using Bootstrap",
            description:
                "This is an example project that showcases my skills in web development and design.",
            technologies: ["HTML", "Bootstrap", "CSS"],
            link: "https://github.com/MbathaNontokozo/Individual-Project-Revamp-Using-Bootstrap.git",
        },
        {
            title: "Menu-like Website",
            description:
                "A mobile app designed to help users order /buy fast food.",
            technologies: ["HTML", "CSS"],
            link: "https://github.com/MbathaNontokozo/Menu-like-website.git",
        },
    ];

    return (
        <section id="projects" className="py-5 bg-white">
            <Container>
                <h2 className="text-center mb-5 display-5 fw-bold">Projects</h2>
                <Row className="g-4">
                    {projects.map((project, index) => (
                        <Col key={index} md={6} lg={4}>
                            <Card className="h-100 shadow-sm">
                                <Card.Body className="d-flex flex-column">
                                    <Card.Title className="fw-bold">
                                        {project.title}
                                    </Card.Title>
                                    <Card.Text className="flex-grow-1">
                                        {project.description}
                                    </Card.Text>
                                    <div className="mb-3">
                                        {project.technologies.map((tech, i) => (
                                            <span
                                                key={i}
                                                className="badge bg-secondary me-2 mb-2"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                    <Button
                                        variant="outline-primary"
                                        href={project.link}
                                    >
                                        View Project
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
}

export default Projects;
