import { Link } from "react-router-dom";
import { articles } from "../data/articles";
import { INTRO } from "../data/profilo";
import Items from "../components/Items";

export default function Home() {
  return (
    <>
      <p className="lede">{INTRO}</p>
      <h2 className="label">ultimi articoli</h2>
      <Items articles={articles.slice(0, 6)} />
      <p className="more"><Link to="/data-journalism">tutti gli articoli</Link></p>
    </>
  );
}
