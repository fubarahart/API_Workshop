import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { useDispatch } from 'react-redux';
import { edit } from '../Redux/action1(Movie Site)';

function EditMovie({movie}) {
  const [show, setShow] = useState(false);
  const [updatedmovie, setMovie] = useState({
    title: movie.title,
    poster: movie.poster,
    description: movie.description,
    rate: movie.rate,
  });
  console.log(updatedmovie);
  const dispatch = useDispatch()

   const handleEdit = (id) => {
    dispatch(edit(id,updatedmovie))
    handleClose()
  }

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

 

  return (
    <>
      <Button variant="info" onClick={handleShow}>
        Edit Movie
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Movie</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Movie Title</Form.Label>
              <Form.Control
                onChange={(e) => setMovie({ ...updatedmovie, title: e.target.value })}
                type="text"
                defaultValue={movie.title}
                placeholder="Enter movie title"
                autoFocus
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Poster</Form.Label>
              <Form.Control
                onChange={(e) => setMovie({ ...updatedmovie, poster: e.target.value })}
                type="text"
                defaultValue={movie.poster}
                placeholder="Movie Poster Link"
                autoFocus
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Movie Synopsis</Form.Label>
              <Form.Control
                onChange={(e) => setMovie({ ...updatedmovie, description: e.target.value })}
                type="text"
                defaultValue={movie.description}
                placeholder="Brief synopsis of the movie"
                autoFocus
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Rating</Form.Label>
              <Form.Control
                onChange={(e) => setMovie({ ...updatedmovie, rate: e.target.value })}
                type="number"
                defaultValue={movie.rate}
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
          <Button variant="primary" onClick={() => handleEdit(movie.id)}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default EditMovie;