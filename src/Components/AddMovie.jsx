import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { useDispatch } from 'react-redux';
import { add } from '../Redux/action1(Movie Site)';

function AddMovie() {
  const [show, setShow] = useState(false);
  const [movie, setMovie] = useState({
    title: '',
    poster: '',
    description: '',
    rate: 0,
  });
  console.log(movie);
  const  dispatch = useDispatch()

   const handleSubmit = () => {
    dispatch(add(movie))
    handleClose()
  }

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

 

  return (
    <>
      <Button variant="primary" onClick={handleShow}>
        Add Movie
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add a New Movie</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Movie Title</Form.Label>
              <Form.Control
                onChange={(e) => setMovie({ ...movie, title: e.target.value })}
                type="text"
                placeholder="Enter movie title"
                autoFocus
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Poster</Form.Label>
              <Form.Control
                onChange={(e) => setMovie({ ...movie, poster: e.target.value })}
                type="text"
                placeholder="Movie Poster Link"
                autoFocus
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Movie Synopsis</Form.Label>
              <Form.Control
                onChange={(e) => setMovie({ ...movie, description: e.target.value })}
                type="text"
                placeholder="Brief synopsis of the movie"
                autoFocus
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Rating</Form.Label>
              <Form.Control
                onChange={(e) => setMovie({ ...movie, rate: e.target.value })}
                type="number"
                placeholder="Movie Rating, 1 to 5"
                autoFocus
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label>Example textarea</Form.Label>
              <Form.Control as="textarea" rows={3} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default AddMovie;