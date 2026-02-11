import Row from '../components/Row/Row';

const NewPopular = () => {
  return (
    <div style={{ paddingTop: '100px' }}>
      <Row title="New Releases" isLargeRow />
      <Row title="Coming This Week" />
      <Row title="Worth the Wait" />
      <Row title="Popular on Netflix" />
    </div>
  );
};

export default NewPopular;
