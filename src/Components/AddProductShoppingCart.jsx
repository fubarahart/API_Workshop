import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { addnew } from '../Redux/ActionProductShoppingCart';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';

function AddProduct() {
  const [show, setShow] = useState(false);
  const [newproduct, SetNewproduct] = useState({
    id: Math.random(),
    title: "",
    price: 0,
    description: ""
  });

  console.log(newproduct)

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const dispatch = useDispatch()

  const handleSubmit =() => {
    dispatch(addnew(newproduct))
    handleClose()
  }

  return (
    <>
      <Button variant="primary" onClick={handleShow}>
        ADD NEW PRODUCT
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>ADD NEW PRODUCT</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form> 
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Title</Form.Label>
              <Form.Control
              onChange={(e) => SetNewproduct({...newproduct, title: e.target.value})}
                type="text"
                placeholder="Title"
                autoFocus
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Description</Form.Label>
              <Form.Control
              onChange={(e) => SetNewproduct({...newproduct, description: e.target.value})}
                type="text"
                placeholder="Description"
                autoFocus
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Price</Form.Label>
              <Form.Control
              onChange={(e) => SetNewproduct({...newproduct, price: e.target.value})}
                type="number"
                placeholder="Product Price"
                autoFocus
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default AddProduct;