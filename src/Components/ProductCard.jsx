import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function ProductCard({product}) {
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={product.image} style={{ width: '18rem', height: '18rem' }} />
      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text style= {{ height: '4rem', overflowY: 'auto' }}>
          {product.description}
        </Card.Text>
        <Button variant="primary">Price: ${product.price}</Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;