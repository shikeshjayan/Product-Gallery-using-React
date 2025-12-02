import Button from "react-bootstrap/Button";
import "bootstrap/dist/css/bootstrap.min.css";
import Card from "react-bootstrap/Card";
import "../css/App.css";
function Product(props) {
  console.log(props.title);

  return (
    <>
      <Card className="m-3 card">
        <Card.Img
          className="productImage img-fluid"
          variant="top"
          src={props.product.image}
        />
        <Card.Body>
          <Card.Title className="productTitle">
            {props.product.title}
          </Card.Title>
          <Card.Text className="productPrice">
            Price : {props.product.price} /-
          </Card.Text>
          <Button variant="primary">Add to Cart</Button>
        </Card.Body>
      </Card>
    </>
  );
}
export default Product;
