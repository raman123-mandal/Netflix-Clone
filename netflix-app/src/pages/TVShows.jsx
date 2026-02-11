import Row from '../components/Row/Row';

const TVShows = () => {
  return (
    <div style={{ paddingTop: '100px' }}>
      <Row title="Popular TV Shows" isLargeRow />
      <Row title="Drama Series" />
      <Row title="Comedy Series" />
      <Row title="Crime Shows" />
      <Row title="Reality TV" />
    </div>
  );
};

export default TVShows;
