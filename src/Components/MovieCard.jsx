import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import ReactStars from 'react-stars';
import React from 'react';
import { useDispatch } from 'react-redux';
import { remove } from '../Redux/action1(Movie Site)';
import EditMovie from './EditMovie.Jsx';

function MovieCard({movie}) {
  const dispatch = useDispatch();
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={movie.poster} />
      <Card.Body>
        <Card.Title>
          {movie.title}
        </Card.Title>
        <Card.Text>
          {movie.description}
        </Card.Text>
        <ReactStars
          count={5}          
          size={24}
          value={movie.rate}
          color2={'#ffd700'} />
        <Button variant="danger" onClick= {() => dispatch(remove(movie.id))}>Delete</Button>
        <EditMovie movie={movie}/>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;