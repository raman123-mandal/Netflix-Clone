import Banner from '../components/Banner/Banner';
import Row from '../components/Row/Row';

const Home = () => {
  return (
    <>
      <Banner />
      <Row title="Netflix Originals" isLargeRow />
      <Row title="Trending Now" />
      <Row title="Top Rated" />
      <Row title="Action Movies" />
      <Row title="Comedy Movies" />
      <Row title="Horror Movies" />
    </>
  );
};

export default Home;
