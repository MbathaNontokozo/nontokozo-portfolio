import { Container } from "react-bootstrap";
import { FaHeart } from "react-icons/fa";

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-dark text-white py-4">
            <Container>
                <div className="text-center">
                    <p className="mb-2">
                        Made with <FaHeart className="text-danger" /> by
                        Nontokozo Mbatha
                    </p>
                    <p className="mb-0">
                        &copy; {currentYear} All rights reserved.
                    </p>
                </div>
            </Container>
        </footer>
    );
}

export default Footer;
