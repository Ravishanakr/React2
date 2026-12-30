import "./ImageComp.css";
import { useState } from "react";

function ImageComp() {
  let [url, setUrl] = useState(
    "https://toppng.com/uploads/preview/angular-logo-11609355165bd2msuomqq.png",
  );

  let [title, setTitle] = useState("Angular");

  const changetoAngular = () => {
    setUrl(
      "https://toppng.com/uploads/preview/angular-logo-11609355165bd2msuomqq.png",
    );
    setTitle("Angular");
  };

  const changetoReact = () => {
    setUrl("https://dykraf.com/uploads/img/react-logo.jpg");
    setTitle("React");
  };

  return (
    <div className="ImgComp">
      <h2>{title}</h2>
      <img src={url} width={350} height={250}></img>
      <br></br>
      <br></br>
      <button onClick={changetoReact}>React</button>
      <button onClick={changetoAngular}>Angular</button>
    </div>
  );
}

export default ImageComp;
