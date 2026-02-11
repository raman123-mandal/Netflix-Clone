import Row from '../components/Row/Row';

const MyList = () => {
  return (
    <div style={{ paddingTop: '100px', color: 'white', padding: '100px 50px' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>My List</h1>
      <Row title="Your Saved Shows & Movies" isLargeRow />
    </div>
  );
};

export default MyList;
