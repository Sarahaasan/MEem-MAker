import { useState, useEffect } from "react";

const Body = () => {
  const [meme, setMeme] = useState({
    topText: "",
    bottomText: "",
    imageURL: "http://i.imgflip.com/1bij.jpg",
  });
  const [allMemeImages, setAllMemeImages] = useState([]);
  const handleText = (event) => {
    // return value and name of the input field
    const { value, name } = event.currentTarget;
    //  using naming convention to update the state take input name as key instead of 
    // making separate handlers for each input and key
    setMeme((prevMeme) => ({
      ...prevMeme,
      [name]: value,
    }));
  };
  useEffect(() => {
    async function fetchMemes() {
      const res = await fetch("https://api.imgflip.com/get_memes");
      const data = await res.json();
      setAllMemeImages(data.data.memes);
    }
    fetchMemes();
  }, []);
  // rerturn random image
  const handleImage = () => {
    const randomIndex = Math.floor(Math.random() * allMemeImages.length);
    const Imageurl = allMemeImages[randomIndex].url;
    setMeme((prevMeme) => ({
      ...prevMeme,
      imageURL: Imageurl,
    }));
  };
//   download meme image
  function downloadImage() {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    const image = new Image();
    image.crossOrigin = "anonymous"; 
    image.src = meme.imageURL;

    image.onload = () => {
      
      canvas.width = image.width;
      canvas.height = image.height;

      
      ctx.drawImage(image, 0, 0);

      
      ctx.font = "40px Arial";
      ctx.fillStyle = "white";
      ctx.strokeStyle = "black";
      ctx.lineWidth = 2;
      ctx.textAlign = "center";
      ctx.fillText(meme.topText, canvas.width / 2, 50);
      ctx.strokeText(meme.topText, canvas.width / 2, 50);

      
      ctx.fillText(meme.bottomText, canvas.width / 2, canvas.height - 30);
      ctx.strokeText(meme.bottomText, canvas.width / 2, canvas.height - 30);

     
      const link = document.createElement("a");
      link.download = "meme.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    };
  }
  return (
    <>
      <main>
        <form>
          <label>
            Top Text
            <input
              type="text"
              placeholder="One does not simply"
              name="topText"
              onChange={handleText}
              value={meme.topText}
            />
          </label>

          <label>
            Bottom Text
            <input
              type="text"
              placeholder="Walk into Mordor"
              name="bottomText"
              onChange={handleText}
              value={meme.bottomText}
            />
          </label>

          <button type="button" onClick={handleImage}>
            Get a new meme image 🖼
          </button>
        </form>
        <div className="meme">
          <img src={meme.imageURL} />
          <span className="top">{meme.topText}</span>
          <span className="bottom">{meme.bottomText}</span>
        </div>
        <button type="button" onClick={() => downloadImage()}
            className="bg-[#A818DA] text-white w-48 p-4  rounded h-9  mt-4 transform active:scale-95 transition-transform duration-150:"
            >
          Download Meme
        </button>
      </main>
    </>
  );
};

export default Body;
