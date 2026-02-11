import Row from '../components/Row/Row';

const Movies = () => {
  return (
    <div style={{ paddingTop: '100px' }}>
      <Row title="Popular Movies" isLargeRow />
      <Row title="Action & Adventure" />
      <Row title="Comedies" />
      <Row title="Horror Movies" />
      <Row title="Romantic Movies" />
      <Row title="Documentaries" />
    </div>
  );
};

export default Movies;
