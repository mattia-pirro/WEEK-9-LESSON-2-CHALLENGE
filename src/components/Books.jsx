import { Component } from "react";
import { Container, Row, Col, Card, CardBody } from "react-bootstrap";
import books from "../data/fantasy.json";

class MyBooks extends Component {
  render() {
    return (
      <>
        <main>
          <Container className="mt-4" style={{ maxWidth: "1200px" }}>
            <Row>
              {books.map((book) => (
                <Col
                  key={book.asin}
                  xs={12}
                  sm={6}
                  md={4}
                  lg={3}
                  className="mb-4"
                >
                  <Card className="h-100">
                    <Card.Img
                      variant="top"
                      src={book.img}
                      alt={book.title}
                      className="rounded-bottom-0"
                      style={{ height: "400px", objectFit: "cover" }}
                    />
                    <CardBody>
                      <Card.Text className="m-0">{book.title}</Card.Text>
                      <Card.Text className="mt-2">
                        {book.price.toFixed(2).replace(".", ",")} €
                      </Card.Text>
                    </CardBody>
                  </Card>
                </Col>
              ))}
            </Row>
          </Container>
        </main>
      </>
    );
  }
}

export default MyBooks;
