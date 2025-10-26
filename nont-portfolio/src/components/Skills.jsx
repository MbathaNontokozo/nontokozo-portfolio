import { Container, Row, Col, Badge } from "react-bootstrap";
import {
    FaReact,
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaBootstrap,
    FaGitAlt,
} from "react-icons/fa";

function Skills() {
    const skills = [
        { name: "HTML5", icon: <FaHtml5 /> },
        { name: "CSS3", icon: <FaCss3Alt /> },
        { name: "JavaScript", icon: <FaJs /> },
        { name: "React", icon: <FaReact /> },
        { name: "Bootstrap", icon: <FaBootstrap /> },
        { name: "Git", icon: <FaGitAlt /> },
        { name: "Communication", icon: null },
        { name: "Problem Solving", icon: null },
        { name: "Teamwork", icon: null },
        { name: "Adaptability", icon: null },
        { name: "Critical Thinking", icon: null },
        { name: "Healthcare", icon: null },
    ];

    return (
        <section id="skills" className="py-5 bg-light">
            <Container>
                <h2 className="text-center mb-5 display-5 fw-bold">Skills</h2>
                <Row className="justify-content-center">
                    <Col lg={10}>
                        <div className="d-flex flex-wrap gap-3 justify-content-center">
                            {skills.map((skill, index) => (
                                <Badge
                                    key={index}
                                    bg="primary"
                                    className="p-3 fs-5 d-flex align-items-center gap-2"
                                    style={{ borderRadius: "10px" }}
                                >
                                    {skill.icon && (
                                        <span className="fs-4">
                                            {skill.icon}
                                        </span>
                                    )}
                                    {skill.name}
                                </Badge>
                            ))}
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}

export default Skills;
